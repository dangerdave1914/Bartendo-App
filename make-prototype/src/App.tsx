import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { categories, makeQueue, makeVenues, patrons, stages } from './bartendo'
import type { Category, Drink, Line, Order, Venue } from './bartendo'
import Opening, { BartendoMark } from './Opening'

const emberMenu: Drink[] = [
  { name: 'Ember Old Fashioned', category: 'Signature', price: 12, description: 'Bourbon, burnt orange & aromatic bitters', base: 'Bourbon', abv: '28%', pour: '2 oz', glass: 'Rocks', flavor: 'Rich', ingredients: ['2 oz bourbon', '0.25 oz demerara syrup', '2 dashes aromatic bitters', '1 orange twist'], method: 'Stir over ice, strain over a large cube and express the orange twist.', tag: 'House special' },
  { name: 'Smoky Paloma', category: 'Signature', price: 12, description: 'Grapefruit, mezcal & a little heat', base: 'Mezcal', abv: '14%', pour: '2 oz', glass: 'Highball', flavor: 'Citrus / Smoky', ingredients: ['2 oz mezcal', '1 oz grapefruit juice', '0.5 oz lime juice', '2 oz grapefruit soda', '0.25 oz agave syrup', '1 grapefruit wheel'], method: 'Shake the mezcal, juices and agave with ice. Strain into a chilled highball, top with soda and garnish with grapefruit.', tag: 'Bartender’s pick' },
  { name: 'Midnight Margarita', category: 'Signature', price: 14, description: 'Reposado, fresh lime & black sea salt', base: 'Tequila', abv: '20%', pour: '2 oz', glass: 'Coupe', flavor: 'Tart', ingredients: ['2 oz reposado tequila', '1 oz lime juice', '0.75 oz orange liqueur', '1 tsp black sea salt'], method: 'Shake with ice and strain into a chilled, salt-rimmed coupe.', sold: true },
  { name: 'Espresso Martini', category: 'Cocktails', price: 14, description: 'Fresh espresso, vodka & coffee liqueur', base: 'Vodka', abv: '18%', pour: '1.5 oz', glass: 'Coupe', flavor: 'Roasty', ingredients: ['1.5 oz vodka', '1 oz espresso', '0.75 oz coffee liqueur', '3 coffee beans'], method: 'Shake hard with ice, double-strain into a coupe and garnish with coffee beans.', note: 'Contains caffeine.' },
  { name: 'Classic Negroni', category: 'Cocktails', price: 13, description: 'Dry gin, red bitters & sweet vermouth', base: 'Gin', abv: '24%', pour: '1 oz', glass: 'Rocks', flavor: 'Bitter', ingredients: ['1 oz dry gin', '1 oz red bitters', '1 oz sweet vermouth', '1 orange twist'], method: 'Stir with ice, strain over a large cube and finish with an orange twist.' },
  { name: 'Night Shift Pilsner', category: 'Beer', price: 8, description: 'Crisp, clean & lightly floral', base: 'Pilsner', abv: '4.8%', pour: '16 oz', glass: 'Pilsner', flavor: 'Crisp', ingredients: ['16 oz pilsner'], method: 'Pour into a chilled pilsner glass.', note: 'Contains barley (gluten).' },
  { name: 'Golden Hour IPA', category: 'Beer', price: 9, description: 'Hazy hops with a punch of tropical fruit', base: 'IPA', abv: '6.2%', pour: '16 oz', glass: 'Pint', flavor: 'Tropical', ingredients: ['16 oz hazy IPA'], method: 'Pour into a chilled pint glass.', note: 'Contains barley (gluten).' },
  { name: 'After Dark Pinot', category: 'Wine', price: 12, description: 'Silky cherry, cranberry & a hint of spice', base: 'Pinot Noir', abv: '13%', pour: '5 oz', glass: 'Wine', flavor: 'Juicy', ingredients: ['5 oz Pinot Noir'], method: 'Serve slightly chilled in a red wine glass.', note: 'Contains sulfites.' },
  { name: 'First Light Brut', category: 'Wine', price: 12, description: 'Dry bubbles, green apple & lemon zest', base: 'Brut', abv: '11%', pour: '5 oz', glass: 'Flute', flavor: 'Dry', ingredients: ['5 oz sparkling brut'], method: 'Pour well chilled into a flute.', note: 'Contains sulfites.' },
  { name: 'Reposado Shot', category: 'Shots', price: 8, description: 'Oak-rested agave with a touch of vanilla', base: 'Tequila', abv: '40%', pour: '1 oz', glass: 'Shot', flavor: 'Oaky', ingredients: ['1 oz reposado tequila'], method: 'Serve neat in a shot glass.' },
  { name: 'Green Tea Shot', category: 'Shots', price: 8, description: 'Irish whiskey, peach & a bright citrus finish', base: 'Whiskey', abv: '17%', pour: '1 oz', glass: 'Shot', flavor: 'Sweet', ingredients: ['0.5 oz Irish whiskey', '0.5 oz peach schnapps', '0.5 oz sour mix'], method: 'Shake with ice and strain into a shot glass.' },
  { name: 'Hibiscus Afterglow', category: 'Non-Alcoholic', price: 8, description: 'Hibiscus, lime & a little fizz', base: 'Hibiscus', abv: '0%', pour: '8 oz', glass: 'Highball', flavor: 'Floral', ingredients: ['4 oz hibiscus tea', '0.5 oz lime juice', '3.5 oz soda water'], method: 'Build over ice in a highball and give it a gentle stir.' },
]

const icons: Record<string, ReactNode> = {
  cocktail: <><path d="M4 4h16l-8 9zM12 13v7m-4 0h8M8 7h8"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  left: <path d="m14 6-6 6 6 6"/>, right: <path d="m10 6 6 6-6 6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  plus: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  star: <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/>,
  drop: <path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/>,
  percent: <><path d="m5 19 14-14"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/></>,
  measure: <path d="m7 4 3 7-4 9h12l-4-9 3-7zM10 11h4"/>,
  glass: <path d="M6 3h12l-2 18H8zM7 10h10"/>,
  flavor: <path d="M20 4C9 3 3 8 5 15c2 5 12 5 15-11ZM4 21l10-10"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  bag: <><path d="M5 8h14l1 12H4zM9 9V6a3 3 0 0 1 6 0v3"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  person: <><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
  settings: <><path d="M4 6h16M4 12h16M4 18h16"/><path d="M8 4v4m8 2v4m-5 2v4"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-6 5 6"/></>,
}
function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

function DecoFan({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 80 42" fill="none" stroke="currentColor" strokeWidth="1.1" className={className}>
    <path d="M3 34h10v-8h8v-8h9v-8h10V3l10 7v8h9v8h8v8h10M3 39h74M13 34l27 5 27-5M21 26l19 13 19-13M30 18l10 21 10-21M40 10v29"/>
  </svg>
}

function DecoRule({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none flex items-center gap-2 text-brass ${className}`}>
    <span className="h-[5px] flex-1 border-y border-current/60"/>
    <svg viewBox="0 0 30 14" className="h-3.5 w-[30px] shrink-0" fill="none" stroke="currentColor"><path d="m0 7 5-3 5 3-5 3Zm8 0 7-6 7 6-7 6Zm12 0 5-3 5 3-5 3Z"/></svg>
    <span className="h-[5px] flex-1 border-y border-current/60"/>
  </div>
}

function DecoCorners({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-2 ${className}`}>
    {['top-0 left-0', 'top-0 right-0 rotate-90', 'bottom-0 right-0 rotate-180', 'bottom-0 left-0 -rotate-90'].map(position => <svg key={position} className={`absolute size-8 sm:size-11 ${position}`} viewBox="0 0 40 40" fill="none" stroke="currentColor">
      <path d="M1 39V1h38M5 32V5h27M9 25V9h16M9 15l6-6m-6 13L22 9"/>
    </svg>)}
  </div>
}

const money = (amount: number) => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`
const roundButton = 'grid size-11 shrink-0 place-items-center rounded-full border border-line bg-panel text-paper transition-colors hover:border-amber hover:text-amber disabled:opacity-40'
const primary = 'flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber px-3.5 text-sm font-bold text-[#251609] transition-colors hover:bg-[#ffd19b] disabled:cursor-not-allowed disabled:bg-[#47372f] disabled:text-paper'
const label = 'text-sm font-bold uppercase tracking-[0.15em]'
const cardWidth = 'w-[78vw] max-w-[440px]'

function DrinkPhoto({ drink: d, className }: { drink: Drink; className: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative isolate overflow-hidden bg-[#291a15] ${className}`}>
    {failed || !d.photo ? <div className="grid size-full place-content-center justify-items-center gap-2 bg-[radial-gradient(ellipse,var(--venue-shadow,#512c1b),#111012)] text-sm text-amber"><Icon name={d.category === 'Beer' ? 'glass' : 'cocktail'} size={58}/>{failed && 'Photo unavailable'}</div>
      : <img src={d.photo} alt={d.name} className={`size-full animate-[photo-focus_.23s_ease-out] object-cover ${d.sold ? 'grayscale-[.8]' : ''}`} onError={() => setFailed(true)} draggable={false}/>}
    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-black/30"/>
  </div>
}

function PreviewCard({ drink: d, direction, onSelect }: { drink: Drink; direction: -1 | 1; onSelect: () => void }) {
  return <button type="button" aria-label={`Show ${d.name}${d.sold ? ', sold out' : ''}`} onClick={onSelect}
    className={`absolute top-[10%] ${cardWidth} touch-pan-y overflow-hidden rounded-[24px] border border-line bg-panel text-left shadow-2xl transition-[filter] hover:brightness-125 ${direction === -1 ? 'right-[calc(50%+min(17vw,174px))] -rotate-3' : 'left-[calc(50%+min(17vw,174px))] rotate-3'} scale-[.84]`}>
    <DrinkPhoto key={d.name} drink={d} className="h-[179px] brightness-[.65] sm:h-[218px]"/>
    <div className="space-y-2 px-5 py-5">
      <div className="flex justify-between gap-2 font-display text-xl font-bold"><span>{d.name}</span><span className="text-amber">{money(d.price)}</span></div>
      <p className="text-sm text-muted">{d.description}</p>
      <p className="mt-3 text-sm font-bold tracking-wide text-amber">{d.sold ? 'Sold out' : d.category}</p>
    </div>
  </button>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current!; dialog.showModal(); return () => dialog.close() }, [])
  return <dialog ref={ref} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }}
    aria-labelledby="dialog-title" className="fixed inset-0 m-auto max-h-[86dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[23px] border border-line bg-panel p-0 text-paper shadow-2xl backdrop:bg-black/75">
    <div className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className="font-display text-2xl font-bold">{title}</h2><button className={roundButton} aria-label="Close dialog" onClick={close}><Icon name="close"/></button></div>
      {children}
    </div>
  </dialog>
}

const optionNames = ['Make it a double', 'Request no ice', 'Add a salt rim']
const tabTotal = (lines: Line[]) => lines.reduce((sum, line) => sum + line.count * line.price, 0)
const orderTotal = (order: Order) => order.subtotal + order.fee + order.tip
const tipRecipient = (order: Order) => order.tipTo === 'maker' ? order.maker ?? 'Whoever makes it' : order.tipTo
const timeLabel = (time: number) => new Date(time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
const field = 'min-h-11 w-full rounded-xl border border-line bg-night px-3 py-2 text-sm text-paper'
const surface = 'rounded-2xl border border-line bg-panel'
const chip = (active: boolean) => `flex min-h-11 items-center justify-center gap-2 rounded-full border px-3.5 text-sm font-bold ${active ? 'border-amber bg-amber text-[#251609]' : 'border-line bg-night/60 text-muted hover:border-amber hover:text-paper'}`
type View = 'patron' | 'bar' | 'venue'

export default function App() {
  const [opening, setOpening] = useState(true)
  const arrivalLink = useRef<HTMLButtonElement>(null)
  const [venues, setVenues] = useState(() => makeVenues(emberMenu))
  const [venueIndex, setVenueIndex] = useState(0)
  const [queues, setQueues] = useState(() => makeVenues(emberMenu).map(venue => makeQueue(venue, Date.now())))
  const [view, setView] = useState<View>('patron')
  const [step, setStep] = useState<'arrival' | 'menu' | 'ticket'>('arrival')
  const [identity, setIdentity] = useState(0)
  const [staffIndex, setStaffIndex] = useState(0)
  const [tipPct, setTipPct] = useState(20)
  const [tipTo, setTipTo] = useState('maker')
  const [offset, setOffset] = useState(0)
  const [checkedIn, setCheckedIn] = useState(() => Date.now() - 12 * 60_000)
  const [index, setIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const [options, setOptions] = useState<string[]>([])
  const [cart, setCart] = useState<Line[]>([])
  const [modal, setModal] = useState<'search' | 'checkout' | null>(null)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [now, setNow] = useState(Date.now)
  const [drag, setDrag] = useState(0)
  const start = useRef<{ x: number; y: number; time: number } | null>(null)
  const ignoreClick = useRef(false)
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([])
  const venue = venues[venueIndex]
  const drinks = venue.menu
  const orders = queues[venueIndex]
  const patron = patrons[identity]
  const mine = orders.filter(order => order.identity === identity)
  const ticket = mine[mine.length - 1]
  const activeCount = orders.filter(order => order.stage !== 'done').length
  const newCount = orders.filter(order => order.stage === 'new').length
  const d = drinks[index]
  const lastCall = !venue.open
  const demoNow = now + offset
  const alcoholUnits = (line: Pick<Line, 'index' | 'options' | 'count'>) => drinks[line.index].abv === '0%' ? 0 : line.count * (line.options.includes(optionNames[0]) ? 2 : 1)
  const lastAlcohol = mine.filter(order => order.items.some(item => alcoholUnits(item) > 0)).at(-1)?.placed
  const seconds = lastAlcohol ? Math.max(0, Math.ceil((lastAlcohol + venue.pace * 60_000 - demoNow) / 1000)) : 0
  const used = cart.reduce((sum, line) => sum + alcoholUnits(line), 0)
  const units = options.includes(optionNames[0]) ? 2 : 1
  const price = d.price + (units === 2 ? 5 : 0)
  const paced = !!seconds && d.abv !== '0%'
  const ageBlocked = !patron.verified && d.abv !== '0%'
  const limit = d.abv === '0%' ? 4 : Math.floor((venue.limit - used) / units)
  const count = Math.max(1, Math.min(quantity, limit))
  const cartCount = cart.reduce((sum, line) => sum + line.count, 0)
  const countdown = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const subtotal = tabTotal(cart)
  const fee = venue.fee === 'patron' ? cartCount : 0
  const tip = Math.round(subtotal * tipPct) / 100
  const canOrder = venue.open && cartCount > 0 && (!used || (patron.verified && !seconds && used <= venue.limit)) && !cart.some(line => drinks[line.index].sold)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!opening) arrivalLink.current?.focus()
  }, [opening])

  useEffect(() => {
    const chip = chipRefs.current[categories.indexOf(d.category)]
    const row = chip?.parentElement
    if (chip && row && row.scrollWidth > row.clientWidth) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2
  }, [d.category, view, step])

  function navigate(next: View) {
    setView(next); window.scrollTo(0, 0)
  }
  function go(next: typeof step) {
    setStep(next); window.scrollTo(0, 0)
  }
  function updateVenue(patch: Partial<Venue>) {
    setVenues(previous => previous.map((item, i) => i === venueIndex ? { ...item, ...patch } : item))
  }
  function updateOrders(next: (current: Order[]) => Order[]) {
    setQueues(previous => previous.map((list, i) => i === venueIndex ? next(list) : list))
  }
  function switchVenue(next: number) {
    setVenueIndex(next); setCart([]); setStaffIndex(0); setTipTo('maker'); setTipPct(20)
    setCheckedIn(demoNow); setIndex(0); setOptions([]); setExpanded(false); setQuantity(1)
    go('arrival'); navigate('patron')
  }
  function placeOrder() {
    if (!canOrder) return
    const order: Order = {
      number: Math.max(102, ...orders.map(item => item.number)) + 1, patron: patron.short,
      identity, placed: demoNow, items: cart.map(line => ({ ...line, name: drinks[line.index].name })),
      subtotal, fee, tip, tipTo, stage: 'new', sealed: false,
    }
    updateOrders(previous => [...previous, order])
    if (venue.fee === 'venue') updateVenue({ month: Math.min(150, venue.month + cartCount) })
    setCart([]); setModal(null); setNotice('Order placed in the demo bar queue.'); go('ticket')
  }
  function changeOrder(number: number, action: 'start' | 'seal' | 'ready' | 'handoff', sealed = false) {
    updateOrders(previous => previous.map(order => {
      if (order.number !== number) return order
      if (action === 'start' && order.stage === 'new') return { ...order, stage: 'making', maker: venue.staff[staffIndex] }
      if (action === 'seal' && order.stage === 'making') return { ...order, sealed }
      if (action === 'ready' && order.stage === 'making' && order.sealed) return { ...order, stage: 'ready' }
      if (action === 'handoff' && order.stage === 'ready') return { ...order, stage: 'done' }
      return order
    }))
  }

  function select(next: number) {
    setIndex(((next % drinks.length) + drinks.length) % drinks.length)
    setExpanded(false); setOptions([]); setQuantity(1)
  }
  function add() {
    if (d.sold || lastCall || paced || ageBlocked || limit < 1) return
    const key = options.join('|')
    setCart(lines => {
      const match = lines.findIndex(line => line.index === index && line.options.join('|') === key)
      return match < 0 ? [...lines, { index, count, options, price }]
        : lines.map((line, i) => i === match ? { ...line, count: line.count + count } : line)
    })
    setNotice(`Added ${count} × ${d.name} to your tab.`); setQuantity(1)
  }
  function pointerDown(e: PointerEvent) {
    ignoreClick.current = false
    if (e.button !== 0 || (e.target as HTMLElement).closest('button:not([data-swipe]), input, label')) return
    start.current = { x: e.clientX, y: e.clientY, time: Date.now() }
  }
  function pointerMove(e: PointerEvent) {
    if (!start.current) return
    const x = e.clientX - start.current.x
    if (Math.abs(x) > Math.abs(e.clientY - start.current.y)) setDrag(Math.min(130, Math.max(-130, x)))
  }
  function pointerEnd(e: PointerEvent) {
    const begin = start.current
    start.current = null; setDrag(0)
    if (!begin) return
    const x = e.clientX - begin.x
    if (Math.abs(x) > 34 && Math.abs(x) > Math.abs(e.clientY - begin.y)) {
      ignoreClick.current = true
      const fast = Math.abs(x) > 130 && Math.abs(x) / Math.max(1, Date.now() - begin.time) > 0.75
      select(index + (x < 0 ? 1 : -1) * (fast ? Math.min(3, Math.ceil(Math.abs(x) / 160)) : 1))
    }
  }
  function toggleOptions(option: string) {
    setOptions(previous => previous.includes(option) ? previous.filter(item => item !== option) : optionNames.filter(item => previous.includes(item) || item === option))
    setQuantity(1)
  }
  const close = () => setModal(null)

  if (opening) return <Opening enter={() => setOpening(false)}/>

  return <div style={view === 'patron' ? { '--color-amber': venue.color, '--venue-shadow': venue.shadow, '--venue-display': `"${venue.display}", Georgia, serif` } as CSSProperties : undefined}
    className={`min-h-dvh bg-[radial-gradient(ellipse_at_50%_45%,var(--venue-shadow,#29201d),#100e0e_68%)] ${view === 'patron' && step === 'menu' ? 'pb-[110px]' : 'pb-10'}`}>
    <header className="border-b border-line/80 bg-night/80">
      <div className="mx-auto flex min-h-[70px] max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8">
        <button ref={arrivalLink} className="flex min-h-11 items-center gap-2" onClick={() => { navigate('patron'); go('arrival') }} aria-label="Bartendo arrival">
          <BartendoMark className="w-9 shrink-0 text-[#fff1dd]"/>
          <span className="font-display text-[23px] leading-none font-bold tracking-[-.055em] text-[#fff1dd] sm:text-[27px]">bartendo</span>
        </button>
        <nav aria-label="Bartendo views" className="order-last flex w-full gap-1 rounded-xl border border-line bg-[#181413] p-1 sm:order-0 sm:w-auto">
          {([['patron', 'Patron', 'person'], ['bar', 'Bar', 'cocktail'], ['venue', 'Venue', 'settings']] as const).map(([key, text, icon]) => <button key={key}
            className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-bold sm:px-4 ${view === key ? 'satin-selected text-[#251609]' : 'text-muted hover:text-paper'}`}
            aria-current={view === key ? 'page' : undefined} onClick={() => navigate(key)}>
            <Icon name={icon} size={15}/>{text}{key === 'bar' && newCount > 0 && <span className={`rounded-full px-1.5 text-xs ${view === key ? 'bg-[#251609] text-amber' : 'bg-line text-paper'}`}>{newCount}</span>}
          </button>)}
        </nav>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-amber"><span className="hidden sm:inline"><Icon name="pin" size={16}/></span><select aria-label="Active venue" value={venueIndex} onChange={e => switchVenue(Number(e.target.value))} className={`${field} max-w-[128px] px-2.5 font-bold min-[370px]:max-w-[155px] sm:max-w-none`}>
            {venues.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}
          </select></label>
          {view === 'patron' && step === 'menu' && <button className={`${roundButton} hidden sm:grid`} aria-label="Search drinks" onClick={() => { setSearch(''); setModal('search') }}><Icon name="search" size={19}/></button>}
        </div>
      </div>
    </header>

    <main>
      {view === 'patron' && step === 'arrival' && <Arrival venue={venue} patron={patron} checkedIn={checkedIn} active={activeCount} ticket={ticket}
        browse={() => go('menu')} viewTicket={() => go('ticket')} replayOpening={() => { window.scrollTo(0, 0); setOpening(true) }} swap={() => { setIdentity(1 - identity); setCart([]); setCheckedIn(demoNow); setNotice('Demo ID switched.') }}/>}
      {view === 'patron' && step === 'ticket' && ticket && <Ticket venue={venue} order={ticket} total={mine.reduce((sum, order) => sum + orderTotal(order), 0)} browse={() => go('menu')}/>}
      {view === 'bar' && <BarBoard venue={venue} orders={orders} staffIndex={staffIndex} setStaffIndex={setStaffIndex} changeOrder={changeOrder}/>}
      {view === 'venue' && <VenueSettings key={venue.name} venue={venue} update={updateVenue} demoTime={demoNow}
        advance={() => setOffset(offset + 15 * 60_000)} replay={() => { navigate('patron'); go('arrival') }}
        reset={() => { const original = makeVenues(emberMenu)[venueIndex]; updateVenue(original); updateOrders(() => makeQueue(original, Date.now())); setOffset(0); switchVenue(venueIndex); setCheckedIn(Date.now()) }}/>}
      {view === 'patron' && step === 'menu' && <section aria-label="Drink menu">
        <div className="px-3 pt-5 text-center sm:pt-7">
          <div className={`flex items-center justify-center gap-3 text-amber ${label}`}><DecoFan className="w-8 -rotate-90 text-brass"/> {venue.name} <DecoFan className="w-8 rotate-90 text-brass"/></div>
          <h1 className="mt-2 text-[42px] leading-[.99] tracking-[-.045em] [font-family:var(--venue-display)] sm:text-[62px]">The Drinks List<span className="text-amber">.</span></h1>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 text-sm text-muted">
            <span>Swipe to explore. Pick up at the bar.</span>
            <button className="flex min-h-11 items-center gap-1.5 font-bold text-amber hover:underline" onClick={() => { setSearch(''); setModal('search') }}><Icon name="search" size={15}/> Search menu</button>
            {ticket && <button className="min-h-11 font-bold text-amber hover:underline" onClick={() => go('ticket')}>View ticket #{ticket.number}</button>}
          </div>
        </div>
        <div aria-label="Drink categories" className="relative mx-auto flex w-fit max-w-full gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {categories.map((category, i) => drinks.some(item => item.category === category) && <button key={category} ref={el => { chipRefs.current[i] = el }} aria-pressed={d.category === category}
            onClick={() => select(drinks.findIndex(item => item.category === category))}
            className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold whitespace-nowrap transition-colors sm:px-4 ${d.category === category ? 'satin-selected border-amber text-[#26170c]' : 'border-line bg-panel text-muted hover:border-amber hover:text-paper'}`}>
            {category === 'Signature' && <Icon name="star" size={13}/>} {category}
          </button>)}
        </div>
        {lastCall && <div className="mx-auto mt-2 w-fit rounded-lg border border-amber/50 bg-panel px-4 py-2 text-sm text-amber">Last call has passed. The bar is no longer taking orders.</div>}

        <div className="relative mx-auto mt-2 max-w-[1170px] overflow-hidden pt-1 pb-2 sm:mt-3" onPointerDown={pointerDown} onPointerMove={pointerMove}
          onPointerUp={pointerEnd} onPointerLeave={() => { start.current = null; setDrag(0) }} onPointerCancel={() => { start.current = null; setDrag(0) }}
          onClickCapture={e => { if (ignoreClick.current) { e.preventDefault(); e.stopPropagation(); ignoreClick.current = false } }}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); select(index + (e.key === 'ArrowLeft' ? -1 : 1)) }
          }}
          role="region" aria-roledescription="carousel" aria-label="Browse drinks" tabIndex={0}>
          <div className="relative isolate touch-pan-y select-none transition-transform duration-200" style={{ transform: `translateX(${drag * .46}px) rotate(${drag * .012}deg)` }}>
            {([-1, 1] as const).map(direction => {
              const neighbor = (index + direction + drinks.length) % drinks.length
              return <PreviewCard key={direction} direction={direction} drink={drinks[neighbor]} onSelect={() => select(neighbor)}/>
            })}
            <article className={`relative z-10 mx-auto ${cardWidth} overflow-hidden rounded-lg border border-brass/65 bg-panel shadow-[0_18px_60px_-17px_#000,0_0_52px_-25px_#d58253]`} aria-label={`${index + 1} of ${drinks.length}: ${d.name}`}>
              <div className="relative border-b border-brass/50">
                <DrinkPhoto drink={d} key={d.name} className="h-[168px] sm:h-[218px]"/>
                <DecoCorners className="text-amber/65"/>
                {(d.sold || d.tag) && <span className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-bold tracking-[.07em] uppercase sm:top-4 sm:left-4 ${d.sold ? 'border-[#c1aca1] bg-[#322a27] text-paper' : 'border-[#ab7b4e] bg-[#2c1b13] text-amber'}`}>
                  {!d.sold && <Icon name="star" size={12}/>} {d.sold ? 'Sold out' : d.tag}
                </span>}
                <p className="absolute top-3 right-3 rounded-[10px] border border-[#765538] bg-[#20140e] px-2.5 py-1 font-display text-xl font-bold text-amber sm:top-4 sm:right-4 sm:text-[24px]">{money(price)}</p>
                <button data-swipe className="absolute inset-0 w-full focus-visible:-outline-offset-4" aria-label={`${expanded ? 'Collapse' : 'Expand'} ${d.name} recipe`} aria-expanded={expanded} aria-controls="drink-details" onClick={() => setExpanded(!expanded)}/>
              </div>
              <div className="px-3.5 pt-3 pb-3.5 sm:px-5 sm:pt-3.5 sm:pb-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="min-w-0 font-display text-[26px] leading-[1.04] font-bold tracking-[-.05em] sm:text-[32px]">{d.name}</h2>
                  <button className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-amber hover:border-amber" aria-label={expanded ? 'Collapse recipe and options' : 'Expand recipe and options'} aria-expanded={expanded} aria-controls="drink-details" onClick={() => setExpanded(!expanded)}><Icon name={expanded ? 'minus' : 'plus'} size={17}/></button>
                </div>
                <p className="text-sm text-muted">{d.description}</p>
                <ul className="mt-2.5 flex flex-wrap gap-1 sm:gap-1.5" aria-label="Drink specifications">
                  {([['drop', d.base], ['percent', d.abv], ['measure', d.pour], ['glass', d.glass], ['flavor', d.flavor]]).map(([icon, value]) => <li key={icon} className="flex items-center gap-1 rounded-full border border-line bg-[#251e1b] px-2 py-0.5 text-sm leading-5 whitespace-nowrap text-paper"><span className="text-amber"><Icon name={icon} size={13}/></span>{value}</li>)}
                </ul>
                <DecoRule className="mt-3"/>
                <div className="mt-1 flex items-center justify-between gap-1.5">
                  <h3 className={`${label} text-muted`}>Ingredients</h3>
                  <button className="flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold text-amber hover:underline" aria-expanded={expanded} aria-controls="drink-details" onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide recipe' : 'Full recipe'}<Icon name={expanded ? 'minus' : 'right'} size={14}/></button>
                </div>
                <ul aria-label={expanded ? 'All ingredients' : 'Main ingredients'} className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-paper">
                  {d.ingredients.slice(0, expanded ? undefined : 3).map(item => <li className="flex items-baseline gap-1.5" key={item}><span aria-hidden="true" className="size-1 shrink-0 self-center rounded-full bg-amber"/>{item}</li>)}
                </ul>
                {d.note && <p className="mt-2 flex items-center gap-2 text-sm text-amber"><Icon name="info" size={15}/>{d.note}</p>}
                <div id="drink-details" hidden={!expanded} className="mt-3 space-y-3 rounded-xl border border-line bg-night/70 p-3">
                  {d.method && <div><h3 className={`${label} text-amber`}>Preparation</h3><p className="mt-1 text-sm text-muted">{d.method}</p></div>}
                  {!d.sold && <fieldset><legend className={`${label} text-amber`}>Customize</legend>
                    {(d.abv === '0%' ? optionNames.slice(1) : optionNames).map(option => <label key={option} className="flex min-h-11 cursor-pointer items-center gap-2.5 border-b border-line text-sm last:border-none">
                      <input type="checkbox" className="size-4 accent-amber" checked={options.includes(option)} disabled={option === optionNames[0] && !options.includes(option) && venue.limit - used < 2} onChange={() => toggleOptions(option)}/>{option}{option === optionNames[0] && <span className="ml-auto text-muted">+$5</span>}
                    </label>)}
                  </fieldset>}
                </div>
                <div className="mt-3.5">
                  {d.sold || lastCall || paced || ageBlocked || limit < 1 ? <div className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-[#291f1b] px-2 text-center text-sm font-bold text-amber">
                    <Icon name={paced && !d.sold && !lastCall && !ageBlocked ? 'clock' : 'info'}/>{d.sold ? 'Sold out' : lastCall ? 'Ordering closed' : ageBlocked ? '21+ verification required' : paced ? `Next drink available in ${countdown}` : 'Alcohol limit for this order'}
                  </div> : <div className="flex gap-2">
                    <div className="flex shrink-0 items-center rounded-xl border border-line bg-night/60" aria-label="Quantity">
                      <button className="grid size-11 place-items-center rounded-l-xl hover:text-amber disabled:text-muted" aria-label="Decrease quantity" disabled={count <= 1} onClick={() => setQuantity(count - 1)}><Icon name="minus" size={15}/></button>
                      <output aria-label="Quantity" className="min-w-3 text-center text-sm font-bold tabular-nums">{count}</output>
                      <button className="grid size-11 place-items-center rounded-r-xl hover:text-amber disabled:text-muted" aria-label="Increase quantity" disabled={count >= limit} onClick={() => setQuantity(count + 1)}><Icon name="plus" size={15}/></button>
                    </div>
                    <button className={`${primary} flex-1 px-2`} onClick={add}>Add to Order <Icon name="arrow" size={16}/></button>
                  </div>}
                </div>
              </div>
            </article>
          </div>
          <button className={`${roundButton} absolute top-[42%] left-[max(4px,calc(50%-365px))] z-20`} aria-label="Previous drink" onClick={() => select(index - 1)}><Icon name="left"/></button>
          <button className={`${roundButton} absolute top-[42%] right-[max(4px,calc(50%-365px))] z-20`} aria-label="Next drink" onClick={() => select(index + 1)}><Icon name="right"/></button>
        </div>
        <div className="mx-auto flex min-h-10 w-fit items-center gap-3 text-sm text-muted" aria-label={`Drink ${index + 1} of ${drinks.length}`}>
          <div className="flex items-center gap-1.5" aria-hidden="true">{drinks.map((drink, i) => <span key={drink.name} className={`h-1.5 rounded-full ${index === i ? 'w-5 bg-amber' : 'w-1.5 bg-[#825e4c]'}`}/>)}</div>
          <span className="tabular-nums">{index + 1} of {drinks.length}</span>
          {!d.sold && !lastCall && <span className="flex items-center gap-1 border-l border-line pl-3"><Icon name="clock" size={14}/> ~{Math.max(3, activeCount * 4)} min</span>}
        </div>
      </section>}
    </main>

    {view === 'patron' && step === 'menu' && <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
      <aside aria-label="Your tab" className="mx-auto flex max-w-[620px] items-center gap-2.5 rounded-[17px] border border-[#694b3b] bg-[#211916] p-2.5 shadow-[0_10px_42px_#000] sm:gap-3 sm:p-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-brass/70 bg-[#35261d] text-amber shadow-[inset_0_0_0_3px_#211916]"><Icon name="bag" size={20}/></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Your tab</p>
          <p className="text-sm whitespace-nowrap text-muted" aria-live="polite">{cartCount} {cartCount === 1 ? 'drink' : 'drinks'} <span aria-hidden="true">·</span> <strong className="text-paper">{money(tabTotal(cart))}</strong></p>
        </div>
        <button className={primary} disabled={!cartCount} onClick={() => setModal('checkout')}>Review order <Icon name="arrow" size={16}/></button>
      </aside>
    </div>}
    <p className="sr-only" role="status">{notice}</p>

    {modal === 'search' && <Modal title="Find a drink" close={close}>
      <label className="mb-3 flex min-h-11 items-center gap-2 rounded-xl border border-line bg-night px-3 text-muted"><Icon name="search"/>
        <input autoFocus type="search" aria-label="Search menu" placeholder="Search drinks or spirits" className="min-h-11 w-full bg-transparent text-sm text-paper placeholder:text-muted" value={search} onChange={e => setSearch(e.target.value)}/>
      </label>
      <ul className="max-h-[48dvh] overflow-auto">{drinks.map((item, i) => ({ item, i })).filter(({ item }) => `${item.name} ${item.base} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase())).map(({ item, i }) =>
        <li key={item.name}><button className="flex min-h-11 w-full items-center justify-between gap-2 border-b border-line px-1 py-2 text-left text-sm hover:text-amber" onClick={() => { select(i); close() }}>
          <span>{item.name}</span><span className="shrink-0 text-muted">{item.sold ? 'Sold out' : money(item.price)}</span></button></li>)}</ul>
      {!drinks.some(item => `${item.name} ${item.base} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase())) && <p role="status" className="py-3 text-sm text-muted">No drinks match that search.</p>}
    </Modal>}

    {modal === 'checkout' && <Modal title="Review your tab" close={close}>
      <ul className="mb-4 divide-y divide-line">
        {cart.map((line, i) => <li key={`${line.index}-${line.options.join()}`} className="flex items-center gap-2 py-2 text-sm">
          <div className="flex-1"><strong>{line.count} × {drinks[line.index].name}</strong>{!!line.options.length && <p className="text-muted">{line.options.join(' · ')}</p>}</div>
          <span>{money(line.price * line.count)}</span><button className={roundButton} aria-label={`Remove one ${drinks[line.index].name}`} onClick={() => setCart(lines => lines.map((item, j) => j === i ? { ...item, count: item.count - 1 } : item).filter(item => item.count > 0))}><Icon name="minus" size={16}/></button>
        </li>)}
      </ul>
      {!cartCount && <p className="mb-3 text-sm text-muted">Your tab is empty.</p>}
      <fieldset className="mb-3"><legend className="mb-1 text-sm font-bold">Tip</legend><div className="flex flex-wrap gap-2">{[0, 15, 20, 25].map(value => <button key={value} className={chip(tipPct === value)} aria-pressed={tipPct === value} onClick={() => setTipPct(value)}>{value}%</button>)}</div></fieldset>
      <label className="block text-sm font-bold">Tip goes to<select className={`${field} mt-1`} value={tipTo} onChange={e => setTipTo(e.target.value)}>
        <option value="maker">Whoever makes it</option>{venue.staff.map(person => <option key={person}>{person}</option>)}
      </select></label>
      <dl className="my-3 grid grid-cols-[1fr_auto] gap-2 border-y border-line py-3 text-sm"><dt>Drinks</dt><dd>{money(subtotal)}</dd>
        {fee > 0 && <><dt>Service fee ($1 per drink)</dt><dd>{money(fee)}</dd></>}<dt>Tip</dt><dd>{money(tip)}</dd>
        <dt className="font-bold">Added to your tab</dt><dd className="font-bold text-amber">{money(subtotal + fee + tip)}</dd></dl>
      {cartCount > 0 && !canOrder && <p className="mb-3 text-sm text-amber">{lastCall ? 'The bar is no longer taking orders.' : 'Remove unavailable drinks or adjust your order to continue.'}</p>}
      <p className="mb-3 text-sm text-muted">Demo order for {patron.short}. No payment is collected.</p>
      <button className={`${primary} w-full`} disabled={!canOrder} onClick={placeOrder}>Place demo order <Icon name="arrow" size={16}/></button>
    </Modal>}
  </div>
}

function Arrival({ venue, patron, checkedIn, active, ticket, browse, swap, viewTicket, replayOpening }: {
  venue: Venue; patron: typeof patrons[number]; checkedIn: number; active: number; ticket?: Order;
  browse: () => void; swap: () => void; viewTicket: () => void; replayOpening: () => void;
}) {
  const [photoFailed, setPhotoFailed] = useState(false)
  return <section className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-8 sm:pt-9">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <p className={`${label} flex items-center gap-2 text-amber`}><DecoFan className="w-7 text-brass"/> The patron experience</p>
      <p className="flex items-center gap-2 rounded-full border border-line bg-night/60 px-3 py-1.5 text-xs font-bold text-muted"><span className={`size-2 rounded-full ${venue.open ? 'bg-[#a7e4b9]' : 'bg-[#ffab96]'}`}/>{venue.open ? 'Taking orders' : 'Last call ended'}</p>
    </div>
    <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
      <div className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-lg border border-brass/65 bg-[radial-gradient(ellipse_at_70%_24%,var(--venue-shadow),#100e0e_76%)] p-6 sm:min-h-[390px] sm:p-9 lg:min-h-[475px]">
        {venue.name === 'Casa Agave' && !photoFailed ? <>
          <img src="/drinks/casa.webp" alt="" onError={() => setPhotoFailed(true)} className="absolute inset-0 -z-20 size-full object-cover object-[57%_center]"/>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#121018] via-[#121018]/50 to-[#121018]/10"/>
        </> : <svg aria-hidden="true" viewBox="0 0 640 420" className="absolute inset-0 -z-10 size-full text-amber" fill="none" stroke="currentColor" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5].map(i => <path key={i} opacity={.12 + i * .035} d={`M${236 + i * 24} 365 V${156 - i * 13} a${130 - i * 7} ${130 - i * 7} 0 0 1 ${260 - i * 14} 0 V365`}/>)}
          <path opacity=".4" d="M455 70v56m-28-28h56m-48-20 40 40m0-40-40 40M519 147v30m-15-15h30"/>
        </svg>}
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-brass/40"/>
        <DecoCorners className="text-amber/80"/>
        <DecoFan className="pointer-events-none absolute top-2 right-14 w-16 text-amber/80 sm:right-18 sm:w-24"/>
        <p className={`${label} mb-2 flex items-center gap-3 text-amber`}><span aria-hidden="true" className="h-px w-6 bg-brass"/>{venue.kind}</p>
        <h1 className="max-w-xl text-[clamp(3.2rem,9vw,6.5rem)] leading-[.93] tracking-[-.06em] text-[#fff8ef] [font-family:var(--venue-display)]">{venue.name}<span className="text-amber">.</span></h1>
        <p className="mt-4 max-w-sm text-base font-medium text-[#f1e3d4] sm:text-lg">{venue.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold text-[#fff5e4]">
          <span className="flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-3 py-2"><Icon name="pin" size={16}/> Bar pickup</span>
          <span className="flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-3 py-2"><Icon name="clock" size={16}/> ~{Math.max(3, active * 4)} min wait</span>
        </div>
      </div>
      <div className={`${surface} relative flex flex-col justify-between p-5 sm:p-7 lg:p-8`}>
        <div>
          <div className="mb-4 flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-sm border border-brass/70 bg-night text-amber"><Icon name="person" size={21}/></div><DecoRule className="flex-1"/></div>
          <p className={`${label} text-amber`}>01 / Arrival</p>
          <h2 className="mt-1 font-deco text-3xl leading-tight font-bold tracking-[-.035em] sm:text-[38px]">You’re checked in.</h2>
          <p className="mt-1 text-sm text-muted">Your demo ID is ready. Browse the menu and order for pickup at the bar.</p>
          <div className="my-4 flex items-center gap-3 rounded-xl border border-line bg-night/70 p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber text-sm font-bold text-[#251609]">{patron.initials}</span>
            <div className="min-w-0"><p className="font-bold">{patron.name}</p><p className="text-sm text-muted">License ••{patron.last4} · {timeLabel(checkedIn)}</p></div>
            <span className={`ml-auto shrink-0 rounded-full px-2 py-1 text-xs font-bold ${patron.verified ? 'bg-[#1c342a] text-[#bcf3d1]' : 'bg-[#553229] text-[#ffe2d5]'}`}>{patron.verified ? '21+ verified' : 'Under 21'}</span>
          </div>
          <p className="flex items-start gap-2 text-sm text-muted"><Icon name="info" size={16}/>{patron.verified ? 'The bar only sees your first name and last initial.' : 'This demo ID can order non-alcoholic drinks only.'}</p>
        </div>
        <div className="mt-5 grid gap-1.5">
          <button className={primary} onClick={browse}>Explore the drinks list <Icon name="arrow" size={17}/></button>
          {ticket && <button className="min-h-11 text-sm font-bold text-amber hover:underline" onClick={viewTicket}>View ticket #{ticket.number}</button>}
          <button className="min-h-11 text-sm font-bold text-muted hover:text-paper" onClick={swap}>Switch demo ID</button>
        </div>
      </div>
    </div>
    <div className="mt-4 grid gap-2 sm:grid-cols-3">
      {[['01', 'Check in', 'Choose a venue and preview a demo ID.'], ['02', 'Choose a drink', 'Swipe the carousel and review your order.'], ['03', 'Pick up at the bar', 'Follow your ticket from the queue to pickup.']].map(([index, title, text]) => <div key={index} className={`${surface} flex items-start gap-3 px-4 py-3`}>
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm font-bold text-amber">{index}</span><div><p className="text-sm font-bold">{title}</p><p className="text-sm text-muted">{text}</p></div>
      </div>)}
    </div>
    <div className="mt-3 text-center text-sm text-muted"><p>Interactive prototype · No real ID checks, payments, or orders</p><button className="min-h-11 font-bold text-amber hover:underline" onClick={replayOpening}>Watch the opening</button></div>
  </section>
}

function Ticket({ venue, order, total, browse }: { venue: Venue; order: Order; total: number; browse: () => void }) {
  const current = stages.findIndex(stage => stage.key === order.stage)
  return <section className="mx-auto max-w-lg px-4 pt-7 sm:pt-10">
    <p className={`${label} text-amber`}>03 / Pickup</p>
    <h1 className="mt-1 font-display text-4xl font-bold tracking-tight">Your pickup ticket</h1>
    <p className="mb-5 mt-2 text-sm text-muted">This demo ticket updates as the bartender moves your order through the queue.</p>
    <article className="relative overflow-hidden rounded-lg border border-[#eacbac] bg-[#fbefdf] text-[#29201c]" aria-label={`Ticket ${order.number}`}>
      <DecoCorners className="text-[#876341]"/>
      <div className="p-7 sm:p-8">
        <p className={label}>{venue.name} · Order #{order.number}</p>
        <h2 className="mt-2 break-words font-display text-4xl font-bold">{order.patron}</h2>
        <ul className="mt-3 space-y-1 text-sm">{order.items.map((item, i) => <li key={i}>{item.count} × {item.name}{item.options.length > 0 && <span className="block text-[#58443a]">{item.options.join(' · ')}</span>}</li>)}</ul>
      </div>
      <DecoRule className="mx-5 sm:mx-6"/>
      <div className="p-5 sm:p-6">
        <ol className="grid gap-3 text-sm" aria-label="Order progress">
          {stages.map((stage, i) => <li key={stage.key} aria-current={i === current ? 'step' : undefined} className={`flex items-center gap-2 ${i === current ? 'font-bold' : 'text-[#58443a]'}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full border border-[#735b4e] ${i <= current ? 'bg-[#29201c] text-[#fff3e3]' : ''}`}>{i < current ? <Icon name="check" size={13}/> : i + 1}</span>
            {stage.key === 'making' && order.maker ? `Being made by ${order.maker}` : stage.label}
          </li>)}
        </ol>
      </div>
    </article>
    {order.stage === 'ready' && <p role="status" className="mt-4 rounded-xl border border-[#416653] bg-[#1f342a] p-3 text-sm text-[#cef7da]">Your drinks are sealed and ready. Show your name and order number at pickup.</p>}
    <p className="mt-4 text-sm text-muted">At pickup, check that the seal is intact before taking your drink.</p>
    <dl className="my-4 grid grid-cols-[1fr_auto] gap-2 text-sm"><dt>Demo tab so far</dt><dd className="font-bold">{money(total)}</dd><dt>Tip goes to</dt><dd>{tipRecipient(order)}</dd></dl>
    <button className={`${primary} w-full`} onClick={browse}>{order.stage === 'done' ? 'Order another round' : 'Back to the menu'} <Icon name="arrow" size={16}/></button>
  </section>
}

function BarBoard({ venue, orders, staffIndex, setStaffIndex, changeOrder }: {
  venue: Venue; orders: Order[]; staffIndex: number; setStaffIndex: (index: number) => void;
  changeOrder: (number: number, action: 'start' | 'seal' | 'ready' | 'handoff', checked?: boolean) => void;
}) {
  const completed = orders.filter(order => order.stage === 'done')
  return <section className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-8 sm:pt-9">
    <p className={`${label} text-amber`}>{venue.name} / Bar view</p>
    <div className="mb-5 mt-1 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="font-deco text-4xl font-bold tracking-[-.035em] sm:text-5xl">Behind the bar.</h1><p className="mt-2 text-sm text-muted">Make, seal, and hand off orders. Changes appear on the patron’s ticket.</p></div>
      <label className="text-sm font-bold">Working as<select className={`${field} mt-1 min-w-40`} value={staffIndex} onChange={e => setStaffIndex(Number(e.target.value))}>{venue.staff.map((person, i) => <option key={person} value={i}>{person}</option>)}</select></label>
    </div>
    <DecoRule className="mb-4"/>
    <div className="grid gap-3 md:grid-cols-3">
      {stages.slice(0, 3).map(stage => {
        const list = orders.filter(order => order.stage === stage.key)
        return <section key={stage.key} className={`${surface} min-w-0 p-3 sm:p-4`}>
          <h2 className="mb-3 flex items-center justify-between gap-2 font-display text-xl font-bold">{stage.column}<span className="rounded-full border border-line bg-night px-2.5 py-1 text-sm text-amber">{list.length}</span></h2>
          {list.length ? <ul className="space-y-2">{list.map(order => <li key={order.number} className="rounded-xl border border-line bg-night/75 p-3 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-1"><strong className="text-base">{order.patron}</strong><span className="text-muted">#{order.number} · {timeLabel(order.placed)}</span></div>
            <ul className="my-2 space-y-1">{order.items.map((item, i) => <li key={i}>{item.count} × {item.name}{item.options.length > 0 && <span className="block text-muted">{item.options.join(' · ')}</span>}</li>)}</ul>
            <p className="mb-3 text-muted">Tip {money(order.tip)} · {tipRecipient(order)}</p>
            {order.stage === 'new' && <button className={`${primary} w-full`} onClick={() => changeOrder(order.number, 'start')}>Start making</button>}
            {order.stage === 'making' && <><label className="flex min-h-11 cursor-pointer items-center gap-2"><input className="size-4 accent-amber" type="checkbox" checked={order.sealed} onChange={e => changeOrder(order.number, 'seal', e.target.checked)}/> Seal sticker applied</label>
              <button className={`${primary} w-full`} disabled={!order.sealed} onClick={() => changeOrder(order.number, 'ready')}>Mark ready</button></>}
            {order.stage === 'ready' && <><p className="mb-2 text-muted">Match the pickup name and order number.</p><button className={`${primary} w-full`} onClick={() => changeOrder(order.number, 'handoff')}>Handed off</button></>}
          </li>)}</ul> : <p className="rounded-xl border border-dashed border-line p-3 text-sm text-muted">No orders in this stage.</p>}
        </section>
      })}
    </div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <section className={`${surface} p-4`}><h2 className="mb-2 font-display text-xl font-bold">Tips from completed orders</h2><dl className="grid grid-cols-[1fr_auto] gap-2 text-sm">
        {venue.staff.map(person => <TipRow key={person} name={person} amount={completed.filter(order => tipRecipient(order) === person).reduce((sum, order) => sum + order.tip, 0)}/>)}</dl></section>
      <section className={`${surface} p-4`}><h2 className="mb-2 font-display text-xl font-bold">Picked up · {completed.length}</h2>
        {completed.length ? <ul className="space-y-2 text-sm text-muted">{completed.map(order => <li key={order.number}>#{order.number} · {order.patron}</li>)}</ul> : <p className="text-sm text-muted">Completed orders will appear here.</p>}
      </section>
    </div>
  </section>
}

function TipRow({ name, amount }: { name: string; amount: number }) {
  return <><dt className="text-muted">{name}</dt><dd className="font-bold">{money(amount)}</dd></>
}

function VenueSettings({ venue, update, demoTime, advance, replay, reset }: {
  venue: Venue; update: (patch: Partial<Venue>) => void; demoTime: number;
  advance: () => void; replay: () => void; reset: () => void;
}) {
  const [photo, setPhoto] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [added, setAdded] = useState('')
  const [category, setCategory] = useState<Category>('Signature')
  return <section className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-8 sm:pt-9">
    <p className={`${label} text-amber`}>{venue.name} / Venue view</p>
    <h1 className="mt-1 font-deco text-4xl font-bold tracking-[-.035em] sm:text-5xl">Venue settings.</h1>
    <p className="mb-5 mt-2 text-sm text-muted">Try changes to the menu, ordering rules, and fees in this browser session.</p>
    <DecoRule className="mb-4"/>
    <div className="grid gap-4 lg:grid-cols-2">
      <div className={`${surface} space-y-4 p-4 sm:p-5`}>
        <h2 className="font-display text-2xl font-bold">Ordering rules</h2>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted"><span className="size-5 rounded-full border border-white/25" style={{ background: venue.shadow }}/><span className="size-5 rounded-full border border-white/25" style={{ background: venue.color }}/> {venue.kind} · {venue.display}</div>
        <label className="block text-sm font-bold">Time between alcoholic orders<select className={`${field} mt-1`} value={venue.pace} onChange={e => update({ pace: Number(e.target.value) })}>
          {[0, 15, 30, 45, 60].map(value => <option key={value} value={value}>{value ? `${value} minutes` : 'No waiting period'}</option>)}
        </select></label>
        <label className="block text-sm font-bold">Alcoholic pours per order<select className={`${field} mt-1`} value={venue.limit} onChange={e => update({ limit: Number(e.target.value) })}>
          {[1, 2, 3, 4].map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold"><input className="size-4 accent-amber" type="checkbox" checked={!venue.open} onChange={e => update({ open: !e.target.checked })}/> Close ordering for last call</label>
      </div>
      <div className={`${surface} space-y-4 p-4 sm:p-5`}>
        <h2 className="font-display text-2xl font-bold">Fees &amp; demo controls</h2>
        <fieldset><legend className="mb-2 text-sm font-bold">Who pays the platform fee?</legend><div className="flex flex-wrap gap-2">{(['patron', 'venue'] as const).map(value => <button key={value} className={chip(venue.fee === value)} aria-pressed={venue.fee === value} onClick={() => update({ fee: value })}>{value === 'patron' ? 'Patron · $1 per drink' : 'Venue · $150 monthly cap'}</button>)}</div></fieldset>
        {venue.fee === 'venue' ? <div><p className="mb-1 text-sm text-muted">Monthly venue fees: {money(venue.month)} / $150</p><progress className="w-full accent-amber" value={venue.month} max={150} aria-label="Monthly venue fees"/></div> : <p className="text-sm text-muted">The fee appears separately at patron checkout.</p>}
        <div className="border-t border-line pt-3"><p className="mb-2 text-sm font-bold">Demo clock · {timeLabel(demoTime)}</p>
          <div className="flex flex-wrap gap-2"><button className={chip(false)} onClick={advance}>Advance 15 min</button><button className={chip(false)} onClick={replay}>Replay arrival</button><button className={chip(false)} onClick={reset}>Reset venue demo</button></div>
        </div>
      </div>
      <div className={`${surface} p-4 sm:p-5`}>
        <h2 className="font-display text-2xl font-bold">Menu availability</h2>
        <p className="mb-2 mt-1 text-sm text-muted">Sold-out drinks stay visible in the carousel.</p>
        <ul className="divide-y divide-line">{venue.menu.map((item, i) => <li key={i} className="flex min-h-11 items-center justify-between gap-2 py-1 text-sm">
          <span className="min-w-0 break-words">{item.name}</span><button aria-label={`${item.name}: sold out`} aria-pressed={!!item.sold} className={`${chip(!!item.sold)} shrink-0`} onClick={() => update({ menu: venue.menu.map((drink, index) => index === i ? { ...drink, sold: !drink.sold } : drink) })}>{item.sold ? 'Sold out' : 'Available'}</button>
        </li>)}</ul>
      </div>
      <div className={`${surface} p-4 sm:p-5`}>
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold"><Icon name="image" size={22}/> Add a specialty drink</h2>
        <p className="mb-3 mt-1 text-sm text-muted">Choose a local photo and enter the drink details. Photos are not analyzed or uploaded.</p>
        <form className="grid gap-2.5" onSubmit={event => {
          event.preventDefault()
          const form = event.currentTarget
          const values = new FormData(form)
          const name = String(values.get('name')).trim()
          const description = String(values.get('description')).trim()
          if (!name || !description) return
          update({ menu: [...venue.menu, {
            name, description, photo: photo || undefined, category, price: Number(values.get('price')),
            base: String(values.get('base')).trim(), abv: `${Number(values.get('abv'))}%`, pour: `${Number(values.get('pour'))} oz`,
            glass: String(values.get('glass')).trim(), flavor: String(values.get('flavor')).trim(),
            ingredients: String(values.get('ingredients')).split(',').map(item => item.trim()).filter(Boolean), method: '', tag: 'House specialty',
          }] })
          setAdded(`${name} added to the carousel.`); setPhoto(''); setPhotoError(''); setCategory('Signature'); form.reset()
        }}>
          <label className="text-sm font-bold">Drink photo<input className={`${field} mt-1 file:mr-2 file:rounded-md file:border-0 file:bg-line file:px-2 file:py-1 file:text-paper`} type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {
            const file = e.target.files?.[0]
            setPhoto(''); setPhotoError('')
            if (!file) return
            if (file.size > 5_000_000 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
              setPhotoError('Choose a JPG, PNG, or WebP image under 5 MB.'); e.target.value = ''; return
            }
            const reader = new FileReader()
            reader.onload = () => setPhoto(String(reader.result))
            reader.onerror = () => setPhotoError('That photo could not be read.')
            reader.readAsDataURL(file)
          }}/></label>
          {photo && <DrinkPhoto key={photo.slice(-80)} drink={{ ...venue.menu[0], name: 'Selected drink photo', sold: false, photo }} className="h-28 rounded-xl"/>}
          {photoError && <p role="alert" className="text-sm text-amber">{photoError}</p>}
          <div className="grid grid-cols-2 gap-2">
            <label className="col-span-2 text-sm font-bold">Name<input className={`${field} mt-1`} name="name" maxLength={55} required/></label>
            <label className="text-sm font-bold">Category<select className={`${field} mt-1`} value={category} onChange={e => setCategory(e.target.value as Category)}>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
            <label className="text-sm font-bold">Price ($)<input className={`${field} mt-1`} name="price" type="number" min="0" max="999" step=".01" required/></label>
            <label className="text-sm font-bold">Base<input className={`${field} mt-1`} name="base" maxLength={22} required/></label>
            <label className="text-sm font-bold">Glass<input className={`${field} mt-1`} name="glass" maxLength={22} required/></label>
            <label className="text-sm font-bold">ABV (%)<input className={`${field} mt-1`} name="abv" type="number" min="0" max={category === 'Non-Alcoholic' ? '0' : '100'} step=".1" required/></label>
            <label className="text-sm font-bold">Pour (oz)<input className={`${field} mt-1`} name="pour" type="number" min=".1" max="99" step=".1" required/></label>
            <label className="col-span-2 text-sm font-bold">Flavor<input className={`${field} mt-1`} name="flavor" maxLength={28} required/></label>
            <label className="col-span-2 text-sm font-bold">Short description<input className={`${field} mt-1`} name="description" maxLength={110} required/></label>
            <label className="col-span-2 text-sm font-bold">Measured ingredients (comma-separated)<input className={`${field} mt-1`} name="ingredients" maxLength={240} required/></label>
          </div>
          <button className={primary} type="submit">Add to venue menu <Icon name="plus" size={16}/></button>
          <p role="status" className="text-sm text-amber">{added}</p>
        </form>
      </div>
    </div>
  </section>
}
