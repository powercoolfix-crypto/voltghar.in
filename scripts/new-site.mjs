import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripTypeScriptTypes } from 'node:module'
const project = fileURLToPath(new URL('../', import.meta.url))
const [folder, name, domain, alternateName = ''] = process.argv.slice(2)
if (!folder || !name || !domain)
  throw Error('Use npm run new-site -- <new-directory> "Brand" domain.example ["Alternate"]')
const target = resolve(folder)
if (existsSync(target)) throw Error('Choose a new directory. Existing files will not be overwritten.')
const read = (f) => readFileSync(join(project, f), 'utf8')
const helper = stripTypeScriptTypes(read('lib/site-name.ts'))
const { identity } = await import(
  'data:text/javascript;base64,' + Buffer.from(helper).toString('base64')
)
const { names, root } = identity({ name, domain, alternateName })
mkdirSync(target, { recursive: true })
const save = (p, v) => writeFileSync(join(target, p), v + '\n', { flag: 'wx' })
for (const folder of ['app', 'lib', 'config', 'scripts']) mkdirSync(join(target, folder))
for (const file of [
  'lib/site-name.ts',
  'tsconfig.json',
  'next.config.mjs',
  '.gitignore',
  'AGENTS.md',
  'scripts/check-brand.mjs',
  'scripts/preview.mjs',
])
  copyFileSync(join(project, file), join(target, file))
const pkg = JSON.parse(read('package.json'))
pkg.name = 'business-website'
pkg.scripts = {
  dev: pkg.scripts.dev,
  build: 'next build --webpack && node scripts/check-brand.mjs',
  preview: pkg.scripts.preview,
  verify: 'node scripts/check-brand.mjs',
}
delete pkg.dependencies['lucide-react']
for (const key of ['tailwindcss', '@tailwindcss/postcss', 'postcss']) delete pkg.devDependencies[key]
save('package.json', JSON.stringify(pkg, null, 2))
save('config/business.json', JSON.stringify({ ...names, domain: new URL(root).hostname }, null, 2))
save(
  'app/layout.tsx',
  `import config from '@/config/business.json'
import {identity} from '@/lib/site-name'
const site=identity(config)
export const metadata={metadataBase:new URL(site.root),title:{default:site.names.name,template:'%s | '+site.names.name},openGraph:{siteName:site.names.name}}
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>
}`,
)
save(
  'app/page.tsx',
  `import config from '@/config/business.json'
import {identity} from '@/lib/site-name'
const site=identity(config)
export const metadata={alternates:{canonical:site.root},openGraph:{url:site.root,title:site.names.name,siteName:site.names.name}}
export default function Home(){
 const graph={'@context':'https://schema.org','@graph':[site.website,site.organization]}
 return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\\\u003c')}}/><h1>{site.names.name}</h1></main>
}`,
)
console.log('Created site with default search branding in ' + target)
