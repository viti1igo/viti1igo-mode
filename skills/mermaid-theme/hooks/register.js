import { BODY } from './bg.js'
import { SPACE } from './space.js'
import { KOI } from './koi.js'
import { SUMI } from './sumi.js'

// Mermaid scene: darkens and softens the block picture. DIM 0 = original, 1 = black. BLUR in cells, 0 = sharp.
const DIM = 0.35
const BLUR = 0.6

const MERMAID =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 72" preserveAspectRatio="xMidYMid slice">' +
  '<defs><filter id="b" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="' + BLUR + '"/></filter></defs>' +
  '<rect width="128" height="72" fill="#0a1226"/>' +
  '<g filter="url(#b)">' + BODY + '</g>' +
  '<rect width="128" height="72" fill="#050a18" fill-opacity="' + DIM + '"/>' +
  '</svg>'

// Message bubbles: dark and nearly solid so text stays readable over the picture
const SCENES = {
  mermaid: {
    svg: MERMAID,
    alt: 'Dark blue underwater scene with a mermaid and a golden tail',
    style: {
      UserMessage: { backgroundColor: '#0d1b3a', color: '#f2e6c4', radius: 12, padding: 10 },
      AssistantMessage: { backgroundColor: '#0a1126', color: '#e8ecf7', radius: 12, padding: 10 },
    },
  },
  sumi: {
    svg: SUMI,
    alt: 'Dark green ink-wash pond with koi, lily pads and ripples',
    style: {
      UserMessage: { backgroundColor: '#14463d', color: '#e8f5ef', radius: 12, padding: 10 },
      AssistantMessage: { backgroundColor: '#08201c', color: '#e2f0ea', radius: 12, padding: 10 },
    },
  },
  koi: {
    svg: KOI,
    alt: 'Dark green pond with pixel koi, lily pads and ripples',
    style: {
      UserMessage: { backgroundColor: '#14463d', color: '#e8f5ef', radius: 12, padding: 10 },
      AssistantMessage: { backgroundColor: '#08201c', color: '#e2f0ea', radius: 12, padding: 10 },
    },
  },
  space: {
    svg: SPACE,
    alt: 'Night sky with a ringed planet, a moon and a hand pointing at the planet',
    style: {
      UserMessage: { backgroundColor: '#1b2674', color: '#f3ecff', radius: 12, padding: 10 },
      AssistantMessage: { backgroundColor: '#0e1448', color: '#e6e9ff', radius: 12, padding: 10 },
    },
  },
}
const DEFAULT = 'sumi'

async function apply($, name) {
  const theme = { backdrop: { scene: name }, overrideColorScheme: 'dark' }
  try {
    await $.theme.set({ ...theme, style: SCENES[name].style })
  } catch (error) {
    // An older app rejects style: keep the backdrop without it
    $.ui.log('look: style rejected: ' + error.message)
    await $.theme.set(theme)
  }
}

export function register(on) {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'look', description: 'Switch backdrop: /look sumi, koi, space or mermaid' })
    const saved = await $.store.get('scene')
    await apply($, SCENES[saved] ? saved : DEFAULT)
    return next(e)
  })

  on('command.run', { command: 'look' }, async ($, e) => {
    const name = String(e.args ?? '').trim().toLowerCase()
    if (!SCENES[name]) return { text: 'Usage: /look ' + Object.keys(SCENES).join(' | ') }
    await apply($, name)
    await $.store.set('scene', name)
    return { text: 'Backdrop: ' + name }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    const scene = SCENES[e.props.scene]
    if (e.props.plugin !== $.plugin.name || !scene) return next(e)
    const { Svg } = $.ui.resolve(e)
    return Svg({ source: scene.svg, alt: scene.alt })
  })
}
