<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./media/orbitpage-chatgpt-header-dark-2a20aa2296.png" />
    <img src="./media/orbitpage-chatgpt-header-light-7aac6f6224.png" width="800" alt="OrbitPage for ChatGPT" />
  </picture>
</p>

# OrbitPage for ChatGPT

Update your [OrbitPage](https://orbitpage.com) from a conversation. Ask for changes,
review the preview, then approve what to save or publish.

<a href="https://chatgpt.com/plugins/plugin_asdk_app_6a72f9db2440819182e2a20ea276ce9b?q=orbitpage">
  <img src="./media/open-in-chatgpt-badge-4cb55801a1.png" alt="Open OrbitPage App in ChatGPT" width="224" height="52" />
</a>
<a href="https://orbitpage.com">
  <img src="./media/orbitpage-website-badge.png" alt="OrbitPage Website" width="224" height="52" />
</a>

[Watch the promo](./media/orbitpage-chatgpt-promo.mp4)

[![OrbitPage for ChatGPT: request an edit, review it and approve publication](./media/orbitpage-chatgpt-promo.gif)](./media/orbitpage-chatgpt-promo.mp4)

## Use the app

1. Open OrbitPage in ChatGPT and connect your OrbitPage account and workspace.
2. Try: **“Move my portfolio link to the top.”**
3. Review the proposal and tell ChatGPT whether to save a draft or publish it.

Read your page, edit supported profile, link, block and theme settings, check
publication status, or restore a retained version to a private draft. Available
actions depend on your workspace, plan and permissions.

You need a ChatGPT account and an eligible workspace on [orbitpage.com](https://orbitpage.com).

## Develop

This package contains the agent skill, MCP connection, public tool contract and
the production preview widget. The backend runs on OrbitPage's hosted service.
The local preview uses fictional data and cannot change a page.

With Node.js **24.22.1+**, no dependency installation is needed:

```sh
npm run check
npm run preview
```

See the [developer guide](./docs/README.md) for the repository map, tool contract,
connection details and media notes. The [agent skill](./skills/orbitpage-manage-page/SKILL.md)
defines the review and approval flow.

## OrbitPage projects

[Self-hosted OrbitPage](https://github.com/paoloronco/OrbitPage) ·
[n8n integration](https://github.com/paoloronco/n8n-nodes-orbitpage) ·
[Cursor plugin](https://github.com/paoloronco/orbitpage-cursor-plugin)

[Support](https://orbitpage.com/contact) · [Privacy](https://orbitpage.com/privacy) ·
[Terms](https://orbitpage.com/terms) · [MIT license](./LICENSE)
