import { notFound } from 'next/navigation'
import { business as b, hours } from '@/lib/brand'
import {
  nav,
  Page,
  details,
  routes,
  services,
  areas,
  articles,
  gallery,
  local,
  featured,
  areaPath,
  servicePath,
  emergency,
} from '@/lib/catalog'
import { metadata, schema } from '@/lib/seo'
import { Header, Gallery } from '@/components/Interactive'
import {
  Home,
  PageHeading,
  AreaBody,
  ArticleBody,
  ServiceBody,
  Directory,
  Contact,
  ServiceList,
  Areas,
  Guides,
  Feedback,
  Steps,
  MapBlock,
  Safety,
  Questions,
  Footer,
  Cards,
} from '@/components/Sections'

type Props = { params: Promise<{ path?: string[] }> }
export const dynamicParams = false
export const generateStaticParams = () =>
  routes.map((path) => ({ path: path.split('/').filter(Boolean) }))
async function resolve({ params }: Props) {
  const path = '/' + ((await params).path || []).join('/')
  if (!routes.includes(path)) notFound()
  return details(path)
}
export async function generateMetadata(props: Props) {
  return metadata(await resolve(props))
}
function Content({ p }: { p: Page }) {
  if (p.service) return <ServiceBody s={p.service} />
  if (p.area) return <AreaBody a={p.area} />
  if (p.article) return <ArticleBody a={p.article} />
  switch (p.path) {
    case '/services':
      return <ServiceList />
    case '/areas':
      return <Areas list={[...areas].sort((a, c) => a.name.localeCompare(c.name))} />
    case '/gallery':
      return <Gallery photos={gallery} />
    case '/reviews':
      return <Feedback />
    case '/blog':
      return <Guides list={[...articles].sort((a, c) => c.date.localeCompare(a.date))} />
    case '/contact':
    case '/book-electrician':
      return <Contact />
    case '/sitemap':
      return <Directory />
    case '/about':
      return (
        <div className="prose">
          <h2>Direct service at your doorstep</h2>
          <p>
            {b.name} provides electrical repairs, maintenance and installations at homes, shops and
            offices in {b.city}. You speak directly with the team handling the enquiry and agree on the
            next step before a visit.
          </p>
          <p>
            For a small repair, describe the symptom and any recent changes. For a renovation, a plan
            and a list of points help us separate the wiring, fittings and finishing work in your quote.
          </p>
          <h2>How we work</h2>
          <Steps />
          <a href="/gallery">See our electrical work →</a>
        </div>
      )
    case emergency:
      return (
        <div className="prose">
          <Safety />
          <h2>Which kind of help do you need?</h2>
          <p>
            For a neighbourhood outage or damaged supply line, contact your electricity supplier. For
            faults in shared building equipment, alert building management. For a fault inside your
            property, call us from a safe location and describe the issue.
          </p>
          <h3>Service hours</h3>
          <p>{hours}. A call or message is an enquiry. Wait for direct confirmation of a visit.</p>
          <Cards
            list={services.filter((s) =>
              [
                'emergency-electrician',
                'short-circuit-repair',
                'power-failure-troubleshooting',
                'electrical-fault-finding',
              ].includes(s.slug),
            )}
          />
        </div>
      )
    case '/privacy-policy':
      return (
        <div className="prose narrow">
          <h2>Enquiries and records</h2>
          <p>
            Calls and WhatsApp messages go directly to {b.name}. We may record contact details, service
            requirements, estimates and visit information for scheduling and follow-up. Share only what
            is needed for your visit.
          </p>
          <h2>Other services</h2>
          <p>
            Map embeds, external sites and WhatsApp process information under their own privacy terms.
            Our hosting provider may keep request logs.{' '}
            {b.gaId || b.gtmId
              ? 'We measure page visits and enquiry interactions to improve the website.'
              : 'Optional analytics are currently disabled.'}
          </p>
          <h2>Your information</h2>
          <p>
            Contact us to ask about a record, request a correction or discuss removal where applicable.
          </p>
          <a href="/contact">Contact the team</a>
        </div>
      )
    case '/terms-and-conditions':
      return (
        <div className="prose narrow">
          <h2>Enquiries and estimates</h2>
          <p>
            Calls and WhatsApp messages request service. Timing, site access and any visit charge must
            be agreed directly. The website does not take payment or confirm bookings.
          </p>
          <h2>Scope and changes</h2>
          <p>
            Quotes depend on the agreed labour, materials and access. Review any additional work or
            price change before it proceeds. Notify us promptly if you need to rearrange a visit.
          </p>
          <h2>Safety and permissions</h2>
          <p>
            Arrange required building permissions and appropriate authorisation for regulated work.
            Website guides provide general information. They cannot assess a specific installation or
            replace emergency services.
          </p>
          <a href="/contact">Discuss a visit</a>
        </div>
      )
    default:
      return null
  }
}
export default async function Route(props: Props) {
  const p = await resolve(props)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema(p) }} />
      <Header
        path={p.path}
        nav={nav}
        groups={{
          '/services': featured.slice(0, 6).map((s) => [servicePath(s), s.name]),
          '/areas': local.slice(0, 8).map((a) => [areaPath(a), a.name]),
        }}
      />
      <main id="main">
        {p.path === '/' ? (
          <Home />
        ) : (
          <>
            <PageHeading p={p} />
            {p.path !== '/faq' && (
              <div className={p.service || p.area || p.article ? '' : 'section wrap'}>
                <Content p={p} />
              </div>
            )}
            <Questions faq={p.faq} />
            {p.path === '/contact' && <MapBlock />}
          </>
        )}
      </main>
      <Footer p={p} />
    </>
  )
}
