'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Clock3, Loader2, Play, Sparkles, Video, X } from 'lucide-react'

type Props = { open: boolean; onOpenChange: (open: boolean) => void }
type Mode = 'video_walkthrough' | 'live_interactive'
type Status = 'idle' | 'loading' | 'active' | 'ended' | 'error'

export function DemoDialog({ open, onOpenChange }: Props) {
  const [tab, setTab] = useState<Mode>('video_walkthrough')
  const [status, setStatus] = useState<Status>('idle')
  const [seconds, setSeconds] = useState(60)
  const [url, setUrl] = useState('')
  const conversationId = useRef('')
  const started = useRef(false)

  const endConversation = async () => {
    if (!conversationId.current) return
    const id = conversationId.current
    conversationId.current = ''
    try { await fetch('/api/demo-conversation/end', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ conversation_id: id }) }) } catch { /* cleanup is best effort */ }
  }

  useEffect(() => {
    if (!open || tab !== 'live_interactive' || started.current) return
    started.current = true
    setStatus('loading')
    try {
      if (sessionStorage.getItem('interview-demo-started') === 'true') { setStatus('error'); return }
      sessionStorage.setItem('interview-demo-started', 'true')
    } catch { /* continue if storage is unavailable */ }
    fetch('/api/demo-conversation', { method: 'POST' })
      .then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Unavailable'); return data })
      .then((data) => { conversationId.current = data.conversation_id; setUrl(data.conversation_url); setSeconds(60); setStatus('active') })
      .catch(() => setStatus('error'))
  }, [open, tab])

  useEffect(() => {
    if (!open || status !== 'active' || tab !== 'live_interactive') return
    if (seconds <= 0) { void endConversation(); setStatus('ended'); return }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [open, status, seconds, tab])

  const close = async () => { await endConversation(); onOpenChange(false); setStatus('idle'); setUrl(''); started.current = false }
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <div className="relative flex h-[min(780px,calc(100vh-2rem))] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl">
        <div className="flex flex-wrap items-center justify-between border-b border-border px-6 py-4 bg-card/90">
          <div>
            <h2 id="demo-title" className="font-serif text-2xl font-semibold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" /> IntervAI Experience Preview
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">Explore how Google Gemini API & Tavus CVI power live mock interviews</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full bg-muted p-1 border border-border/60">
              <button
                type="button"
                onClick={() => setTab('video_walkthrough')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  tab === 'video_walkthrough' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Video className="h-3.5 w-3.5" /> Full AI Flow Video
              </button>
              <button
                type="button"
                onClick={() => setTab('live_interactive')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  tab === 'live_interactive' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Play className="h-3.5 w-3.5" /> 60s Live Room
              </button>
            </div>
            <button type="button" onClick={close} aria-label="Close demo" className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
          {tab === 'video_walkthrough' && (
            <video
              src="/Video.mp4"
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
              poster="/intervai-logo.png"
            />
          )}

          {tab === 'live_interactive' && (
            <>
              {status === 'active' && url && <iframe title="Tavus live interview demo" src={url} allow="camera; microphone; autoplay; fullscreen" className="h-full w-full border-0" />}
              {status === 'loading' && <div className="text-center text-white"><Loader2 className="mx-auto h-8 w-8 animate-spin text-accent" /><p className="mt-4 font-medium">Preparing your AI interviewer…</p><p className="mt-1 text-sm text-gray-400">Powered by Google Gemini API & Tavus CVI</p></div>}
              {(status === 'error' || status === 'idle') && (
                <div className="max-w-md px-6 text-center text-white">
                  <p className="font-serif text-2xl font-medium">Full AI Workflow Video Available</p>
                  <p className="mt-3 text-sm leading-6 text-gray-300">
                    Switch to the <strong>Full AI Flow Video</strong> tab above to watch the complete end-to-end demo recording, or start your real session below!
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button type="button" onClick={() => setTab('video_walkthrough')} className="rounded-full border border-gray-600 bg-gray-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700">
                      Watch Video Walkthrough
                    </button>
                    <Link href="/onboarding" onClick={close} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                      Start Practice Session
                    </Link>
                  </div>
                </div>
              )}
              {status === 'ended' && (
                <div className="max-w-sm px-6 text-center text-white">
                  <Clock3 className="mx-auto h-8 w-8 text-accent" />
                  <p className="mt-4 font-serif text-2xl">That’s a taste of IntervAI!</p>
                  <p className="mt-3 text-sm leading-6 text-gray-300">Start your real interview to experience personalized Google Gemini feedback built around your target role.</p>
                  <Link href="/onboarding" onClick={close} className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                    Start Your Full Interview
                  </Link>
                </div>
              )}
              {status === 'active' && <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-primary/90 px-3 py-2 text-xs font-medium text-primary-foreground shadow-lg"><Clock3 className="h-3.5 w-3.5 text-accent" /> {`00:${String(seconds).padStart(2, '0')}`} remaining</div>}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-6 py-3 text-xs text-muted-foreground bg-card">
          <span className="flex items-center gap-1 font-semibold text-foreground"><Sparkles className="h-3.5 w-3.5 text-accent" /> IntervAI — Google Gemini API Hackathon Submission</span>
          <span>{tab === 'live_interactive' ? 'Microphone & camera permissions requested' : 'Interactive video player demonstration'}</span>
        </div>
      </div>
    </div>
  )
}
