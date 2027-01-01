# Draft — not published

- **Title**: Community plugin feedback: read-only “Session mode guide” settings page (dsh-session-mode-guide, targeting 0.4.1-alpha.2)
- **Suggested category**: Category to be selected by the user (the currently enabled official Discussions categories could not be confirmed; none is invented)
- **Status**: Draft, not published

---

## Background

Earlier I prepared a patch against DSH core (P0-UI: a state-independent short hint beside Advanced settings in the settings page; P1-a: version-scoped clarification in the `computer-use` docs). Following the community-plugin participation route recommended in `CONTRIBUTING.md`, I am now taking the community plugin / bundle route instead: no core changes and no core PR was submitted upstream.

## Design rationale

After checking, the built-in **Settings → Session modes** page (`ui-agent-preset`) does not expose a usable child slot for third-party plugins. Without modifying core or replacing the built-in page, the plugin cannot embed a hint directly inside the original Session modes page. `settings.section` is a list slot: the built-in Session modes page occupies one entry, and adding another id creates a separate settings page rather than a child inside that page.

The plugin therefore registers a new, standalone read-only settings page instead of overriding or replacing the built-in Session modes page.

## What the plugin does

- Plugin name: `dsh-session-mode-guide` (community bundle)
- Adds a read-only **Session mode guide** page in **Settings**:
  - explains that Chat mode and Legacy mode (formerly Standard mode) can be enabled or disabled in **Advanced settings**, and points to **Settings → Session modes → Advanced settings** beside **Built-in**;
  - keeps the upstream, version-scoped note about the Computer Use preferences.
- It is only a read-only guide page; it does not change modes, defaults, switches, sessions, or the built-in Session modes page.

## Version scope and current status

- Target baseline: DSH `0.4.1-alpha.2` (`engines.dsh` in `package.json`).
- So far there are only offline structural tests and a real React server-render smoke check. It has **not** been installed or verified live in `0.4.1-alpha.2`, and has **not** been installed into any DSH profile.
- The Computer Use preferences paragraph stays scoped to the upstream wording for `0.4.1-alpha.1`; it does not extrapolate to other versions or Desktop.
- Not published to npm; this Discussion is not published yet; no official recognition or endorsement.

## Repository and plugin path

- Repository: https://github.com/Victor-yunxia/dsh-unofficial-patches
- Plugin path: `plugins/dsh-session-mode-guide/`
- The original patch is kept in the repository as background and provenance; it is not submitted as a core PR.

## Disclaimer

This is an unofficial community project. It is not an official DeepSeek plugin and is not endorsed by DeepSeek. No core PR was submitted, and no npm or official plugin-marketplace publication is promised.

## Questions for feedback

1. Is the community-plugin approach of adding a separate read-only settings page in line with what maintainers expect for this kind of hint/guide content?
2. Is the plugin name `dsh-session-mode-guide` and the settings-page name “Session mode guide” appropriate? Is there a preferred naming or discovery approach?
3. If maintainers think this content belongs in core or official documentation instead, is there a better feedback or contribution channel to use?

Thanks!
