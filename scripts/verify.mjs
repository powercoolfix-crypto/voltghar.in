import './check-brand.mjs'
import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = (file) => readFileSync(file, 'utf8')
const config = JSON.parse(read('config/business.json'))
const root = 'https://' + config.domain + '/'
const urls = [...read('out/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const titles = new Set(),
  descriptions = new Set(),
  links = new Set()
const unpack = (value) =>
  value.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"')
const normalize = (url) => (url.endsWith('/') ? url : url + '/')
assert.ok(urls.includes(root) && new Set(urls).size === urls.length)
assert.ok(read('out/robots.txt').includes('Sitemap: ' + root + 'sitemap.xml'))
for (const [section, file] of [
  ['services', 'services'],
  ['areas', 'areas'],
  ['blog', 'articles'],
]) {
  const entries = JSON.parse(read('data/' + file + '.json'))
  assert.equal(
    entries.filter((x) => x.published).length,
    urls.filter((x) => x !== root + section + '/' && x.startsWith(root + section + '/')).length,
  )
  for (const e of entries) assert.equal(urls.includes(root + section + '/' + e.slug + '/'), e.published)
}
for (const url of urls) {
  assert.ok(url.startsWith(root))
  const html = read('out' + new URL(url).pathname + 'index.html')
  const all = (re) => [...html.matchAll(re)].map((m) => unpack(m[1]))
  const check = (re, value) => assert.deepEqual(all(re), [value], url + ' ' + re)
  check(/<link rel="canonical" href="([^"]+)"/g, url)
  check(/<meta property="og:site_name" content="([^"]*)"/g, config.name)
  check(/<meta property="og:url" content="([^"]+)"/g, url)
  const title = all(/<title>(.*?)<\/title>/gs)
  const desc = all(/<meta name="description" content="([^"]*)"/g)
  assert.ok(
    title.length === 1 && title[0].includes(config.name) && !titles.has(title[0]),
    'Title ' + url,
  )
  assert.ok(desc.length === 1 && desc[0] && !descriptions.has(desc[0]), 'Description ' + url)
  titles.add(title[0])
  descriptions.add(desc[0])
  const headings = all(/<h1\b[^>]*>(.*?)<\/h1>/gs)
  assert.ok(headings.length === 1 && (url !== root || headings[0].includes(config.name)), url + ' H1')
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/)
  const schemas = all(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((s) =>
    JSON.parse(s),
  )
  assert.equal(schemas.length, 1, url)
  const nodes = schemas[0]['@graph']
  const types = (t) => nodes.filter((n) => [n['@type']].flat().includes(t))
  assert.equal(new Set(nodes.map((n) => n['@id'])).size, nodes.length)
  for (const t of ['WebSite', 'Organization']) {
    const group = types(t)
    assert.equal(group.length, url === root ? 1 : 0, url + ' ' + t)
    for (const item of group) {
      assert.equal(item.name, config.name)
      assert.equal(item.url, root)
      assert.equal(
        item.alternateName,
        config.alternateName && config.alternateName !== config.name ? config.alternateName : undefined,
      )
    }
  }
  assert.equal(types('WebPage')[0].isPartOf['@id'], root + '#website')
  if (url === root) assert.equal(types('WebSite')[0].publisher['@id'], types('Organization')[0]['@id'])
  if (url.includes('/blog/') && url !== root + 'blog/') assert.equal(types('Article').length, 1)
  assert.ok(
    html.includes('href="tel:+91' + config.phone + '"') &&
      html.includes('href="https://wa.me/91' + config.whatsapp + '?text='),
    url + ' contact',
  )
  for (const href of all(/(?:href|src)="(\/[^"]*)"/g)) {
    const u = new URL(href, root)
    if (links.has(u.pathname)) continue
    links.add(u.pathname)
    assert.ok(
      urls.includes(normalize(u.href)) || existsSync('out' + decodeURIComponent(u.pathname)),
      url + ' → ' + href,
    )
  }
}
for (const f of ['404.html', 'contact.vcf', 'llms.txt', 'favicon.png'])
  assert.ok(existsSync('out/' + f))
assert.ok(!existsSync('out/admin') && !existsSync('out/.private'))
console.log(
  'Verified ' +
    urls.length +
    ' HTML pages, ' +
    links.size +
    ' internal destinations, contact links, metadata and structured data.',
)
