import { useEffect, useState } from 'react'
import { getMarkdownHeadings } from '../../lib/markdown'
import { slugify } from '../../lib/slugify'
import type {
  DocumentPage as DocumentPageContent,
  DocumentSection as DocumentSectionContent,
  PageSlug,
} from '../../types/documentation'
import { Icon } from '../ui/Icon'
import { DocumentSection } from './DocumentSection'
import { MarkdownArticle } from './MarkdownArticle'
import { OnThisPage } from './OnThisPage'
import { PageNavigation } from './PageNavigation'

interface DocumentPageProps {
  page: DocumentPageContent
  pageSlug: PageSlug
}

export function DocumentPage({ page, pageSlug }: DocumentPageProps) {
  const [copied, setCopied] = useState(false)
  const [sourceVisible, setSourceVisible] = useState(false)
  const articleContent: string | undefined = page.articleContent
  const sections: readonly DocumentSectionContent[] = page.sections
  const articleHeadings = articleContent ? getMarkdownHeadings(articleContent) : undefined

  const copyLink = async (): Promise<void> => {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  useEffect(() => {
    const toggleOfficialSource = (event: KeyboardEvent): void => {
      if (
        event.ctrlKey &&
        !event.metaKey &&
        event.shiftKey &&
        event.key.toLowerCase() === 's' &&
        page.sourceUrl
      ) {
        event.preventDefault()
        setSourceVisible((visible) => !visible)
      }
    }

    window.addEventListener('keydown', toggleOfficialSource)
    return () => window.removeEventListener('keydown', toggleOfficialSource)
  }, [page.sourceUrl])

  return (
    <div className="document-grid">
      <main className="document" id="main-content">
        <div className="hero">
          <div className="eyebrow">{page.category}</div>
          <h1>{page.title}</h1>
          <p className="lead">{page.description}</p>
          <div className="hero-actions">
            <button className="quiet-button" onClick={() => void copyLink()} type="button">
              <Icon name={copied ? 'check' : 'copy'} size={16} />
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <span>Updated Aug 12, 2026</span>
            {page.sourceUrl && sourceVisible && (
              <a href={page.sourceUrl} rel="noreferrer" target="_blank">
                Official source
              </a>
            )}
          </div>
        </div>
        {page.note && (
          <aside className="note">
            <span>Note</span>
            <p>{page.note}</p>
          </aside>
        )}
        <OnThisPage headings={articleHeadings} mobile pageSlug={pageSlug} sections={sections} />
        {articleContent ? (
          <MarkdownArticle content={articleContent} pageSlug={pageSlug} />
        ) : (
          sections.map((section: DocumentSectionContent, index: number) => (
            <DocumentSection
              index={index}
              key={slugify(section.title)}
              pageSlug={pageSlug}
              section={section}
            />
          ))
        )}
        <PageNavigation pageSlug={pageSlug} />
      </main>
      <OnThisPage headings={articleHeadings} pageSlug={pageSlug} sections={sections} />
    </div>
  )
}
