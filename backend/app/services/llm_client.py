"""Async 100% Google Gemini API LLM + Multimodal STT client.

Wraps Google Gemini API inference endpoints so that service code can call a typed
:func:`chat_completion` / :func:`transcribe_audio` without raw httpx boilerplates.
Every call is wrapped in a timeout + retry with exponential backoff via :mod:`tenacity`.
"""

from __future__ import annotations

import base64
import json
from typing import Any

import httpx
from structlog import get_logger
from tenacity import (
    retry,
    retry_if_exception_type,
    stop_after_attempt,
    wait_random_exponential,
)

from app.core.config import get_settings
from app.core.exceptions import VoicePipelineError

log = get_logger(__name__)


class GeminiClient:
    """Typed wrapper around Google Gemini API (LLM + Multimodal STT)."""

    def __init__(self) -> None:
        self._settings = get_settings()
        self._http = httpx.AsyncClient(
            timeout=httpx.Timeout(30.0, connect=5.0),
        )

    async def aclose(self) -> None:
        await self._http.aclose()

    # ------------------------------------------------------------------
    # Chat completions — used for JD parsing, interviewer turns, scoring
    # ------------------------------------------------------------------
    @retry(
        reraise=True,
        stop=stop_after_attempt(2),
        wait=wait_random_exponential(multiplier=0.5, max=4),
        retry=retry_if_exception_type((httpx.HTTPError, TimeoutError)),
    )
    async def chat_completion(
        self,
        messages: list[dict[str, str]],
        *,
        temperature: float = 0.2,
        max_tokens: int = 1024,
        response_format: dict[str, str] | None = None,
        model: str | None = None,
        stream: bool = False,
    ) -> str | Any:
        """Request a completion from Google Gemini API and return the text content."""
        settings = get_settings()
        gemini_key = settings.gemini_api_key
        if not gemini_key:
            raise VoicePipelineError(
                "GEMINI_API_KEY is not configured.",
                details={"stage": "llm"},
            )

        target_model = model or settings.gemini_model or "gemini-2.5-flash"
        headers = {"Authorization": f"Bearer {gemini_key}"}
        body: dict[str, Any] = {
            "model": target_model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
            "stream": stream,
        }
        if response_format is not None:
            body["response_format"] = response_format

        try:
            resp = await self._http.post(
                "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
                json=body,
                headers=headers,
            )
            resp.raise_for_status()
            data = resp.json()
            return data["choices"][0]["message"]["content"]
        except httpx.HTTPStatusError as exc:
            log.error(
                "gemini.llm.failed",
                status=exc.response.status_code,
                snippet=exc.response.text[:200],
            )
            raise VoicePipelineError(
                f"Google Gemini LLM returned HTTP {exc.response.status_code}.",
                details={"stage": "llm", "model": target_model},
            ) from exc
        except (KeyError, IndexError) as exc:
            raise VoicePipelineError(
                "Google Gemini LLM returned an unexpected payload shape.",
                details={"stage": "llm"},
            ) from exc
        except Exception as exc:
            raise VoicePipelineError(
                f"Google Gemini API call failed: {exc}",
                details={"stage": "llm", "model": target_model},
            ) from exc

    async def chat_completion_json(
        self,
        messages: list[dict[str, str]],
        *,
        temperature: float = 0.1,
        max_tokens: int = 1500,
    ) -> dict[str, Any]:
        """Strongly-typed helper that requests JSON from Gemini and parses it."""
        raw = await self.chat_completion(
            messages,
            temperature=temperature,
            max_tokens=max_tokens,
            response_format={"type": "json_object"},
        )
        if not isinstance(raw, str):
            raise VoicePipelineError(
                "chat_completion_json called with streaming enabled.",
                details={"stage": "llm"},
            )
        try:
            return json.loads(raw)
        except json.JSONDecodeError as exc:
            log.warning("gemini.llm.not_json", snippet=raw[:200])
            raise VoicePipelineError(
                "Google Gemini LLM produced invalid JSON output.",
                details={"stage": "llm", "snippet": raw[:300]},
            ) from exc

    # ------------------------------------------------------------------
    # Gemini Multimodal speech-to-text
    # ------------------------------------------------------------------
    @retry(
        reraise=True,
        stop=stop_after_attempt(2),
        wait=wait_random_exponential(multiplier=0.5, max=3),
        retry=retry_if_exception_type((httpx.HTTPError, TimeoutError)),
    )
    async def transcribe_audio(
        self,
        audio_bytes: bytes,
        *,
        filename: str = "audio.webm",
        language: str | None = None,
    ) -> str:
        """Transcribe raw audio bytes using Google Gemini Multimodal API."""
        gemini_key = self._settings.gemini_api_key
        if not gemini_key:
            raise VoicePipelineError(
                "GEMINI_API_KEY is not configured — cannot transcribe audio.",
                details={"stage": "stt"},
            )

        mime_type = "audio/webm"
        if filename.endswith(".wav"):
            mime_type = "audio/wav"
        elif filename.endswith(".mp3"):
            mime_type = "audio/mp3"
        elif filename.endswith(".ogg"):
            mime_type = "audio/ogg"

        b64_audio = base64.b64encode(audio_bytes).decode("utf-8")
        target_model = self._settings.gemini_model or "gemini-2.5-flash"
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={gemini_key}"

        prompt_text = "Transcribe the following audio recording verbatim into text. Return ONLY the transcribed text and nothing else."
        if language:
            prompt_text = f"Transcribe the following audio recording verbatim into {language} text. Return ONLY the transcribed text and nothing else."

        body = {
            "contents": [
                {
                    "parts": [
                        {"text": prompt_text},
                        {
                            "inline_data": {
                                "mime_type": mime_type,
                                "data": b64_audio,
                            }
                        },
                    ]
                }
            ]
        }

        resp = await self._http.post(url, json=body)
        try:
            resp.raise_for_status()
        except httpx.HTTPStatusError as exc:
            log.error(
                "gemini.stt.failed",
                status=exc.response.status_code,
                snippet=exc.response.text[:200],
            )
            raise VoicePipelineError(
                f"Google Gemini Multimodal STT returned HTTP {exc.response.status_code}.",
                details={"stage": "stt"},
            ) from exc

        payload = resp.json()
        try:
            candidates = payload.get("candidates", [])
            parts = candidates[0]["content"]["parts"]
            text = "".join(part.get("text", "") for part in parts).strip()
            return text
        except (KeyError, IndexError, TypeError) as exc:
            raise VoicePipelineError(
                "Google Gemini Multimodal STT returned an unexpected payload shape.",
                details={"stage": "stt"},
            ) from exc


# Shared module-level singleton
_gemini_client: GeminiClient | None = None


async def get_gemini_client() -> GeminiClient:
    """Return the shared :class:`GeminiClient`, creating it on first use."""
    global _gemini_client
    if _gemini_client is None:
        _gemini_client = GeminiClient()
    return _gemini_client


async def close_gemini_client() -> None:
    """Idempotent helper used by the shutdown hook (and tests)."""
    global _gemini_client
    if _gemini_client is not None:
        await _gemini_client.aclose()
        _gemini_client = None


# Backward-compatibility aliases during transition
GroqClient = GeminiClient
get_groq_client = get_gemini_client
close_groq_client = close_gemini_client
