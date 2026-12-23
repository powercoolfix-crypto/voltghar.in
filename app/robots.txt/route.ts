import { absolute } from '@/lib/brand'
export const dynamic = 'force-static'
export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: ' + absolute('/sitemap.xml') + '\n')
}
