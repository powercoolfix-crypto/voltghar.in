import { business as b } from '@/lib/brand'
export const metadata = { title: 'Page not found | ' + b.name, robots: { index: false } }
export default function NotFound() {
  return (
    <main className="wrap section prose" id="main">
      <img height="74" width="74" alt={b.name} src={b.icon} />
      <h1>404 · Page not found</h1>
      <p>The page may have moved. Find a service or return to the homepage.</p>
      <a href="/">Back to {b.name}</a>
      <a href="/services">All services</a>
    </main>
  )
}
