import http from 'node:http';
import { orbitPagePreviewWidgetHtml } from '../src/preview-widget.ts';

const sample = { preview: { reply: 'Review this example before approving any real change.', proposal: {
  summary: 'Make the introduction clearer and highlight the latest project.',
  changes: ['Update the profile introduction.', 'Move the featured project link to the top.'],
  expectedRevision: 7, expiresAt: '2100-01-01T12:00:00Z'
} } };
const widget = orbitPagePreviewWidgetHtml();
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>OrbitPage local component preview</title><style>body{margin:24px auto;padding:0 16px;max-width:760px;font:15px system-ui;background:#f6f7f8;color:#171717}iframe{width:100%;border:0;min-height:320px}p{color:#5f6368}</style>
<h1>OrbitPage component preview</h1><p>Synthetic example data. This preview cannot edit or publish a page.</p>
<iframe title="Read-only page change preview" src="/widget"></iframe><script>
const component=document.querySelector('iframe');const sample=${JSON.stringify(sample)};
window.addEventListener('message',event=>{
 if(event.source!==component.contentWindow)return;const message=event.data;if(message?.jsonrpc!=='2.0')return;
 if(message.method==='ui/initialize')component.contentWindow.postMessage({jsonrpc:'2.0',id:message.id,result:{hostContext:{theme:'light'},protocolVersion:'2026-01-26',hostCapabilities:{}}},location.origin);
 if(message.method==='ui/notifications/initialized')component.contentWindow.postMessage({jsonrpc:'2.0',method:'ui/notifications/tool-result',params:{structuredContent:sample}},location.origin);
 if(message.method==='ui/notifications/size-changed')component.style.height=Math.max(100,Math.min(1200,message.params.height+8))+'px';
});</script></html>`;
const port = Number(process.env.PORT || 4288);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Choose a local port between 1024 and 65535.');
const server = http.createServer((request, response) => {
  if (request.method !== 'GET' || !['/', '/widget'].includes(request.url)) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  response.end(request.url === '/widget' ? widget : html);
});
server.listen(port, '127.0.0.1', () => console.log(`Read-only synthetic preview: http://127.0.0.1:${port}/`));
process.on('SIGINT', () => server.close(() => process.exit(0)));
