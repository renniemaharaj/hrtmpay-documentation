import { Link } from 'react-router-dom'
import { pageHref } from '../../lib/routing'
import { slugify } from '../../lib/slugify'
import type {
  DocumentMedia,
  DocumentSection as DocumentSectionContent,
  PageSlug,
} from '../../types/documentation'
import { MediaPlaceholder } from '../media/MediaPlaceholder'

interface DocumentSectionProps {
  index: number
  pageSlug: PageSlug
  section: DocumentSectionContent
}

export function DocumentSection({ index, pageSlug, section }: DocumentSectionProps) {
  const id = slugify(section.title)
  const media: readonly DocumentMedia[] = section.media ?? []

  return (
    <section className="doc-section" id={id}>
      <div className="section-number">{String(index + 1).padStart(2, '0')}</div>
      <h2>
        <Link to={pageHref(pageSlug, id)}>{section.title}</Link>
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
      {media.map((asset: DocumentMedia) => (
        <MediaPlaceholder
          alt={asset.alt}
          href={asset.href}
          key={asset.href}
          mediaType={asset.mediaType}
          size={{ aspectRatio: '16 / 9', width: '100%' }}
        />
      ))}
    </section>
  )
}
