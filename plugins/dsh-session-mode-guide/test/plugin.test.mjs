import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const locales = ['en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
let loadSequence = 0

async function readJson(relativePath) {
  return JSON.parse(await readFile(path.join(root, relativePath), 'utf8'))
}

async function loadClient() {
  let descriptor
  globalThis.window = {
    __ModuleLoader__: {
      load(value) {
        descriptor = value
      },
    },
  }
  try {
    const source =
      (await readFile(path.join(root, 'client.js'), 'utf8')) +
      `\n// evaluation ${++loadSequence}\n`
    await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)
  } finally {
    delete globalThis.window
  }
  assert.ok(descriptor, 'client.js must register a module descriptor')
  return descriptor
}

function translate(dict, key, params) {
  const template = dict[key]
  assert.equal(typeof template, 'string', `missing dictionary key: ${key}`)
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in params ? String(params[name]) : match,
  )
}

function createWorld(active = 'zh') {
  const state = {
    active,
    dictionaries: undefined,
    registration: undefined,
    effects: [],
    injected: [],
  }
  const locale = {
    register(namespace, dictionaries) {
      state.dictionaries = { namespace, dictionaries }
      return () => {}
    },
    bind(namespace) {
      const dict = state.dictionaries.dictionaries[state.active]
      assert.ok(dict, `no dictionary for ${state.active}`)
      return (key, params) => translate(dict, key, params)
    },
  }
  const slots = {
    inject(name, callback) {
      state.injected.push(name)
      return callback()
    },
    register(options, component) {
      state.registration = { options, component }
      return () => {}
    },
  }
  const ctx = {
    locale,
    slots,
    effect(callback) {
      state.effects.push(callback())
      return state.effects.at(-1)
    },
  }
  return { state, ctx }
}

function textOf(node) {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  return textOf(node.children)
}

function renderGuide(client, active) {
  const { state, ctx } = createWorld(active)
  const plugin = client.factory((name) => {
    assert.equal(name, 'react')
    return {
      createElement(type, props, ...children) {
        return { type, props: props ?? {}, children }
      },
    }
  })
  assert.deepEqual(plugin.inject, ['slots', 'locale'])
  plugin.apply(ctx)

  assert.deepEqual(state.injected, ['settings.section'])
  assert.equal(state.registration.options.name, 'settings.section')

  const t = ctx.locale.bind(state.dictionaries.namespace)
  return {
    state,
    tree: state.registration.component({ t }),
    text: textOf(state.registration.component({ t })),
  }
}

test('manifest declares a community bundle with a web Client half', async () => {
  const pkg = await readJson('package.json')
  assert.equal(pkg.name, 'dsh-session-mode-guide')
  assert.equal(pkg.private, true)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.deepEqual(pkg.dsh.client.inject, [
    '@deepseek-ai/dsh-client-locale',
    '@deepseek-ai/dsh-client-ui-settings',
  ])
  assert.equal(pkg.engines.dsh, '^0.4.1-alpha.2')
  assert.ok(pkg.files.includes('client.js'))
  assert.ok(pkg.files.includes('locale/*.json'))

  const patch = await readFile(path.join(root, 'cordis.patch.yml'), 'utf8')
  assert.match(patch, /^- insert:/m)
  assert.match(patch, /^\s+- id: session-mode-guide$/m)
  assert.match(patch, /^\s+name: 'dsh-session-mode-guide'$/m)

  const host = await readFile(path.join(root, 'index.js'), 'utf8')
  assert.match(host, /export function apply\(\) \{\}/)
})

test('client module registers a locale-aware settings section', async () => {
  const pkg = await readJson('package.json')
  const descriptor = await loadClient()
  assert.equal(descriptor.id, pkg.name)

  const { state } = renderGuide(descriptor, 'zh')
  assert.equal(state.registration.options.id, 'session-mode-guide')
  assert.equal(state.registration.options.order, 21)
  assert.equal(state.registration.options.locale, 'sessionModeGuide')
  assert.equal(typeof state.registration.options.label, 'function')
  assert.equal(state.registration.options.label(), '会话模式指南')
  assert.equal(state.effects.length, 1)
  assert.equal(state.dictionaries.namespace, 'sessionModeGuide')
})

test('Chinese guide keeps the exact original hint and version-scoped Computer Use note', async () => {
  const descriptor = await loadClient()
  const { text } = renderGuide(descriptor, 'zh')
  assert.match(
    text,
    /聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。/,
  )
  assert.match(text, /设置 → 会话模式：选择「内置」旁的「高级设置」。/)
  assert.doesNotMatch(text, /设置 → 会话模式指南：/)
  assert.match(text, /0\.4\.1-alpha\.1/)
  assert.match(text, /允许请求使用系统鼠标和键盘/)
  assert.match(text, /显示实时预览/)
  assert.match(text, /显示操作动画/)
  assert.doesNotMatch(text, /\{[a-zA-Z]+\}/)
})

test('all eight dictionaries have the same complete key set', async () => {
  const descriptor = await loadClient()
  const { state } = renderGuide(descriptor, 'en')
  const dictionary = state.dictionaries.dictionaries
  assert.deepEqual(Object.keys(dictionary).sort(), [...locales].sort())

  const expectedKeys = Object.keys(dictionary.en).sort()
  assert.ok(expectedKeys.length >= 15)
  for (const locale of locales) {
    assert.deepEqual(Object.keys(dictionary[locale]).sort(), expectedKeys)
    for (const key of expectedKeys) {
      assert.equal(typeof dictionary[locale][key], 'string')
      assert.ok(dictionary[locale][key].trim().length > 0, `${locale}.${key} is empty`)
    }
    assert.match(dictionary[locale].advancedBody, /\{sessionModes\}/)
    assert.doesNotMatch(dictionary[locale].advancedBody, /\{nav\}/)
  }
  assert.equal(
    dictionary.zh.advancedHint,
    '聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。',
  )
  assert.equal(
    dictionary.en.advancedHint,
    'Chat mode and Legacy mode (formerly Standard mode) can be enabled or disabled in Advanced settings.',
  )
  assert.equal(dictionary.zh.sessionModes, '会话模式')
  assert.notEqual(dictionary.zh.nav, dictionary.zh.sessionModes)
})

test('all locales render without unresolved placeholders', async () => {
  const descriptor = await loadClient()
  for (const locale of locales) {
    const { state, text } = renderGuide(descriptor, locale)
    const dictionary = state.dictionaries.dictionaries[locale]
    assert.ok(text.length > 100, `${locale} rendered too little text`)
    assert.doesNotMatch(text, /\{[a-zA-Z]+\}/, `${locale} has an unresolved placeholder`)
    assert.match(text, /0\.4\.1-alpha\.1/, `${locale} lost the version scope`)
    assert.ok(text.includes(dictionary.sessionModes), `${locale} lost the Session modes page label`)
    assert.ok(text.includes(dictionary.advancedSettings), `${locale} lost the Advanced settings label`)
    assert.ok(text.includes(dictionary.builtIn), `${locale} lost the Built-in label`)
  }
})

test('metadata covers every shipped UI locale', async () => {
  for (const locale of locales) {
    const { meta } = await readJson(`locale/${locale}.json`)
    assert.equal(typeof meta.title, 'string')
    assert.ok(meta.title.trim().length > 0)
    assert.equal(typeof meta.description, 'string')
    assert.ok(meta.description.trim().length > 0)
    assert.equal(Object.hasOwn(meta, 'detail'), false)
  }
  await readFile(path.join(root, 'icon.svg'), 'utf8')
})
