'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { safeCalendly } from '@/lib/booking'

// Google Apps Script web app that appends each lead to the
// "Transparent Stories - 1% Club Leads (India)" Google Sheet.
const LEADS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw1c_9Yc_tDd0ofCS9aCDkAyO3IHhKh0ywFWzmH16uoKLLf0twxsxxMiVn-kxiDSv15zw/exec'

const CURRENCIES = ['INR', 'USD', 'GBP', 'EUR', 'AED']
const SYMBOL: Record<string, string> = { INR: '₹', USD: '$', GBP: '£', EUR: '€', AED: 'AED ' }

const INR_REVENUE = ['Pre-revenue', 'Under ₹5 lakh', '₹5–10 lakh', '₹10–25 lakh', '₹25–50 lakh', '₹50 lakh – ₹1 crore', '₹1–5 crore', '₹5 crore+']
const INR_SPEND = ['Not running ads yet', 'Under ₹50,000', '₹50,000 – ₹1 lakh', '₹1–3 lakh', '₹3–5 lakh', '₹5–10 lakh', '₹10 lakh+']
const intlRevenue = (s: string) => ['Pre-revenue', `Under ${s}10K`, `${s}10K–30K`, `${s}30K–50K`, `${s}50K–100K`, `${s}100K–500K`, `${s}500K+`]
const intlSpend = (s: string) => ['Not running ads yet', `Under ${s}2K`, `${s}2K–5K`, `${s}5K–10K`, `${s}10K–25K`, `${s}25K–50K`, `${s}50K+`]

const COUNTRY_CODES = [
  ['+91', 'India (+91)'], ['+1', 'USA / Canada (+1)'], ['+44', 'UK (+44)'], ['+971', 'UAE (+971)'],
  ['+61', 'Australia (+61)'], ['+65', 'Singapore (+65)'], ['+49', 'Germany (+49)'], ['Other', 'Other'],
]
const ROLES = ['Founder / Co-founder', 'CEO / Director', 'Marketing Head / CMO', 'Performance Marketing', 'Content / Social Media', 'E-commerce / Marketplace Manager', 'Other']
const PLATFORMS = ['Meta (Facebook & Instagram)', 'Google / YouTube', 'Amazon', 'Flipkart / Myntra / Nykaa', 'Quick commerce', 'LinkedIn', 'Not running ads yet']
const GOALS = ['Scale revenue profitably', 'Improve ROAS / lower CAC', 'Launch a new product or brand', 'Better content & creatives', 'Increase website conversion rate', 'Grow on marketplaces', 'Expand internationally']
const ACCESS = ['Yes – happy to share ad account & analytics access', 'Yes – after the first call', 'No – not right now']

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
const UTM_STORE = 'ts_utm'
// Revenue bands at or above roughly Rs 5 lakh a month count as a qualified 1% Club lead.
const isQualified = (rev: string) => !!rev && !['Pre-revenue', 'Under ₹5 lakh'].includes(rev) && !rev.startsWith('Under ')

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition focus:border-[#1D4ED8] focus:ring-4 focus:ring-[#1D4ED8]/15'
const label = 'mb-1.5 block text-sm font-semibold text-slate-800'

function Field({ title, children, hint }: { title: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className={label}>{title}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}
    </label>
  )
}

export default function BookForm() {
  const params = useSearchParams()
  const calendly = safeCalendly(params.get('next'))

  const [revCur, setRevCur] = useState('INR')
  const [adCur, setAdCur] = useState('INR')
  const [platforms, setPlatforms] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')

  const revenueOptions = useMemo(() => (revCur === 'INR' ? INR_REVENUE : intlRevenue(SYMBOL[revCur])), [revCur])
  const spendOptions = useMemo(() => (adCur === 'INR' ? INR_SPEND : intlSpend(SYMBOL[adCur])), [adCur])

  // Keep the ad's UTM tags for this visit, even if the visitor clicks around before applying.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      if (UTM_KEYS.some((k) => q.get(k)) || q.get('fbclid')) {
        const v: Record<string, string> = { landingUrl: window.location.href }
        UTM_KEYS.forEach((k) => (v[k] = q.get(k) || ''))
        if (q.get('fbclid')) v.fbclid = q.get('fbclid') || ''
        sessionStorage.setItem(UTM_STORE, JSON.stringify(v))
      }
    } catch {}
  }, [])

  function togglePlatform(p: string) {
    setPlatforms((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (platforms.length === 0) {
      setError('Please pick at least one ad platform (or "Not running ads yet").')
      return
    }
    const fd = new FormData(e.currentTarget)
    const data: Record<string, string> = {}
    fd.forEach((v, k) => (data[k] = String(v).trim()))
    data.adPlatform = platforms.join(', ')
    data.revenueCurrency = revCur
    data.adCurrency = adCur
    data.source = window.location.href
    data.page = window.location.pathname
    let utm: Record<string, string> = {}
    try {
      utm = JSON.parse(sessionStorage.getItem(UTM_STORE) || '{}')
    } catch {}
    data.utmSource = utm.utm_source || ''
    data.utmMedium = utm.utm_medium || ''
    data.utmCampaign = utm.utm_campaign || ''
    data.utmContent = utm.utm_content || ''
    data.utmTerm = utm.utm_term || ''
    data.landingUrl = utm.landingUrl || window.location.href
    const qualified = isQualified(data.monthlyRevenue)
    data.qualified = qualified ? 'Yes' : 'No'
    data.market = data.countryCode === '+91' ? 'India' : 'International'
    // For the Conversions API: browser IDs Meta uses to match this lead to the ad click.
    const cookie = (n: string) => document.cookie.split('; ').find((c) => c.startsWith(n + '='))?.split('=')[1] || ''
    data.fbp = cookie('_fbp')
    data.fbc = cookie('_fbc') || (utm.fbclid ? `fb.1.${Date.now()}.${utm.fbclid}` : '')
    data.userAgent = navigator.userAgent
    const eventId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    data.eventId = eventId

    setStatus('sending')
    try {
      await fetch(LEADS_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
      })
    } catch {
      // Still send them to the calendar; the team can follow up from the booking.
    }
    try {
      const w = window as unknown as { fbq?: (...a: unknown[]) => void }
      w.fbq?.('track', 'Lead', { content_name: '1% Club application', value: qualified ? 1 : 0, currency: 'INR' }, { eventID: eventId })
      if (qualified) {
        // Optimise toward this once it has 20–30 a week: brands at Rs 5 lakh+/month.
        w.fbq?.('trackCustom', 'QualifiedLead', { revenue_band: data.monthlyRevenue, market: data.market }, { eventID: `${eventId}-q` })
      }
    } catch {}

    setStatus('done')
    const url = new URL(calendly)
    if (data.name) url.searchParams.set('name', data.name)
    if (data.email) url.searchParams.set('email', data.email)
    // Pre-fill Calendly's own questions so people don't type them twice:
    // a1 = WhatsApp number, a2 = project details.
    if (data.phone) url.searchParams.set('a1', `${data.countryCode || ''} ${data.phone}`.trim())
    const details = [data.brand && `${data.brand} (${data.url || ''})`, data.monthlyRevenue && `Revenue: ${data.monthlyRevenue}`, data.adSpend && `Ad spend: ${data.adSpend}`, data.challenges].filter(Boolean).join(' | ')
    if (details) url.searchParams.set('a2', details.slice(0, 900))
    setTimeout(() => {
      window.location.href = url.toString()
    }, 1200)
  }

  if (status === 'done') {
    return (
      <div className="mt-10 rounded-xl bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#059669] text-2xl font-bold text-white">✓</div>
        <h2 className="mt-3 text-2xl font-bold text-slate-900">Application received. Now choose your time.</h2>
        <p className="mt-2 text-zinc-600">Taking you to the calendar…</p>
        <a href={calendly} className="mt-5 inline-block font-semibold text-[#1D4ED8] underline">
          Open the calendar
        </a>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-10 space-y-8 rounded-xl bg-white p-6 text-left shadow-2xl md:p-10"
    >
      {/* honeypot */}
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset className="space-y-5">
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">About you</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field title="Your name *">
            <input name="name" required className={input} placeholder="Full name" autoComplete="name" />
          </Field>
          <Field title="Email *">
            <input name="email" type="email" required className={input} placeholder="you@brand.com" autoComplete="email" />
          </Field>
          <Field title="Country code *">
            <select name="countryCode" required className={input} defaultValue="+91">
              {COUNTRY_CODES.map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </Field>
          <Field title="Contact number (WhatsApp) *">
            <input name="phone" type="tel" required className={input} placeholder="98765 43210" autoComplete="tel-national" pattern="[0-9 ()\-]{6,20}" />
          </Field>
          <Field title="Your role *">
            <select name="role" required className={input} defaultValue="">
              <option value="" disabled>Select your role</option>
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">About your brand</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field title="Brand name *">
            <input name="brand" required className={input} placeholder="Brand name" />
          </Field>
          <Field title="Website or Instagram URL *">
            <input name="url" required className={input} placeholder="brand.com or instagram.com/brand" />
          </Field>
          <Field title="Revenue currency *">
            <select className={input} value={revCur} onChange={(e) => setRevCur(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field title="Monthly revenue *">
            <select name="monthlyRevenue" required className={input} defaultValue="" key={revCur}>
              <option value="" disabled>Select a range</option>
              {revenueOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field title="Ad currency *">
            <select className={input} value={adCur} onChange={(e) => setAdCur(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field title="Monthly ad spend *">
            <select name="adSpend" required className={input} defaultValue="" key={adCur}>
              <option value="" disabled>Select a range</option>
              {spendOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>

        <div>
          <span className={label}>Ad platforms you use * <span className="font-normal text-zinc-500">(pick all that apply)</span></span>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((p) => {
              const on = platforms.includes(p)
              return (
                <button
                  type="button"
                  key={p}
                  onClick={() => togglePlatform(p)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    on ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8]'
                  }`}
                >
                  {on ? '✓ ' : ''}{p}
                </button>
              )
            })}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">Your goals</legend>
        <Field title="Main goal for the next 90 days *">
          <select name="goal" required className={input} defaultValue="">
            <option value="" disabled>Select your main goal</option>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field title="Biggest marketing challenge right now *">
          <textarea name="challenges" required rows={3} className={input} placeholder="e.g. ROAS dropped after scaling, creatives fatigue fast, low website conversion…" />
        </Field>
        <Field title="Why should your brand be in the Transparent 1% Club? *" hint="What makes your brand worth scaling? Where do you want it to be in 12 months?">
          <textarea name="whyClub" required rows={3} className={input} placeholder="Tell us in a few lines" />
        </Field>
        <Field title="Willing to give ad account & analytics access for an audit? *">
          <select name="access" required className={input} defaultValue="">
            <option value="" disabled>Select an option</option>
            {ACCESS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </Field>
      </fieldset>

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-lg bg-[#059669] px-8 py-4 text-base font-bold uppercase tracking-wider text-white transition hover:brightness-110 disabled:opacity-70 md:text-lg"
      >
        {status === 'sending' ? 'Saving…' : 'Continue: choose your call time →'}
      </button>
      <p className="text-center text-xs text-slate-500">Your details are only used by the Transparent Stories team to prepare for your call.</p>
    </form>
  )
}
