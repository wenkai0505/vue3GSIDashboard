import { SEO_CONFIG_TYPE } from "src/utils/constants"

export function useHtmlTag() {
  const generateSEOHTMLMeta = (data: Record<string, string>): string => {
    const { title, description, image } = data

    const parts: string[] = []

    if (title) {
      parts.push(`
      <title>${title}</title>
      <meta name="title" content="${title}">
      <meta property="og:title" content="${title}">
      <meta name="twitter:title" content="${title}">
    `)
    }

    if (description) {
      parts.push(`
      <meta name="description" content="${description}">
      <meta property="og:description" content="${description}">
      <meta name="twitter:description" content="${description}">
    `)
    }

    if (image) {
      parts.push(`
      <meta property="og:image" content="${image}">
      <meta name="twitter:image" content="${image}">
    `)
    }

    return parts.join("\n").trim()
  }

  const extractMetaValue = (doc: Document, selectors: string[]): string => {
    for (const selector of selectors) {
      if (selector === "title") {
        const el = doc.querySelector("title")
        if (el?.textContent) return el.textContent.trim()
      } else {
        const el = doc.querySelector(selector) as HTMLMetaElement | null
        if (el?.content) return el.content.trim()
      }
    }
    return ""
  }

  const parseSEOHTMLMeta = (html: string): Record<SEO_CONFIG_TYPE.Enums, string> => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, "text/html")

    // 定義每個 Enum 要嘗試的 selectors
    const selectorMap: Record<SEO_CONFIG_TYPE.Enums, string[]> = {
      [SEO_CONFIG_TYPE.Enums.TITLE]: [
        "title",
        "meta[property='og:title']",
        "meta[name='twitter:title']",
        "meta[name='title']"
      ],
      [SEO_CONFIG_TYPE.Enums.DESCRIPTION]: [
        "meta[name='description']",
        "meta[property='og:description']",
        "meta[name='twitter:description']"
      ],
      [SEO_CONFIG_TYPE.Enums.IMAGE]: ["meta[property='og:image']", "meta[name='twitter:image']"]
    }

    // 動態生成結果
    return Object.fromEntries(
      Object.entries(selectorMap).map(([key, selectors]) => [key, extractMetaValue(doc, selectors)])
    ) as Record<SEO_CONFIG_TYPE.Enums, string>
  }

  return {
    generateSEOHTMLMeta,
    parseSEOHTMLMeta
  }
}
