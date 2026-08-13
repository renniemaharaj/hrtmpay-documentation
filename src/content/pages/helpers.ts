import type { DocumentMedia, DocumentPage, DocumentSection } from '../../types/documentation'

type SimpleSection = readonly [title: string, body: string, media?: readonly DocumentMedia[]]

export function createPage(
  title: string,
  category: string,
  description: string,
  sections: readonly SimpleSection[],
  sourceUrl?: string,
): DocumentPage {
  return {
    title,
    category,
    description,
    ...(sourceUrl ? { sourceUrl } : {}),
    sections: sections.map(([sectionTitle, body, media]): DocumentSection => ({
      title: sectionTitle,
      body: [body],
      ...(media ? { media } : {}),
    })),
  }
}

export interface GuideOptions {
  title: string
  category: string
  description: string
  sourcePath: string
  prerequisites: string
  workflow: string
  guidance: string
}

export function createGuide(options: GuideOptions): DocumentPage {
  return {
    title: options.title,
    category: options.category,
    description: options.description,
    sourceUrl: `https://docs.frappe.io/hr/${options.sourcePath}`,
    sections: [
      { title: 'Before you begin', body: [options.prerequisites] },
      { title: 'Recommended workflow', body: [options.workflow] },
      { title: 'Implementation guidance', body: [options.guidance] },
    ],
  }
}
