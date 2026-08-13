import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const sourceDirectory = process.argv[2]

if (!sourceDirectory) {
  throw new Error('Provide the directory containing downloaded Frappe documentation HTML files')
}

const outputDirectory = 'src/content/articles'
const sourceFiles = readdirSync('src/content/pages/guides')
  .filter((file) => file.endsWith('.ts'))
  .map((file) => readFileSync(join('src/content/pages/guides', file), 'utf8'))
  .join('\n')

const sourcePattern =
  /(?:'([^']+)'|([a-z][\w-]*)):\s*createGuide\(\{[\s\S]*?sourcePath:\s*'([^']+)'/g
const sources = []
let sourceMatch = sourcePattern.exec(sourceFiles)

while (sourceMatch) {
  sources.push({ slug: sourceMatch[1] ?? sourceMatch[2], sourcePath: sourceMatch[3] })
  sourceMatch = sourcePattern.exec(sourceFiles)
}

mkdirSync(outputDirectory, { recursive: true })
const importAudit = []

for (const { slug, sourcePath } of sources) {
  const htmlFile = findHtmlFile(sourceDirectory, sourcePath)
  const html = readFileSync(htmlFile, 'utf8')
  const markdownMatch = html.match(/Alpine\.store\('pageContent', \{markdown: ("(?:\\.|[^"\\])*")/s)

  if (!markdownMatch?.[1]) throw new Error(`Embedded Markdown was not found for ${sourcePath}`)

  let markdown = JSON.parse(markdownMatch[1])
  markdown = adaptBranding(markdown)
  markdown = removeNonCaribbeanRegionalContent(markdown, slug)
  markdown = normalizeMediaUrls(markdown)
  markdown = localizeLinks(markdown, sources)
  markdown = sanitizeCharacters(markdown)
  markdown = `> HrtmPay adaptation of the official source guide. Interface images are included as temporary implementation references and should be replaced with HrtmPay screenshots.\n\n${markdown.trim()}\n`

  writeFileSync(join(outputDirectory, `${slug}.md`), markdown)
  importAudit.push({
    assets: countRemoteMedia(markdown),
    headings: (markdown.match(/^#{2,4}\s+/gm) ?? []).length,
    lines: markdown.split('\n').length,
    slug,
    sourcePath,
  })
}

writeFileSync(
  join(outputDirectory, 'IMPORT_REPORT.md'),
  `# Documentation import report\n\nGenerated from the official source documentation and adapted for HrtmPay.\n\n| HrtmPay page | Official source | Lines | Headings | Assets |\n| --- | --- | ---: | ---: | ---: |\n${importAudit.map(({ assets, headings, lines, slug, sourcePath }) => `| ${slug} | https://docs.frappe.io/hr/${sourcePath} | ${lines} | ${headings} | ${assets} |`).join('\n')}\n\n## Totals\n\n- Articles: ${importAudit.length}\n- Content lines: ${importAudit.reduce((total, item) => total + item.lines, 0)}\n- Heading entries: ${importAudit.reduce((total, item) => total + item.headings, 0)}\n- Asset references: ${importAudit.reduce((total, item) => total + item.assets, 0)}\n`,
)

console.log(`Generated ${sources.length} HrtmPay articles with media placeholders.`)

function findHtmlFile(directory, sourcePath) {
  const candidates = [sourcePath.replaceAll('/', '__'), sourcePath.replaceAll('/', '_')]
  const name = candidates.find((candidate) => {
    try {
      readFileSync(join(directory, `${candidate}.html`))
      return true
    } catch {
      return false
    }
  })
  if (!name) throw new Error(`Downloaded HTML was not found for ${sourcePath}`)
  return join(directory, `${name}.html`)
}

function adaptBranding(markdown) {
  return markdown
    .replaceAll(/Frappe\s+HRMS/g, 'HrtmPay')
    .replaceAll(/[Ff]rappe\s+HR/g, 'HrtmPay')
    .replaceAll(/FrappeHR/g, 'HrtmPay')
    .replaceAll(/HRtm?p(?=ay)/g, 'HrtmP')
    .replaceAll('Home > Human Resources', 'HrtmPay > Human Resources')
}

function removeNonCaribbeanRegionalContent(markdown, slug) {
  const replacements = {
    'employee-tax-exemption-declaration': (content) =>
      content
        .replace(
          /Examples of these \(for India\) could be, 80G, 80C, B0CC etc\./g,
          "Configure only categories supported by the organization's applicable regional payroll policy.",
        )
        .replace(
          /For example, in India, sub categories under 80C could be Life Insurance Premium/g,
          'Configure only subcategories supported by the applicable regional payroll policy.',
        )
        .replace(
          /\n### \*\*3\.3 HRA Exemption \(Regional - India\)\*\*[\s\S]*?(?=\n\*\*4\. Related Topics)/,
          '\n',
        ),
    'employee-tax-exemption-proof-submission': (content) =>
      content
        .replace(/\n5\. Enter House Rent Payment Amount, Rented From Date and Rented To Date\./, '')
        .replace('6. Save and Submit.', '5. Save and Submit.')
        .replace(/\n### \*\*Regional - India\*\*[\s\S]*$/, ''),
    'how-to-process-payroll-in-frappehr': (content) =>
      content
        .replace(
          /Over here, you can create multiple Income Tax slabs if you are following the Indian Income Tax system\.[^\n]+/,
          'Create the tax configuration required by the applicable regional payroll rules. For Trinidad and Tobago payroll, use the HrtmPay PAYE salary component and approved statutory configuration described in the [Trinidad and Tobago payroll](#/trinidad-and-tobago-payroll) guide.',
        )
        .replace(
          /An employee who has some investments can submit tax declarations[^\n]+Applicable for Indian Taxation\)\./,
          'Use employee tax declarations only when the applicable regional payroll rules support them. Define eligible categories, evidence requirements, and approval controls before collecting declarations.',
        ),
    'income-tax-slab': (content) =>
      content.replace(
        /For example, Health and Education Cess is applied additionally on income tax to everyone in India\./,
        'Configure only additional taxes that apply under the approved regional payroll policy.',
      ),
    'payroll-setup': (content) =>
      content.replace(
        /Usual components of a salary structure \(in India\) include:[\s\S]*?(?=\n!\[Submitted Salary Structure\])/,
        "Common HrtmPay salary structure components include:\n\n* Basic Salary: The employee's base contractual earnings.\n* Allowances: Approved taxable or non-taxable earnings configured under the applicable organization and regional policy.\n* Bonus: A periodic or one-time earning based on approved individual or organizational rules.\n* PAYE: The Trinidad and Tobago employee income tax deduction calculated by HrtmPay.\n* National Insurance: The employee deduction and employer contribution calculated from approved NIBTT bands.\n* Health Surcharge: The Trinidad and Tobago employee deduction calculated from the applicable weekly threshold and rate.\n",
      ),
    'salary-component': (content) =>
      content
        .replace(
          /# eg: Professional Tax is 300 in February and 200 in every other month\./,
          '# Example: a component is 300 in February and 200 in every other month.',
        )
        .replace(
          /For example, Professional Tax in India is deducted from taxable income before calculating income tax\./,
          'Use this only where the applicable regional payroll policy permits it.',
        )
        .replace(
          /such as the employer's share of provident fund or an employer NPS contribution/,
          'such as the employer portion of National Insurance',
        ),
    'setting-up-income-tax-deduction': (content) =>
      content
        .replace(/especially in India, /g, '')
        .replace(/Examples of this could be, for India, 80G, 80C, B0CC, etc\./g, '')
        .replace(
          /For example, in India, subcategories under 80C could be Life Insurance Premium/g,
          'Configure only subcategories supported by the applicable regional payroll policy.',
        )
        .replace(
          /\n### \*\*HRA Exemption - Regional, India\*\*[\s\S]*?(?=\n### \*\*Options in Payroll Entry and Salary Slip\*\*)/,
          '\n',
        ),
  }

  return replacements[slug]?.(markdown) ?? markdown
}

function localizeLinks(markdown, knownSources) {
  const pathToSlug = new Map(knownSources.map((source) => [source.sourcePath, source.slug]))
  return markdown.replace(/https?:\/\/docs\.frappe\.io\/hr\/([^\s)#]+)/g, (url, path) => {
    const slug = pathToSlug.get(path)
    return slug ? `#/${slug}` : url
  })
}

function normalizeMediaUrls(markdown) {
  return markdown
    .replace(
      /!\[([^\]]*)\]\(https:\/\/docs\.frappe\.io\/files\/([^)]+)\)/g,
      (_match, alt, path) => {
        const href = new URL(`/files/${path}`, 'https://docs.frappe.io').href
        return `![${alt}](${href})`
      },
    )
    .replace(/!\[([^\]]*)\]\(\/files\/([^)]+)\)/g, (_match, alt, path) => {
      const href = new URL(`/files/${path}`, 'https://docs.frappe.io').href
      return `![${alt}](${href})`
    })
    .replace(/!\[([^\]]*)\]\(\/private\/files\/[^)]+\)/g, (_match, alt) => {
      const label = alt || 'Private source asset unavailable'
      return `<img alt="${label.replaceAll('"', '&quot;')}" />`
    })
    .replace(
      /!\[([^\]]*)\]\(https:\/\/private-user-images\.githubusercontent\.com\/[^)]+\)/g,
      (_match, alt) => {
        const label = alt || 'Expired source asset unavailable'
        return `<img alt="${label.replaceAll('"', '&quot;')}" />`
      },
    )
    .replace(/(<img[^>]+src=["'])\/files\/([^"']+)(["'])/g, (_match, before, path, after) => {
      const href = new URL(`/files/${path}`, 'https://docs.frappe.io').href
      return `${before}${href}${after}`
    })
}

function countRemoteMedia(markdown) {
  const markdownMedia = markdown.match(/!\[[^\]]*\]\(https?:\/\/[^)\s]+/g) ?? []
  const htmlMedia = markdown.match(/<img[^>]+src=["']https?:\/\/[^"']+["']/g) ?? []
  return markdownMedia.length + htmlMedia.length
}

function sanitizeCharacters(markdown) {
  return markdown
    .replaceAll('\u2014', ' - ')
    .replace(/[\u2190-\u21ff\u27f0-\u27ff\u2900-\u297f]/gu, '')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[ \t]+$/gm, '')
}
