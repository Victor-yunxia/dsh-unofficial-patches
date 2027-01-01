# DSH 会话模式指南

一个面向 DeepSeek Harness（DSH）的社区插件 bundle。它在**设置 → 会话模式指南**中新增一个只读说明页：

- 重述“聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭”的短提示；
- 说明路径为**设置 → 会话模式 → 内置旁的「高级设置」**；
- 保留上游按版本限定的说明：npm/Web 安装中会自动电脑操作的哪些偏好设置开关。

它不修改模式、默认值、开关、会话、内置「会话模式」页或上游文档。它是社区项目，不是 DeepSeek 官方插件，也没有获得 DeepSeek 背书。

## 兼容范围

- 目标基线：DSH `0.4.1-alpha.2`，见 [package.json](package.json) 的 `engines.dsh`。
- 插件使用官方文档中的 Client `settings.section` 列表插槽和 Client 语言服务；不覆盖内置插槽 id，不读取其他插件的 DOM、样式表或组件源码。
- 已完成离线结构测试，但**没有**安装到正在运行的 DSH profile，也没有在 `0.4.1-alpha.2` 的实际 GUI 中打开页面；渲染结果和实机兼容性仍未验证。
- 自动电脑操作段落严格限定为上游针对 `0.4.1-alpha.1` 的措辞。`0.4.1-alpha.2` 源码树中仍有这段文字；本插件不声称其他构建里的运行时开关没有变化。

## 本地安装

1. 在 DSH Web GUI 打开**插件 → 添加插件**。
2. 选择本目录，或在插件管理器中使用该目录的绝对路径安装。
3. 打开**设置**，选择**会话模式指南**。

安装会改动当前 profile；只在你希望该 profile 使用它时安装。本项目本身不会改你的 profile。

## 包结构

| 路径 | 用途 |
|---|---|
| `package.json` | bundle 清单、Client 注入列表、DSH 版本范围 |
| `cordis.patch.yml` | 只新增一行 bundle 配置 |
| `index.js` | 空的 Host 部分 |
| `client.js` | 在 `settings.section` 注册带语言支持的说明页 |
| `locale/*.json` | 八种界面语言的插件管理器标题和描述 |
| `icon.svg` | 插件图标 |
| `docs/implementation-notes.md` | 为什么不改成内嵌提示、证据与发布前检查 |

## 语言

页面和插件元数据提供英语、简体中文、日语、西班牙语、法语、德语、俄语、葡萄牙语。新增说明文案的七个非中文译文尚未经过母语审校；重复的聊天/传统模式提示沿用了原补丁中的译文。

## 开发检查

```sh
npm test
npm run pack:check
```

插件没有运行时 npm 依赖；`react` 由 DSH Client 模块表提供。

## 官方参与路径

这个 bundle 对应第三方 DSH 扩展的社区插件路线。发布前需要：

1. 选择全局唯一的 npm 包名或自己的 npm scope，并移除 `"private": true`；
2. 决定并补上你希望公开的许可证（仓库元数据已在本仓库的 `package.json` 中设置）；
3. 在受支持的 DSH 版本中实测，包括浅色/深色主题、八种语言和窄宽度。

再按需要发布 npm 包，并考虑在插件市场提交或在 GitHub Discussions 介绍。

当前状态：插件源码已放在公开仓库 `Victor-yunxia/dsh-unofficial-patches` 的 `plugins/dsh-session-mode-guide/` 下；社区 Q&A 反馈帖已发布：https://github.com/deepseek-ai/deepseek-harness/discussions/17221 （不代表官方认可或采用）；**尚未**发布 npm，**尚未**安装到正在运行的 DSH profile，**尚未**在 DSH `0.4.1-alpha.2` 实机运行验证。详见[实现说明](docs/implementation-notes.md)。
