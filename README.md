# DSH Unofficial Patches

Unofficial, community-made patches for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness).

> **Disclaimer**: This repository is unofficial and is not affiliated with, endorsed by, or maintained by DeepSeek. DeepSeek Harness is MIT-licensed; this repository only carries patch files and field notes that apply on top of the upstream source. No official merge, release, npm publication, or website deployment is claimed.

## Contents

- `DSH-P0UI-P1a.patch` — patch against `deepseek-ai/deepseek-harness` `master` (`361c7c02f1cdfd9afb63042cbbdf7f909d127754`): 12 files changed, +118 / −13.
- `DSH-P0UI-P1a-实施完成报告.md` — implementation report (Chinese): change list, test commands/results, i18n key list, unverified items, and scope declaration.

## What the patch changes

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

## How to apply

```sh
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
git checkout 361c7c02f1cdfd9afb63042cbbdf7f909d127754
git apply /path/to/DSH-P0UI-P1a.patch
```

Then run the upstream repository's normal install, typecheck, lint, i18n pairing, and test commands on a complete checkout.

## Verification notes

Local verification performed in a sparse, equivalent Vitest environment:

- Related 3 test files: 157 tests passed (section 58 / components 76 / locales 23).
- Package tests: 9 of 10 test files passed (327 tests); `chat-activation.host.spec.ts` was not run in that environment because cross-package fixtures were absent.
- `tsc` check on the package client source: 0 errors (equivalent local config, TypeScript 7.1.2).
- Negative control: removing the hint node makes the five-state tests fail.
- Patch application check on a clean baseline copy succeeded with 12 files changed, 118 insertions, 13 deletions.
- i18n pairing hashes were recomputed using the repository's `translation-pairing-record` algorithm and match for the changed sections.

Not verified / pending:

- Full-repository `pnpm install`, root `pnpm run typecheck`, `pnpm run test:gui`, lint, full i18n gate, and real CI (no complete checkout / GitHub auth unavailable at the time).
- Translations for 7 languages (including English wording) are drafts pending author/translator review.
- Desktop 0.4.1 behavior is not verified; Web E2E was not executed.
- Site routes, target release tag, and deployment are undecided and unauthorized. Merging into `master` alone is not deployment.

## Rollback

Ordinary `git apply -R` / `git revert`; no schema, migration, or persisted data changes.
