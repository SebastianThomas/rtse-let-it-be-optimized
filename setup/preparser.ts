import { definePreparserSetup } from '@slidev/types'

export default definePreparserSetup(() => {
  if (process.env.RTSE_PUBLIC_BUILD !== '1')
    return []

  return [{
    name: 'public-edition',
    async transformSlide(_content, frontmatter) {
      if ('presenter' in frontmatter)
        frontmatter.presenter = false
      if (frontmatter.presenterOnly === true)
        frontmatter.disabled = true
      return undefined
    },
  }]
})
