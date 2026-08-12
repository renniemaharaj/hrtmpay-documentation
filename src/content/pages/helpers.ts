import type { DocumentPage, DocumentSection } from '../../types/documentation'

type SimpleSection = readonly [title: string, body: string]

export function createPage(
  title: string,
  category: string,
  description: string,
  sections: readonly SimpleSection[],
): DocumentPage {
  return {
    title,
    category,
    description,
    sections: sections.map(([sectionTitle, body]): DocumentSection => ({
      title: sectionTitle,
      body: [body],
    })),
  }
}
