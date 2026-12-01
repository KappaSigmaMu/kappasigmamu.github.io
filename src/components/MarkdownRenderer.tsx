import { Marked, Renderer } from 'marked'
import { useMemo } from 'react'
import slugify from 'slugify'

const renderer = new Renderer()
renderer.heading = function ({ tokens, depth }) {
  const text = this.parser.parseInline(tokens, this.parser.textRenderer)
  const slug = slugify(text, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g })
  return `<h${depth} id="${slug}">${this.parser.parseInline(tokens)}</h${depth}>`
}

renderer.link = function (token) {
  const link = Renderer.prototype.link.call(this, token)
  return /^(?:https?:)?\/\//i.test(token.href)
    ? link.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ')
    : link
}

renderer.html = function ({ text, block }) {
  return block && /<\/?(?:details|summary)\b/i.test(text)
    ? markdown.parseInline(text, { async: false })
    : text
}

const markdown = new Marked({ renderer })

const MarkdownRenderer = ({ markdownText }: { markdownText: string }) => {
  const htmlContent = useMemo(() => markdown.parse(markdownText, { async: false }), [markdownText])

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
}

export { MarkdownRenderer }
