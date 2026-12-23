import { brand, business as b } from '@/lib/brand'
export const dynamic = 'force-static'
export function GET() {
  return new Response(
    [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:' + b.name,
      'ORG:' + b.name,
      'TEL;TYPE=WORK:+91' + b.phone,
      'URL:' + brand.root,
      'END:VCARD',
      '',
    ].join('\r\n'),
    { headers: { 'Content-Type': 'text/vcard' } },
  )
}
