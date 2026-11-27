<div align="center">
  <img src="assets/logo.svg" width="136" height="136" alt="MobileBlueprint logo" />
  <h1>MobileBlueprint MCP</h1>
  <p><strong>Design the mobile screen before you write the screen.</strong></p>
  <p>Deterministic mobile UI blueprints, accessibility guidelines and static starter components.</p>
  <p>
    <a href="package.json"><img src="https://img.shields.io/badge/version-0.1.0-2563eb?style=flat-square" alt="Version 0.1.0"/></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-238636?style=flat-square" alt="MIT license"/></a>
    <a href="package.json"><img src="https://img.shields.io/badge/Node.js-20%2B-43853d?logo=nodedotjs&amp;logoColor=white&amp;style=flat-square" alt="Node.js 20 or newer"/></a>
    <a href="https://modelcontextprotocol.io/"><img src="https://img.shields.io/badge/protocol-MCP-7c3aed?style=flat-square" alt="MCP"/></a>
    <a href="#design-patterns"><img src="https://img.shields.io/badge/patterns-9-164E91?style=flat-square" alt="9 built-in patterns"/></a>
    <a href="#localization-and-accessibility"><img src="https://img.shields.io/badge/RTL%20%7C%20LTR-0f766e?style=flat-square" alt="RTL and LTR"/></a>
  </p>
  <p>
    <a href="#quick-start"><img src="https://img.shields.io/badge/QUICK_START-6d28d9?style=for-the-badge" alt="Quick start"/></a>
    <a href="#tools"><img src="https://img.shields.io/badge/MCP_TOOLS-2563eb?style=for-the-badge" alt="MCP tools"/></a>
    <a href="#testing"><img src="https://img.shields.io/badge/TESTING-059669?style=for-the-badge" alt="Testing"/></a>
  </p>
  <p><a href="#quick-start">Installation</a> · <a href="#tools">Tools</a> · <a href="#design-patterns">Patterns</a> · <a href="#example">Example</a> · <a href="#testing">Testing</a></p>
</div>

---

MobileBlueprint MCP is a lightweight local MCP server for developers and UI
designers who need structured mobile screen requirements before implementing a
real application. It returns original, deterministic layouts with clear
component roles, dimensions, design tokens and localization. It does not
generate entire apps, edit projects or execute generated code.

## Design patterns

| Pattern | Included elements |
| --- | --- |
| Dashboard | Summary, metric cards, recent activity |
| Settings | Profile section, preferences, toggle |
| List | Search field, labeled list rows |
| Empty | Explanatory empty state and suggested next action |
| Loading | Textual busy status |
| Error | Accessible error message and retry affordance |
| Form | Labeled fields, helper text, save and cancel affordances |
| Chat | Sample messages and composer layout |
| Navigation | Main sections and tab affordances |

Every content pattern accepts default, empty, loading and error states. The
three dedicated state patterns always use their corresponding state. All
patterns accept light/dark themes, English/Arabic and a logical viewport
width from 320 to 768.

## Quick start

Requires Node.js 20+.

```bash
git clone https://github.com/ahmedsaeed1-eng/mobileblueprint-mcp.git
cd mobileblueprint-mcp
npm ci
npm test
```

The server communicates over standard input/output. Register the absolute
path in an MCP client (without starting a separate network server).

### Codex

```bash
codex mcp add mobileblueprint -- node /absolute/path/to/mobileblueprint-mcp/src/server.js
```

Or add this entry to your client's MCP configuration:

```json
{
  "mcpServers": {
    "mobileblueprint": {
      "command": "node",
      "args": ["/absolute/path/to/mobileblueprint-mcp/src/server.js"]
    }
  }
}
```

On Windows, substitute the actual absolute path (escaped backslashes or
forward slashes as supported by your MCP client). Restart or reload the
client after registering.

## Tools

| Tool | Arguments | Output |
| --- | --- | --- |
| `list_mobile_patterns` | None | Pattern IDs, descriptions and supported states |
| `create_screen_spec` | `pattern` plus optional `locale`, `theme`, `width`, `state` | Structured screen specification |
| `generate_ui_snippet` | Same screen options and required `framework` | Static Dart or JSX text and integration notes |

### Input constraints

- `pattern`: dashboard, settings, list, empty, loading, error, form, chat, navigation.
- `locale`: en (default), ar.
- `theme`: light (default), dark.
- `width`: integer 320–768; default 390 logical pixels.
- `state`: default, empty, loading, error.
- `framework`: flutter or react-native (snippet tool only).

## Example

Call `create_screen_spec` with:

```json
{
  "pattern": "dashboard",
  "locale": "ar",
  "theme": "dark",
  "width": 768
}
```

The response includes Arabic title/copy, RTL direction, two dashboard columns
at that width, a 32-unit outer margin, a capped content width, colors,
typography, spacing, touch-target guidance and semantic component IDs. Both
machine-readable `structuredContent` and JSON text are returned.

Request a static snippet with `generate_ui_snippet`:

```json
{
  "pattern": "form",
  "framework": "flutter",
  "locale": "en",
  "width": 390
}
```

This returns a `BlueprintScreen` example with layout, visible field labels,
safe-area and scroll structure. React Native generates JSX with similar
semantics and a note to use your app's safe-area implementation. Controls
are visual examples only; connect your own business behavior and navigation.

## Localization and accessibility

- Arabic and English example labels with matching RTL/LTR directions.
- Interactive affordances specify at least a 48-unit touch target.
- Focus order follows blueprint component order.
- Text and muted-text color pairs were tested for normal-text WCAG AA
  contrast in both built-in palettes. Modified colors and actual rendering
  must be re-evaluated.
- Layout instructions include scrolling, safe areas, directional spacing,
  text wrapping and a 200% font-scale test recommendation.
- Real accessibility depends on implementation, platform and content.
  Test independently with native assistive technology and devices.

## Scope and data handling

All output is deterministic from built-in templates. No AI provider, account,
network request, file discovery, shell command, or external data is needed.
The stdio server does not modify the user's project or execute a snippet.
Examples are illustrative; the dashboard's numbers are fixed sample values.

The snippet width is the requested design viewport; regenerate or adapt the
starter for other widths. Snippets are not full Flutter or React Native
applications and have no real interactions, authentication or network data.
They must be integrated, compiled, rendered and tested in your own project.

## Testing

```bash
npm test
```

The release passed six Node tests, including 432 deterministic combinations,
touch targets/focus order, contrast checks and static snippet generation.
The integration test uses the official MCP SDK client to invoke all tools
via stdio, including invalid-input checks and equality of text/structured
outputs. React Native JSX variants received an additional syntax-only
transpilation check during Linux verification; no React Native or Flutter
native build or device rendering was performed. Windows/macOS runtimes
have not been separately verified.

## License

MIT. See [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY.md).
