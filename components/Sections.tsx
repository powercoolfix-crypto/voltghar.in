import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  HousePlug,
  ShieldCheck,
  Clock3,
  ReceiptText,
  ChevronDown,
  Fan,
  Cctv,
  Cable,
  PlugZap,
  LampCeiling,
  Wrench,
  CarFront,
  PanelsTopLeft,
  Phone,
  Zap,
  TriangleAlert,
  Download,
  Star,
  Building2,
  MessageCircle,
  CalendarCheck,
  ClipboardList,
  HardHat,
} from 'lucide-react'
import { business as b, call, chat, hours, mapLink } from '@/lib/brand'
import {
  Page,
  Service,
  Area,
  Article,
  FAQ,
  questions,
  nav,
  areas,
  articles,
  services,
  reviews,
  featured,
  local,
  servicePath,
  areaPath,
  blogPath,
  emergency,
  searchItems,
  gallery,
  pageInfo,
} from '@/lib/catalog'
import { Actions, WhatsApp } from './Actions'
import { Booking, Finder, Gallery, Share } from './Interactive'
import type { ReactNode } from 'react'

export function Section({
  tag,
  title,
  to,
  label,
  children,
  tint = false,
  id,
}: {
  tag: string
  title: string
  to?: string
  label?: string
  children: ReactNode
  tint?: boolean
  id?: string
}) {
  return (
    <section id={id} className={'section ' + (tint ? 'tint' : '')}>
      <div className="wrap relative">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">{tag}</p>
            <h2>{title}</h2>
          </div>
          {to && (
            <a className="textlink" href={to}>
              {label}
              <ArrowRight size={18} />
            </a>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
const icons = [Cable, Fan, LampCeiling, PlugZap, PanelsTopLeft, Cctv, CarFront, Wrench]
export function Cards({ list }: { list: Service[] }) {
  return (
    <div className="serviceGrid">
      {list.map((s) => {
        const Icon =
          icons[featured.indexOf(s)] ||
          (
            {
              'Wiring & power': Cable,
              'Lighting & fans': LampCeiling,
              Installations: HousePlug,
            } as Record<string, typeof Cable>
          )[s.category] ||
          Wrench
        return (
          <a href={servicePath(s)} key={s.slug} className="serviceCard">
            <div className="cardImage">
              <img
                loading="lazy"
                src={'/images/' + s.image + '-sm.webp'}
                alt={gallery.find((g) => g.id === s.image)?.alt || s.name}
                width="500"
                height="360"
              />
              <span>
                <Icon size={25} />
              </span>
            </div>
            <div>
              <h3>{s.name}</h3>
              <ArrowUpRight size={20} />
            </div>
          </a>
        )
      })}
    </div>
  )
}
export function Areas({ list }: { list: Area[] }) {
  return (
    <div className="areaLinks">
      {list.map((a) => (
        <a key={a.slug} href={areaPath(a)}>
          <MapPin size={16} />
          {a.name}
        </a>
      ))}
    </div>
  )
}
export function Guides({ list }: { list: Article[] }) {
  return (
    <div className="guides">
      {list.map((a) => (
        <a href={blogPath(a)} key={a.slug}>
          <img
            width="500"
            height="360"
            src={'/images/' + a.image + '-sm.webp'}
            loading="lazy"
            alt={gallery.find((g) => g.id === a.image)?.alt || a.title}
          />
          <div>
            <small>{a.category}</small>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <span className="textlink">
              Read guide <ArrowRight size={16} />
            </span>
          </div>
        </a>
      ))}
    </div>
  )
}
export function Questions({ faq }: { faq: FAQ }) {
  return faq.length ? (
    <Section tag="FAQs" title="Frequently asked questions" tint>
      <div className="faqs">
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  ) : null
}
export function MapBlock({ name = '' }: { name?: string }) {
  const place = name || b.city
  return (
    <section className="wrap map">
      <div>
        <p className="eyebrow">Service coverage</p>
        <h2>{name ? 'Doorstep visits in ' + name : 'Serving ' + b.city + ', ' + b.region}</h2>
        <p>
          Share your building name or nearest landmark when you call. We’ll confirm availability for
          your address.
        </p>
        <a className="textlink" href={mapLink(name)}>
          <MapPin size={18} />
          View {place} on Google Maps
          <ArrowUpRight size={16} />
        </a>
      </div>
      <iframe
        loading="lazy"
        title={place + ' service area map'}
        referrerPolicy="no-referrer-when-downgrade"
        src={mapLink(name, true)}
      />
    </section>
  )
}
export function Feedback() {
  return (
    <div>
      {reviews.length ? (
        <div className="reviews">
          {reviews.map((r) => (
            <blockquote key={r.url}>
              <h3>{r.name}</h3>
              <p aria-label={r.rating + ' stars'}>
                {Array.from({ length: r.rating }, (_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </p>
              <p>{r.description}</p>
              <small>{r.date} · Google</small>
              <a className="textlink" data-event="review_click" href={r.url}>
                View on Google <ArrowUpRight size={16} />
              </a>
            </blockquote>
          ))}
        </div>
      ) : (
        <p>
          No public reviews have been added yet. For questions about a particular job, speak directly
          with our team.
        </p>
      )}
      {b.reviewUrl && (
        <a className="btn green mt-5" data-event="review_click" href={b.reviewUrl}>
          Leave a review
        </a>
      )}
    </div>
  )
}
export function Steps() {
  return (
    <ol className="steps">
      {[
        [Phone, 'Get in touch', 'Call us or send a message on WhatsApp.'],
        [MessageCircle, 'Describe the job', 'Tell us the issue, location and any access limits.'],
        [ClipboardList, 'Discuss the quote', 'Check availability, costs and what’s included.'],
        [CalendarCheck, 'Confirm a visit', 'Agree on a suitable day and time.'],
        [HardHat, 'Review the work', 'Check the completed job with your electrician.'],
      ].map(([I, title, desc], i) => {
        const Icon = I as typeof Phone
        return (
          <li key={i}>
            <Icon />
            <strong>
              {i + 1}. {String(title)}
            </strong>
            <p>{String(desc)}</p>
          </li>
        )
      })}
    </ol>
  )
}
export function Process() {
  return (
    <Section title="How a visit works" tag="From enquiry to handover">
      <Steps />
    </Section>
  )
}
function Urgent() {
  return (
    <div className="urgent wrap">
      <TriangleAlert />
      <div>
        <h2>Need an electrician urgently?</h2>
        <p>Call to check availability for a fault, repeated trips or sudden power loss.</p>
      </div>
      <a className="btn gold" href={emergency} data-event="emergency_enquiry">
        Emergency help <ArrowRight size={18} />
      </a>
    </div>
  )
}
export function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source
            type="image/avif"
            srcSet="/images/electrician-sm.avif 840w, /images/electrician.avif 1536w"
            sizes="(max-width: 700px) 100vw, 64vw"
          />
          <img
            fetchPriority="high"
            src={b.shareImage}
            width="1536"
            height="1024"
            alt="Illustration of an electrician working on a distribution board"
          />
        </picture>
        <div className="wrap">
          <div className="heroBody">
            <div className="location">
              <MapPin size={16} />
              Serving {b.city}, {b.region}
            </div>
            <h1>
              <span className="sr-only">{b.name} — </span>Doorstep Electrician
              <br />
              Services in{' '}
              <em>
                {b.city}
                <svg viewBox="0 0 190 14" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M2 12 Q71 -6 185 5 Q197 7 183 9 Q100 4 6 14 Z" fill="currentColor" />
                </svg>
              </em>
            </h1>
            <p>
              Expert electrical repairs, wiring and installations for homes, shops and offices across{' '}
              {b.city}.
            </p>
            <Actions />
            <div className="heroSearch">
              <Finder items={searchItems} />
            </div>
          </div>
        </div>
        <a className="emLink" data-event="emergency_enquiry" href={emergency}>
          <Zap fill="currentColor" size={17} />
          Emergency Electrician <ArrowUpRight size={17} />
        </a>
      </section>
      <div className="benefits">
        <div className="wrap">
          {[
            [HousePlug, 'Doorstep Service', 'At your home or office'],
            [ShieldCheck, 'Safety First', 'Careful checks on site'],
            [ReceiptText, 'Clear Quotations', 'Discuss costs before work'],
            [Clock3, 'Flexible Scheduling', 'Choose a convenient time'],
          ].map(([I, t, d]) => {
            const Icon = I as typeof HousePlug
            return (
              <div key={String(t)}>
                <span>
                  <Icon size={26} />
                </span>
                <div>
                  <strong>{String(t)}</strong>
                  <small>{String(d)}</small>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <Section
        tag="Our services"
        title="Popular Electrical Services"
        to="/services"
        label="View all services"
      >
        <Cards list={featured} />
      </Section>
      <Urgent />
      <Section tag={'Why ' + b.name} title={b.name + ' for home and business'}>
        <div className="splitCards">
          {[
            services.find((s) => s.slug === 'residential-electrician'),
            services.find((s) => s.slug === 'commercial-electrician'),
          ].map(
            (s, i) =>
              s && (
                <a key={s.slug} href={servicePath(s)}>
                  {i ? <Building2 /> : <HousePlug />}
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <span className="textlink">
                    Explore service <ArrowRight size={16} />
                  </span>
                </a>
              ),
          )}
        </div>
        <p className="mt-6">
          Speak directly with {b.name} about the job. We’ll discuss access, materials and pricing before
          you commit to a visit.
        </p>
      </Section>
      <section className="tint">
        <Process />
      </section>
      <Section
        tag="Service directory"
        title="All electrical services"
        to="/book-electrician"
        label="Request a quotation"
      >
        <ServiceList />
      </Section>
      <Section title={'Across ' + b.city} tag="Service areas" tint to="/areas" label="View all areas">
        <Areas list={local} />
      </Section>
      {gallery.length > 0 && (
        <Section title="Our work" tag="Project gallery">
          <Gallery photos={gallery} slider />
          <a href="/gallery" className="textlink mt-6">
            Explore gallery <ArrowRight size={16} />
          </a>
        </Section>
      )}
      {(reviews.length > 0 || b.reviewUrl) && (
        <Section tag="Feedback" title="Customer reviews">
          <Feedback />
        </Section>
      )}
      <Section tag="Safety tips & guides" title="From our blog" to="/blog" label="All guides" tint>
        <Guides list={[articles[4], articles[12], articles[33]].filter(Boolean)} />
      </Section>
      <Questions faq={questions} />
      <MapBlock />
    </>
  )
}

export function ServiceList() {
  return (
    <div className="directories">
      {[...new Set(services.map((s) => s.category))].map((c) => (
        <div key={c}>
          <h3>{c}</h3>
          {services
            .filter((s) => s.category === c)
            .map((s) => (
              <a key={s.slug} href={servicePath(s)}>
                {s.name}
              </a>
            ))}
        </div>
      ))}
    </div>
  )
}
export function PageHeading({ p }: { p: Page }) {
  return (
    <section className="heading">
      <div className="wrap">
        <div>
          <nav aria-label="Breadcrumb" className="crumbs">
            {p.crumbs.map(([href, t], i) =>
              i === p.crumbs.length - 1 ? (
                <span key={href}>{t}</span>
              ) : (
                <a key={href} href={href}>
                  {t}
                </a>
              ),
            )}
          </nav>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          {p.article ? (
            <small>
              By {b.name} · Published {p.article.date} · Updated {p.article.updated}
            </small>
          ) : p.service || p.area || p.path === emergency ? (
            <Actions
              service={p.service?.name || (p.path === emergency ? 'urgent electrical help' : undefined)}
              area={p.area?.name}
              urgent={p.path === emergency || p.service?.slug === 'emergency-electrician'}
            />
          ) : ['/areas', '/services'].includes(p.path) ? (
            <Finder items={searchItems} />
          ) : null}
        </div>
        {(p.service || p.article) && (
          <img
            src={p.image}
            alt={gallery.find((g) => g.id === (p.service || p.article)?.image)?.alt || p.title}
            width="500"
            height="360"
          />
        )}
      </div>
    </section>
  )
}
export function Safety() {
  return (
    <aside className="notice">
      <TriangleAlert />
      <div>
        <h2>Smoke, fire or immediate danger?</h2>
        <p>
          Get to safety and <a href="tel:112">call 112</a> first. Stay clear of live equipment and wet
          surfaces. Never use water on an electrical fire. Do not attempt live repairs.
        </p>
      </div>
    </aside>
  )
}
export function ServiceBody({ s }: { s: Service }) {
  const related = [
    ...services.filter((t) => t.category === s.category && t !== s),
    ...featured.filter((t) => t !== s && t.category !== s.category),
  ].slice(0, 4)
  return (
    <>
      <div className="wrap bodyGrid">
        <article className="prose">
          {s.slug === 'emergency-electrician' && <Safety />}
          <h2>When to request this service</h2>
          <p>
            {s.issue}. Tell us when the problem started or share your plans for the new installation.
          </p>
          <h2>What the work involves</h2>
          <p>{s.scope}</p>
          <h2>Planning the visit</h2>
          <p>
            For a home, flag furniture, finished surfaces or shared building access. For a shop or
            office, identify equipment that needs to stay in service and agree on an interruption
            window.
          </p>
          <h2>What affects your quotation?</h2>
          <p>
            {s.cost}. Ask for a breakdown of labour, materials and any making good before the work
            begins.
          </p>
          <p>
            Work requiring authorisation should be handled by an appropriately qualified and authorised
            professional. Confirm the scope and permissions before proceeding.
          </p>
          {articles
            .filter((a) => a.service === s.slug)
            .slice(0, 3)
            .map((a) => (
              <a key={a.slug} href={blogPath(a)}>
                {a.title} →
              </a>
            ))}
        </article>
        <aside>
          <h2>Request a quotation</h2>
          <Booking items={searchItems} selected={s.name} />
        </aside>
      </div>
      <Process />
      <Section tag="Explore" title="Related services">
        <Cards list={related} />
      </Section>
      <Section title="Service areas" tag={b.city} to="/areas" label="All areas">
        <Areas list={local} />
      </Section>
    </>
  )
}
export function AreaBody({ a }: { a: Area }) {
  return (
    <>
      <Section
        tag="Homes, shops & offices"
        title={'Electrical work in ' + a.name}
        to="/services"
        label="All services"
      >
        <Cards list={a.services.flatMap((slug) => services.filter((t) => t.slug === slug))} />
        <div className="bodyGrid">
          <div className="prose">
            <h2>Arrange a local visit</h2>
            <p>
              For a home in {a.name}, include the building or society and preferred access time. For a
              workplace, also include the person who can authorise the work and any shutdown limits.
            </p>
            <h3>Nearby areas</h3>
            <Areas list={areas.filter((x) => a.near.includes(x.name))} />
          </div>
          <Booking items={searchItems} locality={a.name} />
        </div>
      </Section>
      <MapBlock name={a.name} />
    </>
  )
}
export function ArticleBody({ a }: { a: Article }) {
  const related = articles.filter((t) => t !== a && t.category === a.category).slice(0, 3)
  const s = services.find((s) => s.slug === a.service)
  return (
    <>
      <div className="wrap bodyGrid">
        <article className="prose">
          <nav className="contents">
            <h3>In this article</h3>
            <a href="#first">{a.h1}</a>
            <a href="#second">{a.h2}</a>
            {s && <a href="#question">{s.question}</a>}
          </nav>
          <h2 id="first">{a.h1}</h2>
          <p>{a.p1}</p>
          <h2 id="second">{a.h2}</h2>
          <p>{a.p2}</p>
          {s && (
            <>
              <h3 id="question">{s.question}</h3>
              <p>{s.answer}</p>
              <a href={servicePath(s)}>
                Explore {s.name.toLowerCase()} in {b.city} →
              </a>
            </>
          )}
          <h3>Further reading</h3>
          <a href="https://cercenvis.nic.in/PDF/Tips_for_safe_electricity_use.pdf">
            Tips for safe electricity use (PDF)
          </a>
          <a href="https://www.esfi.org/home-electrical-safety/">
            Electrical Safety Foundation International
          </a>
          <p>
            Have a qualified professional review your installation before making electrical changes.
          </p>
          <Share />
        </article>
        <aside>
          <h2>Discuss your project</h2>
          <Booking items={searchItems} selected={s?.name} />
        </aside>
      </div>
      <Section tag="Keep reading" title="Related guides">
        <Guides list={related} />
      </Section>
    </>
  )
}
export function Contact() {
  return (
    <div className="bodyGrid">
      <div className="prose">
        <h2>Talk to {b.name}</h2>
        <a href={call}>
          <Phone size={17} />
          +91 {b.phone}
        </a>
        <a href={chat()}>
          <WhatsApp size={18} />
          Message on WhatsApp
        </a>
        <p>{hours}</p>
        <p>{b.publicAddress || 'Doorstep service in ' + b.city + ', ' + b.region}</p>
        {b.email && <a href={'mailto:' + b.email}>{b.email}</a>}
        {b.profileUrl && <a href={b.profileUrl}>Google Business Profile</a>}
        {b.publicAddress && (
          <a
            href={
              b.mapBase +
              '/dir/?api=1&destination=' +
              encodeURIComponent(b.publicAddress + ', ' + b.city)
            }
          >
            Get directions
          </a>
        )}
        <a href="/contact.vcf" download>
          <Download size={18} />
          Save contact
        </a>
      </div>
      <Booking items={searchItems} />
    </div>
  )
}
export function Directory() {
  return (
    <div className="directories">
      {[
        ['Pages', ...Object.keys(pageInfo)],
        ['Services', ...services.map(servicePath)],
        ['Areas', ...areas.map(areaPath)],
        ['Articles', ...articles.map(blogPath)],
      ].map(([label, ...paths]) => (
        <div key={label}>
          <h3>{label}</h3>
          {paths.map((path) => (
            <a key={path} href={path}>
              {pageInfo[path]?.[0] ||
                services.find((t) => servicePath(t) === path)?.name ||
                areas.find((t) => areaPath(t) === path)?.name ||
                articles.find((t) => blogPath(t) === path)?.title}
            </a>
          ))}
        </div>
      ))}
    </div>
  )
}
export function Footer({ p }: { p: Page }) {
  return (
    <>
      <section className="cta">
        <div className="wrap">
          <div>
            <h2>Need an electrician in {p.area?.name || b.city}?</h2>
            <p>Tell us about the work and request a quotation.</p>
          </div>
          <Actions service={p.service?.name} area={p.area?.name} />
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="footCols">
            <div>
              <a className="footLogo" href="/">
                <img src={b.icon} width="44" height="44" alt="" />
                {b.name}
              </a>
              <p>
                Doorstep electrical repairs, wiring and installation for homes and businesses in{' '}
                {b.city}.
              </p>
              <a href={call}>+91 {b.phone}</a>
              <a href={chat()}>WhatsApp</a>
              <a href={mapLink()}>
                {b.city}, {b.region}
              </a>
              <p>{hours}</p>
              {b.profileUrl && <a href={b.profileUrl}>Google Business Profile</a>}
              {b.social.map((url) => (
                <a href={url} key={url}>
                  {new URL(url).hostname}
                </a>
              ))}
            </div>
            <div>
              <h3>Services</h3>
              {featured.slice(0, 5).map((s) => (
                <a key={s.slug} href={servicePath(s)}>
                  {s.name}
                </a>
              ))}
              <a href={emergency}>Emergency electrician</a>
            </div>
            <div>
              <h3>Service areas</h3>
              {local.slice(0, 6).map((a) => (
                <a href={areaPath(a)} key={a.slug}>
                  {a.name}
                </a>
              ))}
            </div>
            <div>
              <h3>Quick links</h3>
              {nav.slice(1).map(([url, t]) => (
                <a key={url} href={url}>
                  {t}
                </a>
              ))}
              <a href="/faq">FAQs</a>
              <a href="/reviews">Reviews</a>
            </div>
          </div>
          <div className="legal">
            <span>
              © {new Date().getFullYear()} {b.name}
            </span>
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms-and-conditions">Terms</a>
            <a href="/sitemap">Sitemap</a>
          </div>
        </div>
      </footer>
    </>
  )
}
