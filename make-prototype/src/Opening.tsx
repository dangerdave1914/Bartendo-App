import { useId, useState } from 'react'

function Arrowhead() {
  return <>
    <path d="M10 45H30M30 10L88 45 30 80Z" fill="none" stroke="currentColor" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round"/>
    <g fill="#efa941">
      <circle cx="44.5" cy="37" r="7.3"/><circle cx="44.5" cy="53" r="7.3"/><circle cx="58.5" cy="45" r="7.3"/>
    </g>
  </>
}

export function BartendoMark({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 98 90" aria-hidden="true" className={className}><Arrowhead/></svg>
}

function IllustratedCocktail() {
  const id = useId()
  const fill = (name: string) => `url(#${id}-${name})`
  return <>
    <defs>
      <linearGradient id={`${id}-crystal`} x1="0" y1="0" x2="100%" y2="12%">
        <stop stopColor="#b98b6a" stopOpacity=".3"/><stop offset=".17" stopColor="#fff1d6" stopOpacity=".48"/><stop offset=".38" stopColor="#f5d6ad" stopOpacity=".1"/><stop offset=".78" stopColor="#c58f5c" stopOpacity=".18"/><stop offset="1" stopColor="#ffe2b4" stopOpacity=".58"/>
      </linearGradient>
      <linearGradient id={`${id}-whiskey`} x2="0" y2="100%">
        <stop stopColor="#ffbd53"/><stop offset=".36" stopColor="#d57728"/><stop offset="1" stopColor="#743613"/>
      </linearGradient>
      <linearGradient id={`${id}-ice`} x2="85%" y2="100%">
        <stop stopColor="#ffedc9" stopOpacity=".82"/><stop offset=".52" stopColor="#e2bb96" stopOpacity=".4"/><stop offset="1" stopColor="#aa632c" stopOpacity=".62"/>
      </linearGradient>
      <radialGradient id={`${id}-reflection`}>
        <stop stopColor="#ef9f49" stopOpacity=".47"/><stop offset="1" stopColor="#f6a654" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="70" cy="123" rx="79" ry="19" fill={fill('reflection')}/>
    <ellipse cx="71" cy="121" rx="46" ry="5" fill="#080504" opacity=".75"/>
    <path d="M17 37C20 22 119 22 122 37l-9 70c-3 17-83 17-87 0Z" fill={fill('crystal')} stroke="#e4b88e" strokeWidth="1.5"/>
    <path d="M22 68Q70 82 117 68l-5 36c-9 13-75 13-85 0Z" fill={fill('whiskey')}/>
    <ellipse cx="69.5" cy="68" rx="47.5" ry="11.5" fill="#ed922f" stroke="#ffd28a" strokeWidth="1.2"/>
    <path d="m47 42 26-9 29 13-2 27-27 11-28-14Z" fill={fill('ice')} stroke="#fff0cf" strokeOpacity=".73"/>
    <path d="m47 42 26 15 29-11M73 57l-1 26m-19-37 17-8 19 7-15 7Zm26 15 15-8-3 17-12 5Z" fill="none" stroke="#ffedcf" strokeWidth="1.2" strokeOpacity=".64"/>
    <path d="M57 35c-11-11 0-23 18-24 13 0 25 5 27 11-8-5-21-6-28-2-6 4-5 9 1 12" fill="none" stroke="#a64317" strokeWidth="8" strokeLinecap="round"/>
    <path d="M57 32c-9-8 1-19 18-21 13 0 25 5 27 11" fill="none" stroke="#ffb754" strokeWidth="4.2" strokeLinecap="round"/>
    <path d="M17 37c1 13 103 13 105 0M27 107c10 12 72 14 85 0M30 57l5 36m79-39-5 30" fill="none" stroke="#ffe1b9" strokeWidth="2.1" strokeLinecap="round" opacity=".84"/>
    <path d="m32 84 9 24 7-24 10 28 11-25 11 25 10-28 9 24 9-24M43 102l6-12 8 14m24 0 8-14 6 12" fill="none" stroke="#ffe3b5" strokeWidth="1.6" opacity=".55"/>
    <path d="M27 35c13-6 34-7 51-6m20 2 13 3" fill="none" stroke="#fff3dc" strokeWidth="2" strokeLinecap="round" opacity=".83"/>
    <g fill="#ffe5b6" opacity=".8"><circle cx="38" cy="75" r="1.2"/><circle cx="54" cy="86" r="1"/><circle cx="97" cy="78" r="1.3"/><circle cx="86" cy="91" r="1"/></g>
  </>
}

function Theatre() {
  const id = useId()
  const [photoFailed, setPhotoFailed] = useState(false)
  return <figure className="relative isolate grid min-h-[clamp(265px,49svh,420px)] grow place-items-center overflow-hidden rounded-sm border border-[#906b46] bg-[linear-gradient(180deg,#120e0d_0%,#241913_52%,#583723_53%,#1b120e_100%)] md:min-h-[clamp(370px,63svh,700px)]">
    {!photoFailed && <img alt="" src="/intro/bar.webp" fetchPriority="high" onError={() => setPhotoFailed(true)} className="absolute inset-0 -z-10 size-full object-cover object-[center_53%]"/>}
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_25%,#110b09aa_100%)]"/>
    <div className="hidden items-center gap-3 text-[#fff1dd] motion-reduce:flex">
      <BartendoMark className="w-14 md:w-24"/><span className="font-display text-4xl leading-none font-bold tracking-[-.055em] md:text-7xl">bartendo</span>
    </div>
    <svg viewBox="0 0 720 245" aria-hidden="true" className="pointer-events-none h-auto w-full max-w-[1000px] overflow-visible text-[#fff1dd] motion-reduce:hidden">
      <defs>
        <clipPath id={`${id}-typing`}><rect x="156" y="49" width="343" height="90" className="origin-left animate-[intro-typing_2.45s_steps(8,end)_1.2s_both] [transform-box:fill-box]"/></clipPath>
      </defs>
      <g className="animate-[intro-word_5.8s_ease_both]">
        <g clipPath={`url(#${id}-typing)`}>
          <text x="157" y="118" fontSize="78" fontWeight="700" textLength="333" lengthAdjust="spacingAndGlyphs" fill="currentColor" className="font-display tracking-[-.055em] drop-shadow-[0_4px_12px_#0d0806]">bartendo</text>
        </g>
      </g>
      <g transform="translate(144 63) scale(.76)">
        <g className="animate-[intro-mark_5.8s_ease_both]"><Arrowhead/></g>
      </g>
      <g transform="translate(72 78) scale(.96)">
        <g className="animate-[intro-slide_5.8s_linear_both]"><IllustratedCocktail/></g>
      </g>
    </svg>
    <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#d5a56c]/30 sm:inset-3"/>
    <div aria-hidden="true" className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-4">
      <span className="font-deco text-sm font-bold tracking-[.2em] text-[#fff0d4]">01 / THE OPENING</span>
      <div className="h-px w-16 bg-white/35 motion-reduce:hidden"><div className="h-px origin-left animate-[intro-progress_5.8s_linear_both] bg-[#ffe0a5]"/></div>
    </div>
    <figcaption className="sr-only">An illustrated cocktail glides across a polished bar. Bartendo appears letter by letter and settles beside the three-dot arrowhead.</figcaption>
  </figure>
}

export default function Opening({ enter }: { enter: () => void }) {
  const [attempt, setAttempt] = useState(0)
  return <main aria-labelledby="opening-title" className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col bg-night px-4 pb-4 text-[#fff1de] sm:px-8 lg:px-12">
    <header className="flex min-h-16 items-center justify-between gap-3 sm:min-h-20">
      <h1 id="opening-title" className="flex items-center gap-2.5 font-display text-[23px] leading-none font-bold tracking-[-.055em]"><BartendoMark className="w-9"/>bartendo</h1>
      <button className="min-h-11 shrink-0 px-2 text-sm font-semibold text-[#efcfab] underline-offset-4 hover:underline" onClick={enter}>Skip intro <span aria-hidden="true">↗</span></button>
    </header>
    <Theatre key={attempt}/>
    <footer className="flex flex-wrap items-center justify-between gap-3 py-4 sm:py-6">
      <p className="max-w-[38ch] text-sm leading-relaxed text-[#e1cab7] sm:text-base">Order from wherever you are. Pick up at the bar.</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <button onClick={() => setAttempt(n => n + 1)} className="min-h-11 px-2 text-sm font-semibold text-[#efcfab] underline-offset-4 hover:underline motion-reduce:hidden"><span aria-hidden="true">↺ </span>Replay</button>
        <button onClick={enter} className="inline-flex min-h-11 items-center justify-center gap-4 rounded-sm border border-[#eeb87d] bg-[#f0c48e] px-4 text-sm font-bold text-[#291b12] hover:bg-[#ffdcab] sm:min-h-12 sm:px-5">Enter Bartendo <span aria-hidden="true">→</span></button>
      </div>
    </footer>
  </main>
}
