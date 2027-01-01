# DSH Unofficial Patches

Unofficial, community-made patches and a community plugin for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness).

> **Disclaimer**: This repository is an unofficial community project. It is not affiliated with, endorsed by, or maintained by DeepSeek. DeepSeek Harness is MIT-licensed; this repository carries patch files, a community plugin bundle, and field notes that apply on top of the upstream source. No official merge, release, npm publication, or website deployment is claimed. A community Q&A thread has been posted for feedback; it does not imply official endorsement or adoption.

## Community plugin

This repository now holds both the original patch archive and an installable community plugin:

- **Plugin path**: `plugins/dsh-session-mode-guide/` (`dsh-session-mode-guide`)
- **What it adds**: a read-only **Settings → Session mode guide** page. It explains where the Chat mode / Legacy mode switches live and repeats the version-scoped Computer Use preferences note.
- **No core changes**: the bundle does not modify core packages or replace the built-in **Session modes** page.
- **Why not an inline hint inside the built-in page**: the built-in Session modes settings page does not expose a usable child slot for third-party plugins, so this community plugin registers its own settings page instead.
- **Install**: in the DSH Web GUI open **Plugins → Add plugin** and select the `plugins/dsh-session-mode-guide/` directory.
- **Status**: target baseline is DSH `0.4.1-alpha.2`; the current runtime environment used for inspection is `0.4.1-alpha.1`. Only offline structural tests (6/6) and a real React server-render smoke check have been run. It has **not** been installed into any DSH profile, **not** been run live in `0.4.1-alpha.2`, and **not** been published to npm. Actual GUI rendering, live switching across eight languages, light/dark themes, narrow widths, icon display, and install/uninstall cleanup remain unverified. No core PR has been submitted. A community Q&A feedback thread has been posted: https://github.com/deepseek-ai/deepseek-harness/discussions/17221 — it does not imply official recognition, adoption, or endorsement.
- **Original patch archive**: `DSH-P0UI-P1a.patch` is kept as background and provenance for the earlier inline-hint and docs-clarification work. It is not a basis for submitting a core PR to the upstream repository.
- **Discussion record**: `discussion/zh.md` and `discussion/en.md` are the published record of the Q&A Discussion: https://github.com/deepseek-ai/deepseek-harness/discussions/17221.

## Contents

- `plugins/dsh-session-mode-guide/` — installable community plugin bundle (package.json, client.js, index.js, cordis.patch.yml, icon.svg, locale/, README.md, README.zh.md, docs/, test/).
- `discussion/zh.md`, `discussion/en.md` — Chinese and English record of the published Q&A Discussion (https://github.com/deepseek-ai/deepseek-harness/discussions/17221).
- `DSH-P0UI-P1a.patch` — archived patch against `deepseek-ai/deepseek-harness` `master` (`361c7c02f1cdfd9afb63042cbbdf7f909d127754`): 12 files changed, +118 / −13.
- `DSH-P0UI-P1a-实施完成报告.md` — implementation report (Chinese) for the archived patch: change list, test commands/results, i18n key list, unverified items, and scope declaration.

## What the archived patch changes

### P0-UI — state-independent hint beside Advanced settings

- Adds one short, non-interactive muted `<p>` hint beside the **Advanced settings** entry in **Settings → Session modes → Built-in**:
  - Chinese (exact): 「聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。」
  - Key: `advancedSettingsHint` with 8 locale entries (en / zh / ja / es / fr / de / ru / pt).
- Display condition is the same as the existing Advanced settings entry (`builtIn && (chatEnabled !== undefined || legacyEnabled !== undefined)`); the hint text does not depend on switch values or Chat visibility.
- Tests cover five states (Chat unset, Chat explicitly off, only Chat visible, only Legacy visible, both visible), the non-interactive `<p>` assertion, the entry-tied visibility rule, and 8-locale key completeness.
- Does not change defaults, switch logic, persistence, session behavior, `default: ptc`, presets, or host code.

### P1-a — Computer Use docs clarification

- `docs/user/guide/computer-use.md` and `computer-use.zh.md`: replaces the “three switches” lead-in with a scoped note stating that in the current npm/Web installation (`0.4.1-alpha.1`) Preferences shows only **Allow requests to use the system mouse and keyboard**; **Show live previews** appears only in the Desktop app; and **Show operation animations** requires a build with the animator executable.
- Updates the corresponding `computer-use.i18n.yaml` and `README.i18n.yaml` section hashes.

## How to apply the archived patch

```sh
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
git checkout 361c7c02f1cdfd9afb63042cbbdf7f909d127754
git apply /path/to/DSH-P0UI-P1a.patch
```

Then run the upstream repository's normal install, typecheck, lint, i18n pairing, and test commands on a complete checkout. The patch is archived background material, not a core contribution submitted upstream.

## Verification notes for the archived patch

Local verification performed in a sparse, equivalent Vitest environment:

- Related 3 test files: 157 tests passed (section 58 / components 76 / locales 23).
- Package tests: 9 of 10 test files passed (327 tests); `chat-activation.host.spec.ts` was not run in that environment because cross-package fixtures were absent.
- `tsc` check on the package client source: 0 errors (equivalent local config, TypeScript 7.1.2).
- Negative control: removing the hint node makes the five-state tests fail.
- Patch application check on a clean baseline copy succeeded with 12 files changed, 118 insertions, 13 deletions.
- i18n pairing hashes were recomputed using the repository's `translation-pairing-record` algorithm and match for the changed sections.

Not verified / pending for the archived patch:

- Full-repository `pnpm install`, root `pnpm run typecheck`, `pnpm run test:gui`, lint, full i18n gate, and real CI (no complete checkout / GitHub auth unavailable at the time).
- Translations for 7 languages (including English wording) are drafts pending author/translator review.
- Desktop 0.4.1 behavior is not verified; Web E2E was not executed.
- Site routes, target release tag, and deployment are undecided and unauthorized. Merging into `master` alone is not deployment.

## Rollback

The archived patch can be removed with `git apply -R` / `git revert`; it has no schema, migration, or persisted data changes. The community plugin can be removed by uninstalling/disabling the bundle in the profile where it is installed.
