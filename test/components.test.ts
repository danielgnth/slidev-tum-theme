import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import AiDisclosure from '../theme/components/AiDisclosure.vue'
import Block from '../theme/components/Block.vue'
import Caption from '../theme/components/Caption.vue'
import SourceLine from '../theme/components/SourceLine.vue'
import Takeaway from '../theme/components/Takeaway.vue'
import Cover from '../theme/layouts/cover.vue'
import End from '../theme/layouts/end.vue'

const themeConfig: Record<string, any> = {}

vi.mock('@slidev/client', () => ({
  useSlideContext: () => ({
    $slidev: {
      configs: { themeConfig },
      nav: {
        slides: [],
        go: () => {},
      },
    },
    $page: ref(1),
    $frontmatter: {},
  }),
  resolveAssetUrl: (url: string) => url,
}))

describe('<Block>', () => {
  it('renders title, type and outline modifiers', () => {
    const wrapper = mount(Block, {
      props: { title: 'Definition', type: 'alert', outline: true },
      slots: { default: 'Body' },
    })
    expect(wrapper.classes()).toEqual(['tum-block', 'tum-block--alert', 'tum-block--outline'])
    expect(wrapper.find('.tum-block__title').text()).toBe('Definition')
    expect(wrapper.find('.tum-block__body').text()).toBe('Body')
  })

  it('omits the title bar without a title', () => {
    const wrapper = mount(Block, {
      slots: { default: 'Body' },
    })
    expect(wrapper.classes()).toContain('tum-block--info')
    expect(wrapper.find('.tum-block__title').exists()).toBe(false)
  })
})

describe('<Caption>', () => {
  it('numbers figures in the deck language', () => {
    themeConfig.lang = 'de'
    const wrapper = mount(Caption, {
      props: { n: 2 },
      slots: { default: 'Topologie' },
    })
    expect(wrapper.find('.tum-caption__label').text()).toBe('Abbildung 2:')
    themeConfig.lang = 'en'
  })

  it('uses a custom label', () => {
    const wrapper = mount(Caption, {
      props: { n: 1, label: 'Table' },
      slots: { default: 'Results' },
    })
    expect(wrapper.find('.tum-caption__label').text()).toBe('Table 1:')
  })

  it('has no label without a number', () => {
    const wrapper = mount(Caption, {
      slots: { default: 'Plain' },
    })
    expect(wrapper.find('.tum-caption__label').exists()).toBe(false)
  })
})

describe('<Takeaway>', () => {
  it('shares the block types', () => {
    const wrapper = mount(Takeaway, {
      props: { type: 'example' },
      slots: { default: 'Done' },
    })
    expect(wrapper.classes()).toEqual(['tum-takeaway', 'tum-takeaway--example'])
    expect(mount(Takeaway).classes()).toContain('tum-takeaway--info')
  })
})

describe('<SourceLine>', () => {
  it('has an optional label', () => {
    expect(mount(SourceLine, {
      slots: { default: 'Census' },
    }).find('.tum-source__label').exists()).toBe(false)
    expect(mount(SourceLine, {
      props: { label: 'Data' },
    }).find('.tum-source__label').text()).toBe('Data:')
  })

  it('translates the default label', () => {
    themeConfig.lang = 'de'
    expect(mount(SourceLine, {
      props: { label: true },
    }).find('.tum-source__label').text()).toBe('Quelle:')
    themeConfig.lang = 'en'
  })
})

describe('<AiDisclosure>', () => {
  it('lists the models with logos or monograms', () => {
    const wrapper = mount(AiDisclosure, {
      props: {
        models: [
          'Claude Opus 5.5',
          'Gemini',
          { name: 'ChatGPT', icon: '/openai.svg' },
          'Grok',
        ],
      },
    })
    const models = wrapper.findAll('.tum-ai__model')
    expect(models.map(m => m.findAll('span').at(-1)?.text())).toEqual([
      'Claude Opus 5.5',
      'Gemini',
      'ChatGPT',
      'Grok',
    ])
    expect(models[0].find('svg path').attributes('fill')).toBe('#D97757')
    // gradient logo: the fill points at a gradient inside the same card
    const gradient = models[1].find('linearGradient').attributes('id')
    expect(models[1].find('path').attributes('fill')).toBe(`url(#${gradient})`)
    expect(models[2].find('img').attributes('src')).toBe('/openai.svg')
    expect(models[3].find('.tum-ai__monogram').text()).toBe('G')
  })

  it('shows themeConfig.ai, in the deck language', () => {
    themeConfig.lang = 'de'
    themeConfig.ai = {
      models: ['Claude'],
      uses: ['visuals', 'editing'],
      author: 'Max Mustermann',
    }
    const wrapper = mount(AiDisclosure)
    expect(wrapper.find('.tum-ai__title').text()).toBe('KI-Hinweis')
    expect(wrapper.find('.tum-ai__text').text()).toBe('KI wurde für Visualisierungen und sprachliche Überarbeitung eingesetzt.')
    expect(wrapper.find('.tum-ai__note').text()).toBe('Die Verantwortung für alle Inhalte liegt bei Max Mustermann.')
    expect(mount(AiDisclosure, {
      props: { compact: true },
    }).text())
      .toBe('KI wurde für Visualisierungen und sprachliche Überarbeitung eingesetzt (Claude).')
    themeConfig.lang = 'en'
    delete themeConfig.ai
  })

  it('takes custom text and hides the note', () => {
    const custom = mount(AiDisclosure, {
      props: { title: 'Tools', note: false },
      slots: { default: 'Figures drawn with' },
    })
    expect(custom.find('.tum-ai__title').text()).toBe('Tools')
    expect(custom.find('.tum-ai__text').text()).toBe('Figures drawn with')
    expect(custom.find('.tum-ai__note').exists()).toBe(false)
    expect(custom.find('.tum-ai__models').exists()).toBe(false)
  })
})

describe('end layout', () => {
  it('has no AI disclosure without themeConfig.ai', () => {
    const wrapper = mount(End)
    expect(wrapper.find('h1').text()).toBe('Questions?')
    expect(wrapper.find('.tum-ai').exists()).toBe(false)
  })

  it('shows the card bottom left with themeConfig.ai', () => {
    themeConfig.ai = {
      models: ['Claude'],
    }
    expect(mount(End).find('.tum-end__bottom .tum-ai--card .tum-ai__model').text()).toBe('Claude')
    expect(mount(End, {
      props: { ai: false },
    }).find('.tum-ai').exists()).toBe(false)
    delete themeConfig.ai
  })

  it('puts the compact line on the bottom edge', () => {
    themeConfig.ai = {
      models: ['Claude'],
      end: 'compact',
    }
    const wrapper = mount(End)
    expect(wrapper.find('.tum-end__bottom').exists()).toBe(false)
    expect(wrapper.find('.tum-edge .tum-ai--compact').text()).toBe('AI was used in preparing this presentation (Claude).')
    delete themeConfig.ai
  })

  it('takes any content in the bottom slot', () => {
    const wrapper = mount(End, {
      slots: { bottom: 'Slides: example.org' },
    })
    expect(wrapper.find('.tum-end__bottom').text()).toBe('Slides: example.org')
  })
})

describe('cover layout', () => {
  it('shows the AI disclosure as configured for the cover', () => {
    themeConfig.ai = {
      uses: ['layout'],
      cover: 'compact',
    }
    expect(mount(Cover).find('.tum-edge').text()).toBe('AI was used for slide layout.')
    const card = mount(Cover, {
      props: { ai: 'card' },
    })
    expect(card.find('.tum-cover__foot .tum-ai--card').exists()).toBe(true)
    // the card replaces the organisation lines and leaves out its note
    expect(card.find('.tum-cover__org').exists()).toBe(false)
    expect(card.find('.tum-ai__note').exists()).toBe(false)
    themeConfig.ai.cover = false
    expect(mount(Cover).find('.tum-ai').exists()).toBe(false)
    delete themeConfig.ai
  })

  it('can leave out the organisation lines', () => {
    expect(mount(Cover).find('.tum-cover__org').exists()).toBe(true)
    expect(mount(Cover, {
      props: { org: false },
    }).find('.tum-cover__org').exists()).toBe(false)
  })
})
