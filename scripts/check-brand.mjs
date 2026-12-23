import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const config = JSON.parse(readFileSync('config/business.json', 'utf8'))
const html = readFileSync('out/index.html', 'utf8')
const root = 'https://' + config.domain + '/'
const unescape = (s) =>
  s
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
const captures = (re) => [...html.matchAll(re)].map((m) => unescape(m[1]))
const nodes = []
function visit(obj) {
  if (!obj || typeof obj !== 'object') return
  if (obj['@type']) nodes.push(obj)
  for (const child of Object.values(obj)) visit(child)
}
for (const m of html.matchAll(
  /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
))
  visit(JSON.parse(m[1]))
const find = (type) => nodes.filter((n) => [n['@type']].flat().includes(type))
for (const type of ['WebSite', 'Organization']) {
  const group = find(type)
  assert.equal(group.length, 1, 'Expected one ' + type)
  assert.equal(group[0].name, config.name)
  assert.equal(group[0].url, root)
  assert.equal(
    group[0].alternateName,
    config.alternateName && config.alternateName !== config.name ? config.alternateName : undefined,
  )
}
assert.equal(find('WebSite')[0].publisher['@id'], find('Organization')[0]['@id'])
assert.deepEqual(captures(/<link rel="canonical" href="([^"]+)"/g), [root])
assert.deepEqual(captures(/<meta property="og:site_name" content="([^"]*)"/g), [config.name])
assert.ok(captures(/<title>(.*?)<\/title>/gs)[0]?.includes(config.name))
assert.ok(captures(/<h[1-6]\b[^>]*>(.*?)<\/h[1-6]>/gs).some((s) => s.includes(config.name)))
assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/)
console.log('Site name verified for ' + config.name)
