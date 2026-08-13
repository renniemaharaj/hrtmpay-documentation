import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import { markdownSlug } from '../../lib/markdown'
import { pageHref } from '../../lib/routing'
import type { PageSlug } from '../../types/documentation'
import { MediaPlaceholder } from '../media/MediaPlaceholder'

interface MarkdownArticleProps {
  content: string
  pageSlug: PageSlug
}

function headingText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(headingText).join('')
  if (children && typeof children === 'object' && 'props' in children) {
    const element = children as { props: { children?: ReactNode } }
    return headingText(element.props.children)
  }
  return ''
}

function ArticleImage(props: ComponentPropsWithoutRef<'img'>) {
  return (
    <MediaPlaceholder
      alt={props.alt ?? 'Documentation asset'}
      href={props.src}
      mediaType="image"
      size={{ aspectRatio: '16 / 9', width: '100%' }}
    />
  )
}

function normalizeArticleMediaUrls(content: string): string {
  return content
    .replace(
      /(!\[[^\]]*\]\()https:\/\/docs\.frappe\.io\/files\/([^)]+)(\))/g,
      (_match: string, prefix: string, path: string, suffix: string) => {
        const href = new URL(`/files/${path}`, 'https://docs.frappe.io').href
        return `${prefix}${href}${suffix}`
      },
    )
    .replace(
      /(!\[[^\]]*\]\()\/files\/([^)]+)(\))/g,
      (_match: string, prefix: string, path: string, suffix: string) => {
        const href = new URL(`/files/${path}`, 'https://docs.frappe.io').href
        return `${prefix}${href}${suffix}`
      },
    )
    .replace(/!\[([^\]]*)\]\(\/private\/files\/[^)]+\)/g, (_match: string, alt: string) => {
      const label = alt.length > 0 ? alt : 'Private source asset unavailable'
      return `<img alt="${escapeHtmlAttribute(label)}" />`
    })
    .replace(
      /!\[([^\]]*)\]\(https:\/\/private-user-images\.githubusercontent\.com\/[^)]+\)/g,
      (_match: string, alt: string) => {
        const label = alt.length > 0 ? alt : 'Expired source asset unavailable'
        return `<img alt="${escapeHtmlAttribute(label)}" />`
      },
    )
}

function escapeHtmlAttribute(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

export function MarkdownArticle({ content, pageSlug }: MarkdownArticleProps) {
  return (
    <article className="markdown-article">
      <ReactMarkdown
        components={{
          h2: ({ children }) => {
            const title = headingText(children)
            const id = markdownSlug(title)
            return (
              <h2 id={id}>
                <Link to={pageHref(pageSlug, id)}>{children}</Link>
              </h2>
            )
          },
          h3: ({ children }) => <h3>{children}</h3>,
          h4: ({ children }) => <h4>{children}</h4>,
          img: ArticleImage,
          p: ({ children }) => {
            const onlyChild =
              Children.count(children) === 1 ? Children.toArray(children)[0] : undefined
            return isValidElement(onlyChild) && onlyChild.type === ArticleImage ? (
              onlyChild
            ) : (
              <p>{children}</p>
            )
          },
          a: ({ children, href }) => {
            const external = href?.startsWith('http') ?? false
            return (
              <a
                href={href}
                rel={external ? 'noreferrer' : undefined}
                target={external ? '_blank' : undefined}
              >
                {children}
              </a>
            )
          },
        }}
        rehypePlugins={[rehypeRaw]}
        remarkPlugins={[remarkGfm]}
      >
        {normalizeArticleMediaUrls(content)}
      </ReactMarkdown>
    </article>
  )
}
