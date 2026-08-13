import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const articleDirectory = 'src/content/articles'
const pageDirectory = 'src/content/pages'
const concurrency = 3
const requestTimeout = 30_000

const articles = readdirSync(articleDirectory)
  .filter((file) => file.endsWith('.md'))
  .map((file) => readFileSync(join(articleDirectory, file), 'utf8'))
const pages = readdirSync(pageDirectory)
  .filter((file) => file.endsWith('.ts'))
  .map((file) => readFileSync(join(pageDirectory, file), 'utf8'))

const urls = [
  ...new Set([...articles.flatMap(extractMediaUrls), ...pages.flatMap(extractPageUrls)]),
].sort()
const failures = []
let nextIndex = 0

await Promise.all(Array.from({ length: concurrency }, validateNext))

if (failures.length > 0) {
  console.error(`Remote media validation failed for ${failures.length} of ${urls.length} URLs:`)
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exitCode = 1
} else {
  console.log(`Validated ${urls.length} unique remote media URLs.`)
}

function extractMediaUrls(markdown) {
  const normalizedMarkdown = markdown
    .replace(
      /(!\[[^\]]*\]\()https:\/\/docs\.frappe\.io\/files\/([^)]+)(\))/g,
      (_match, prefix, path, suffix) =>
        `${prefix}${new URL(`/files/${path}`, 'https://docs.frappe.io').href}${suffix}`,
    )
    .replace(
      /(!\[[^\]]*\]\()\/files\/([^)]+)(\))/g,
      (_match, prefix, path, suffix) =>
        `${prefix}${new URL(`/files/${path}`, 'https://docs.frappe.io').href}${suffix}`,
    )

  const markdownUrls = [...normalizedMarkdown.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)/g)].map(
    (match) => match[1],
  )
  const htmlUrls = [
    ...normalizedMarkdown.matchAll(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/g),
  ].map((match) => match[1])
  return [...markdownUrls, ...htmlUrls].filter(
    (url) =>
      url !== undefined && !url.startsWith('https://private-user-images.githubusercontent.com/'),
  )
}

function extractPageUrls(pageSource) {
  return [...pageSource.matchAll(/href:\s*'(https?:\/\/[^']+\.(?:gif|jpe?g|mp4|png|webp))'/g)]
    .map((match) => match[1])
    .filter((url) => url !== undefined)
}

async function validateNext() {
  while (nextIndex < urls.length) {
    const index = nextIndex
    nextIndex += 1
    const url = urls[index]
    if (!url) continue

    try {
      const response = await fetchWithRetry(url)
      const contentType = response.headers.get('content-type') ?? ''
      await response.body?.cancel()

      if (
        !response.ok ||
        (!contentType.startsWith('image/') && !contentType.startsWith('video/'))
      ) {
        failures.push(`${response.status} ${contentType || 'unknown content type'} ${url}`)
      }
    } catch (error) {
      failures.push(`${error instanceof Error ? error.message : 'Unknown request error'} ${url}`)
    }
  }
}

async function fetchWithRetry(url) {
  let failure

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await fetchAsset(url)
    } catch (error) {
      failure = error
    }
  }

  throw failure
}

function fetchAsset(url) {
  return fetch(url, {
    headers: { Range: 'bytes=0-0', 'User-Agent': 'HrtmPay-documentation-media-audit' },
    redirect: 'follow',
    signal: AbortSignal.timeout(requestTimeout),
  })
}
