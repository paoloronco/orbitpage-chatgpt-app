# Developer guide

[App overview](../README.md) · [OrbitPage](https://orbitpage.com) ·
[Self-hosted project](https://github.com/paoloronco/OrbitPage)

## Repository map

| Path | Purpose |
| --- | --- |
| [`plugin.json`](../plugin.json), [`mcp.json`](../mcp.json) | Portable plugin identity and hosted MCP connection. |
| [`skills/`](../skills/orbitpage-manage-page/SKILL.md) | Agent instructions, discovered by compatible hosts. |
| [`src/preview-widget.ts`](../src/preview-widget.ts) | Actual production preview component. |
| [`scripts/`](../scripts/check.mjs) | Package validation and local preview server. |
| [`docs/`](./) | This guide, [tool schemas](./contract.json), [review cases](./app-submission.json), [starter prompts](./starter-prompts.json) and [downloadable skill](./orbitpage-manage-page-skill.zip). |
| [`media/`](../media/) | Approved brand assets, finished promo and its [review record](../media/review.json). |

Connection manifests and `skills/` stay at the root for host discovery.
Video-production sources are maintained separately; only reviewed final media
is distributed here.

## Connect

For ordinary use, open the [official ChatGPT listing](https://chatgpt.com/plugins/plugin_asdk_app_6a72f9db2440819182e2a20ea276ce9b?q=orbitpage),
connect OrbitPage and choose the workspace to authorize.

The production MCP endpoint is `https://orbitpage.com/mcp`. OAuth discovery
supports dynamic registration and PKCE. The package includes no credentials,
tokens or client secrets. The server verifies access for every action.

Maintainers can use a private Developer Mode connection with that endpoint;
see the [OpenAI connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt).
Availability depends on the ChatGPT account and workspace policy. Use a
controlled workspace for tests that edit or publish content.

`plugin.json`, `mcp.json` and `skills/` also form a portable Agent Plugins package
for compatible hosts. Cloning the repository does not install or publish a
ChatGPT directory app.

## Run locally

```sh
git clone https://github.com/paoloronco/orbitpage-chatgpt-app.git
cd orbitpage-chatgpt-app
npm run check
npm run preview
```

Requires Node.js 24.22.1 or later. No dependencies or provider secrets are needed.
Open the loopback URL printed by the preview command. The harness renders
fictional tool output; it does not emulate OAuth or call production tools.

The component renders `structuredContent.preview`, accepts MCP Apps host
notifications and supports ChatGPT globals for compatibility. It assigns text
through `textContent`, loads no remote assets and has no apply/publish controls.

## Tools and approval

The [contract](./contract.json) contains input/output schemas, OAuth scopes and
side-effect annotations. Live descriptors and `get_page_capabilities` determine
the connected user's available fields, permissions and limits.

| Tool | Purpose |
| --- | --- |
| `get_workspace` | Read the workspace, role and revision state. |
| `get_page` | Read supported editable page sections. |
| `get_page_capabilities` | Read editing permissions and limits. |
| `preview_page_changes` | Create a temporary private proposal for review. |
| `apply_page_changes` | Apply an approved preview; publishes by default. |
| `publish_page` | Publish an exact reviewed draft revision. |
| `get_publication_status` | Compare draft and published state. |
| `list_page_versions` | List retained published snapshots. |
| `restore_page_version` | Restore a snapshot into a new private draft. |

For a private draft, use `apply_page_changes` with `publish=false`. A restore
does not publish. The preview widget is read-only. Follow the
[agent skill](../skills/orbitpage-manage-page/SKILL.md) for explicit approval
before writes, publication and restoration.

When capabilities permit, the app can create private digital/service Shop
product drafts from a name, description and EUR price. Products must be
completed and activated in Shop. Media uploads, subpages, menus, analytics,
collaborators, newsletters, billing and domains remain in the dashboard.

The [review cases](./app-submission.json) contain fictional acceptance prompts
and tool justifications. They contain no reviewer credentials. Repository
versions are independent of provider-reviewed directory versions; a local fork
does not alter the official app or service.

## Promo and playback

The [14-second English MP4](../media/orbitpage-chatgpt-promo.mp4) shows one
continuous conversation and one edit: moving a portfolio link to the top.
It uses the official OrbitPage logo, website palette and readable text. The
[README animation](../media/orbitpage-chatgpt-promo.gif) loops without a play
button, subject to the reader's [GitHub motion preferences](https://docs.github.com/en/account-and-profile/how-tos/account-settings/managing-accessibility-settings#managing-motion).
Click it to open the full-resolution MP4. The promo has no audio track.

The opening recreates the desktop ChatGPT layout with its sidebar, header and
central composer, then makes room for the page alongside the conversation.
The ChatGPT wordmark and OpenAI Blossom use original vector geometry from the
public ChatGPT page and [OpenAI's brand assets](https://openai.com/brand/).
These marks belong to OpenAI.

The interface and conversation are illustrative mockups. The page uses captures
of OrbitPage's fictional creator demo, with enlarged card text and animated
reordering. The requested edit follows explicit approval; this is not a recording
of an authenticated write or publication. No private account, workspace
identifier, token or customer content is shown.

This promo is separate from the original provider-review walkthrough. Its
replacement here does not update a directory submission. The review record
stores media hashes; `npm run check` verifies distributed bytes.

Website links use direct URLs without tracking or `nofollow` in source.
GitHub controls link attributes on rendered repository pages and adds
`nofollow` to external links; README authors cannot override that policy.

## Protocol references

- [Package a plugin](https://developers.openai.com/plugins/build/plugins).
- [Build an MCP server](https://developers.openai.com/plugins/build/mcp-server).
- [MCP Apps UI](https://developers.openai.com/plugins/build/chatgpt-ui).
- [Tool definitions](https://developers.openai.com/plugins/plan/tools).
