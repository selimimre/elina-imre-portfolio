'use client'

import { useState, useRef } from 'react'
import type { AccentColor } from '@/types/portfolio'

type Screen = 'login' | 'form' | 'success'

const CATEGORIES = [
  'Brand Identity',
  'Print Design',
  'Digital Campaign',
  'Social Media',
  'Other',
]

const ACCENTS: { value: AccentColor; label: string; bg: string }[] = [
  { value: 'coral', label: 'Coral', bg: '#ed6a5a' },
  { value: 'teal', label: 'Teal', bg: '#5ca4a9' },
  { value: 'ash', label: 'Ash', bg: '#9bc1bc' },
  { value: 'chiffon', label: 'Chiffon', bg: '#f4f1bb' },
]

export default function AdminPage() {
  const [screen, setScreen] = useState<Screen>('login')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginBusy, setLoginBusy] = useState(false)

  // Form state
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [brief, setBrief] = useState('')
  const [deliverables, setDeliverables] = useState([''])
  const [accent, setAccent] = useState<AccentColor>('coral')
  const [confidential, setConfidential] = useState(true)
  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [submitBusy, setSubmitBusy] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const fileRef = useRef<HTMLInputElement>(null)

  // ── Auth ──────────────────────────────────────────────────────────────────

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginBusy(true)
    setLoginError('')
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        setScreen('form')
      } else {
        setLoginError('Incorrect password.')
      }
    } catch {
      setLoginError('Connection error. Try again.')
    } finally {
      setLoginBusy(false)
    }
  }

  // ── Images ────────────────────────────────────────────────────────────────

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    const newFiles = Array.from(files)
    const newPreviews = newFiles.map((f) => URL.createObjectURL(f))
    setImages((prev) => [...prev, ...newFiles])
    setPreviews((prev) => [...prev, ...newPreviews])
  }

  const removeImage = (i: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== i))
    setPreviews((prev) => {
      URL.revokeObjectURL(prev[i])
      return prev.filter((_, idx) => idx !== i)
    })
  }

  // ── Deliverables ──────────────────────────────────────────────────────────

  const setDeliverable = (i: number, val: string) =>
    setDeliverables((prev) => prev.map((d, idx) => (idx === i ? val : d)))

  const addDeliverable = () => setDeliverables((prev) => [...prev, ''])

  const removeDeliverable = (i: number) =>
    setDeliverables((prev) => prev.filter((_, idx) => idx !== i))

  // ── Submit ────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitBusy(true)
    setSubmitError('')

    const fd = new FormData()
    fd.append('title', title)
    fd.append('category', category)
    fd.append('brief', brief)
    fd.append('accent', accent)
    fd.append('confidential', String(confidential))
    deliverables.filter(Boolean).forEach((d) => fd.append('deliverables', d))
    images.forEach((img) => fd.append('images', img))

    try {
      const res = await fetch('/api/admin/submit', { method: 'POST', body: fd })
      if (res.ok) {
        setScreen('success')
      } else {
        const { error } = await res.json()
        setSubmitError(error ?? 'Something went wrong.')
      }
    } catch {
      setSubmitError('Connection error. Try again.')
    } finally {
      setSubmitBusy(false)
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  const inputCls =
    'w-full bg-white border border-ash/40 text-ink rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-coral transition-colors'

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-start py-16 px-4">
      {/* Header */}
      <div className="mb-10 text-center">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-2">
          Portfolio Admin
        </p>
        <h1 className="font-display text-4xl font-bold text-linen">Elina Imre</h1>
      </div>

      {/* ── Login ── */}
      {screen === 'login' && (
        <div className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-xl">
          <h2 className="font-display text-2xl font-semibold text-ink mb-1">Sign in</h2>
          <p className="font-sans text-sm text-ink/50 mb-6">Enter your admin password to continue.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputCls}
              autoFocus
              required
            />
            {loginError && <p className="text-xs text-coral">{loginError}</p>}
            <button
              type="submit"
              disabled={loginBusy}
              className="w-full bg-coral text-white font-sans font-semibold text-sm py-3 rounded-lg hover:bg-[#d4503f] transition-colors disabled:opacity-60"
            >
              {loginBusy ? 'Checking…' : 'Sign in'}
            </button>
          </form>
        </div>
      )}

      {/* ── Project form ── */}
      {screen === 'form' && (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-white rounded-2xl p-8 shadow-xl space-y-6"
        >
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink mb-1">Add a project</h2>
            <p className="font-sans text-sm text-ink/50">
              Fill in the details below. The site will update automatically in ~1 minute after submission.
            </p>
          </div>

          {/* Title */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-2">
              Project title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Multi-Brand Identity System"
              required
              className={inputCls}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-2">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Brief */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-2">
              Project brief *
            </label>
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe the project — the client's challenge, what you did, and why it worked. This is your case study copy."
              required
              rows={5}
              className={`${inputCls} resize-none`}
            />
          </div>

          {/* Deliverables */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-2">
              Deliverables
            </label>
            <div className="space-y-2">
              {deliverables.map((d, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={d}
                    onChange={(e) => setDeliverable(i, e.target.value)}
                    placeholder={`e.g. Brand guidelines`}
                    className={inputCls}
                  />
                  {deliverables.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDeliverable(i)}
                      className="text-ink/30 hover:text-coral px-2 text-xl leading-none"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addDeliverable}
                className="font-sans text-xs text-coral hover:underline"
              >
                + Add deliverable
              </button>
            </div>
          </div>

          {/* Accent color */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-3">
              Card accent colour
            </label>
            <div className="flex gap-3">
              {ACCENTS.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => setAccent(a.value)}
                  className={`w-10 h-10 rounded-full border-4 transition-all ${
                    accent === a.value ? 'border-ink scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: a.bg }}
                  title={a.label}
                />
              ))}
            </div>
          </div>

          {/* Confidential toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setConfidential((v) => !v)}
              className={`w-12 h-6 rounded-full transition-colors ${
                confidential ? 'bg-coral' : 'bg-ink/20'
              } relative`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${
                  confidential ? 'left-7' : 'left-1'
                }`}
              />
            </button>
            <span className="font-sans text-sm text-ink">
              Confidential client{' '}
              <span className="text-ink/40">(shows the NDA lock badge)</span>
            </span>
          </div>

          {/* Images */}
          <div>
            <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-ink/40 mb-2">
              Images
            </label>
            <p className="font-sans text-xs text-ink/40 mb-3">
              Max ~3 MB per image. Resize/export from Figma or Photoshop before uploading.
            </p>

            {/* Previews */}
            {previews.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-3">
                {previews.map((src, i) => (
                  <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-ash/30">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-5 h-5 bg-ink/70 text-white rounded-full text-xs flex items-center justify-center hover:bg-coral"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full border-2 border-dashed border-ash/40 rounded-lg py-8 text-ink/40 hover:border-coral hover:text-coral transition-colors font-sans text-sm"
            >
              Click to select images
            </button>
          </div>

          {submitError && (
            <p className="font-sans text-xs text-coral">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={submitBusy}
            className="w-full bg-coral text-white font-sans font-semibold text-sm py-3.5 rounded-lg hover:bg-[#d4503f] transition-colors disabled:opacity-60"
          >
            {submitBusy ? 'Committing to GitHub…' : 'Publish project'}
          </button>
        </form>
      )}

      {/* ── Success ── */}
      {screen === 'success' && (
        <div className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-xl text-center">
          <div className="w-14 h-14 rounded-full bg-coral/15 flex items-center justify-center mx-auto mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12l5 5 9-9" stroke="#ed6a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-2">Project published!</h2>
          <p className="font-sans text-sm text-ink/60 mb-6">
            The project has been committed to GitHub. Vercel will redeploy the site automatically — it will be live within about a minute.
          </p>
          <button
            onClick={() => {
              setScreen('form')
              setTitle('')
              setBrief('')
              setDeliverables([''])
              setImages([])
              setPreviews([])
              setSubmitError('')
            }}
            className="font-sans text-sm text-coral hover:underline"
          >
            Add another project
          </button>
        </div>
      )}
    </div>
  )
}
