# DSH 会话模式 & 自动电脑操作偏好 — 实施完成报告（P0-UI + P1-a）

- 依据：《DSH 会话模式 & 自动电脑操作偏好 — 实施任务书（基于修改方案 v4）》、`DSH-会话模式与CUA偏好-修改方案-修订版v4.md`
- 代码基线：`deepseek-ai/deepseek-harness` master `361c7c02f1cdfd9afb63042cbbdf7f909d127754`（2027-01-01T09:17:34Z，`package.json` 版本 0.4.1-alpha.2）
- 交付物：改动文件 12 个（见下）；补丁 `DSH-P0UI-P1a.patch`；精简工作区 `deepseek-harness-src/`

> 环境说明（如实记录）：本机原先没有该仓库的 git checkout；对 GitHub 的 `git clone --depth 1` 约 8 分钟只下了约 35 MB（约 70 KB/s），完整仓库约 552 MB，无法在合理时间内完成，已停止克隆并清理半成品 pack。改用**精简基线工作区**：从 `361c7c02` 只取本次涉及的 `packages/client/ui-agent-preset`、两篇 `computer-use` 文档及其 `.i18n.yaml` 配对侧车与仓库配对脚本，`git init` 后做基线提交（本地分支 `master`），再在其上实施改动。因此：
> - 代码改动、补丁均可直接应用到完整仓库对应路径；
> - 仓库根级 `pnpm install` / `pnpm run typecheck` / `pnpm run test:gui` 因缺少完整 workspace 未能执行，测试和类型检查在临时等价环境 `/tmp/dsh-test-ws`（从 npm 安装 0.4.1-alpha.2 的 workspace 包源码 + vitest 4.1.12 + 仓库 `scripts/test-dom-environment.ts`）中运行，具体命令与结果见 §2；
> - 未 commit、未 push、未创建 tag、未触发任何 workflow、未发布 npm 或站点。

## 1. 改动文件清单与 diff 摘要

`git diff --stat`（精简工作区，12 个文件，+118 / −13）：

| 文件 | 类型 | 摘要 |
|---|---|---|
| `packages/client/ui-agent-preset/src/client/AgentPresetSection.tsx` | P0-UI | `groupHeader` 内 `advanced && <>…</>` 新增 `<p className={css.advancedHint}>{t('advancedSettingsHint')}</p>`（:205、:210）；渲染条件仍为原有 `advanced = builtIn && (chatEnabled !== undefined \|\| legacyEnabled !== undefined)`（:199），无新状态、无交互、不读写设置 |
| `packages/client/ui-agent-preset/src/client/AgentPresetSection.module.css` | P0-UI | 新增 `.advancedHint`（:23-30）：`flex-basis: 100%; margin: 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px;`（muted、换行紧邻高级设置入口下方） |
| `packages/client/ui-agent-preset/src/client/locales.ts` | P0-UI | `AgentPresetSettingsKey` 增加 `'advancedSettingsHint'`（:33）；8 语言各加一条（:87 / :143 / :200 / :255 / :312 / :369 / :426 / :483） |
| `packages/client/ui-agent-preset/tests/section.client.spec.tsx` | 测试 | 追加五态矩阵、展示条件跟随高级设置入口、8 语言渲染断言（:439-476，+39 行） |
| `packages/client/ui-agent-preset/tests/components.client.spec.tsx` | 测试 | 追加 `AgentPresetSection Advanced settings hint` describe（:897-930，+39 行）：五态矩阵 + 负例（无高级设置入口时无提示） |
| `packages/client/ui-agent-preset/tests/locales.client.spec.ts` | 测试 | 追加 8 语言 key 完整性与中文精确文案断言（:51-59，+9 行） |
| `packages/client/ui-agent-preset/README.md`、`README.zh.md` | 文档同步 | “Use this package / 使用此包”段落补一句：高级设置旁有一行状态无关短提示及其中文文案 |
| `packages/client/ui-agent-preset/README.i18n.yaml` | 配对记录 | `/deepseek-ai-dsh-client-ui-agent-preset/use-this-package` 段落哈希更新（en `bbc3d89b7e6560f9` / zh `09a6a42805c066c3`） |
| `docs/user/guide/computer-use.md`、`computer-use.zh.md` | P1-a | `:51` 段落：去掉“三个开关/three switches”绝对说法，改为“以下开关”；补限定：当前 npm/Web 安装（0.4.1-alpha.1）下偏好设置只显示**允许请求使用系统鼠标和键盘**；**显示实时预览**仅在桌面端出现；**显示操作动画**需要带 animator 可执行文件的构建 |
| `docs/user/guide/computer-use.i18n.yaml` | 配对记录 | `/computer-use/usage-tips-and-preferences` 段落哈希更新（en `0a33f5023f219174` / zh `f43af6b30cfa8cdc`） |

范围核对：
- 仅上述 12 个文件；没有改 `src/index.ts`（Host 侧 chat 自动启用逻辑）、`section-store.ts`、`settings-store.ts`、`chat-use.ts`、preset、默认值、开关逻辑、持久化、会话行为、workflow 或发布配置。
- `README.i18n.yaml` / `computer-use.i18n.yaml` 是仓库双语配对门禁要求的同段落哈希记录（按仓库 `scripts/translation-pairing-record.ts` 算法重算并核对目标段落哈希一致），不是功能改动。
- P1-a 文案限定词严格保留在“当前 npm/Web 安装（0.4.1-alpha.1）”，未外推到其他版本或 Desktop，未断言 Desktop 0.4.1 行为，未写“所有平台/所有版本都只有一项”。

## 2. 测试命令、结果与五态断言位置

### 2.1 执行的命令与实际输出

> 测试环境：`/tmp/dsh-test-ws`（工作区同源副本；`packages/client/ui-agent-preset` 与工作区逐字节同步；使用 vitest 4.1.12 + jsdom + `@testing-library/react` + npm 上 `0.4.1-alpha.2` 的 `@deepseek-ai/*` 包源码；`scripts/test-dom-environment.ts` 取自仓库 `361c7c02`）。系统 node：`/usr/local/lib/nodejs/node-v24.24.0-darwin-x64/bin/node`（v24.24.0）。

1) 本次改动直接相关的三个测试文件（最终状态复跑）：

```
./node_modules/.bin/vitest run \
  packages/client/ui-agent-preset/tests/section.client.spec.tsx \
  packages/client/ui-agent-preset/tests/components.client.spec.tsx \
  packages/client/ui-agent-preset/tests/locales.client.spec.ts
```

结果：`Test Files  3 passed (3)`；`Tests  157 passed (157)`（其中 `section.client.spec.tsx` 58 个，`components.client.spec.tsx` 76 个，`locales.client.spec.ts` 23 个，含全部新增用例）。

2) 包内其它测试（回归）：

```
./node_modules/.bin/vitest run packages/client/ui-agent-preset/tests
```

结果：`Test Files 2 failed | 8 passed (10)`；`Tests 235 passed (235)`。两个加载失败的套件均为精简工作区环境限制，不是断言失败：
- `apply.client.spec.ts`：临时工作区最初缺少 `@deepseek-ai/dsh-client-ui-agent-preset` 自引用解析；建立软链后单独重跑 `./node_modules/.bin/vitest run packages/client/ui-agent-preset/tests/apply.client.spec.ts` → `Test Files 1 passed (1)`，`Tests 92 passed (92)`。
- `chat-activation.host.spec.ts`：通过相对路径导入仓库内其它包的测试夹具 `../../../preset/agent-preset-registry/tests/harness.ts`、`../../../settings/settings/tests/live-config.ts`（及其 `fixtures/plugins/*.js`），精简工作区没有这些文件，**未执行**（未改 Host 逻辑 `src/index.ts`，不在本次改动范围）。因此包内 10 个测试文件共 9 个通过（235 + 92 = 327 个用例），1 个因缺跨包夹具未运行。

3) 阴性对照（确认测试真的覆盖新提示）：临时删掉 `AgentPresetSection.tsx` 中新增的 `<p className={css.advancedHint}>` 行后运行 `./node_modules/.bin/vitest run packages/client/ui-agent-preset/tests/section.client.spec.tsx -t "keeps one non-interactive Advanced settings hint"` → `Tests 5 failed | 53 skipped (58)`；随后恢复修改源码并比对与工作区文件一致。

4) 类型检查（等价本地配置，非仓库根 `pnpm run typecheck`）：

```
./node_modules/.bin/tsc -p tsconfig.check.json
```

（TypeScript 7.1.2；`strict: true`、`noEmit: true`、`jsx: react-jsx`、`moduleResolution: Bundler`、`lib: ES2024/DOM/DOM.Iterable/ESNext.Disposable`；包含 `packages/client/ui-agent-preset/src/client/**/*`；CSS Modules 用临时 `src/css-modules.d.ts` 声明，仅存在于临时工作区）→ **exit 0，无类型错误**（`locales.ts` 的 `Record<AgentPresetSettingsKey,string>` / `satisfies` 8 语言约束通过）。
附：把三个改动测试文件也纳入本地 `tsc` 检查时，新增测试代码 0 错误；只剩一条基线已有的 `section.client.spec.tsx(29,32) useResource` 报错（原测试文件既有写法，来自临时环境安装的已发布类型声明与仓库 tsconfig 的差异，不属本次改动）。

5) 双语配对哈希核对：用仓库 `scripts/translation-pairing-record.ts` 的同一计算逻辑核对，更新后的 `computer-use.i18n.yaml`、`README.i18n.yaml` 中受影响段落哈希与当前文档计算结果**一致**（其余段落哈希未改动）。

### 2.2 五态矩阵与断言位置

`section.client.spec.tsx`（:439-476）：
- `ADVANCED_HINT_STATES`（:439-445）五种状态：① Chat 未设置（`chatEnabled: undefined, legacyEnabled: false`）② `chatEnabled: false` 显式关闭 ③ 仅聊天可见（`chatEnabled: true, legacyEnabled: false` + chat 行）④ 仅传统可见（`legacyEnabled: true, chatEnabled: false` + standard 行）⑤ 两者均可见。
- `it.each(ADVANCED_HINT_STATES)('keeps one non-interactive Advanced settings hint when %s')`（:447-461）：每种状态断言 `screen.getByText(en.advancedSettingsHint)` 存在、`tagName === 'P'`、`textContent` 精确等于 `en.advancedSettingsHint`、role 为 null、不在 button/switch/dialog 内；`hint.parentElement === trigger.parentElement`（与高级设置入口同一 groupHeader）；打开高级设置面板后同一节点仍在且面板内无此提示；`setChat`/`setLegacy`/`makeDefault` 均未被调用。
- `ties the Advanced settings hint to the Advanced settings entry instead of Chat visibility`（:463-472）：`chatEnabled`/`legacyEnabled` 均为 `undefined` 时无高级设置按钮也无提示；仅 `chatEnabled: false`（聊天不可见、高级设置入口出现）时，中文 locale 下断言任务书精确中文文案「聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。」存在且为 `<p>`。
- `renders the Advanced settings hint for every locale bundle`（:473-476）：8 种语言 bundle 均渲染各自 `advancedSettingsHint`。

`components.client.spec.tsx`（:897-930）：
- `shows the same non-interactive hint when %s`（:915-923）：同五态夹具，断言提示存在、`<p>`、文案精确一致、非交互、与高级设置按钮同父节点、未触发 `setChat`/`setLegacy`。
- `shows the hint only while the Advanced settings entry is rendered`（:925-929）：入口不渲染时提示也不渲染。

`locales.client.spec.ts`（:51-59）：断言 `zh.advancedSettingsHint` 精确等于任务书文案（含标点），并逐个检查 `[en, zh, ja, es, fr, de, ru, pt]` 均有自有 key 且为非空字符串（只验键，不验译文质量）。

## 3. 8 语言 key 清单；译文状态 = 待审校

新增 key：`advancedSettingsHint`（`AgentPresetSettingsKey` 联合类型 + 8 语言字典）。中文为任务书精确文案；其余 7 种语言按现有术语草译，**全部译文（包括英文措辞）状态：待作者/翻译审校**，未宣称本地化完成。

| 语言 | `advancedSettingsHint` |
|---|---|
| en | `Chat mode and Legacy mode (formerly Standard mode) can be enabled or disabled in Advanced settings.` |
| zh | `聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。` |
| ja | `チャットモード、レガシーモード（旧標準モード）は「詳細設定」で有効または無効にできます。` |
| es | `Modo chat y Modo clásico (antes Modo estándar) se pueden activar o desactivar en Configuración avanzada.` |
| fr | `Le mode discussion et le mode classique (anciennement Mode standard) peuvent être activés ou désactivés dans « Paramètres avancés ».` |
| de | `Chatmodus und klassischer Modus (zuvor Standardmodus) können unter „Erweiterte Einstellungen“ aktiviert oder deaktiviert werden.` |
| ru | `Режим чата и классический режим (ранее «Стандартный режим») можно включить или отключить в разделе «Дополнительные настройки».` |
| pt | `O modo de conversa e o modo clássico (antes Modo padrão) podem ser ativados ou desativados em Configurações avançadas.` |

术语均沿用各 locale 现有词条（Chat mode / Legacy mode (formerly Standard mode) / Advanced settings 等对应的既有译法），未新造 UI 名称。

## 4. 未完成 / 未验证项

1. **译文审校**：8 语言译文（含英文措辞）未审校，状态=待审校。
2. **Desktop 0.4.1 行为**：未验证；文档与代码不对此作断言。
3. **Web E2E**：路径待定位，本轮未执行，不声称通过；未编造用例名。
4. **站点发布**：未执行；路线 1/2/3 与目标 release tag 均为待决策；本次改动只落在工作区（待提交到 master），**仅合并 master 不算上线**；未写“已上线/用户已可见”。路线 2 下应记为“已合并、未上线”；路线 1/3 须进入目标 release tag 并另行部署授权。
5. **目标版本/tag**：P0 文案随哪个 `dsh-v*`、P1-a 随哪个目标 release tag 待决策，未默认最近 tag、未编造版本号/日期。
6. **仓库根级命令**：`pnpm install` / 根 `pnpm run typecheck` / `pnpm run test:gui` / 文档站点构建未在完整仓库执行（完整克隆因网络过慢放弃）；已用等价本地 vitest + tsc 配置替代并如实报告结果。
7. **`chat-activation.host.spec.ts`**：精简工作区缺跨包测试夹具，未运行（9/10 个包内测试文件通过，327 个用例通过）。
8. **`apply.client.spec.ts` 初次加载失败**：因临时环境自引用解析缺失，软链后 92 个用例已重跑通过，已在 §2 说明。
9. **`section.client.spec.tsx` 既有 `useResource` 类型差异**：仅在临时环境 tsc 检查测试文件时出现，基线已有，不属本次改动；源码类型检查 0 错误。

## 5. 明确声明

- **未改**默认值（`chatEnabled`/`legacyEnabled` 默认行为）、开关逻辑、持久化、会话行为、`default: ptc`、ptc/standard/chat/minimal preset；Host 侧 `chat-use.ts` / `index.ts` 未改。
- **未创建或推送 git tag**；**未触发** `release-publish.yml` / `docs-pages.yml`；**未批准** `github-pages`；**未发布 npm**；**未修改**任何 workflow、发布配置或自动发布规则。
- **未修改**本机 `~/.dsh`、插件、profile、会话数据；未创建或导入会话；未执行付费调用。
- **未做** P1-b（Web UI 不可用说明行）、P1-c（把 animator 打进 npm 包）、把开关移出「高级设置」、为旧文档新增 PTC 模式入口。
- **未把未验证事项写成已验证**：站点实际部署记录、Desktop 0.4.1 行为、Web E2E、译文质量均保持未验证/待审校。

## 6. 自检结论

| 检查项 | 结果 |
|---|---|
| 中文短文案逐字一致 | ✅ `zh.advancedSettingsHint` 与五态测试断言均精确匹配「聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。」 |
| 五态恒显（只要高级设置入口出现） | ✅ 5 种状态断言通过（section 新增 14 个用例，三个文件合计新增 21 个） |
| 跟随高级设置入口、不跟随聊天可见性 | ✅ 负例（入口不渲染→提示不渲染）与“聊天不可见但入口出现→中文提示显示”均通过 |
| 非交互、不改设置 | ✅ `<p>`，无 role、不在 button/switch/dialog 内；`setChat`/`setLegacy`/`makeDefault` 未调用 |
| 8 语言 key 齐全 | ✅ 类型检查通过 + locales 测试通过；译文待审校 |
| README 中英文同步 | ✅ 同段各加一句；`README.i18n.yaml` 受影响段落哈希一致 |
| 文档限定说明 | ✅ 中英文 `:51` 已补，限定在 0.4.1-alpha.1 npm/Web，不外推 |
| 范围控制 | ✅ 12 个文件全部属 P0-UI/P1-a 及其测试、README、配对记录；无默认值/开关/持久化/会话/preset/发布配置改动 |
| 阴性对照 | ✅ 删除提示节点后五态 5 个用例失败；恢复后全部通过 |
| 可回滚 | ✅ UI 文案+样式+文案 key 单点改动；文档为纯文本；均可用 `git revert` 或反向应用补丁回滚 |
