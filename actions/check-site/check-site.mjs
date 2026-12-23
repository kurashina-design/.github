// Usage: node check-site.mjs <folder of the generated site> <origin>
// Checks sitemap.xml and robots.txt, reports every problem, and exits 1 if there is any.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const [dir, originInput] = process.argv.slice(2)
if (!dir || !originInput) {
  console.error('Usage: node check-site.mjs <folder of the generated site> <origin>')
  process.exit(2)
}

const origin = new URL(originInput).origin
const problems = []

const read = async (name) => {
  try {
    return await readFile(join(dir, name), 'utf8')
  }
  catch (error) {
    if (error.code !== 'ENOENT') throw error
    problems.push(`${name} is missing.`)
  }
}

const originOf = url => URL.canParse(url) ? new URL(url).origin : undefined

const sitemap = await read('sitemap.xml')
let count = 0
if (sitemap !== undefined) {
  const urls = [...sitemap.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g)].map(match => match[1])
  count = urls.length
  if (count === 0) problems.push('sitemap.xml lists no pages.')

  const foreign = urls.filter(url => originOf(url) !== origin)
  if (foreign.length > 0) {
    problems.push(`sitemap.xml lists ${foreign.length} address(es) outside ${origin}, such as "${foreign[0]}".`)
  }
}

const robots = await read('robots.txt')
if (robots !== undefined) {
  const listed = [...robots.matchAll(/^[ \t]*sitemap[ \t]*:[ \t]*(\S+)/gim)].map(match => match[1])
  if (!listed.includes(`${origin}/sitemap.xml`)) {
    problems.push(`robots.txt has no "Sitemap: ${origin}/sitemap.xml" line.`)
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.log(`::error::${problem}`)
  process.exit(1)
}
console.log(`sitemap.xml lists ${count} pages and robots.txt points to it.`)
