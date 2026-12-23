export type Brand = { name: string; alternateName?: string; domain: string }
export function identity(input: Brand) {
  const name = input.name.trim()
  const domain = input.domain.trim().toLowerCase()
  const alternateName = input.alternateName?.trim()
  if (
    !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain) ||
    !name ||
    name.toLowerCase() === domain
  )
    throw new Error('Supply a brand name and a separate bare domain')
  const root = 'https://' + domain + '/'
  const names = { name, ...(alternateName && alternateName !== name ? { alternateName } : {}) }
  const orgId = root + '#organization'
  const website = {
    '@type': 'WebSite',
    '@id': root + '#website',
    ...names,
    url: root,
    publisher: { '@id': orgId },
  }
  const organization = { '@type': 'Organization', '@id': orgId, ...names, url: root }
  return { root, website, organization, names, orgId }
}
