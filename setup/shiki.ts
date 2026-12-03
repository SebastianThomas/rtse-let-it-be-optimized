import { defineShikiSetup } from '@slidev/types'
import githubLight from '@shikijs/themes/github-light'

const staticStageColor = '#155D8C'
const dynamicStageColor = '#8A2948'

export default defineShikiSetup(() => ({
  langs: [{
    name: 'lambda2',
    displayName: 'λ₂',
    scopeName: 'source.lambda2',
    repository: {},
    patterns: [
      { match: '@1\\b', name: 'stage.static.lambda2' },
      { match: '@2\\b', name: 'stage.dynamic.lambda2' },
      { match: '\\b(fun|let|in|if|then|else|lift|run)\\b|λ', name: 'keyword.lambda2' },
      { match: '\\b(Int|Bool|Code)\\b', name: 'type.lambda2' },
      { match: '\\b(\\d+|true|false)\\b', name: 'literal.lambda2' },
      { match: '⟨code:|⟩', name: 'delimiter.lambda2' },
    ],
  }],
  transformers: [{
    name: 'seminar:scala-stage-suffix',
    span(node) {
      if (this.options.lang !== 'scala') return
      const text = node.children[0]
      if (text?.type !== 'text') return
      const parts = text.value.split(/(?<=\b(?:EApp|EBinOp|EBool|ENum|ECond))([12])\b/)
      if (parts.length === 1) return
      node.children = parts.map((value, i) => i % 2 === 0
        ? { type: 'text', value }
        : { type: 'element', tagName: 'strong', properties: { style: `color: ${value === '1' ? staticStageColor : dynamicStageColor}` }, children: [{ type: 'text', value }] })
    },
  }, {
    name: 'seminar:scala-stage-argument',
    tokens(lines) {
      if (this.options.lang !== 'scala' || !this.source.startsWith('enum Stage:')) return
      return lines.map(tokens => {
        const line = tokens.map(token => token.content).join('')
        const argument = /, st: Stage(?=\)$)/.exec(line)
        if (!argument) return tokens

        let start = 0
        const end = argument.index + argument[0].length
        return tokens.flatMap(token => {
          const tokenStart = start
          start += token.content.length
          if (start <= argument.index || tokenStart >= end) return [token]

          // Split punctuation tokens at the argument boundaries to preserve the closing paren.
          const from = Math.max(0, argument.index - tokenStart)
          const to = Math.min(token.content.length, end - tokenStart)
          return [
            { ...token, content: token.content.slice(0, from) },
            { ...token, content: token.content.slice(from, to), htmlAttrs: { 'data-stage-argument': '' } },
            { ...token, content: token.content.slice(to) },
          ].filter(part => part.content)
        })
      })
    },
    line(node) {
      if (this.options.lang !== 'scala' || !this.source.startsWith('enum Stage:')) return
      const argument = node.children.filter(child =>
        child.type === 'element' && 'data-stage-argument' in child.properties)
      if (!argument.length) return

      // Animate one wrapper so the highlighted tokens move together.
      const start = node.children.indexOf(argument[0])
      node.children.splice(start, argument.length, {
        type: 'element',
        tagName: 'span',
        properties: { className: ['stage-argument'] },
        children: argument,
      })
    },
  }],
  theme: {
    ...githubLight,
    name: 'seminar-light',
    tokenColors: [
      ...(githubLight.tokenColors ?? []),
      { scope: 'stage.static.lambda2', settings: { foreground: staticStageColor, fontStyle: 'bold' } },
      { scope: 'stage.dynamic.lambda2', settings: { foreground: dynamicStageColor, fontStyle: 'bold' } },
      { scope: 'keyword.lambda2', settings: { foreground: '#164F72' } },
      { scope: 'type.lambda2', settings: { foreground: '#25675D' } },
      { scope: 'literal.lambda2', settings: { foreground: '#85531D' } },
      { scope: 'delimiter.lambda2', settings: { foreground: '#536572' } },
    ],
  },
}))
