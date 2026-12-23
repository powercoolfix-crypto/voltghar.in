import { canonical, business as b } from '@/lib/brand'
import { nav, featured, servicePath } from '@/lib/catalog'
export const dynamic = 'force-static'
export function GET() {
  return new Response(
    '# ' +
      b.name +
      '\n\n> ' +
      b.homeDescription +
      '\n\nPhone and WhatsApp enquiries. Availability and pricing require direct confirmation.\n\n' +
      [...nav, ...featured.map((s) => [servicePath(s), s.name])]
        .map(([p, n]) => '- [' + n + '](' + canonical(p) + ')')
        .join('\n'),
  )
}
