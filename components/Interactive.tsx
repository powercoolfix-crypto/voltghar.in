'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  ArrowRight,
  Search,
  MapPin,
  House,
  Phone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
  Share2,
  Copy,
  Check,
  ArrowUpRight,
  SearchX,
} from 'lucide-react'
import { business as b, call, chat } from '@/lib/brand'
import type { gallery, searchItems } from '@/lib/catalog'
import { WhatsApp } from './Actions'
type Item = (typeof searchItems)[number]
type Photo = (typeof gallery)[number]
function track(event: string) {
  const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
  if (b.gtmId) (w.dataLayer ??= []).push({ event })
  else if (b.gaId) w.gtag?.('event', event)
}
function useLock(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', escape)
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', escape)
      document.body.style.overflow = old
    }
  }, [open, close])
}
export function Header({
  path,
  nav,
  groups,
}: {
  path: string
  nav: string[][]
  groups: Record<string, string[][]>
}) {
  const [opened, open] = useState(''),
    [mobile, toggle] = useState(false),
    [up, raise] = useState(false)
  const [nearFooter, setNearFooter] = useState(false)
  const close = () => {
    open('')
    toggle(false)
  }
  useLock(mobile, close)
  useEffect(() => {
    const footer = document.querySelector('footer')
    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), {
      rootMargin: '0px 0px 24px',
    })
    if (footer) observer.observe(footer)
    const scroll = () => raise(window.scrollY > 520)
    const outside = (e: MouseEvent) => {
      const el = e.target as Element
      if (!el.closest('header')) close()
      const link = el.closest('a')
      if (!link) return
      const event =
        link.dataset.event ||
        (link.href.startsWith('tel:')
          ? 'call'
          : link.href.startsWith('https://wa.me/')
            ? 'whatsapp'
            : link.href.includes('google.com/maps')
              ? 'map_click'
              : '')
      if (event) track(event)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const resize = () => {
      if (innerWidth > 1060) toggle(false)
    }
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()
    window.addEventListener('resize', resize)
    document.addEventListener('click', outside, true)
    document.addEventListener('keydown', key)
    if (/^\/(areas|blog|services)\//.test(path)) track(path.split('/')[1] + '_visit')
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', resize)
      document.removeEventListener('click', outside, true)
      document.removeEventListener('keydown', key)
    }
  }, [path])
  const parts = b.name.split(/(?=[A-Z][a-z])/)
  return (
    <>
      <header>
        <div className="wrap header-inner">
          <a href="/" aria-label={b.name + ' home'} className="logotype">
            <img width="50" height="50" src={b.icon} alt="" />
            <span>
              {parts[0]}
              <b>{parts.slice(1).join('')}</b>
              <small>Electrician &amp; Home Services</small>
            </span>
          </a>
          <nav
            onClick={(e) => {
              if ((e.target as Element).closest('a')) close()
            }}
            id="main-nav"
            aria-label="Main"
            className={mobile ? 'shown' : ''}
          >
            {nav.map(([to, label]) => (
              <div
                key={to}
                className={
                  'navItem ' +
                  (path === to || (to !== '/' && path.startsWith(to + '/')) ? 'active' : '')
                }
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) open('')
                }}
              >
                <a href={to} aria-current={path === to ? 'page' : undefined}>
                  {label}
                </a>
                {groups[to] && (
                  <>
                    <button
                      aria-expanded={opened === to}
                      aria-label={'Toggle ' + label}
                      onClick={() => open(opened === to ? '' : to)}
                    >
                      <ChevronDown size={15} />
                    </button>
                    {opened === to && (
                      <div className="drop">
                        {groups[to].map(([key, name]) => (
                          <a key={key} href={key}>
                            {name}
                          </a>
                        ))}
                        <a href={to}>
                          All {label}
                          <ArrowRight size={16} />
                        </a>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
            <a className="btn green mobileOnly" href="/book-electrician">
              Request a visit <ArrowRight size={17} />
            </a>
          </nav>
          <div className="headerActions">
            <a className="btn green" href={call}>
              <Phone size={17} fill="currentColor" />
              {b.phone.slice(0, 5)} {b.phone.slice(5)}
            </a>
            <a className="waIcon" href={chat()} aria-label="Message us on WhatsApp">
              <WhatsApp size={24} />
            </a>
            <button
              className="mobileOnly"
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-controls="main-nav"
              aria-expanded={mobile}
              onClick={() => toggle(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <nav aria-label="Quick links" className="bottom mobileOnly">
        <a href="/">
          <House />
          Home
        </a>
        <a href="/services">
          <LayoutGrid />
          Services
        </a>
        <a href={call}>
          <Phone />
          Call Now
        </a>
        <a href={chat()}>
          <WhatsApp size={23} />
          WhatsApp
        </a>
      </nav>
      <div className={nearFooter ? 'float nearFooter' : 'float'}>
        {up && (
          <>
            <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>
              <ArrowUp />
            </button>
            <a className="floatCall" href={call} aria-label="Call now">
              <Phone size={20} />
            </a>
          </>
        )}
        <a className="floatChat" href={chat()} aria-label="Chat on WhatsApp">
          <WhatsApp size={30} />
        </a>
      </div>
    </>
  )
}
export function Finder({ items }: { items: Item[] }) {
  const [q, set] = useState('')
  const [show, display] = useState(false)
  const [active, choose] = useState(-1)
  const [placement, place] = useState({ above: false, height: 280 })
  const box = useRef<HTMLDivElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const query = q.trim().toLowerCase()
  const terms = query.split(/\s+/)
  const list = query
    ? items
        .filter((item) => {
          const primary = (item.name + ' ' + item.keywords).toLowerCase()
          const category = item.type.toLowerCase().split(/[^a-z]+/)
          return terms.every((term) => primary.includes(term) || category.includes(term))
        })
        .sort(
          (a, c) =>
            Number(c.name.toLowerCase().includes(query)) - Number(a.name.toLowerCase().includes(query)),
        )
        .slice(0, 7)
    : items.slice(0, 5)

  function position() {
    if (!box.current) return
    const rect = box.current.getBoundingClientRect()
    const top = (document.querySelector('header')?.getBoundingClientRect().bottom || 0) + 14
    const bottom =
      (window.visualViewport?.height || window.innerHeight) -
      (document.querySelector('.bottom')?.clientHeight || 0) -
      14
    const above = rect.top - top,
      below = bottom - rect.bottom
    const flip = below < 205 && above > below
    place({ above: flip, height: Math.max(96, Math.min(280, Math.floor(flip ? above : below))) })
  }
  function reveal() {
    position()
    display(true)
  }
  function go() {
    if (!list.length) {
      reveal()
      return
    }
    track('service_search')
    location.assign((list[active] || list[0]).href)
  }
  useEffect(() => {
    if (!show) return
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) display(false)
    }
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position, { passive: true })
    window.visualViewport?.addEventListener('resize', position)
    return () => {
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position)
      window.visualViewport?.removeEventListener('resize', position)
    }
  }, [show])
  useEffect(() => {
    const menu = results.current
    if (!menu) return
    const entry = menu.children[active] as HTMLElement | undefined
    if (!entry) {
      menu.scrollTop = 0
      return
    }
    if (entry.offsetTop < menu.scrollTop) menu.scrollTop = entry.offsetTop
    if (entry.offsetTop + entry.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = entry.offsetTop + entry.offsetHeight - menu.clientHeight
  }, [q, active, show, placement.height])
  return (
    <div
      ref={box}
      className="finder"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) display(false)
      }}
    >
      <Search size={21} />
      <input
        role="combobox"
        aria-autocomplete="list"
        aria-label="Search services or areas"
        aria-expanded={show}
        aria-controls="suggestions"
        aria-activedescendant={show && active >= 0 ? 'result-' + active : undefined}
        autoComplete="off"
        placeholder="Search for a service or area..."
        value={q}
        onFocus={reveal}
        onClick={reveal}
        onChange={(e) => {
          set(e.target.value)
          choose(-1)
          reveal()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            display(false)
            choose(-1)
          }
          if (e.key === 'Enter' && show) {
            e.preventDefault()
            go()
          }
          if (['ArrowDown', 'ArrowUp'].includes(e.key) && list.length) {
            e.preventDefault()
            reveal()
            choose(
              e.key === 'ArrowDown'
                ? (active + 1) % list.length
                : active <= 0
                  ? list.length - 1
                  : active - 1,
            )
          }
        }}
      />
      <button
        type="button"
        aria-label="Search"
        onClick={() => (query ? go() : show ? display(false) : reveal())}
      >
        <ArrowRight size={20} />
      </button>
      <div
        ref={results}
        id="suggestions"
        role="listbox"
        aria-label="Suggestions"
        hidden={!show}
        className={'results' + (placement.above ? ' above' : '')}
        style={{ maxHeight: placement.height }}
      >
        {list.map((s, i) => {
          const index = s.name.toLowerCase().indexOf(query)
          return (
            <a
              key={s.href}
              role="option"
              id={'result-' + i}
              aria-selected={i === active}
              data-event="service_search"
              href={s.href}
            >
              {s.type === 'Service area' ? <MapPin size={16} /> : <Search size={16} />}
              <span>
                {query && index >= 0 ? (
                  <>
                    {s.name.slice(0, index)}
                    <mark>{s.name.slice(index, index + query.length)}</mark>
                    {s.name.slice(index + query.length)}
                  </>
                ) : (
                  s.name
                )}
              </span>
              <ArrowUpRight size={16} />
            </a>
          )
        })}
        {!list.length && (
          <p role="status">
            <SearchX size={18} />
            No match. Try “fan”, “wiring” or your locality.
          </p>
        )}
      </div>
    </div>
  )
}
export function Booking({
  items,
  selected = '',
  locality = '',
}: {
  items: Item[]
  selected?: string
  locality?: string
}) {
  const [s, setS] = useState(selected),
    [a, setA] = useState(locality)
  return (
    <div className="book">
      <label>
        Service
        <select value={s} onChange={(e) => setS(e.target.value)}>
          <option value="">Help me identify the problem</option>
          {items
            .filter((i) => i.type !== 'Service area')
            .map((i) => (
              <option key={i.href}>{i.name}</option>
            ))}
        </select>
      </label>
      <label>
        Area
        <select value={a} onChange={(e) => setA(e.target.value)}>
          <option value="">Elsewhere in {b.city}</option>
          {items
            .filter((i) => i.type === 'Service area')
            .map((i) => (
              <option key={i.href}>{i.name}</option>
            ))}
        </select>
      </label>
      <a className="btn green" href={chat(s || undefined, a)}>
        <WhatsApp />
        Continue on WhatsApp
      </a>
      <small>Send the message to request a quote. We’ll confirm the visit with you directly.</small>
    </div>
  )
}
export function Gallery({ photos, slider = false }: { photos: Photo[]; slider?: boolean }) {
  const [filter, select] = useState('All'),
    [count, more] = useState(16),
    [current, open] = useState(-1),
    [zoom, toggle] = useState(false),
    [start, slide] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const rows = photos.filter((p) => filter === 'All' || filter === p.category)
  const shown = slider
    ? [...rows.slice(start), ...rows.slice(0, start)].slice(0, 4)
    : rows.slice(0, count)
  function show(n: number) {
    open(n)
    toggle(false)
    dialog.current?.showModal()
  }
  const step = (n: number) => show((current + n + rows.length) % rows.length)
  useLock(current >= 0, () => dialog.current?.close())
  if (!photos.length) return null
  return (
    <>
      {slider ? (
        <div className="sliderButtons">
          <button
            aria-label="Previous photos"
            onClick={() => slide((start + rows.length - 1) % rows.length)}
          >
            <ChevronLeft />
          </button>
          <button aria-label="Next photos" onClick={() => slide((start + 1) % rows.length)}>
            <ChevronRight />
          </button>
        </div>
      ) : (
        <div className="filters">
          {['All', ...new Set(photos.map((p) => p.category))].map((cat) => (
            <button
              key={cat}
              aria-pressed={cat === filter}
              onClick={() => {
                select(cat)
                more(16)
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
      <div className="photos">
        {shown.map((p) => (
          <button key={p.id} onClick={() => show(rows.indexOf(p))}>
            <img
              loading="lazy"
              width="500"
              height="360"
              src={'/images/' + p.id + '-sm.webp'}
              alt={p.alt}
            />
            <span>
              {p.category}
              <ZoomIn size={19} />
            </span>
          </button>
        ))}
      </div>
      {!slider && rows.length > count && (
        <button className="btn green mt-6" onClick={() => more(count + 16)}>
          Show more
        </button>
      )}
      <dialog
        ref={dialog}
        aria-label="Image viewer"
        onClose={() => open(-1)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {rows[current] && (
          <>
            <div className="tools">
              <button aria-label="Previous photo" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Next photo" onClick={() => step(1)}>
                <ChevronRight />
              </button>
              <button aria-label="Zoom" onClick={() => toggle(!zoom)}>
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
              <button aria-label="Close" onClick={() => dialog.current?.close()}>
                <X />
              </button>
            </div>
            <div className={'enlarge ' + (zoom ? 'zoom' : '')}>
              <img alt={rows[current].alt} src={'/images/' + rows[current].id + '.webp'} />
            </div>
            <p>{rows[current].alt}</p>
          </>
        )}
      </dialog>
    </>
  )
}
export function Share() {
  const [message, set] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href)
      set('Copied')
    } catch {
      set(location.href)
    }
  }
  return (
    <div className="actions">
      <button
        className="btn green"
        onClick={async () => {
          if (!navigator.share) return copy()
          try {
            await navigator.share({ title: document.title, url: location.href })
          } catch {}
        }}
      >
        <Share2 size={17} />
        Share article
      </button>
      <button className="btn outline" onClick={copy}>
        {message ? <Check size={16} /> : <Copy size={16} />}
        {message || 'Copy link'}
      </button>
    </div>
  )
}
