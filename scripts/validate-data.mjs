import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')

function extractObjects(src, name) {
  const m = src.match(new RegExp(`export const ${name} = \\[(.*)\\]\\n?`, 's'))
  if (!m) throw new Error(`Cannot find ${name}`)
  // crude but effective for this controlled data format
  const body = m[1]
  const objs = []
  let depth = 0, start = -1
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '{') { if (depth === 0) start = i; depth++ }
    else if (ch === '}') { depth--; if (depth === 0 && start >= 0) { objs.push(body.slice(start, i + 1)); start = -1 } }
  }
  return objs.map((o) => {
    const get = (k) => o.match(new RegExp(`${k}:\\s*'((?:\\\\'|[^'])*)'`))?.[1]?.replace(/\\'/g, "'") || o.match(new RegExp(`${k}:\\s*\"((?:\\\\\"|[^\"])*)\"`))?.[1]
    const getBool = (k) => /true|false/.test(o.match(new RegExp(`${k}:\\s*(true|false)`))?.[1] || '') ? o.match(new RegExp(`${k}:\\s*(true|false)`))[1] === 'true' : undefined
    const getNum = (k) => { const m = o.match(new RegExp(`${k}:\\s*([0-9.]+)`)); return m ? Number(m[1]) : undefined }
    const getArr = (k) => { const m = o.match(new RegExp(`${k}:\\s*\\[(.*?)\\]`, 's')); return m ? [...m[1].matchAll(/'([^']+)'/g)].map(x=>x[1]) : [] }
    return { raw: o, get, getBool, getNum, getArr }
  })
}

const providersSrc = read('src/data/providers.js')
const catalogSrc = read('src/data/catalog.js')
const providers = extractObjects(providersSrc, 'providers')
const items = extractObjects(catalogSrc, 'items')
const categories = extractObjects(catalogSrc, 'categories')

const errors = []
const warns = []
const providerIds = new Set()
const phoneRe = /^\+94\s?\d{2}\s?\d{3}\s?\d{4}$/
const waRe = /^94\d{9}$/
const urlRe = /^https?:\/\/.+/

for (const p of providers) {
  const id = p.get('id')
  if (!id) errors.push('Provider missing id')
  if (providerIds.has(id)) errors.push(`Duplicate provider id: ${id}`)
  providerIds.add(id)
  for (const k of ['name','category','area','address','hours','lastVerified']) if (!p.get(k)) errors.push(`${id}: missing ${k}`)
  const phones = p.getArr('phones')
  if (!phones.length) errors.push(`${id}: missing phones`)
  phones.forEach(ph => { if (!phoneRe.test(ph)) warns.push(`${id}: phone format unusual: ${ph}`) })
  const wa = p.get('wa')
  if (!wa || !waRe.test(wa)) errors.push(`${id}: invalid whatsapp ${wa}`)
  const web = p.get('website')
  if (web && !urlRe.test(web)) errors.push(`${id}: invalid website ${web}`)
  const rating = p.getNum('rating')
  if (!(rating >= 0 && rating <= 5)) errors.push(`${id}: invalid rating ${rating}`)
  const verified = p.getBool('verified')
  if (verified === undefined) errors.push(`${id}: missing verified`)
}

const itemIds = new Set()
const categoryIds = new Set(categories.map(c => c.get('id')))
for (const it of items) {
  const id = it.get('id')
  if (!id) errors.push('Item missing id')
  if (itemIds.has(id)) errors.push(`Duplicate item id: ${id}`)
  itemIds.add(id)
  for (const k of ['name','slug','category','tagline']) if (!it.get(k)) errors.push(`${id}: missing ${k}`)
  const cat = it.get('category')
  if (!categoryIds.has(cat)) errors.push(`${id}: unknown category ${cat}`)
  const price = it.getNum('price')
  if (!(price > 0)) errors.push(`${id}: invalid price ${price}`)
  const pids = it.getArr('providerIds')
  if (!pids.length) errors.push(`${id}: no providerIds`)
  pids.forEach(pid => { if (!providerIds.has(pid)) errors.push(`${id}: unknown providerId ${pid}`) })
}

console.log(`Providers: ${providers.length}, Items: ${items.length}, Categories: ${categories.length}`)
if (warns.length) { console.log(`\nWarnings (${warns.length}):`); warns.forEach(w=>console.log(' -',w)) }
if (errors.length) { console.log(`\nErrors (${errors.length}):`); errors.forEach(e=>console.log(' -',e)); process.exit(1) }
console.log('\nData validation passed.')
