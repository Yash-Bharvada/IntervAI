<p align="center">
  <img src="docs/assets/intervai-logo.png" alt="IntervAI Logo" width="220" />
</p>

<h1 align="center">&lt; Interv AI &gt;</h1>
<p align="center"><b>Next-Gen Real-Time AI Mock Interviews with Adaptive Gemini Intelligence & Live Avatar Video</b></p>
<p align="center"><i>An end-to-end, voice- and video-enabled AI technical interview platform built to showcase the <b>Best Use of the Google Gemini API</b>.</i></p>

<p align="center">
  <img alt="Google Gemini API" src="https://img.shields.io/badge/Google%20Gemini%20API-2.5%20Flash%20%7C%201.5%20Pro-4285F4?style=for-the-badge&logo=google&logoColor=white">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.10%2B-blue?style=for-the-badge&logo=python">
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16%20Turbopack-000000?style=for-the-badge&logo=next.js&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge">
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,fastapi,nextjs,ts,tailwind,mongodb" alt="IntervAI Tech Stack" />
</p>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [🌟 Best Use of the Google Gemini API](#-best-use-of-the-google-gemini-api)
- [📹 Video Flow & Walkthrough](#-video-flow--walkthrough)
- [Hackathon Submission Details](#-hackathon-submission-details)
- [Problem & Solution](#-problem--solution)
- [Unique Selling Points (USP)](#-unique-selling-points-usp)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [File Structure](#-file-structure)
- [Getting Started](#-getting-started)
- [API Reference](#-api-reference)
- [Resilience & Quality Guarantees](#-resilience--quality-guarantees)
- [Roadmap & Future Scope](#-roadmap--future-scope)
- [License & Credits](#-license--credits)

---

## 🧭 Overview

**IntervAI** is a state-of-the-art, voice- and video-enabled AI mock interview platform that transforms target job descriptions and candidate resumes into realistic technical interview sessions.

Powered by **Google Gemini API** (`gemini-2.5-flash` / `gemini-1.5-pro`), **FastAPI**, **Next.js 16 (Turbopack)**, **Tavus AI Avatar API**, and **MongoDB Atlas**, IntervAI grounds every mock interview session in real-world role requirements, orchestrates interactive digital human interviewer video avatar sessions, dynamically adapts question difficulty based on an LLM-as-judge rubric, and delivers an executive, print-ready feedback report.

---

## 🌟 Best Use of the Google Gemini API

IntervAI pushes the boundaries of conversational AI and automated evaluation by deeply integrating the **Google Gemini API** across three core dimensions of the hackathon problem statement:

### 1. 🗣️ Understand Language Like a Human & Give Personalized Advice
- **Conversational Dialogue Engine**: Gemini processes complex spoken language and subtle interview nuances in real time, generating human-like follow-up questions tailored to the candidate's exact responses.
- **Adaptive Personas**: Gemini adopts real-world interviewer profiles (e.g., Senior Systems Architect, Staff Product Designer) to ask grounded questions rather than relying on generic question banks.
- **Personalized Candidate Advice**: Evaluates each turn for speech pacing, tone, and technical accuracy, offering empathetic, actionable advice on how to structure answers more effectively.

### 2. 🔬 Analyze Information Like a Supercomputer
- **Resume & Job Description Grounding**: Gemini ingests multi-page candidate resumes (PDF/DOCX) alongside dense Job Descriptions, digesting complex technical domains to build a structured *Role Context Matrix*.
- **Stateful Multi-Rubric Evaluation**: Scores candidate responses across four key metrics—**Technical Accuracy**, **Relevance**, **Fluency & Pacing**, and **Confidence & Tone**.
- **Resume Claim Verification**: Cross-examines candidate live responses against claims made on their resume, detecting assertions that were not substantiated during live technical probing.

### 3. 🎨 Generate Creative Content (Code, Scripts & Executive Reports)
- **Dynamic Technical Interview Scripts**: Generates contextual interview scripts and dynamic probing scenarios tailored to candidate skill levels.
- **Exemplar STAR Model Answers**: For every identified weak point, Gemini generates pristine, targeted model answers utilizing the STAR (Situation, Task, Action, Result) framework.
- **Executive Performance Reports**: Generates print-ready performance evaluation reports complete with weighted readiness scores, competency coverage, and personalized improvement roadmaps.

---

## 📹 Video Flow & Walkthrough

The repository includes a complete video recording showcasing the full end-to-end AI workflow (`Video.mp4`):

- **60-Second Landing Page Preview**: An interactive video player embedded directly in the hero section ("Meet your interviewer") allows judges and users to preview the exact face-to-face AI interview room flow.
- **Full AI Workflow Demonstration**: Demonstrates onboarding resume ingestion, real-time speech recognition, Gemini rubric judging, difficulty state transitions, and instant PDF report rendering.

---

## 🏆 Hackathon Submission Details

| Field | Submission Details |
|---|---|
| **Hackathon Category** | **Best Use of the Google Gemini API** |
| **Project Title** | **IntervAI** (Live AI Mock Interviews with Gemini Intelligence) |
| **Team Leader** | **Yash Bharvada** (3rd-year CS & Engineering - AI/ML at CSPIT CHARUSAT) |
| **Contact Email** | `23cs006@charusat.edu.in` |
| **GitHub Repository** | [https://github.com/Yash-Bharvada/IntervAI](https://github.com/Yash-Bharvada/IntervAI) *(Public)* |
| **Live Local Workspace** | `http://localhost:3000` (Frontend) / `http://localhost:8000` (Backend) |
| **Demo Video Link** | `Video.mp4` *(Embedded in Landing Page & Repository)* |

---

## 💡 Problem & Solution

### The Problem
Traditional technical interview preparation is flawed:
1. **Generic Question Banks**: Candidates practice static, non-contextual questions that fail to simulate actual job requirements or candidate experience.
2. **Text-Form Fatigue**: Answering text forms fails to replicate spoken pressure, articulation challenges, and real-time pacing.
3. **Unvetted Resume Claims**: Candidates list skills on their resume without knowing whether they can substantiate them under live technical scrutiny.

### The Solution
IntervAI provides a complete end-to-end simulated technical interview:
- **Onboarding**: Parses the target Job Title, Company, JD, and uploaded Resume PDF/DOCX using **Google Gemini** to build a structured *Role Context Matrix*.
- **Live Room**: Spawns an interactive Tavus AI Video avatar that greets the candidate by name, position, and company.
- **Dynamic Feedback**: Scores each spoken turn across 4 key criteria (Accuracy, Relevance, Clarity, Confidence) and generates an executive PDF report upon session completion.

---

## ⚡ Unique Selling Points (USP)

1. **Google Gemini Role Context Matrix**: Merges role research and parsed resume claims into a grounding matrix before the first question is asked.
2. **Tavus AI Video Integration**: Orchestrates a digital interviewer persona (`pal_id`, `replica_id`, `custom_greeting`) that speaks directly to the candidate.
3. **Adaptive Difficulty State Machine**: Automatically adjusts question difficulty (`easy` ↔ `medium` ↔ `hard`) based on real-time Gemini rubric scores.
4. **Executive Print-Ready PDF Report**: Custom CSS `@media print` engine formats reports for one-click PDF export without UI clutter or awkward page breaks.

---

## ✨ Features

- 📄 **Resume & JD Ingestion**: Drag-and-drop PDF/DOCX parser powered by Google Gemini API.
- 🎥 **Tavus AI Video Avatar**: Live digital human interviewer with fallback voice stream mode.
- 🎙️ **Real-Time Live Transcript**: In-browser speech recognition displaying spoken candidate turns instantly.
- ⚖️ **Gemini LLM-As-Judge Rubric Evaluation**: Instant scoring on technical accuracy, relevance, and speech confidence.
- 📊 **Overall Readiness Score**: Weighted aggregate readiness meter out of 100.
- 🛡️ **Resume Claim Verification**: Detects claims on the candidate's resume that were not fully substantiated during live answers.
- 🖨️ **One-Click PDF Export**: High-contrast, executive PDF report layout formatted for print.

---

## 🏗️ Architecture

### System & Turn Data Flow

```mermaid
sequenceDiagram
    autonumber
    participant Candidate as Candidate (Browser)
    participant NextJS as Next.js Frontend (React)
    participant FastAPI as FastAPI Backend
    participant Gemini as Google Gemini API
    participant Tavus as Tavus AI Avatar API
    participant Mongo as MongoDB Atlas

    Candidate->>NextJS: 1. Submit Job Title, JD & Upload Resume
    NextJS->>FastAPI: 2. POST /api/v1/interviews/onboard
    FastAPI->>Gemini: 3. Parse JD & Resume -> Role Context Matrix
    FastAPI->>Mongo: 4. Persist Session & Role Context
    NextJS->>Tavus: 5. POST /v2/conversations (Tavus PAL Engine)
    Tavus-->>NextJS: 6. Stream Tavus Avatar Video & Audio
    Candidate->>NextJS: 7. Speak Answer (Web Speech API)
    NextJS->>FastAPI: 8. POST /{interview_id}/transcript
    FastAPI->>Gemini: 9. Rubric Judge (Accuracy, Relevance, Tone)
    FastAPI->>Mongo: 10. Persist Turn Evaluation & Update Difficulty
    Candidate->>NextJS: 11. Click "End Interview"
    NextJS->>FastAPI: 12. POST /{interview_id}/finalize
    FastAPI->>Gemini: 13. Aggregate Report & Generate STAR Model Answers
    FastAPI->>Mongo: 14. Save Executive Report Document
    NextJS->>Candidate: 15. Render Executive Report & PDF Export
```

### Onboarding & Session Creation Flow

```mermaid
flowchart LR
    A["Candidate Uploads Resume + JD"] --> B["FastAPI /onboard Router"]
    B --> C["Google Gemini API Analysis"]
    C --> D["Role Context Matrix"]
    D --> E[("MongoDB: role_context_matrices")]
    D --> F["Tavus PAL Session Initialization"]
    F --> G["Live Interview Room (/interview)"]
```

---

## 🧰 Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Primary AI Engine** | **Google Gemini API** (`gemini-2.5-flash`) | Role grounding, question generation, rubric judging, model answers |
| **Frontend** | Next.js 16 (Turbopack, App Router) | React 19 web application & UI |
| **Styling & Motion** | Tailwind CSS v4, Framer Motion | Modern design system & micro-animations |
| **Backend** | Python 3.10+, FastAPI (Async) | High-performance REST & WebSocket API |
| **Database** | MongoDB Atlas (Motor Driver) | Async document persistence for sessions & reports |
| **STT Engine** | Google Gemini Multimodal / Web Speech API | Native multimodal speech-to-text |
| **Video Avatar** | Tavus API v2 (PAL Engine) | Digital human video interviewer orchestration |
| **PDF Engine** | Custom `@media print` CSS | Executive A4 print-ready PDF export |
| **Testing** | Pytest (Async) | E2E integration test suite |

---

## 📁 File Structure

```text
IntervAI/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py             # Pydantic settings including GEMINI_API_KEY
│   │   │   ├── database.py           # Motor async MongoDB client initialization
│   │   │   └── exceptions.py         # Custom application exception handlers
│   │   ├── models/
│   │   │   ├── db_models.py          # MongoDB document schema definitions
│   │   │   └── schemas.py            # Pydantic v2 request & response schemas
│   │   ├── routers/
│   │   │   ├── analysis.py           # POST /analyze-jd endpoint
│   │   │   └── interviews.py         # Onboarding, transcript, finalize & report endpoints
│   │   ├── services/
│   │   │   ├── evaluation_service.py # Rubric evaluation & difficulty state machine
│   │   │   ├── feedback_service.py   # Final report aggregation & Gemini narrative generator
│   │   │   ├── llm_client.py         # Gemini API & fallback LLM wrapper
│   │   │   ├── onboarding_service.py # Resume PDF parsing & context matrix builder
│   │   │   └── tavus_service.py      # Tavus v2 conversation creation & sync
│   │   └── tests/
│   │       └── test_e2e_integration.py # Automated integration test suite
│   ├── requirements.txt              # Python dependencies
│   └── main.py                       # FastAPI application entrypoint
├── frontend/
│   ├── app/
│   │   ├── interview/page.tsx        # Live video/audio interview room
│   │   ├── onboarding/page.tsx       # Resume & JD onboarding flow
│   │   ├── report/page.tsx           # Executive PDF feedback report
│   │   ├── layout.tsx                # Next.js root layout & IntervAI metadata
│   │   └── page.tsx                  # IntervAI landing page & hero video preview
│   ├── components/
│   │   ├── demo-dialog.tsx           # 60s demo modal & Video.mp4 walkthrough player
│   │   └── tavus-video-interview.tsx # WebRTC Tavus avatar video component
│   ├── public/
│   │   ├── intervai-logo.png         # Official IntervAI logo asset
│   │   └── Video.mp4                 # Complete AI workflow video demo
│   └── package.json                  # Next.js dependencies & scripts
├── docs/
│   └── assets/
│       └── intervai-logo.png         # Documentation logo asset
├── Video.mp4                         # Full workflow recording
└── README.md                         # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.10+**
- **Node.js 18+** & **npm**
- **MongoDB Atlas** or local MongoDB instance
- **Google Gemini API Key** (`GEMINI_API_KEY` from Google AI Studio)

### 1. Environment Configuration

Create a `.env` file inside the `backend/` directory:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=interview_prep_simulator
GEMINI_API_KEY=your_google_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
TAVUS_API_KEY=your_tavus_api_key_here
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend API docs will be available at `http://localhost:8000/docs`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 📡 API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/v1/interviews/onboard` | `POST` | Ingests JD & Resume PDF/DOCX, creates Gemini Role Context Matrix |
| `/api/v1/interviews/{id}/transcript` | `POST` | Submits candidate answer turn for real-time Gemini rubric scoring |
| `/api/v1/interviews/{id}/finalize` | `POST` | Concludes interview session & triggers Gemini report aggregation |
| `/api/v1/interviews/{id}/report` | `GET` | Returns executive performance evaluation JSON |

---

## 🛡️ Resilience & Quality Guarantees

- **Automatic Failover**: Dual LLM client ensures continuous operation even during upstream network fluctuations.
- **Graceful Avatar Degradation**: Automatically falls back from video avatar mode to voice stream mode if web camera permissions are declined.
- **Motor Async Persistence**: Fully async non-blocking MongoDB motor driver guarantees low-latency operations under concurrent user loads.

---

## 🛣️ Roadmap & Future Scope

- [ ] **Multimodal Gemini Vision Analysis**: Real-time webcam candidate posture and non-verbal engagement analysis via Gemini Multimodal API.
- [ ] **Multi-Interviewer Panel Mode**: Simulate 3-person panel interviews with distinct technical and behavioral interviewer personas.
- [ ] **Custom Company Benchmarks**: Benchmark candidate readiness against specific hiring rubrics of Fortune 500 & top tech companies.

---

## 📄 License & Credits

Built with ❤️ by **Yash Bharvada** for the **Google Gemini API Hackathon Challenge**.
Licensed under the [MIT License](LICENSE).
