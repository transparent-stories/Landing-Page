import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { getPage } from '@/lib/getPage'
import ClientLogosSection from '../components/section/ClientLogosSection'
import PerformanceCreativeSection from '../components/section/PerformanceCreativeSection'
import PlaylistSection from '../components/section/PlaylistSection'
import TeamSection from '../components/section/TeamSection'
import BookForm from '../book/BookForm'

export const metadata: Metadata = {
  title: 'The Transparent 1% Club | For D2C Brands Doing ₹5 Lakh+ a Month',
  description:
    'A growth partnership for D2C brands doing ₹5 lakh+ a month. Performance marketing, creative and CRO on an 8% revenue model. Apply and book your strategy call.',
  alternates: { canonical: '/1-percent-club' },
  openGraph: {
    title: 'The Transparent 1% Club for D2C brands',
    description: 'We grow when you grow. 8% revenue model for D2C brands doing ₹5 lakh+ a month.',
    url: '/1-percent-club',
    images: ['/og-image.jpg'],
  },
}

const NAVY = '#0A1A2F'
const BLUE = '#1D4ED8'
const GREEN = '#059669'
const LINE = '#D6DEE8'

function Cta({ text = 'Apply to the 1% Club', className = '' }: { text?: string; className?: string }) {
  return (
    <a
      href="#apply"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:brightness-110 md:text-base ${className}`}
      style={{ background: GREEN }}
    >
      {text} <span aria-hidden>→</span>
    </a>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]"
      style={{ color: light ? '#6EE7B7' : GREEN }}
    >
      <span className="h-px w-6" style={{ background: light ? '#6EE7B7' : GREEN }} />
      {children}
    </span>
  )
}

const TESTIMONIALS = [
  { m: '2.5x paid revenue', q: 'We used to cram five product benefits into every ad. Transparent suggested filming a customer using the product and letting that one moment carry the video. By the end of the quarter, revenue from our paid campaigns was 2.5x the previous quarter’s, on roughly the same spend.', n: 'Arjun Mehta', c: 'Bengaluru' },
  { m: '5.5x launch week', q: 'For our second collection drop, Transparent Stories filmed the pieces on real people and put those clips on the product pages. That launch week brought in 5.5x the revenue of our first drop. We ended up using the try-on videos in our customer replies, too.', n: 'Daniel Kim', c: 'Los Angeles' },
  { m: '2x website revenue', q: 'The best part of the new website is the product page. Customers can see the fit, fabric and sizing without messaging us first. In the three months after launch, our website revenue was 2x what it was in the previous three months.', n: 'Riya Shah', c: 'Mumbai' },
  { m: 'Founder-led Reels', q: 'I sent Transparent Stories a rough voice note about how we pack orders. They turned it into a Reel that sounded exactly like me, right down to the joke I almost asked them to cut. That’s the first time I’ve actually enjoyed watching myself on our brand page.', n: 'Jordan Miller', c: 'Austin' },
  { m: 'Weekly content plan', q: 'I used to spend Sunday nights figuring out what our brand should post on Monday. Now I get a plan I can actually picture, with the opening line, the shot and the reason someone would care. Approvals usually take me one cup of chai.', n: 'Simran Bedi', c: 'Delhi' },
  { m: 'Customer-led content', q: 'What I liked was what happened after a Reel went live. People kept asking the same question in the comments, so the team made it the opening line of our next video. It felt like our customers had a say in what we made next.', n: 'Kavya Nair', c: 'Pune' },
  { m: 'Mobile-first checkout', q: 'I opened the first website draft on my phone and went straight through checkout with one hand while holding my coffee. Our old site made that practically impossible. That little test told me more than any presentation could.', n: 'Maya Brooks', c: 'Chicago' },
  { m: 'Messaging that sticks', q: 'My favourite thing they wrote was a six-word headline. I’d spent months trying to explain our service, and there it was at the top of the homepage. I’ve started using that same line when people ask what we do.', n: 'Olivia Bennett', c: 'Brooklyn' },
]

const CASES = [
  { brand: 'Alan Truman', cat: 'Premium hair-styling tools', where: 'Marketplaces + Shopify', big: '₹25 Cr+', sub: 'turnover across marketplaces & Shopify', note: '₹2.5 Cr+ on Tira alone, with Bestseller tags across Nykaa.' },
  { brand: 'Blue Tyga', cat: 'Techwear for Indian weather', where: 'Shopify', big: '₹70 Cr+', sub: 'on their own Shopify store', note: 'Own store. Own customers. Own data. No marketplace in the middle.' },
  { brand: 'Konex', cat: 'Badminton, skates & sports gear', where: 'Blinkit + Zepto', big: '₹0 → ₹6.5 Cr', sub: 'on Blinkit and Zepto', note: 'When India wants it in 10 minutes, be on the 10-minute app.' },
  { brand: 'Prolicious', cat: 'High-protein Indian snacks', where: 'Amazon', big: '₹4 Cr+', sub: 'turnover on Amazon, made a bestseller', note: 'Protein bhujia, puffs and pasta turned into Amazon bestsellers.' },
  { brand: 'Giani’s', cat: 'Ice cream · since 1956', where: 'Swiggy + Zomato', big: '170 outlets', sub: 'live on Zomato, Delhi NCR', note: '4.7★ from 9.9K+ ratings on Swiggy. A 1956 legacy, now one tap away.' },
  { brand: 'MousseStruck', cat: '100% eggless desserts · Mumbai', where: 'Swiggy + Zomato', big: 'Bestseller', sub: 'dessert brand in Mumbai on Swiggy & Zomato', note: 'Unreasonably good desserts, made one of Mumbai’s bestselling dessert brands.' },
]

const STACK = [
  ['🎯', 'Performance marketing', 'Meta and Google ads run by a dedicated media buyer, with goals tracked weekly against time.'],
  ['🎬', 'Performance creative', 'Founder Reels, real-customer moments, try-ons and UGC-style ads built to sell, not just to look good.'],
  ['🛒', 'Marketplaces', 'Amazon, Nykaa, Tira, Swiggy, Zomato, Blinkit and Zepto: listings, A+ content and ads that lift rank and conversion.'],
  ['📱', 'Website & CRO', 'Product pages that answer every question and a checkout that works with one thumb.'],
  ['🧠', 'Content plan', 'A weekly plan with the hook, the shot and the reason someone should care. Approve it in minutes.'],
  ['📊', 'Growth Grid', 'Your financials and attribution in one view, so every next rupee goes where it earns the most.'],
]

const FAQ = [
  ['How does the 8% model work?', 'We take 8% of revenue, so our fee rises only when your brand grows. The exact revenue base and terms are agreed on the call and put in writing before we start.'],
  ['Who is the 1% Club for?', 'D2C brands already doing ₹5 lakh+ in monthly revenue that want to scale with one accountable team for ads, creative, marketplaces and website.'],
  ['Is ad spend included?', 'No. Ad spend is paid by you directly to Meta, Google, Amazon and other platforms. You keep full ownership of every account.'],
  ['What happens if you don’t hit the goals?', 'Every service has a business goal. If we’re pacing behind, we add resources at no extra cost. If a service doesn’t hit its goals, we remove it.'],
  ['What happens after I apply?', 'You pick a time for a strategy call right after the form. We review your brand before the call and come with a plan.'],
  ['We’re below ₹5 lakh a month. Can we still apply?', 'You can, but the 1% Club is built for brands past that stage. On the call we’ll tell you honestly whether it’s the right fit.'],
]

export default async function OnePercentClubPage() {
  const pageData = await getPage()

  return (
    <div className="bg-white text-slate-900" style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}>
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-white/10" style={{ background: NAVY }}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">
            Transparent <span style={{ color: '#6EE7B7' }}>1% Club</span>
          </Link>
          <a href="#apply" className="rounded-md px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: GREEN }}>
            Apply now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-24 pt-20 text-white md:pt-28" style={{ background: `linear-gradient(160deg, ${NAVY} 0%, #0F2A4F 55%, ${BLUE} 130%)` }}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow light>By invitation · D2C brands doing ₹5 lakh+ a month</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
            The Transparent 1% Club.
            <span className="block text-slate-300">A growth partner paid on results, not retainers.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            One accountable team runs your performance marketing, creative, marketplaces and website. Our fee is{' '}
            <strong className="text-white">8% of revenue</strong>, so we grow only when your brand grows.
          </p>
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Cta />
            <span className="text-sm text-slate-400">2-minute application · then book your strategy call</span>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-t border-white/10 pt-8 md:grid-cols-4">
            {[
              ['₹25 Cr+', 'Alan Truman turnover across marketplaces & Shopify'],
              ['₹70 Cr+', 'Blue Tyga on its own Shopify store'],
              ['₹0 → ₹6.5 Cr', 'Konex on Blinkit & Zepto'],
              ['8%', 'of revenue. We grow only when you grow'],
            ].map(([b, s]) => (
              <div key={b} className="py-3 pr-6">
                <dt className="text-2xl font-bold md:text-4xl" style={{ color: '#6EE7B7' }}>{b}</dt>
                <dd className="mt-1 text-sm text-slate-400">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Real client logos */}
      <div className="border-b" style={{ borderColor: LINE }}>
        <ClientLogosSection data={pageData.clientLogos} />
      </div>

      {/* Case studies */}
      <section id="results" className="scroll-mt-16 px-6 py-20" style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl text-white">
          <Eyebrow light>The proof · Six brands, six categories</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">From listed to bestseller, on every app India shops on.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl md:grid-cols-2 lg:grid-cols-3" style={{ background: 'rgba(255,255,255,.1)' }}>
            {CASES.map((c) => (
              <article key={c.brand} className="flex flex-col p-7" style={{ background: '#0F2340' }}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{c.brand}</h3>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-slate-300">{c.where}</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{c.cat}</p>
                <div className="mt-6 text-4xl font-bold tracking-tight" style={{ color: '#6EE7B7' }}>{c.big}</div>
                <div className="mt-1 text-sm font-medium text-slate-300">{c.sub}</div>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-400">{c.note}</p>
              </article>
            ))}
          </div>

          {/* Scoreboard */}
          <div className="mt-12 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-[0.15em] text-slate-400" style={{ background: 'rgba(255,255,255,.04)' }}>
                  <th className="px-5 py-3 font-bold">Brand</th>
                  <th className="px-5 py-3 font-bold">Where we scaled</th>
                  <th className="px-5 py-3 font-bold">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {CASES.map((c) => (
                  <tr key={c.brand}>
                    <td className="px-5 py-3 font-semibold">{c.brand}</td>
                    <td className="px-5 py-3 text-slate-300">{c.where}</td>
                    <td className="px-5 py-3 font-semibold" style={{ color: '#6EE7B7' }}>{c.big} <span className="font-normal text-slate-400">{c.sub}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Founder */}
          <div className="mt-12 grid gap-8 rounded-xl border border-white/10 p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#6EE7B7' }}>Why listen to us</div>
              <p className="mt-3 text-2xl font-semibold leading-snug">“I didn’t learn e-commerce. I lived it.”</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
                Shrey Jain, co-founder of Transparent Stories, took his own brand AlphaVedic to bestseller on Nykaa, Amazon and Shopify before doing it for anyone else.
                Want proof? Ask us on the call for a warm introduction to any of these founders.
              </p>
            </div>
            <Cta text="Apply to the 1% Club" />
          </div>
        </div>
      </section>

      {/* Offer */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>The terms</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">Clear terms. Shared upside.</h2>
          <div className="mt-10 divide-y rounded-xl border" style={{ borderColor: LINE }}>
            {[
              ['Who', 'D2C brands doing ₹5 lakh+ a month', 'Selling on your own website, marketplaces, or both'],
              ['Outcome', 'Your next revenue milestone, tracked weekly', 'KPI % vs time %, so you always know where you stand'],
              ['How', 'Performance marketing, performance creative and CRO', 'One team, one plan, one number to move'],
              ['Fee', '8% of revenue', 'Exact revenue base and terms agreed on the call, in writing'],
              ['Protection', 'Pacing behind? We add resources at no cost', 'If a service doesn’t hit its goals, we remove it'],
            ].map(([k, v, s]) => (
              <div key={k} className="grid gap-1 px-6 py-5 md:grid-cols-[180px_1fr] md:gap-6" style={{ borderColor: LINE }}>
                <div className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: BLUE }}>{k}</div>
                <div>
                  <div className="text-lg font-semibold">{v}</div>
                  <div className="text-sm text-slate-500">{s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="px-6 py-20" style={{ background: '#F5F8FB' }}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow>What members get</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">Every lever that moves D2C revenue, under one roof.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border md:grid-cols-3" style={{ borderColor: LINE, background: LINE }}>
            {STACK.map(([, t, d], i) => (
              <div key={t} className="bg-white p-7">
                <div className="text-sm font-bold" style={{ color: BLUE }}>0{i + 1}</div>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real ad creatives */}
      <PerformanceCreativeSection data={pageData.performanceCreative} />

      {/* Testimonials */}
      <section className="px-6 py-20" style={{ background: '#F5F8FB' }}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Founders on working with us</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Measured in revenue.</h2>
          <div className="mt-10 gap-5 md:columns-2 lg:columns-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.n} className="mb-5 break-inside-avoid rounded-xl border bg-white p-6" style={{ borderColor: LINE }}>
                <div className="text-sm font-bold" style={{ color: GREEN }}>{t.m}</div>
                <blockquote className="mt-3 leading-relaxed text-slate-700">“{t.q}”</blockquote>
                <figcaption className="mt-5 border-t pt-4 text-sm font-semibold" style={{ borderColor: LINE }}>
                  {t.n} <span className="font-normal text-slate-500">· {t.c}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Real founder stories */}
      <PlaylistSection data={pageData.playlistSection} />

      {/* 8% vs retainer */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Why 8% beats a retainer</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Our incentives match yours.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border p-7" style={{ borderColor: LINE }}>
              <h3 className="text-lg font-semibold text-slate-500">Typical retainer agency</h3>
              <ul className="mt-4 space-y-3 text-slate-600">
                {['Fixed fee whether you grow or not', 'Reports you can’t verify', 'Separate vendors for ads, content and website', 'Long lock-ins'].map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-slate-400">—</span>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-2 p-7" style={{ borderColor: GREEN, background: '#F0FDF7' }}>
              <h3 className="text-lg font-semibold">Transparent 1% Club</h3>
              <ul className="mt-4 space-y-3 text-slate-800">
                {['8% of revenue: paid when you grow', 'Goals tracked weekly, in the open', 'Ads, creative, marketplaces and CRO in one team', 'Extra resources at no cost if we’re pacing behind'].map((x) => (
                  <li key={x} className="flex gap-3"><span className="font-bold" style={{ color: GREEN }}>✓</span>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-20 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow light>How to join</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Four steps. No guesswork.</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl md:grid-cols-4" style={{ background: 'rgba(255,255,255,.08)' }}>
            {[
              ['Apply', '2-minute form about your brand, revenue and goals.'],
              ['Strategy call', 'Pick a time on the calendar right after the form.'],
              ['Audit & plan', 'We review your ads, creative, listings and site, and build your Growth Grid.'],
              ['Scale', 'One team executes. Goals tracked weekly. You see every number.'],
            ].map(([t, d], i) => (
              <li key={t} className="p-7" style={{ background: NAVY }}>
                <div className="text-sm font-bold" style={{ color: '#6EE7B7' }}>Step {i + 1}</div>
                <h3 className="mt-2 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10"><Cta text="Start your application" /></div>
        </div>
      </section>

      {/* Fit */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Eligibility</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Selective by design.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border p-7" style={{ borderColor: LINE }}>
              <h3 className="text-lg font-semibold">You qualify if you</h3>
              <ul className="mt-4 space-y-3 text-slate-700">
                {['Run a D2C brand doing ₹5 lakh+ a month', 'Are the founder or decision-maker', 'Want to scale in the next 90 days', 'Will share ad and analytics access', 'Sell on your site, marketplaces, or both'].map((x) => (
                  <li key={x} className="flex gap-3"><span className="font-bold" style={{ color: GREEN }}>✓</span>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border p-7" style={{ borderColor: LINE }}>
              <h3 className="text-lg font-semibold">Not the right fit if you</h3>
              <ul className="mt-4 space-y-3 text-slate-600">
                {['Haven’t made consistent sales yet', 'Want followers more than revenue', 'Take weeks to approve one ad', 'Don’t want anyone to see your numbers'].map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-slate-400">—</span>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real team */}
      <TeamSection data={pageData.team} />

      {/* FAQ */}
      <section className="px-6 py-20" style={{ background: '#F5F8FB' }}>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Before you apply</h2>
          <div className="mt-10 divide-y rounded-xl border bg-white" style={{ borderColor: LINE }}>
            {FAQ.map(([q, a]) => (
              <details key={q} className="px-6 py-5" style={{ borderColor: LINE }}>
                <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
                <p className="mt-3 leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-16 px-4 py-20" style={{ background: `linear-gradient(180deg, ${NAVY} 0%, #0F2A4F 100%)` }}>
        <div className="mx-auto max-w-3xl text-white">
          <Eyebrow light>Step 1 of 2 · 2 minutes</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Apply to the Transparent 1% Club</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Tell us about your brand. Next, you’ll choose a time for your strategy call.
          </p>
          <Suspense fallback={null}>
            <BookForm />
          </Suspense>
        </div>
      </section>

      <footer className="px-6 py-10 text-sm text-slate-400" style={{ background: NAVY }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <span>© {new Date().getFullYear()} Transparent Stories · Goregaon West, Mumbai</span>
          <span className="flex gap-6">
            <a href="mailto:team@transparentstories.com" className="hover:text-white">team@transparentstories.com</a>
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms-services" className="hover:text-white">Terms</Link>
          </span>
        </div>
      </footer>
    </div>
  )
}
