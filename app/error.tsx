'use client'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap section">
      <h1>We couldn’t load this page</h1>
      <button onClick={reset} className="btn green">
        Try again
      </button>{' '}
      <a href="/">Back home</a>
    </main>
  )
}
