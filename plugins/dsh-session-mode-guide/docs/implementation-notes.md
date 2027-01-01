# Implementation notes

## Why this is a companion page, not the original inline hint

The original P0 change inserted a paragraph inside `AgentPresetSection`, next to the built-in **Advanced settings** button. That component does not declare any child slots, so a third-party Client plugin cannot add a node to that location.

The relevant rules and findings were:

- DSH's UI plugin guidance says not to read another plugin's DOM, stylesheet, or component source to estimate placement; a plugin should choose a slot that already allocates space.
- `settings.section` is a `list` slot. The built-in `agent-presets` entry is one item. Registering another id adds another settings page; reusing the id would shadow the shipped page instead of injecting a child into it.
- The shipped `AgentPresetSection` registers no child slots. `settings.section.view` is a Component Factory used to render the page, not a hook for wrapping that component.
- The HOC slots live in unrelated areas such as Markdown fences and the conversation hero, not around the Session modes settings page.

The bundle therefore adds its own settings page. It preserves the original hint text and the CUA version caveat, but it does not claim to preserve the original visual position. It does not disable or replace `@deepseek-ai/dsh-client-ui-agent-preset`.

## What the plugin uses

| API | Use |
|---|---|
| `dsh.bundle.patch` + `cordis.patch.yml` | Registers one bundle row named after the community package |
| `dsh.client` with `./client` export | Loads the browser half through the DSH Client module table |
| `ctx.slots.inject('settings.section', ...)` + `ctx.slots.register(...)` | Adds the plugin-owned settings page |
| `ctx.locale.register(...)` + `ctx.locale.bind(...)` | Registers and renders eight language dictionaries |
| `locale/*.json` `meta.title` / `meta.description` | Supplies Plugin Manager display metadata |

The Client plugin injects `slots` and `locale`. Its runtime module imports only `react`, which the browser module table provides.

## Version scope

- Runtime facts about live slots were inspected on the installed DSH `0.4.1-alpha.1` Web GUI.
- The `0.4.1-alpha.2` source tree contains the same `ui-agent-preset` settings registration shape and language keys. The bundle targets that baseline through `engines.dsh`.
- The upstream `0.4.1-alpha.2` `computer-use.md` and `computer-use.zh.md` still label the Preferences visibility paragraph as `0.4.1-alpha.1`. For that reason the plugin carries the caveat as a version-scoped upstream quote instead of asserting unverified runtime behavior.
- No live install, rendered UI test, or dark/light theme check has been performed. Those remain release blockers.

## Pre-publish checklist

- [ ] Choose a globally unique package name and remove `"private": true`.
- [ ] Decide and add license and author metadata (repository metadata is already set in `package.json`).
- [ ] Test in the target DSH version: install, enable, open Settings, switch all eight languages, check light/dark themes and narrow widths.
- [ ] Verify that disabling or removing the bundle removes the settings page without affecting Session modes or Computer Use.
- [ ] Inspect the packed file list and confirm `client.js`, `index.js`, `cordis.patch.yml`, all locale JSON files, `icon.svg`, and the docs are included.
- [ ] Publish through the official plugin route you choose; do not claim official endorsement.

## Checks run by the project

`npm test` loads `client.js` through a fake Client module loader, checks the registration options and locale dictionaries, and renders the component with a minimal `createElement` shim to verify the text and interpolation. `npm run pack:check` inspects the package file list. These checks do not replace an install in a running DSH profile.
