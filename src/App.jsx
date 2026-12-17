import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import {
  ArrowRight, BadgeIndianRupee, Briefcase, Building2, Car, Check, ChevronLeft, ChevronRight, Headphones,
  Hotel, Luggage, Mail, Menu, MessageCircle, Phone, Plane, PlaneTakeoff, ShieldCheck, Snowflake, TreePalm, Users, X,
} from 'lucide-react'
import { AIRLINES, CONTACT, DESTINATIONS, FLEET, HERO, HOTELS, LEAD_ENDPOINT, OFFERS, px } from './data.js'

const ease = [0.23, 1, 0.32, 1]
const inr = (n) => '₹' + n.toLocaleString('en-IN')
const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/* ---------- leads ---------- */
const LKEY = 'yashora_leads'
const readLeads = () => { try { return JSON.parse(localStorage.getItem(LKEY) || '[]') } catch { return [] } }
async function saveLead(lead) {
  const rec = { ...lead, at: new Date().toLocaleString('en-IN'), page: location.href }
  try { localStorage.setItem(LKEY, JSON.stringify([rec, ...readLeads()])) } catch { /* storage off */ }
  if (LEAD_ENDPOINT) {
    await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec) })
  }
  try { sessionStorage.setItem('yashora_lead_done', '1') } catch { /* ignore */ }
}

function Reveal({ children, delay = 0, y = 18, className, as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M {...rest} className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.7, ease, delay }}>
      {children}
    </M>
  )
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Yashora Tours and Travels home">
      <svg width="42" height="42" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#FFC400" />
        <path d="M20 9c-4.7 0-8.4 3.6-8.4 8.2 0 6 8.4 14 8.4 14s8.4-8 8.4-14C28.4 12.6 24.7 9 20 9Z" fill="#1F2731" />
        <circle cx="20" cy="17.3" r="3.2" fill="#FFC400" />
      </svg>
      <span><b>YASHORA</b><small>TOURS &amp; TRAVELS</small></span>
    </a>
  )
}

/* ---------- nav ---------- */
function Nav({ onLead }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const links = [['Holidays', '#destinations'], ['Cabs', '#fleet'], ['Offers', '#offers'], ['Why Yashora', '#why'], ['Contact', '#enquire']]
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap">
        <Logo />
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X color="#fff" /> : <Menu color="#fff" />}
        </button>
        <ul className="links" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {links.map(([t, h]) => <li key={h}><a href={h}>{t}</a></li>)}
        </ul>
        <button className="btn cta-nav" onClick={() => onLead({ source: 'Nav' })}>Get a free quote</button>
      </div>
    </header>
  )
}

/* ---------- hero + search ---------- */
const TABS = [
  { key: 'cabs', label: 'Cabs', icon: Car },
  { key: 'holidays', label: 'Holiday Packages', icon: TreePalm },
  { key: 'flights', label: 'Flights', icon: Plane },
  { key: 'hotels', label: 'Hotels', icon: Hotel },
  { key: 'airport', label: 'Airport Transfer', icon: PlaneTakeoff },
]

function Field({ label, hint, children }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
}

function Search({ onLead }) {
  const [tab, setTab] = useState('cabs')
  const [trip, setTrip] = useState('One way')
  const [f, setF] = useState({ from: '', to: '', date: '', back: '', pax: '2 Adults', dest: 'Bali', nights: '5N / 6D', city: '', inDate: '', rooms: '1 Room, 2 Guests', cls: 'Economy', airport: '', car: 'Premium Sedan' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const min = todayISO()

  const submit = (e) => {
    e.preventDefault()
    const t = TABS.find((x) => x.key === tab).label
    let summary = ''
    if (tab === 'cabs') summary = `${trip} cab: ${f.from || 'Pickup'} to ${f.to || 'Drop'}${f.date ? ', ' + f.date : ''}, ${f.car}`
    if (tab === 'holidays') summary = `${f.dest} holiday, ${f.nights}, ${f.pax}${f.date ? ', from ' + f.date : ''}`
    if (tab === 'flights') summary = `${f.cls} flight: ${f.from || 'From'} to ${f.to || 'To'}${f.date ? ', ' + f.date : ''}, ${f.pax}`
    if (tab === 'hotels') summary = `Hotel in ${f.city || 'any city'}${f.inDate ? ', check-in ' + f.inDate : ''}, ${f.rooms}`
    if (tab === 'airport') summary = `Airport transfer at ${f.airport || 'airport'}${f.date ? ', ' + f.date : ''}, ${f.car}`
    onLead({ source: t, summary, destination: tab === 'holidays' ? f.dest : f.to || f.city || '' })
  }

  const cars = FLEET.map((c) => c.name)
  return (
    <motion.form className="search" onSubmit={submit} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.35 }}>
      <div className="tabs" role="tablist" aria-label="What would you like to book">
        {TABS.map(({ key, label, icon: I }) => (
          <button type="button" role="tab" key={key} className="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
            <I strokeWidth={1.8} />{label}
            {tab === key && <motion.span layoutId="tabbar" className="bar" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
          </button>
        ))}
      </div>
      <div className="search-body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22, ease }}>
            {tab === 'cabs' && (
              <>
                <div className="trip" role="radiogroup" aria-label="Trip type">
                  {['One way', 'Round trip', 'Local hourly'].map((t) => (
                    <label className="chip-radio" key={t}><input type="radio" name="trip" checked={trip === t} onChange={() => setTrip(t)} /><span>{t}</span></label>
                  ))}
                </div>
                <div className="fields" style={{ '--cols': 4 }}>
                  <Field label="From" hint="City, airport or address"><input id="s-from" value={f.from} onChange={set('from')} placeholder="Pickup city" /></Field>
                  <Field label="To" hint="Where to?"><input id="s-to" value={f.to} onChange={set('to')} placeholder="Drop city" /></Field>
                  <Field label="Pickup date"><input id="s-date" type="date" min={min} value={f.date} onChange={set('date')} /></Field>
                  <Field label="Car"><select id="s-car" value={f.car} onChange={set('car')}>{cars.map((c) => <option key={c}>{c}</option>)}</select></Field>
                </div>
              </>
            )}
            {tab === 'holidays' && (
              <div className="fields" style={{ '--cols': 4 }}>
                <Field label="Destination"><select id="s-dest" value={f.dest} onChange={set('dest')}>{DESTINATIONS.map((d) => <option key={d.name}>{d.name}</option>)}</select></Field>
                <Field label="Duration"><select id="s-nights" value={f.nights} onChange={set('nights')}>{['3N / 4D', '4N / 5D', '5N / 6D', '6N / 7D', '7N / 8D'].map((n) => <option key={n}>{n}</option>)}</select></Field>
                <Field label="Start date"><input id="s-hdate" type="date" min={min} value={f.date} onChange={set('date')} /></Field>
                <Field label="Travellers"><select id="s-hpax" value={f.pax} onChange={set('pax')}>{['1 Adult', '2 Adults', '2 Adults, 1 Child', '2 Adults, 2 Children', 'Group (6+)'].map((n) => <option key={n}>{n}</option>)}</select></Field>
              </div>
            )}
            {tab === 'flights' && (
              <div className="fields" style={{ '--cols': 4 }}>
                <Field label="From"><input id="s-ffrom" value={f.from} onChange={set('from')} placeholder="Delhi" /></Field>
                <Field label="To"><input id="s-fto" value={f.to} onChange={set('to')} placeholder="Sydney" /></Field>
                <Field label="Departure"><input id="s-fdate" type="date" min={min} value={f.date} onChange={set('date')} /></Field>
                <Field label="Class"><select id="s-cls" value={f.cls} onChange={set('cls')}>{['Economy', 'Premium Economy', 'Business'].map((n) => <option key={n}>{n}</option>)}</select></Field>
              </div>
            )}
            {tab === 'hotels' && (
              <div className="fields" style={{ '--cols': 3 }}>
                <Field label="City or hotel"><input id="s-city" value={f.city} onChange={set('city')} placeholder="Manali" /></Field>
                <Field label="Check-in"><input id="s-in" type="date" min={min} value={f.inDate} onChange={set('inDate')} /></Field>
                <Field label="Rooms and guests"><select id="s-rooms" value={f.rooms} onChange={set('rooms')}>{['1 Room, 2 Guests', '1 Room, 3 Guests', '2 Rooms, 4 Guests', '3+ Rooms'].map((n) => <option key={n}>{n}</option>)}</select></Field>
              </div>
            )}
            {tab === 'airport' && (
              <div className="fields" style={{ '--cols': 3 }}>
                <Field label="Airport"><input id="s-air" value={f.airport} onChange={set('airport')} placeholder="BLR Terminal 2" /></Field>
                <Field label="Date"><input id="s-adate" type="date" min={min} value={f.date} onChange={set('date')} /></Field>
                <Field label="Car"><select id="s-acar" value={f.car} onChange={set('car')}>{cars.map((c) => <option key={c}>{c}</option>)}</select></Field>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <button className="btn go shine" type="submit">SEARCH</button>
    </motion.form>
  )
}

function Hero({ onLead }) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <motion.img src={px(HERO.id, 2000)} alt={HERO.alt} initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} fetchPriority="high" />
      </div>
      <div className="wrap">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          Every journey deserves a touch of <em>comfort</em>
        </motion.h1>
        <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.15 }}>
          Premium cabs, airport transfers, flights, hotels and holiday packages from Manali to Sydney, planned by one team and priced up front.
        </motion.p>
        <Search onLead={onLead} />
      </div>
    </section>
  )
}

function Trust() {
  const items = [[BadgeIndianRupee, 'No surge pricing, fares fixed at booking'], [ShieldCheck, 'Verified, uniformed chauffeurs'], [Snowflake, 'Clean, air conditioned premium cars'], [Headphones, 'One trip manager from start to finish']]
  return (
    <div className="trust"><div className="wrap">
      {items.map(([I, t], i) => <Reveal key={t} delay={i * 0.06}><I strokeWidth={2.2} />{t}</Reveal>)}
    </div></div>
  )
}

/* ---------- offers ---------- */
function Offers({ onLead }) {
  const cats = ['All', 'Holidays', 'Cabs', 'Flights', 'Hotels']
  const [cat, setCat] = useState('All')
  const rail = useRef(null)
  const list = OFFERS.filter((o) => cat === 'All' || o.cat === cat)
  const go = (d) => rail.current?.scrollBy({ left: d * 420, behavior: 'smooth' })
  return (
    <section className="section" id="offers">
      <div className="wrap">
        <div className="head">
          <Reveal><h2>Offers this season</h2></Reveal>
          <div className="offer-tabs" role="group" aria-label="Filter offers">
            {cats.map((c) => (
              <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} style={{ isolation: 'isolate' }}>
                {cat === c && <motion.span layoutId="offerpill" className="pill" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span>{c}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} aria-label="Offers, scroll sideways"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((o) => (
              <motion.article layout key={o.code} className="offer" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease }}
                onClick={() => onLead({ source: 'Offer ' + o.code, summary: `${o.title} (code ${o.code})` })} style={{ cursor: 'pointer' }}>
                <img src={px(o.id, 400)} alt="" loading="lazy" />
                <div>
                  <div className="cat">{o.cat}</div>
                  <h3>{o.title}</h3>
                  <p>{o.note}</p>
                  <span className="code">{o.code}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        <div className="head" style={{ margin: '8px 0 0' }}>
          <p className="sample" style={{ margin: 0 }}>Sample offers and codes for this demo. Replace with live offers before launch.</p>
          <div className="arrows"><button aria-label="Previous offers" onClick={() => go(-1)}><ChevronLeft /></button><button aria-label="Next offers" onClick={() => go(1)}><ChevronRight /></button></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- destinations ---------- */
function Destinations({ onLead }) {
  const openD = (d) => onLead({ source: 'Destination', destination: d.name, summary: `${d.name} holiday, ${d.nights}` })
  return (
    <section className="section" id="destinations" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <Reveal><h2>Trending holidays</h2></Reveal>
          <Reveal delay={0.1}><p>Hand-built itineraries with flights, stays, transfers and sightseeing. Tap a trip to get the day-by-day plan.</p></Reveal>
        </div>
        <div className="dest-grid">
          {DESTINATIONS.map((d, i) => (
            <Reveal as="article" key={d.name} className="dest" delay={(i % 4) * 0.06} role="button" tabIndex={0} aria-label={`Get the ${d.name} itinerary`}
              onClick={() => openD(d)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openD(d))}>
              <img src={px(d.id, i === 0 ? 1600 : 900)} alt={d.alt} loading="lazy" />
              <span className="tag">{d.tag}</span>
              <div className="meta">
                <h3>{d.name}</h3>
                <span className="region">{d.region} · {d.nights}</span>
                <span className="row">
                  <span className="price">Starting from<b>{inr(d.from)}*</b></span>
                  <span className="go"><ArrowRight size={20} /></span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="sample">*Sample per-person prices for this demo. Final fares depend on dates and hotel category.</p>
      </div>
    </section>
  )
}

/* ---------- fleet ---------- */
function Fleet({ onLead }) {
  return (
    <section className="section" id="fleet" style={{ background: 'var(--white)' }}>
      <div className="wrap">
        <div className="head">
          <Reveal><h2>Choose your ride</h2></Reveal>
          <Reveal delay={0.1}><p>Pick the car that fits your group. Each one comes with a trained chauffeur, fuel, tolls and AC in a single quote.</p></Reveal>
        </div>
        <div className="fleet">
          {FLEET.map((c, i) => (
            <Reveal key={c.name} className="car" delay={i * 0.07}>
              <div className="ph"><img src={px(c.id, 800)} alt={c.alt} loading="lazy" /></div>
              <div className="body">
                <h3>{c.name}</h3>
                <p className="eg">{c.eg}</p>
                <div className="specs">
                  <span><Users />{c.seats} seats</span>
                  <span><Luggage />{c.bags} bags</span>
                  <span><Snowflake />AC</span>
                </div>
                <div className="foot">
                  <span className="rate"><b>{inr(c.rate)}</b><small> /km*</small></span>
                  <button className="btn dark" onClick={() => onLead({ source: 'Fleet', summary: `Book ${c.name}` })}>Book</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="sample">*Sample outstation rates for this demo. Photos show the car class; the exact model may vary.</p>
      </div>
    </section>
  )
}

/* ---------- why ---------- */
function Why({ onLead }) {
  const t = [
    ['Premium vehicles', 'Late-model sedans, SUVs and travellers, cleaned and checked before every trip.'],
    ['Professional service', 'Verified chauffeurs in uniform who stick to safe speeds and your schedule.'],
    ['No surge pricing', 'The price you confirm is the price you pay, rain, festival or rush hour.'],
  ]
  return (
    <section className="why section" id="why">
      <div className="wrap">
        <Reveal>
          <h2>Ride easy.<br />Arrive fresh.</h2>
          <p className="sub">Comfort is the whole point of the trip, not an extra on the bill.</p>
          <ul className="ticks">
            {t.map(([b, s]) => <li key={b}><Check strokeWidth={3} /><b>{b}</b><span>{s}</span></li>)}
          </ul>
          <button className="btn dark" onClick={() => onLead({ source: 'Why section' })}>Book now <ArrowRight size={18} /></button>
        </Reveal>
        <Reveal as="figure" delay={0.12}>
          <img src={px(39416598, 1000)} alt="Black leather captain seats inside a luxury van" loading="lazy" />
          <div className="badge"><ShieldCheck size={28} /><div><b>Safety first</b><small>Seatbelts in every row and a trip manager on call</small></div></div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- brands ---------- */
function Brands() {
  const Row = ({ title, icon: I, items, rev }) => (
    <div className="brand-row">
      <h4><I size={20} />{title}</h4>
      <div className={`marquee ${rev ? 'rev' : ''}`}>
        <div className="track">{[...items, ...items].map((b, i) => (
          <span className={`wordmark ${b.f}`} key={i} aria-hidden={i >= items.length} style={{ '--bc': b.c, '--ba': b.a || b.c }}>
            <i />{b.n}
          </span>
        ))}</div>
      </div>
    </div>
  )
  return (
    <section className="brands section">
      <div className="wrap">
        <div className="head">
          <Reveal><h2>Fly and stay with brands you trust</h2></Reveal>
          <Reveal delay={0.1}><p>We book leading airlines and hotel groups for you and bundle them with your transfers, so the whole trip sits in one itinerary.</p></Reveal>
        </div>
        <Row title="Airlines we book" icon={Plane} items={AIRLINES} />
        <Row title="Hotels we book" icon={Building2} items={HOTELS} rev />
      </div>
    </section>
  )
}

/* ---------- lead form ---------- */
function LeadForm({ prefill = {}, compact, onDone }) {
  const [v, setV] = useState({ name: '', phone: '', email: '', destination: prefill.destination || '', month: '', travellers: '2', note: prefill.summary || '' })
  const [err, setErr] = useState('')
  const [state, setState] = useState('idle')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    if (v.name.trim().length < 2) return setErr('Please add your name.')
    if (!/^[+]?[\d\s-]{10,15}$/.test(v.phone.trim())) return setErr('Please add a valid mobile number.')
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) return setErr('That email does not look right.')
    setErr(''); setState('sending')
    try { await saveLead({ ...v, source: prefill.source || 'Enquiry form' }); setState('done'); onDone?.() } catch { setState('idle'); setErr('Could not send right now. Please call us instead.') }
  }
  const id = (k) => (compact ? 'm-' : 'e-') + k
  if (state === 'done') {
    return (
      <div className="form" style={{ display: 'block' }}>
        <div className="done">
          <motion.div className="ok" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}><Check size={32} strokeWidth={3} /></motion.div>
          <h3>Thanks, {v.name.split(' ')[0]}!</h3>
          <p style={{ color: 'var(--muted)' }}>Your trip request is saved. A Yashora travel expert will reach you on {v.phone}.</p>
          {!LEAD_ENDPOINT && <p className="demo" style={{ fontSize: 12.5, color: 'var(--muted)' }}>Demo mode: requests are stored in this browser until a lead inbox is connected.</p>}
        </div>
      </div>
    )
  }
  return (
    <form className="form" onSubmit={submit} noValidate>
      {compact && <h3>Get the best price in 15 minutes</h3>}
      {compact && prefill.summary && <div className="summary">{prefill.summary}</div>}
      <label>Full name<input id={id('name')} autoComplete="name" value={v.name} onChange={set('name')} placeholder="Your name" /></label>
      <label>Mobile number<input id={id('phone')} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} placeholder="+91 98xxx xxxxx" /></label>
      <label className={compact ? 'full' : ''}>Email<input id={id('email')} type="email" autoComplete="email" value={v.email} onChange={set('email')} placeholder="you@email.com" /></label>
      {!compact && <label>Destination<input id={id('dest')} value={v.destination} onChange={set('destination')} placeholder="Bali, Manali, Sydney..." /></label>}
      <label>Travel month<select id={id('month')} value={v.month} onChange={set('month')}>
        <option value="">Not sure yet</option>
        {Array.from({ length: 12 }, (_, i) => { const d = new Date(); d.setMonth(d.getMonth() + i, 1); return d.toLocaleString('en-IN', { month: 'long', year: 'numeric' }) }).map((m) => <option key={m}>{m}</option>)}
      </select></label>
      <label>Travellers<select id={id('pax')} value={v.travellers} onChange={set('travellers')}>{['1', '2', '3', '4', '5', '6+'].map((n) => <option key={n}>{n}</option>)}</select></label>
      {!compact && <label className="full">Anything else?<textarea id={id('note')} value={v.note} onChange={set('note')} placeholder="Pickup city, hotel preference, budget..." /></label>}
      {err && <p className="err full" role="alert">{err}</p>}
      <button className="btn block full" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Request a callback'} <ArrowRight size={18} /></button>
      <p className="consent full">By submitting you agree to be contacted by Yashora Tours and Travels about this trip.</p>
    </form>
  )
}

function Modal({ data, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  const dest = DESTINATIONS.find((d) => d.name === data.destination)
  return (
    <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label="Plan your trip" onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.35, ease }}>
        <button className="close" aria-label="Close" onClick={onClose}><X size={20} /></button>
        <div className="side">
          <img src={px(dest ? dest.id : 2193300, 700)} alt="" />
          <h3>{data.welcome ? 'Planning a trip?' : dest ? `${dest.name} awaits` : 'Your trip, sorted'}</h3>
          <p>Share a few details and get a tailored quote with flights, stays and transfers.</p>
        </div>
        <LeadForm prefill={data} compact />
      </motion.div>
    </motion.div>
  )
}

function Enquire() {
  return (
    <section className="enquire section" id="enquire">
      <div className="wrap">
        <Reveal>
          <h2>Tell us where. We handle the rest.</h2>
          <p className="lede">Cabs, flights, hotels and sightseeing in one plan, with one person to call the whole way.</p>
          <div className="contact">
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><Phone />{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}><Mail />{CONTACT.email}</a>
            <div><MessageCircle />WhatsApp on the same number</div>
          </div>
          <p className="sample" style={{ color: '#9fb0c0' }}>Placeholder contact details. Replace with Yashora's real number and email before launch.</p>
        </Reveal>
        <Reveal delay={0.1}><LeadForm /></Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div><div style={{ color: '#fff' }}><Logo /></div><p style={{ marginTop: 16, maxWidth: '34ch' }}>Cabs, holidays, flights and hotels, planned around you.</p></div>
          <div><h4>Book</h4><ul><li><a href="#fleet">Outstation cabs</a></li><li><a href="#top">Airport transfers</a></li><li><a href="#destinations">Holiday packages</a></li><li><a href="#top">Flights and hotels</a></li></ul></div>
          <div><h4>Top trips</h4><ul>{DESTINATIONS.slice(0, 5).map((d) => <li key={d.name}><a href="#destinations">{d.name}</a></li>)}</ul></div>
          <div><h4>Contact</h4><ul><li>{CONTACT.phone}</li><li>{CONTACT.email}</li><li><a href="#enquire">Request a callback</a></li></ul></div>
        </div>
        <div className="base"><span>© {new Date().getFullYear()} Yashora Tours and Travels</span><span>Photos: Pexels</span></div>
      </div>
    </footer>
  )
}

/* ---------- leads viewer (#leads) ---------- */
function Leads() {
  const [rows, setRows] = useState(readLeads())
  const cols = ['at', 'name', 'phone', 'email', 'destination', 'month', 'travellers', 'source', 'note']
  const csv = () => {
    const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`
    const text = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n')
    navigator.clipboard?.writeText(text)
  }
  return (
    <section className="leads"><div className="wrap">
      <div className="head"><h2>Captured enquiries</h2>
        <div style={{ display: 'flex', gap: 10 }}><button className="btn" onClick={csv}>Copy as CSV</button><button className="btn ghost" onClick={() => { localStorage.removeItem(LKEY); setRows([]) }}>Clear</button></div></div>
      <p className="sample" style={{ marginBottom: 16 }}>Demo view: shows enquiries made in this browser only. Connect a lead inbox in src/data.js to collect them from every visitor.</p>
      <div className="scroll"><table><thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows.length ? rows.map((r, i) => <tr key={i}>{cols.map((c) => <td key={c}>{r[c]}</td>)}</tr>) : <tr><td colSpan={cols.length}>No enquiries yet.</td></tr>}</tbody></table></div>
      <p style={{ marginTop: 20 }}><a href="#top" onClick={() => { location.hash = '' }}>Back to site</a></p>
    </div></section>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return <motion.div className="progress" style={{ scaleX }} />
}

export default function App() {
  const [lead, setLead] = useState(null)
  const [hash, setHash] = useState(location.hash)
  useEffect(() => { const f = () => setHash(location.hash); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])

  // welcome lead popup, once per session
  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('yashora_popup') || sessionStorage.getItem('yashora_lead_done') } catch { /* ignore */ }
    if (seen || location.hash === '#leads') return
    const t = setTimeout(() => {
      setLead((cur) => cur || { source: 'Welcome popup', welcome: true })
      try { sessionStorage.setItem('yashora_popup', '1') } catch { /* ignore */ }
    }, 9000)
    return () => clearTimeout(t)
  }, [])

  const close = () => setLead(null)
  if (hash === '#leads') return (<><Nav onLead={setLead} /><Leads /></>)
  return (
    <>
      <Progress />
      <Nav onLead={setLead} />
      <main>
        <Hero onLead={setLead} />
        <Trust />
        <Offers onLead={setLead} />
        <Destinations onLead={setLead} />
        <Fleet onLead={setLead} />
        <Why onLead={setLead} />
        <Brands />
        <Enquire />
      </main>
      <Footer />
      <button className="btn dark fab pulse" onClick={() => setLead({ source: 'Floating button' })}><Phone size={18} /> Get a callback</button>
      <AnimatePresence>{lead && <Modal data={lead} onClose={close} />}</AnimatePresence>
    </>
  )
}
