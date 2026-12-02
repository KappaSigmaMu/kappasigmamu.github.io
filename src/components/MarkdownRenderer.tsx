import { Lexer, Marked, Renderer } from 'marked'
import { useMemo } from 'react'
import slugify from 'slugify'

const MarkdownRenderer = ({ markdownText }: { markdownText: string }) => {
  const htmlContent = useMemo(() => {
    const renderer = new Renderer()
    renderer.heading = function ({ tokens, depth }) {
      const text = this.parser.parseInline(tokens, this.parser.textRenderer)
      const slug = slugify(text, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g })
      return `<h${depth} id="${slug}">${this.parser.parseInline(tokens)}</h${depth}>`
    }

    renderer.link = function (token) {
      const href = token.href.replace(/\s/g, '')
      if (/^[^/?#]*:/.test(href) && !/^(?:https?|mailto):/i.test(href)) {
        return this.parser.parseInline(token.tokens)
      }
      const link = Renderer.prototype.link.call(this, token)
      return /^(?:https?:)?\/\//i.test(token.href)
        ? link.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ')
        : link
    }

    renderer.html = function ({ text, block }) {
      if (!block || !/<\/?(?:details|summary)\b/i.test(text)) return text
      const lexer = new Lexer(markdown.defaults)
      lexer.tokens.links = tokens.links
      return this.parser.parseInline(lexer.inlineTokens(text))
    }
    const markdown = new Marked({ renderer })
    const tokens = markdown.lexer(markdownText)
    return markdown.parser(tokens, markdown.defaults)
  }, [markdownText])

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
}

export { MarkdownRenderer }
