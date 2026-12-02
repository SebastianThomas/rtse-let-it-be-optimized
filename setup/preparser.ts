import { definePreparserSetup } from '@slidev/types'

export default definePreparserSetup(() => {
  if (process.env.RTSE_PUBLIC_BUILD !== '1')
    return []

  return [{
    name: 'presenter-only-slides',
    async transformSlide(_content, frontmatter) {
      if (frontmatter.presenterOnly === true)
        frontmatter.disabled = true
      return undefined
    },
  }]
})
