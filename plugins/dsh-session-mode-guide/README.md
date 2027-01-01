# DSH Session Mode Guide

A community plugin bundle for DeepSeek Harness (DSH). It adds **Settings → Session mode guide**, a read-only page that:

- repeats the short notice that Chat mode and Legacy mode (formerly Standard mode) are enabled in **Advanced settings**;
- explains the path **Settings → Session modes → Advanced settings**, beside **Built-in**;
- carries the upstream, version-scoped note about which Computer Use preferences appear in an npm/Web installation.

It does not modify modes, defaults, switches, sessions, the built-in Session modes page, or the upstream documentation. It is a community project, not an official DeepSeek plugin, and it is not endorsed by DeepSeek.

## Compatibility

- Target baseline: DSH `0.4.1-alpha.2`; see `engines.dsh` in [package.json](package.json).
- The plugin uses the documented Client `settings.section` list slot and the Client locale service. It does not override a shipped slot id and does not read another plugin's DOM, stylesheet, or component source.
- The bundle has been checked with offline structural tests, but it has **not** been installed into a live DSH profile or opened in a running `0.4.1-alpha.2` GUI. Rendered behavior and live compatibility remain unverified.
- The Computer Use paragraph is deliberately scoped to the upstream wording for `0.4.1-alpha.1`. The `0.4.1-alpha.2` source tree still contains that wording; this plugin does not claim that the runtime switches are unchanged in other builds.

## Install locally

1. In the DSH Web GUI, open **Plugins → Add plugin**.
2. Select this directory or install it with the plugin manager using its absolute directory as the target.
3. Open **Settings** and select **Session mode guide**.

The installation changes the active profile. Do it only when you want the bundle in that profile. The repository project does not alter your profile by itself.

## Package layout

| Path | Purpose |
|---|---|
| `package.json` | Bundle manifest, Client injection list, and DSH engine range |
| `cordis.patch.yml` | Adds the single bundle row |
| `index.js` | Empty Host half |
| `client.js` | Registers the locale-aware guide page in `settings.section` |
| `locale/*.json` | Plugin Manager titles and descriptions for eight UI languages |
| `icon.svg` | Plugin icon |
| `docs/implementation-notes.md` | Why this is a companion page instead of an inline core-core patch, plus pre-publish checks |

## Languages

The page and plugin metadata ship in English, Simplified Chinese, Japanese, Spanish, French, German, Russian, and Portuguese. The seven non-Chinese translations of the new guide copy have not been reviewed by native speakers; the repeated Chat/Legacy notice reuses the translations from the original patch.

## Development checks

```sh
npm test
npm run pack:check
```

The plugin has no runtime npm dependencies. `react` is supplied by the DSH Client module table.

## Official participation path

This bundle is the community-plugin route recommended for third-party DSH extensions. Before distributing it:

1. choose a globally unique npm package name or your own npm scope, then remove `"private": true`;
2. decide and add the license you want to publish under (repository metadata is already set for this repository);
3. verify the bundle in a supported DSH version, including light/dark themes, all eight locales, and narrow widths;
4. publish the package and, if appropriate, propose it for the plugin market or describe it in GitHub Discussions.

Current status: the plugin source is published in the public repository `Victor-yunxia/dsh-unofficial-patches` under `plugins/dsh-session-mode-guide/`. A community Q&A feedback thread has been posted: https://github.com/deepseek-ai/deepseek-harness/discussions/17221 (it does not imply official endorsement or adoption). It has not been published to npm, has not been installed into a running DSH profile, and has not been run live in DSH `0.4.1-alpha.2`. See [implementation notes](docs/implementation-notes.md) for the evidence and remaining checks.
