export const MCP_PAGE_PREVIEW_RESOURCE_URI = "ui://orbitpage/page-change-preview-v1.html";
export const MCP_APP_RESOURCE_MIME_TYPE = "text/html;profile=mcp-app";

export const MCP_PAGE_PREVIEW_WIDGET_DESCRIPTION =
  "Shows the private OrbitPage page-change proposal, affected fields, draft revision, and expiry before the user decides whether to apply it.";

export function orbitPagePreviewWidgetHtml() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>OrbitPage change preview</title>
  <style>
    :root {
      color-scheme: light dark;
      font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --op-background: var(--color-background-primary, #ffffff);
      --op-background-subtle: var(--color-background-secondary, #f6f7f8);
      --op-text: var(--color-text-primary, #171717);
      --op-text-secondary: var(--color-text-secondary, #5f6368);
      --op-border: var(--color-border-secondary, #dedede);
      --op-accent: #0f766e;
      --op-accent-soft: #e7f7f4;
    }

    :root[data-theme="dark"] {
      --op-background: var(--color-background-primary, #171717);
      --op-background-subtle: var(--color-background-secondary, #242424);
      --op-text: var(--color-text-primary, #f5f5f5);
      --op-text-secondary: var(--color-text-secondary, #b8b8b8);
      --op-border: var(--color-border-secondary, #3f3f3f);
      --op-accent: #5eead4;
      --op-accent-soft: #123b37;
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      min-width: 0;
      background: transparent;
      color: var(--op-text);
    }

    body { padding: 2px; }

    .card {
      overflow: hidden;
      width: 100%;
      border: 1px solid var(--op-border);
      border-radius: 18px;
      background: var(--op-background);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 18px;
      border-bottom: 1px solid var(--op-border);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .mark {
      display: grid;
      flex: 0 0 auto;
      width: 30px;
      height: 30px;
      place-items: center;
      border-radius: 9px;
      background: var(--op-accent-soft);
      color: var(--op-accent);
      font-size: 15px;
      font-weight: 800;
    }

    h1 {
      margin: 0;
      font-size: 15px;
      line-height: 1.25;
    }

    .status {
      flex: 0 0 auto;
      border-radius: 999px;
      padding: 5px 9px;
      background: var(--op-accent-soft);
      color: var(--op-accent);
      font-size: 11px;
      font-weight: 700;
    }

    .body { padding: 18px; }

    .summary {
      margin: 0;
      font-size: 14px;
      line-height: 1.55;
      white-space: pre-wrap;
    }

    .changes {
      display: grid;
      gap: 8px;
      margin: 15px 0 0;
      padding: 0;
      list-style: none;
    }

    .changes li {
      position: relative;
      border-radius: 12px;
      padding: 10px 12px 10px 32px;
      background: var(--op-background-subtle);
      font-size: 13px;
      line-height: 1.45;
    }

    .changes li::before {
      position: absolute;
      top: 10px;
      left: 12px;
      color: var(--op-accent);
      content: "✓";
      font-weight: 800;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 16px;
      margin-top: 15px;
      color: var(--op-text-secondary);
      font-size: 11px;
    }

    .safety {
      margin: 15px 0 0;
      border-top: 1px solid var(--op-border);
      padding-top: 14px;
      color: var(--op-text-secondary);
      font-size: 12px;
      line-height: 1.45;
    }

    .safety strong { color: var(--op-text); }

    .empty {
      padding: 22px 18px;
      color: var(--op-text-secondary);
      font-size: 13px;
      line-height: 1.5;
    }

    [hidden] { display: none !important; }
  </style>
</head>
<body>
  <main id="card" class="card" hidden aria-live="polite">
    <header class="header">
      <div class="brand">
        <div class="mark" aria-hidden="true">O</div>
        <h1 id="title">Page change preview</h1>
      </div>
      <span id="status" class="status">Ready to review</span>
    </header>
    <section id="proposal" class="body" hidden>
      <p id="summary" class="summary"></p>
      <ul id="changes" class="changes"></ul>
      <div class="meta">
        <span id="revision"></span>
        <span id="expires"></span>
      </div>
      <p class="safety"><strong>Nothing has been applied or published.</strong> Review this proposal in the conversation before approving it.</p>
    </section>
    <section id="empty" class="empty" hidden></section>
  </main>

  <script>
    (function () {
      "use strict";

      var card = document.getElementById("card");
      var proposalSection = document.getElementById("proposal");
      var emptySection = document.getElementById("empty");
      var summaryElement = document.getElementById("summary");
      var changesElement = document.getElementById("changes");
      var revisionElement = document.getElementById("revision");
      var expiresElement = document.getElementById("expires");
      var statusElement = document.getElementById("status");
      var initializeId = "orbitpage-preview-initialize";
      var initialized = false;
      var lastSize = "";

      function setTheme(theme) {
        if (theme === "dark" || theme === "light") {
          document.documentElement.dataset.theme = theme;
        }
      }

      function formatExpiry(value) {
        if (typeof value !== "string") return "";
        var parsed = new Date(value);
        if (Number.isNaN(parsed.getTime())) return "";
        try {
          return new Intl.DateTimeFormat(undefined, {
            dateStyle: "medium",
            timeStyle: "short"
          }).format(parsed);
        } catch (_error) {
          return parsed.toLocaleString();
        }
      }

      function render(structuredContent) {
        var preview = structuredContent && structuredContent.preview;
        if (!preview || typeof preview !== "object") return;

        card.hidden = false;
        var proposal = preview.proposal;
        if (!proposal || typeof proposal !== "object") {
          proposalSection.hidden = true;
          emptySection.hidden = false;
          statusElement.textContent = "No changes";
          emptySection.textContent = typeof preview.reply === "string"
            ? preview.reply
            : "OrbitPage did not create a change proposal.";
          scheduleSizeChanged();
          return;
        }

        emptySection.hidden = true;
        proposalSection.hidden = false;
        statusElement.textContent = "Ready to review";
        summaryElement.textContent = typeof proposal.summary === "string"
          ? proposal.summary
          : (typeof preview.reply === "string" ? preview.reply : "Review the proposed page changes.");

        changesElement.replaceChildren();
        var changes = Array.isArray(proposal.changes) ? proposal.changes : [];
        changes.forEach(function (change) {
          if (typeof change !== "string") return;
          var item = document.createElement("li");
          item.textContent = change;
          changesElement.appendChild(item);
        });
        changesElement.hidden = changesElement.children.length === 0;

        revisionElement.textContent = Number.isInteger(proposal.expectedRevision)
          ? "Draft revision " + proposal.expectedRevision
          : "";
        var formattedExpiry = formatExpiry(proposal.expiresAt);
        expiresElement.textContent = formattedExpiry ? "Expires " + formattedExpiry : "";
        scheduleSizeChanged();
      }

      function send(message) {
        window.parent.postMessage(message, "*");
      }

      function sendSizeChanged() {
        if (!initialized) return;
        var width = Math.ceil(window.innerWidth);
        var height = Math.ceil(document.documentElement.scrollHeight);
        var nextSize = width + "x" + height;
        if (nextSize === lastSize) return;
        lastSize = nextSize;
        send({
          jsonrpc: "2.0",
          method: "ui/notifications/size-changed",
          params: { width: width, height: height }
        });
      }

      function scheduleSizeChanged() {
        window.requestAnimationFrame(sendSizeChanged);
      }

      window.addEventListener("message", function (event) {
        if (event.source !== window.parent) return;
        var message = event.data;
        if (!message || message.jsonrpc !== "2.0") return;

        if (message.id === initializeId) {
          if (message.result) {
            initialized = true;
            setTheme(message.result.hostContext && message.result.hostContext.theme);
            send({ jsonrpc: "2.0", method: "ui/notifications/initialized", params: {} });
            scheduleSizeChanged();
          }
          return;
        }

        if (message.method === "ui/notifications/tool-result") {
          render(message.params && message.params.structuredContent);
          return;
        }

        if (message.method === "ui/notifications/host-context-changed") {
          setTheme(message.params && message.params.theme);
          return;
        }

        if (message.method === "ui/resource-teardown" && message.id !== undefined) {
          send({ jsonrpc: "2.0", id: message.id, result: {} });
        }
      });

      window.addEventListener("openai:set_globals", function (event) {
        var globals = event.detail && event.detail.globals;
        if (!globals) return;
        setTheme(globals.theme);
        render(globals.toolOutput);
      });

      if (window.openai) {
        setTheme(window.openai.theme);
        render(window.openai.toolOutput);
      }

      if (typeof ResizeObserver === "function") {
        new ResizeObserver(scheduleSizeChanged).observe(document.documentElement);
      }

      send({
        jsonrpc: "2.0",
        id: initializeId,
        method: "ui/initialize",
        params: {
          appInfo: { name: "OrbitPage change preview", version: "1.0.0" },
          appCapabilities: {},
          protocolVersion: "2026-01-26"
        }
      });
    }());
  </script>
</body>
</html>`;
}
