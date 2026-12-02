# Connection and development

## Use the hosted app

Open the [official listing](https://chatgpt.com/plugins/plugin_asdk_app_6a72f9db2440819182e2a20ea276ce9b?q=orbitpage),
install OrbitPage and connect your account. Sign in at `orbitpage.com` and choose
the workspace to authorize. Access is derived again on the server for each action.

The remote MCP endpoint is `https://orbitpage.com/mcp`. Its public OAuth discovery
supports dynamic registration and PKCE. The package contains connection settings,
never account credentials, an access token or a client secret.

Maintainers can create a private Developer Mode connection to that same endpoint.
Follow the current [OpenAI connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt);
availability and UI labels depend on the ChatGPT account and workspace policy.
Use a controlled workspace for tests that change or publish content.

## Preview the actual component

```sh
git clone https://github.com/paoloronco/orbitpage-chatgpt-app.git
cd orbitpage-chatgpt-app
npm run check
npm run preview
```

No dependencies or provider secrets are needed. The local harness serves only on
loopback and renders synthetic tool output. It does not emulate authentication,
apply edits, publish a page or call a provider.

`src/preview-widget.ts` is the production component source. It renders
`structuredContent.preview`, accepts MCP Apps host notifications and supports
the ChatGPT globals compatibility path. Text is assigned through `textContent`.
It loads no remote assets and has no apply/publish controls.

## Package and contract

- `plugin.json`: portable Agent Plugins identity; the root `skills/` directory is discovered by compatible hosts.
- `mcp.json`: Streamable HTTP connection with OAuth dynamic registration.
- `contract.json`: client-visible registration metadata derived from the production server source.
- `app-submission.json`: tool justifications and fictional positive/negative acceptance cases.
- `starter-prompts.json`: suggested one-line requests.

The server supplies live tool descriptors after connection. `get_page_capabilities`
is authoritative for the connected user's available fields, plan and permissions.
The repository package version is independent of the provider-reviewed directory version.

## Official protocol references

- [Package a plugin](https://developers.openai.com/plugins/build/plugins).
- [Build an MCP server](https://developers.openai.com/plugins/build/mcp-server).
- [MCP Apps UI](https://developers.openai.com/plugins/build/chatgpt-ui).
- [Tool definitions](https://developers.openai.com/plugins/plan/tools).
- [Submission](https://developers.openai.com/plugins/deploy/submission).
