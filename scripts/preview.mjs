import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const root = path.resolve('out')
const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.vcf': 'text/vcard',
}
const port = Number(process.env.PORT || 3000)
createServer(async (req, res) => {
  try {
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = path.resolve(root, '.' + route + (path.extname(route) ? '' : '/index.html'))
    if (!file.startsWith(root + path.sep) || !mime[path.extname(file)]) throw Error()
    const body = await readFile(file)
    res.writeHead(200, {
      'content-type': mime[path.extname(file)],
      'x-content-type-options': 'nosniff',
    })
    res.end(body)
  } catch {
    res.writeHead(404, { 'content-type': 'text/html' })
    res.end(await readFile(path.join(root, '404.html')).catch(() => Buffer.from('Not found')))
  }
}).listen(port, '127.0.0.1', () => console.log('Preview http://127.0.0.1:' + port))
