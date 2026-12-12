import { describe, expect, it } from 'vitest'
import { aiCompactSentence, aiNote, aiPlacement, aiSentence, resolveAiDisclosure, resolveAiModel } from '../theme/utils/ai'

describe('resolveAiModel', () => {
  it.each([
    ['Claude Opus 5.5', 'claude'],
    ['Anthropic API', 'claude'],
    ['gemini 4 neon', 'gemini'],
    ['Mistral Large', 'mistral'],
    ['Le Chat', 'mistral'],
    ['Llama 4 Maverick', 'meta'],
    ['Meta AI', 'meta-ai'],
    ['DeepSeek R2', 'deepseek'],
    ['GitHub Copilot', 'github-copilot'],
    ['Perplexity Pro', 'perplexity'],
    ['Qwen3 Max', 'qwen'],
  ])('picks the logo for %s', (name, icon) => {
    expect(resolveAiModel(name)).toEqual({ name, icon })
  })

  it('gives models without a logo a monogram', () => {
    expect(resolveAiModel('ChatGPT')).toEqual({ name: 'ChatGPT', monogram: 'C' })
    expect(resolveAiModel('Microsoft Copilot')).toEqual({ name: 'Microsoft Copilot', monogram: 'M' })
    expect(resolveAiModel('grok 4')).toEqual({ name: 'grok 4', monogram: 'G' })
    expect(resolveAiModel('(local) ölmodell')).toEqual({ name: '(local) ölmodell', monogram: 'L' })
  })

  it('takes an explicit icon: built-in, image path or none', () => {
    expect(resolveAiModel({ name: 'Internal', icon: 'gemini' })).toEqual({ name: 'Internal', icon: 'gemini' })
    expect(resolveAiModel({ name: 'ChatGPT', icon: '/logos/openai.svg' })).toEqual({ name: 'ChatGPT', src: '/logos/openai.svg' })
    expect(resolveAiModel({ name: 'Claude', icon: 'none' })).toEqual({ name: 'Claude' })
  })

  it('does not treat object keys as icons', () => {
    expect(resolveAiModel({ name: 'X', icon: 'toString' })).toEqual({ name: 'X', src: 'toString' })
  })
})

describe('aiSentence', () => {
  it('lists the uses in the deck language', () => {
    expect(aiSentence('en')).toBe('AI was used in preparing this presentation.')
    expect(aiSentence('en', ['visuals'])).toBe('AI was used for visualisations.')
    expect(aiSentence('en', ['layout', 'visuals', 'editing'])).toBe('AI was used for slide layout, visualisations and language editing.')
    expect(aiSentence('de', ['research', 'text'])).toBe('KI wurde für Recherche und Textentwürfe eingesetzt.')
  })

  it('keeps other uses as written', () => {
    expect(aiSentence('en', ['code', 'transcribing interviews'])).toBe('AI was used for code and transcribing interviews.')
  })
})

describe('aiNote', () => {
  it('names the authors', () => {
    expect(aiNote('en')).toBe('Responsibility for all content lies with the authors.')
    expect(aiNote('de', 'Max Mustermann')).toBe('Die Verantwortung für alle Inhalte liegt bei Max Mustermann.')
  })
})

describe('resolveAiDisclosure', () => {
  const config = {
    models: ['Claude', 'ChatGPT'],
    uses: ['visuals'],
    author: 'Max Mustermann',
  }

  it('takes the deck config', () => {
    const c = resolveAiDisclosure('en', config)
    expect(c.title).toBe('AI disclosure')
    expect(c.sentence).toBe('AI was used for visualisations.')
    expect(c.models.map(m => m.name)).toEqual(['Claude', 'ChatGPT'])
    expect(c.note).toBe('Responsibility for all content lies with Max Mustermann.')
  })

  it('lets props override the config', () => {
    const c = resolveAiDisclosure('en', config, {
      uses: ['research'],
      note: false,
      title: 'Tools',
    })
    expect(c.sentence).toBe('AI was used for research.')
    expect(c.note).toBe('')
    expect(c.title).toBe('Tools')
    expect(c.models).toHaveLength(2)
  })

  it('replaces the sentence with a custom text', () => {
    const c = resolveAiDisclosure('en', { ...config, text: 'Figures drawn with' })
    expect(c.sentence).toBe('Figures drawn with')
    expect(c.generated).toBe(false)
  })
})

describe('aiCompactSentence', () => {
  it('adds the models to the generated sentence', () => {
    expect(aiCompactSentence(resolveAiDisclosure('en', {
      models: ['Claude', 'ChatGPT'],
      uses: ['layout'],
    })))
      .toBe('AI was used for slide layout (Claude, ChatGPT).')
    expect(aiCompactSentence(resolveAiDisclosure('de', {
      uses: ['layout'],
    })))
      .toBe('KI wurde für Folienlayout eingesetzt.')
  })

  it('keeps a custom text as written', () => {
    expect(aiCompactSentence(resolveAiDisclosure('en', {
      models: ['Claude'],
      text: 'Figures by Claude.',
    })))
      .toBe('Figures by Claude.')
  })
})

describe('aiPlacement', () => {
  it('shows nothing without config', () => {
    expect(aiPlacement(undefined, undefined, 'end')).toBe(false)
    expect(aiPlacement(undefined, undefined, 'cover')).toBe(false)
  })

  it('defaults to a card on the end slide only', () => {
    expect(aiPlacement(undefined, {}, 'end')).toBe('card')
    expect(aiPlacement(undefined, {}, 'cover')).toBe(false)
  })

  it('follows the config per slot', () => {
    const config = { cover: 'compact' as const, end: false as const }
    expect(aiPlacement(undefined, config, 'cover')).toBe('compact')
    expect(aiPlacement(undefined, config, 'end')).toBe(false)
  })

  it('lets the slide override the config', () => {
    expect(aiPlacement('compact', { end: 'card' }, 'end')).toBe('compact')
    expect(aiPlacement(false, { end: 'card' }, 'end')).toBe(false)
    expect(aiPlacement('card', undefined, 'cover')).toBe('card')
    expect(aiPlacement(true, undefined, 'end')).toBe('card')
  })
})
