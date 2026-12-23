import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { business as b, brand } from '@/lib/brand'
import './site.css'
import './mobile.css'
const geist = localFont({
  src: '../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',
  weight: '100 900',
  display: 'swap',
})
export const metadata: Metadata = {
  metadataBase: new URL(brand.root),
  applicationName: b.name,
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64' },
      { url: b.icon, sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: b.googleVerification || undefined,
    other: b.bingVerification ? { 'msvalidate.01': b.bingVerification } : {},
  },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={geist.className}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        {b.gtmId && (
          <>
            <Script id="init-gtm">
              {
                'window.dataLayer=window.dataLayer||[];window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"})'
              }
            </Script>
            <Script src={'https://www.googletagmanager.com/gtm.js?id=' + b.gtmId} />
          </>
        )}
        {!b.gtmId && b.gaId && (
          <>
            <Script src={'https://www.googletagmanager.com/gtag/js?id=' + b.gaId} />
            <Script id="analytics">
              {'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' +
                b.gaId +
                '")'}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
