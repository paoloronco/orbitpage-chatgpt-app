<p align="center">
  <img src="./assets/orbitpage.svg" width="84" alt="OrbitPage" />
</p>

# OrbitPage for ChatGPT

Read, review, edit and publish your [OrbitPage](https://orbitpage.com) from ChatGPT.
See proposed changes before approving them, check the published result and restore retained versions.

**[Open OrbitPage in the Plugins Directory](https://chatgpt.com/plugins/plugin_asdk_app_6a72f9db2440819182e2a20ea276ce9b?q=orbitpage)** · **[Visit OrbitPage](https://orbitpage.com)** · **[Watch the demo](./demo/orbitpage-chatgpt-app-demo.mp4)**

[![Watch the OrbitPage demonstration](./assets/demo-poster.jpg)](./demo/orbitpage-chatgpt-app-demo.mp4)

## Quick overview

This is the public integration package for the hosted OrbitPage app: the agent skill,
connection configuration, client-visible tool schemas, actual preview-widget source,
example prompts and anonymized demonstration video.

The production MCP endpoint is `https://orbitpage.com/mcp`. You need an OrbitPage
account and access to an eligible workspace. Your plan, role, permissions and
remaining allowances determine the available operations.

The hosted backend is operated by OrbitPage. OAuth token handling, workspace isolation,
plans, billing, storage and server-side handlers are maintained separately. This
repository runs the preview component locally and connects compatible hosts to the
existing service; it is not a standalone self-hosted SaaS server.

## How it works

1. Install OrbitPage from the directory and connect your account.
2. Sign in on OrbitPage and approve access to one workspace.
3. Ask ChatGPT to inspect the page and available capabilities.
4. Review the proposed changes, then explicitly approve the intended action.
5. Apply the approved preview, check publication status or restore a retained version.

| Tool | Purpose |
| --- | --- |
| `get_workspace` | Identify the connected workspace, role and revision state. |
| `get_page` | Read supported editable page sections. |
| `get_page_capabilities` | Read current plan, role, scope and editing limits. |
| `preview_page_changes` | Create a temporary private proposal for review. |
| `apply_page_changes` | Apply an approved preview; page publication is enabled by default. |
| `publish_page` | Publish an exact reviewed draft revision. |
| `get_publication_status` | Compare draft and published state. |
| `list_page_versions` | List retained published snapshots. |
| `restore_page_version` | Restore a selected snapshot into a new private draft. |

Use `publish=false` with `apply_page_changes` when approval is for a private draft.
Restoring a version does not publish it. The inline preview card is read-only and
cannot apply changes or call tools. The [full contract](./contract.json) includes
input/output schemas, OAuth scopes and side-effect annotations.

Supported profile, social, block and theme edits depend on the connected workspace.
When capabilities permit it, the app can also create private digital/service Shop
product drafts from a supplied name, description and EUR price. Products remain
unavailable until completed and activated in Shop. Media uploads, subpages, menus,
analytics, collaborators, newsletters, billing and domains remain in the dashboard.

## Setup

For ordinary use, open the official directory listing and complete OrbitPage sign-in.
No shared API key or client secret is included in this repository.

For development, [plugin.json](./plugin.json), [mcp.json](./mcp.json) and
[skills/](./skills/orbitpage-manage-page/SKILL.md) form a portable Agent Plugins
package for compatible hosts. ChatGPT's published app is distributed through the
directory; cloning this repository does not publish or install a directory app.
See [connection and development](./docs/development.md) for the local preview and
the maintainer-only Developer Mode connection.

```sh
npm run check
npm run preview
```

Open the localhost URL printed by the preview command. It displays synthetic data
and requires no account. Production tools continue to run on the hosted MCP server.

## Customization

- Read or adapt the [preview widget](./src/preview-widget.ts) and its local preview harness.
- Inspect the [agent workflow](./skills/orbitpage-manage-page/SKILL.md) and public schemas.
- Use the [submission JSON](./app-submission.json) as an integration/review reference.
  It contains fictional acceptance prompts and tool justifications, not login credentials.
- Run checks after changes. A local fork does not alter the official app, its hosted
  service, entitlements or provider-reviewed package.

## Requirements

- An eligible OrbitPage workspace for real page operations.
- A ChatGPT account or compatible MCP host supporting the required connection.
- Node.js 24.22.1 or later for repository checks and the local preview.
- Explicit approval for the requested write, publication or restore operation.

## Demo and privacy

The [100-second MP4](./demo/orbitpage-chatgpt-app-demo.mp4) uses cropped anonymous
captures and generic page content. The rendered recording is included; its editing
project is not part of this package. The walkthrough demonstrates a private-draft
example; the explicit `publish` option and current tool contract govern real writes.
See [demo notes](./docs/demo.md).

## Related projects and support

- [OrbitPage OSS](https://github.com/paoloronco/OrbitPage): the self-hosted editor and renderer.
- [OrbitPage for n8n](https://github.com/paoloronco/n8n-nodes-orbitpage) · [npm package](https://www.npmjs.com/package/n8n-nodes-orbitpage).
- [OrbitPage for Cursor](https://github.com/paoloronco/orbitpage-cursor-plugin).
- [Contact OrbitPage](mailto:contact@orbitpage.com) · [Support](https://orbitpage.com/contact) · [Privacy](https://orbitpage.com/privacy) · [Terms](https://orbitpage.com/terms).

Integration code is available under the [MIT license](./LICENSE). OrbitPage remains
the operator of the official hosted service.
