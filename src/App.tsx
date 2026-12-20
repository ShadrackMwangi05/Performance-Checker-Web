import { useEffect, useLayoutEffect, useState } from 'react'
import { brands, vehicles, type Vehicle } from './vehicles'

const assets = `${import.meta.env.BASE_URL}automotive/`
const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-[78px]'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] bg-accent px-5 font-display text-lg font-bold tracking-wide text-[#130a07] transition hover:bg-[#ff784c]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] border border-[#55555d] bg-[#101013]/65 px-5 font-display text-lg font-bold tracking-wide transition hover:border-accent hover:text-accent'
const field = 'min-h-12 w-full rounded border border-[#3c3c44] bg-[#0e0e11] px-3 text-sm text-white'
const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', gauge: 'M3 17a9 9 0 1 1 18 0H3Zm9-3 4-5M6 14h1m4-6v1m6 5h1',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z', flag: 'M4 22V3m0 1c5-5 11 4 16 0v12c-5 4-11-5-16 0m0-7c5-4 11 4 16 0M10 3v12m5-9v11',
  swap: 'M3 7h17m-4-4 4 4-4 4m5 6H4m4-4-4 4 4 4', reset: 'M3 12a9 9 0 1 1 3 7m-3-7V5m0 7h7',
  link: 'm10 14 4-4m-6 7-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2-1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',
  car: 'm4 11 2-5h12l2 5M3 18v2m18-2v2M3 11h18v7H3zm3 3h2m8 0h2',
  trophy: 'M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 1v6m-5 1h10',
  menu: 'M3 6h18M3 12h18M3 18h18',
}
type IconName = keyof typeof paths
function Icon({ name, className = 'size-[19px]' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
function Label({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2 text-sm font-bold tracking-[.16em] text-accent uppercase"><span aria-hidden="true" className="font-display text-xl leading-none italic">//</span>{children}</div>
}
function Logo() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Performance Checker home"><span className="grid size-10 place-items-center rounded-[3px] border border-accent/60 bg-accent/10 text-accent"><Icon name="gauge" className="size-7" /></span><span className="font-display text-[24px] leading-[.78] font-extrabold tracking-wide uppercase">Performance<span className="block text-accent">Checker</span></span></a>
}
function Navigation({ hash }: { hash: string }) {
  const [open, setOpen] = useState(false)
  const links = [['home', 'Home'], ['compare', 'Compare Cars'], ['brands', 'Brands'], ['about', 'About']]
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0c0c0e]"><div className={`${wrap} relative flex min-h-[72px] items-center justify-between gap-4`}>
    <Logo />
    <button className="grid size-11 place-items-center rounded border border-white/20 md:hidden" aria-label="Toggle navigation" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><Icon name="menu" /></button>
    <nav id="main-navigation" aria-label="Main navigation" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-white/10 bg-[#0c0c0e] px-5 pb-3 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
      {links.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={hash === id ? 'page' : undefined} className={`relative flex min-h-11 items-center text-sm font-semibold transition hover:text-accent md:min-h-[72px] ${hash === id ? 'text-accent md:after:absolute md:after:inset-x-0 md:after:bottom-0 md:after:h-0.5 md:after:bg-accent' : 'text-muted'}`}>{name}</a>)}
    </nav>
    <a href="#compare" onClick={() => setOpen(false)} className={`${primary} hidden md:inline-flex`}>COMPARE NOW <Icon name="arrow" className="size-4" /></a>
  </div></header>
}
function Hero() {
  return <section id="home" aria-labelledby="hero-heading" className="relative isolate scroll-mt-[72px] overflow-hidden border-b border-[#27272d] bg-[#080809]">
    <img src={`${assets}hero.webp`} alt="" onError={e => { e.currentTarget.hidden = true }} className="absolute inset-0 -z-20 size-full animate-[garage-light_20s_ease-in-out_infinite] object-cover object-[62%_51%] lg:object-[center_53%]" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080809_0%,#080809d9_29%,#08080936_66%,transparent),linear-gradient(0deg,#0b0b0e_0%,transparent_32%)] max-sm:bg-[linear-gradient(90deg,#080809eb,#0808095c),linear-gradient(0deg,#0b0b0e,transparent_45%)]" />
    <div className={wrap}>
      <div className="pt-[68px] pb-[48px] sm:pt-[70px] sm:pb-[54px]">
        <Label>THE AUTOMOTIVE PERFORMANCE PLATFORM</Label>
        <h1 id="hero-heading" className="hero-entrance hero-entrance--headline mt-4 font-display text-[clamp(2.9rem,12vw,6.1rem)] leading-[.81] font-extrabold tracking-[-.02em] lg:text-[clamp(6.1rem,8.2vw,8rem)]">PERFORMANCE<span className="block text-accent">CHECKER.</span></h1>
        <div className="hero-entrance hero-entrance--subheadline">
          <p className="mt-6 font-display text-[28px] leading-none font-bold tracking-[.09em] sm:text-[34px]">YOU SELECT, WE SPEC.</p>
          <p className="mt-3 max-w-[385px] text-[15px] leading-[1.65] text-[#c0c0c6]">Explore legendary performance machines. Compare their engineering. Discover which one comes out on top.</p>
        </div>
        <div className="hero-entrance hero-entrance--actions mt-7 flex flex-wrap gap-3"><a href="#compare" className={primary}>START COMPARING <Icon name="arrow" /></a><a href="#brands" className={secondary}><Icon name="grid" className="size-4" /> EXPLORE BRANDS</a></div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#7e7e86]/35 py-[14px] sm:gap-x-9">
        {[[String(vehicles.length), 'VEHICLES'], [String(brands.length), 'MANUFACTURERS'], ['01', 'HEAD-TO-HEAD']].map(([value, text]) => <div key={text} className="flex items-center gap-2.5"><strong className="font-display text-2xl font-bold text-accent">{value}</strong><span className="text-[12px] font-bold tracking-wider text-[#c5c5cb]">{text}</span></div>)}
        <span className="ml-auto hidden items-center gap-1.5 text-sm font-semibold tracking-wider text-[#c9c9ce] sm:flex" aria-hidden="true"><span className="mr-2 h-[2px] w-7 bg-accent" /> 01 / 01</span>
      </div>
    </div>
  </section>
}
function BrandGarage({ onBrand }: { onBrand: (brand: string) => void }) {
  return <section id="brands" aria-labelledby="brands-heading" className="scroll-mt-[72px] border-b border-white/10 bg-[#101013] py-10 sm:py-12">
    <div className={wrap}>
      <Label>THE GARAGE</Label>
      <div className="mb-6 mt-1 flex flex-wrap items-end justify-between gap-3">
        <div><h2 id="brands-heading" className="font-display text-5xl leading-none font-bold uppercase">Featured <span className="text-accent">Manufacturers</span></h2><p className="mt-2 text-sm leading-relaxed text-muted">Ten iconic manufacturers. A century of performance engineering.</p></div>
        <a href="#compare" className="flex min-h-11 items-center gap-2 font-display text-lg font-bold tracking-wide text-accent hover:underline">EXPLORE THE GARAGE <Icon name="arrow" className="size-4" /></a>
      </div>
      <div className="grid grid-cols-2 gap-2.5 min-[420px]:grid-cols-3 sm:grid-cols-5 xl:grid-cols-10">{brands.map(([brand, logo, country]) =>
        <button key={brand} onClick={() => onBrand(brand)} className="group flex min-h-[111px] min-w-0 flex-col items-center justify-center gap-1.5 rounded border border-[#303036] bg-[#17171b] px-1.5 py-2 text-center transition hover:-translate-y-0.5 hover:border-accent hover:bg-[#211713]">
          {logo ? <img src={`${assets}${logo}.svg`} alt="" onError={e => { e.currentTarget.hidden = true }} className="mb-0.5 size-8 object-contain invert group-hover:opacity-100 opacity-85" /> : <svg viewBox="0 0 32 32" aria-hidden="true" className="mb-0.5 size-8 fill-accent"><path d="M14 5h7L11 27H4zm10 0h7L21 27h-7z" /></svg>}
          <span className="font-display text-[16px] leading-[.95] font-bold uppercase">{brand === 'Chevrolet Corvette' ? 'Corvette' : brand}</span><span className="text-[12px] uppercase tracking-wide text-muted">{country}</span>
        </button>)}</div>
    </div>
  </section>
}
function VehicleImage({ vehicle, className }: { vehicle?: Vehicle; className: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#272a34,#151519_75%)] ${className}`}>
    {vehicle?.image && !failed ? <><img src={vehicle.image} alt={`Photo of the ${vehicle.year} ${vehicle.manufacturer} ${vehicle.model}`} onError={() => setFailed(true)} className="absolute inset-0 -z-10 size-full object-cover object-[center_53%]" /><span className="absolute right-3 top-3 rounded bg-black/85 px-2 py-1 text-[12px] font-semibold">Vehicle photo</span></> :
      vehicle ? <><VehicleArtwork vehicle={vehicle} /><span className="absolute right-3 top-3 rounded bg-black/85 px-2 py-1 text-[12px] font-semibold">Illustrative identity</span></> :
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-2 text-muted"><Icon name="car" className="size-11" /><span className="text-sm">Select a vehicle</span></div>}
  </div>
}
const vehiclePaint: Record<Vehicle['manufacturer'], string> = {
  Toyota: '#e64b3c', Mitsubishi: '#df3448', Mazda: '#e34b58', Porsche: '#e3b83c',
  Lamborghini: '#b7d63b', Ferrari: '#e63832', Nissan: '#4b9ed8', Ford: '#4e86d4',
  Dodge: '#b9c84a', 'Chevrolet Corvette': '#e5bc44',
}
function VehicleArtwork({ vehicle }: { vehicle: Vehicle }) {
  const name = `${vehicle.model} ${vehicle.variant}`.toLowerCase()
  const roadster = /miata|mr2|spyder|roadster|z432/.test(name)
  const race = /787b|gt3|gt2|gt4|acr|z06|zr1|pista|gto|gt500|demon|svj|speciale|stradale/.test(name)
  const paint = vehiclePaint[vehicle.manufacturer]
  const roof = roadster
    ? 'M178 169 205 145 283 145 314 169Z'
    : race
      ? 'M171 169 202 132 289 132 324 169Z'
      : 'M165 169 197 125 292 125 330 169Z'
  return <svg role="img" aria-label={`Illustrative identity for ${vehicle.year} ${vehicle.manufacturer} ${vehicle.model} ${vehicle.variant}`} className="absolute inset-0 size-full" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id={`art-bg-${vehicle.id}`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#252831" /><stop offset="1" stopColor="#111216" />
      </linearGradient>
      <linearGradient id={`art-car-${vehicle.id}`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={paint} /><stop offset="1" stopColor="#24252a" />
      </linearGradient>
      <linearGradient id={`art-glass-${vehicle.id}`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#d5e8f5" stopOpacity=".78" /><stop offset="1" stopColor="#526779" stopOpacity=".62" />
      </linearGradient>
    </defs>
    <rect width="600" height="320" fill={`url(#art-bg-${vehicle.id})`} />
    <circle cx="486" cy="92" r="118" fill={paint} opacity=".11" />
    <path d="M0 254 154 218 317 246 600 183v137H0Z" fill="#08090c" opacity=".8" />
    <path d="M38 228h524M76 243h446" stroke="#fff" strokeOpacity=".08" strokeWidth="2" />
    <text x="40" y="52" fill={paint} fontFamily="Arial,sans-serif" fontSize="16" fontWeight="700" letterSpacing="3">{vehicle.manufacturer.toUpperCase()}</text>
    <text x="38" y="98" fill="#f3f3f5" fontFamily="Arial,sans-serif" fontSize="37" fontWeight="800">{vehicle.model}</text>
    <text x="42" y="127" fill="#b9bbc4" fontFamily="Arial,sans-serif" fontSize="14" letterSpacing="2">{`${vehicle.year}  /  ${vehicle.generation}  /  ${vehicle.variant}`}</text>
    {race && <path d="M405 168v-34h42v8h-31v26M415 134h46" fill="none" stroke={paint} strokeWidth="7" strokeLinejoin="round" />}
    <path d="M91 204 119 177l46-12 44-16h95l39 17 42 13 48 10 18 17-11 20h-27a25 25 0 0 0-48 0H190a25 25 0 0 0-48 0h-39l-15-9Z" fill={`url(#art-car-${vehicle.id})`} stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
    <path d={roof} fill={`url(#art-glass-${vehicle.id})`} stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
    <path d="M248 146v25M303 146l22 23M204 177h119" stroke="#16181c" strokeOpacity=".7" strokeWidth="3" />
    <path d="M90 204h24M415 194h34" stroke="#fff2cb" strokeWidth="5" strokeLinecap="round" />
    <circle cx="166" cy="215" r="23" fill="#0b0c0f" stroke="#a9abb3" strokeWidth="4" />
    <circle cx="166" cy="215" r="9" fill={paint} />
    <circle cx="368" cy="215" r="23" fill="#0b0c0f" stroke="#a9abb3" strokeWidth="4" />
    <circle cx="368" cy="215" r="9" fill={paint} />
    <path d="M150 215h32M166 199v32M352 215h32M368 199v32" stroke="#d8d9de" strokeOpacity=".6" strokeWidth="2" />
    <text x="42" y="290" fill="#9699a4" fontFamily="Arial,sans-serif" fontSize="12" letterSpacing="3">PERFORMANCE CHECKER · VEHICLE ILLUSTRATION</text>
  </svg>
}
type Slot = { brand: string; id: string }
const toSlot = (v?: Vehicle): Slot => ({ brand: v?.manufacturer ?? '', id: v?.id ?? '' })
const areDistinctVehicles = (a?: Vehicle, b?: Vehicle) => Boolean(a && b && a.id !== b.id)
const defaults = [vehicles[0], vehicles.find(v => v.manufacturer === 'Nissan' && v.model === 'Skyline GT-R' && v.year === 1999)!].map(toSlot)
function getVehicle(slot: Slot) { return vehicles.find(v => v.id === slot.id) }
function getInitial(): { slots: Slot[]; compared: boolean; invalid: boolean } {
  const q = new URLSearchParams(location.hash.startsWith('#compare?') ? location.hash.split('?')[1] : '')
  if (!q.has('a') && !q.has('b')) return { slots: defaults, compared: false, invalid: false }
  const pair = [q.get('a'), q.get('b')].map(id => vehicles.find(v => v.id === id))
  const compared = areDistinctVehicles(pair[0], pair[1])
  return { slots: pair.map(toSlot), compared, invalid: !compared }
}
function VehicleSelector({ slot, index, onChange }: { slot: Slot; index: number; onChange: (v: Slot) => void }) {
  const [query, setQuery] = useState('')
  const selected = getVehicle(slot)
  const variants = selected ? vehicles.filter(v => v.manufacturer === selected.manufacturer && v.model === selected.model) : []
  const filtered = vehicles.filter(v => (!slot.brand || v.manufacturer === slot.brand) && [v.manufacturer, v.model, v.generation, v.year, v.variant].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const options = selected && !filtered.includes(selected) ? [selected, ...filtered] : filtered
  return <article className="min-w-0 overflow-hidden rounded-md border border-[#35353c] bg-[#17171b]">
    <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3"><span className={`grid size-8 place-items-center rounded font-display text-xl font-extrabold text-black ${index ? 'bg-[#66adff]' : 'bg-accent'}`}>{index ? 'B' : 'A'}</span><h2 className="font-display text-2xl font-bold uppercase">Car {index ? 'B' : 'A'}</h2></div>
    <div className="space-y-3 p-4">
      <label className="block text-sm font-semibold">Manufacturer<select className={`${field} mt-1.5`} value={slot.brand} onChange={e => { setQuery(''); onChange({ brand: e.target.value, id: '' }) }}><option value="">All manufacturers</option>{brands.map(([brand]) => <option key={brand}>{brand}</option>)}</select></label>
      <label className="block text-sm font-semibold">Search vehicles<input type="search" placeholder="Model, year, generation or trim" className={`${field} mt-1.5`} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <label className="block text-sm font-semibold">Vehicle<select className={`${field} mt-1.5`} value={slot.id} onChange={e => { const picked = vehicles.find(v => v.id === e.target.value); onChange(picked ? toSlot(picked) : { ...slot, id: '' }); if (picked) setQuery('') }}><option value="">{filtered.length ? 'Select a vehicle' : 'No matches'}</option>{options.map(v => <option value={v.id} key={v.id}>{v.year} {slot.brand ? '' : `${v.manufacturer} `}{v.model} ({v.generation}) — {v.variant}</option>)}</select></label>
      {!filtered.length && <p className="text-sm text-muted" role="status">No matching vehicles. Try a different search or manufacturer.</p>}
      {variants.length > 1 && <label className="block text-sm font-semibold">Model year / variant<select className={`${field} mt-1.5`} value={slot.id} onChange={e => onChange(toSlot(vehicles.find(v => v.id === e.target.value)))}>{variants.map(v => <option key={v.id} value={v.id}>{v.year} · {v.generation} · {v.variant}</option>)}</select></label>}
    </div>
    <VehicleImage key={slot.id} vehicle={selected} className="h-44 sm:h-60" />
    <div className="min-h-24 px-4 py-3"><p className="font-display text-3xl leading-none font-bold uppercase">{selected ? `${selected.manufacturer} ${selected.model}` : 'Awaiting selection'}</p><p className="mt-2 text-sm text-muted">{selected ? `${selected.year} · ${selected.generation} · ${selected.variant}` : 'Choose a vehicle to see its details.'}</p></div>
  </article>
}
const rows = [
  ['displacement', 'Engine displacement', '', 'gauge'], ['engine', 'Engine configuration', '', 'gauge'],
  ['power', 'Horsepower', 'HP', 'bolt'], ['torque', 'Torque', 'Nm', 'gauge'], ['drivetrain', 'Drivetrain', '', 'car'],
  ['quarter', 'Quarter-mile time', 's', 'flag'], ['speed', 'Top speed', 'km/h', 'gauge'], ['price', 'Estimated Kenyan price', '', 'grid'],
] as const
const competitive = ['power', 'torque', 'quarter', 'speed'] as const
type RaceMetric = typeof competitive[number]
type RaceWinner = 'a' | 'b' | 'tie' | null
function winner(a: Vehicle, b: Vehicle, metric: RaceMetric): RaceWinner {
  const x = a[metric], y = b[metric]
  if (x == null || y == null) return null
  if (metric === 'speed' && (a.speedLowerBound || b.speedLowerBound)) {
    if (a.speedLowerBound && !b.speedLowerBound && x >= y) return 'a'
    if (b.speedLowerBound && !a.speedLowerBound && y >= x) return 'b'
    return null
  }
  if (x === y) return 'tie'
  return (metric === 'quarter' ? x < y : x > y) ? 'a' : 'b'
}
function getPerformanceVerdict(a: Vehicle, b: Vehicle) {
  if (a.quarter == null || b.quarter == null) {
    return {
      outcome: 'unknown' as const,
      headline: 'Overall winner unavailable',
      detail: 'Quarter-mile times are needed for both cars to determine which is faster overall.',
    }
  }

  const quarterWinner = winner(a, b, 'quarter')
  const speedWinner = winner(a, b, 'speed')
  const carName = (vehicle: Vehicle) => `${vehicle.manufacturer} ${vehicle.model}`
  const speedLabel = (vehicle: Vehicle) => vehicle.speed == null
    ? 'unavailable'
    : `${vehicle.speedLowerBound ? '>' : ''}${vehicle.speed} km/h`

  if (quarterWinner === 'a' || quarterWinner === 'b') {
    const faster = quarterWinner === 'a' ? a : b
    const other = quarterWinner === 'a' ? b : a
    const timeDifference = Math.abs(a.quarter - b.quarter)
    return {
      outcome: 'winner' as const,
      headline: `${carName(faster)} is faster overall`,
      detail: `${carName(faster)} beats ${carName(other)} by ${timeDifference.toFixed(1)}s in the quarter mile (${a.quarter}s vs ${b.quarter}s).`,
    }
  }

  if (quarterWinner === 'tie') {
    if (speedWinner === 'a' || speedWinner === 'b') {
      const faster = speedWinner === 'a' ? a : b
      const other = speedWinner === 'a' ? b : a
      return {
        outcome: 'winner' as const,
        headline: `${carName(faster)} wins the top-speed tiebreaker`,
        detail: `Both cars ran the quarter mile in ${a.quarter}s. ${carName(faster)} is faster overall with a top speed of ${speedLabel(faster)} versus ${speedLabel(other)}.`,
      }
    }

    if (speedWinner === 'tie') {
      return {
        outcome: 'tie' as const,
        headline: 'It’s a tie',
        detail: `Both cars match at ${a.quarter}s in the quarter mile and ${speedLabel(a)} top speed.`,
      }
    }

    return {
      outcome: 'unknown' as const,
      headline: 'Top speed can’t break the tie',
      detail: `Quarter-mile times are tied at ${a.quarter}s, but top-speed data is unavailable or inconclusive.`,
    }
  }

  return {
    outcome: 'unknown' as const,
    headline: 'Overall winner unavailable',
    detail: 'Quarter-mile times are needed for both cars to determine which is faster overall.',
  }
}
function Comparison({ a, b }: { a: Vehicle; b: Vehicle }) {
  const outcomes = competitive.map(key => winner(a, b, key))
  const verdict = getPerformanceVerdict(a, b)
  return <section id="results" className="scroll-mt-[84px]" aria-labelledby="results-heading">
    <div className="mb-5"><Label>THE NUMBERS</Label><h2 id="results-heading" tabIndex={-1} className="mt-1 font-display text-5xl font-extrabold uppercase">Head-to-head <span className="text-accent">specs</span></h2></div>
    <div className="grid gap-4 md:grid-cols-2">
      {[a,b].map((v, i) => <article key={v.id} className="min-w-0 overflow-hidden rounded-md border border-[#35353c] bg-[#151519]">
        <VehicleImage vehicle={v} className="h-52 sm:h-64" />
        <div className="border-b border-white/10 p-4"><p className={`text-sm font-bold uppercase tracking-widest ${i ? 'text-[#7bb9ff]' : 'text-accent'}`}>Car {i ? 'B' : 'A'}</p><h3 className="font-display text-4xl font-bold uppercase">{v.manufacturer} {v.model}</h3><p className="text-sm text-muted">{v.year} · {v.generation} · {v.variant}</p></div>
        <dl>{rows.map(([key, label, unit, icon]) => {
          const value = v[key]
          const isWinner = competitive.some(k => k === key && winner(a, b, k) === (i ? 'b' : 'a'))
          return <div key={key} className={`flex min-h-[73px] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10 px-4 py-2 ${isWinner ? 'bg-emerald-400/10' : ''}`}>
            <dt className="flex items-center gap-2 text-sm text-muted"><Icon name={icon} className="size-4" />{label}</dt>
            <dd className={`text-right ${isWinner ? 'text-emerald-300' : ''} ${typeof value === 'number' && key !== 'price' ? 'font-display text-3xl font-bold' : 'text-sm font-semibold'}`}>{value == null ? 'Unavailable' : key === 'price' && v.priceRange ? `KSh ${v.priceRange[0].toLocaleString('en-KE')}–${v.priceRange[1].toLocaleString('en-KE')}` : key === 'price' ? `KSh ${value.toLocaleString('en-KE')}` : key === 'speed' && v.speedLowerBound ? `>${value}` : value}{value != null && unit && <small className="ml-1 font-sans text-sm font-medium">{unit}</small>}{isWinner && <span className="ml-2 inline-flex rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-emerald-300">Leader</span>}</dd>
          </div>
        })}</dl>
        <div className="min-h-28 space-y-1 p-4 text-sm leading-relaxed text-muted">{v.sources.length ? v.sources.map(s => <p key={s.url}><a className="text-accent underline underline-offset-4" href={s.url} target="_blank" rel="noreferrer">{s.name}</a> — {s.type}.</p>) : <p>No verified performance figures are published in this catalog for this vehicle.</p>}{v.verified && <p>Source checked <time dateTime={v.verified}>{v.verified}</time>.</p>}</div>
      </article>)}
    </div>
    <div className="mt-6 rounded-md border border-emerald-400/30 bg-gradient-to-br from-emerald-950/70 via-[#151519] to-[#1b1514] p-5 shadow-lg shadow-emerald-950/20 sm:p-7">
      <Label>THE FINISH LINE</Label><h2 className="mb-4 mt-1 flex items-center gap-3 font-display text-4xl font-bold uppercase"><Icon name="trophy" className="size-7 text-emerald-300" /> Performance Verdict</h2>
      <div role="status" aria-live="polite" className="rounded-md border border-white/10 bg-black/20 p-4 sm:p-5">
        <p className={`font-display text-3xl font-bold leading-tight sm:text-4xl ${verdict.outcome === 'winner' ? 'text-emerald-300' : verdict.outcome === 'tie' ? 'text-amber-200' : 'text-white'}`}>{verdict.headline}</p>
        <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">{verdict.detail}</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Quarter-mile time decides the winner; top speed breaks an exact tie.</p>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{competitive.map((metric, i) => { const result = outcomes[i]; const v = result === 'a' ? a : result === 'b' ? b : null; return <div key={metric} className="rounded border border-white/10 bg-[#121214] px-3 py-2"><p className="text-sm text-muted">{['Higher horsepower', 'Higher torque', 'Faster quarter mile', 'Higher top speed'][i]}</p><p className="mt-1 font-display text-xl font-bold">{v?.model ?? (result === 'tie' ? 'Tie' : 'Insufficient data')}</p></div> })}</div>
      <p className="mt-2 text-sm leading-relaxed text-muted">Drivetrain: {a.drivetrain && b.drivetrain ? (a.drivetrain === b.drivetrain ? `Both use ${a.drivetrain}.` : `${a.model} uses ${a.drivetrain}; ${b.model} uses ${b.drivetrain}.`) : 'Not enough data to compare.'} Price: {a.price != null && b.price != null ? `KSh ${Math.abs(a.price - b.price).toLocaleString('en-KE')} estimated midpoint difference.` : 'Kenyan market estimates unavailable for this pair.'} Neither category is scored. Price ranges are estimates, not offers.</p>
    </div>
  </section>
}
function ComparePreview() {
  return <section className="bg-[#0b0b0d] py-12"><div className={wrap}>
    <div className="mb-7 flex flex-col items-center text-center"><Label>THE MATCHUP</Label><h2 className="mt-1 font-display text-5xl font-extrabold uppercase sm:text-6xl">Head-to-head <span className="text-accent">comparison</span></h2><p className="mt-2 text-sm text-muted">Two machines. One side-by-side breakdown.</p></div>
    <div className="relative grid gap-4 md:grid-cols-2">{defaults.map((slot, i) => { const v = getVehicle(slot)!; return <a key={v.id} href="#compare" className="group relative overflow-hidden rounded border border-[#35353c] bg-[#17171b] hover:border-accent">
      <VehicleImage vehicle={v} className="h-[215px] sm:h-[250px]" />
      <span className={`absolute left-4 top-4 rounded px-2.5 py-1 text-[12px] font-extrabold text-black ${i ? 'bg-[#66adff]' : 'bg-accent'}`}>CAR {i ? 'B' : 'A'}</span><div className="flex items-center justify-between gap-3 px-4 py-3"><div><h3 className="font-display text-3xl leading-none font-bold uppercase">{v.manufacturer} {v.model}</h3><p className="mt-1 text-sm text-muted">{v.year} · {v.generation} · {v.variant}</p></div><Icon name="arrow" className="size-5 text-accent" /></div>
    </a> })}<span className="pointer-events-none absolute left-1/2 top-[42%] hidden size-12 -translate-x-1/2 place-items-center rounded-full border border-accent bg-[#101013] font-display text-2xl font-extrabold text-accent md:grid">VS</span></div>
    <div className="mt-6 text-center"><a className={primary} href="#compare">BUILD YOUR MATCHUP <Icon name="arrow" /></a></div>
  </div></section>
}
function About() {
  return <section id="about" className="relative isolate scroll-mt-[72px] overflow-hidden border-y border-white/10 bg-[#0e0d0d] py-16 sm:py-24"><img src={`${assets}culture.webp`} alt="" onError={e => { e.currentTarget.hidden = true }} className="absolute inset-0 -z-20 size-full object-cover object-[63%_55%]" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0d0c0ce8,#0d0c0c55)]" /><div className={wrap}><Label>BUILT FOR ENTHUSIASTS</Label><h2 className="mt-2 font-display text-5xl font-extrabold uppercase sm:text-6xl">More than <span className="text-accent">numbers.</span></h2><p className="mb-6 mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#d1d1d7]">From rally-bred legends to American muscle and race-inspired supercars, every machine has a story. Compare published specifications where available, with clearly labeled performance and Kenyan price estimates when exact data or local listings are unavailable.</p><a className={secondary} href="#brands">EXPLORE THE GARAGE <Icon name="arrow" /></a></div></section>
}
function Footer() {
  return <footer className="bg-[#0d0d0f]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-7`}><Logo /><p className="text-sm text-muted">You select, we spec. · © {new Date().getFullYear()} Performance Checker</p><a href="#home" className="flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Back to top ↑</a></div></footer>
}
function route() { return location.hash.slice(1).split('?')[0] || 'home' }
export default function App() {
  const [hash, setHash] = useState(() => location.hash === '#compare' ? 'home' : route())
  const [initial] = useState(getInitial)
  const [slots, setSlots] = useState(initial.slots)
  const [compared, setCompared] = useState(initial.compared)
  const [message, setMessage] = useState(initial.invalid ? 'This comparison link is invalid or incomplete. Choose two vehicles to continue.' : '')
  const [resetKey, setResetKey] = useState(0)
  const [shareUrl, setShareUrl] = useState('')
  const a = getVehicle(slots[0]), b = getVehicle(slots[1])
  useLayoutEffect(() => {
    if (location.hash === '#compare') {
      history.replaceState(null, '', `${location.pathname}${location.search}#home`)
    }
    const onHash = () => {
      setHash(route())
      if (location.hash.startsWith('#compare?')) {
        const next = getInitial()
        setSlots(next.slots); setCompared(next.compared); setMessage(next.invalid ? 'This comparison link is invalid or incomplete.' : '')
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    if (hash === 'compare' || hash === 'home') window.scrollTo({ top: 0, behavior: 'instant' })
    else document.getElementById(hash)?.scrollIntoView()
  }, [hash])
  const linkFor = (left: Vehicle, right: Vehicle) => `#compare?${new URLSearchParams({ a: left.id, b: right.id })}`
  const sample = linkFor(vehicles[0], vehicles.find(v => v.manufacturer === 'Chevrolet Corvette')!)
  const cleanLink = () => { if (location.hash.startsWith('#compare?')) history.replaceState(null, '', '#compare') }
  function clear() { cleanLink(); setCompared(false); setMessage(''); setShareUrl('') }
  function showCompare(brand: string) {
    clear(); setSlots(prev => [toSlot(vehicles.find(v => v.manufacturer === brand)), prev[1]]); setResetKey(k => k + 1)
    location.hash = '#compare'
  }
  function compare() {
    if (!a || !b) { setMessage('Choose a vehicle for both Car A and Car B.'); return }
    if (!areDistinctVehicles(a, b)) { setMessage('Choose two different vehicles to compare.'); return }
    setMessage(''); setShareUrl(''); setCompared(true); history.replaceState(null, '', linkFor(a,b))
    requestAnimationFrame(() => {
      document.getElementById('results-heading')?.focus({ preventScroll: true })
      document.getElementById('results')?.scrollIntoView()
    })
  }
  function swap() {
    setSlots([slots[1], slots[0]]); setResetKey(k => k + 1); setShareUrl(''); setMessage('')
    if (compared && a && b) history.replaceState(null, '', linkFor(b, a))
  }
  async function share() {
    if (!areDistinctVehicles(a, b)) { setMessage('Select two different vehicles before sharing.'); return }
    const url = new URL(linkFor(a,b), location.href).href
    try { await navigator.clipboard.writeText(url); setMessage('Comparison link copied.'); setShareUrl('') }
    catch { setShareUrl(url); setMessage('Copy the comparison link below.') }
  }
  return <>
    <Navigation hash={hash} />
    {hash === 'compare' ? <main className={`${wrap} space-y-9 py-9 sm:py-13`}>
      <div><Label>THE MATCHUP</Label><h1 className="mt-2 font-display text-6xl leading-none font-extrabold uppercase sm:text-7xl">Compare <span className="text-accent">Cars</span></h1><p className="mt-3 text-[15px] text-muted">Choose any two different vehicles—even from the same manufacturer—and see how they stack up.</p><a href={sample} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">Try a sample comparison <Icon name="arrow" className="size-4" /></a></div>
      <div className="grid gap-4 md:grid-cols-2">{slots.map((slot, i) => <VehicleSelector key={`${resetKey}-${i}`} slot={slot} index={i} onChange={next => { clear(); setSlots(prev => prev.map((s, j) => j === i ? next : s)) }} />)}</div>
      <div>
        <div className="flex flex-wrap gap-3"><button className={primary} onClick={compare}>COMPARE CARS <Icon name="arrow" /></button><button className={secondary} onClick={swap}><Icon name="swap" /> SWAP</button><button className={secondary} onClick={() => { clear(); setSlots([toSlot(), toSlot()]); setResetKey(k => k + 1) }}><Icon name="reset" /> RESET</button><button className={secondary} onClick={share}><Icon name="link" /> SHARE LINK</button></div>
        {message && <p role="status" className="mt-3 text-sm font-semibold text-[#ffa489]">{message}</p>}
        {shareUrl && <label className="mt-3 block text-sm">Shareable URL<input readOnly className={`${field} mt-1 max-w-xl`} value={shareUrl} onFocus={e => e.target.select()} /></label>}
      </div>
      {compared && a && b && <Comparison a={a} b={b} />}
    </main> : <main><Hero /><BrandGarage onBrand={showCompare} /><ComparePreview /><About /></main>}
    <Footer />
  </>
}
