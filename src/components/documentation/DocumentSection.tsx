import { pageHref } from '../../lib/routing'
import { slugify } from '../../lib/slugify'
import type { DocumentSection as DocumentSectionContent, PageSlug } from '../../types/documentation'

interface DocumentSectionProps {
  index: number
  pageSlug: PageSlug
  section: DocumentSectionContent
}

export function DocumentSection({ index, pageSlug, section }: DocumentSectionProps) {
  const id = slugify(section.title)

  return (
    <section className="doc-section" id={id}>
      <div className="section-number">{String(index + 1).padStart(2, '0')}</div>
      <h2>
        <a href={pageHref(pageSlug, id)}>{section.title}</a>
      </h2>
      {section.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.steps && (
        <ol>
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {section.callout && (
        <aside className="callout">
          <strong>{section.callout.title}</strong>
          <p>{section.callout.text}</p>
        </aside>
      )}
      {section.image && section.imageAlt && (
        <figure>
          <img alt={section.imageAlt} loading="lazy" src={section.image} />
          <figcaption>{section.imageAlt}</figcaption>
        </figure>
      )}
    </section>
  )
}
