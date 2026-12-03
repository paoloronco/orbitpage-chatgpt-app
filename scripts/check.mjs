import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { orbitPagePreviewWidgetHtml } from '../src/preview-widget.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const expected = [
  '.gitattributes', '.gitignore', '.github/workflows/check.yml', 'LICENSE', 'README.md',
  'plugin.json', 'mcp.json', 'package.json', 'docs/contract.json', 'docs/app-submission.json',
  'docs/starter-prompts.json', 'docs/orbitpage-manage-page-skill.zip', 'media/review.json',
  'media/orbitpage.svg', 'media/orbitpage-lockup.svg', 'media/orbitpage-lockup-on-dark.svg',
  'media/directory-icon.png', 'media/composer-icon.png', 'media/open-in-chatgpt-badge-4cb55801a1.png',
  'media/orbitpage-website-badge.png',
  'media/orbitpage-chatgpt-header-light-7aac6f6224.png', 'media/orbitpage-chatgpt-header-dark-2a20aa2296.png',
  'media/promo-poster.jpg', 'media/orbitpage-chatgpt-promo.mp4', 'media/orbitpage-chatgpt-promo.gif',
  'src/preview-widget.ts', 'skills/orbitpage-manage-page/SKILL.md',
  'skills/orbitpage-manage-page/agents/openai.yaml', 'docs/README.md',
  'scripts/check.mjs', 'scripts/preview.mjs'
].sort();
function files(directory) {
  return readdirSync(directory).flatMap(name => {
    if (['.git', 'node_modules', 'output'].includes(name)) return [];
    const path = join(directory, name), stat = lstatSync(path);
    assert(!stat.isSymbolicLink(), 'Package must not contain links');
    return stat.isDirectory() ? files(path) : [relative(root, path).replaceAll('\\', '/')];
  });
}
const json = file => JSON.parse(readFileSync(join(root, file), 'utf8'));
const hash = data => createHash('sha256').update(data).digest('hex');
assert.deepEqual(files(root).sort(), expected, 'Review any public file added to the package');
assert.equal(json('plugin.json').name, 'orbitpage');
assert.equal(json('plugin.json').version, json('package.json').version);
assert.deepEqual(json('package.json').author, { name: 'OrbitPage', email: 'contact@orbitpage.com', url: 'https://orbitpage.com' });
assert.deepEqual(json('mcp.json').mcpServers.orbitpage, {
  type: 'streamable-http', url: 'https://orbitpage.com/mcp', extensions: { 'com.openai': { auth: { type: 'oauth', client: { mode: 'dcr' } } } }
});
const contract = json('docs/contract.json'), submission = json('docs/app-submission.json');
assert.equal(contract.endpoint, 'https://orbitpage.com/mcp');
assert.equal(contract.tools.length, 9);
assert.deepEqual(contract.tools.map(tool => tool.name).sort(), Object.keys(submission.tools).sort());
assert.equal(submission.test_cases.length, 5);
assert.equal(submission.negative_test_cases.length, 3);
for (const tool of contract.tools) {
  assert.equal(tool.inputSchema.type, 'object'); assert.equal(tool.outputSchema.type, 'object');
  assert(tool._meta.securitySchemes.every(scheme => scheme.type === 'oauth2'));
  for (const key of ['readOnlyHint', 'destructiveHint', 'openWorldHint']) assert.equal(tool.annotations[key], submission.tools[tool.name].annotations[key]);
}
const widget = orbitPagePreviewWidgetHtml();
const script = widget.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(script); new vm.Script(script);
assert(script.includes('ui/notifications/tool-result') && script.includes('ui/initialize'));
assert(script.includes('textContent') && script.includes('event.source !== window.parent'));
assert(!/\b(?:fetch|XMLHttpRequest|sendBeacon|innerHTML)\b|tools\/call/.test(script), 'The preview must remain read-only and self-contained');
const skill = readFileSync(join(root, 'skills/orbitpage-manage-page/SKILL.md'), 'utf8');
assert(skill.includes('publish=false') && skill.includes('explicit'));
for (const file of expected.filter(file => /\.(?:json|md|ts|mjs|yaml|yml)$/.test(file) && file !== 'scripts/check.mjs')) {
  const text = readFileSync(join(root, file), 'utf8');
  assert(!/(?:sk-(?:proj-)?[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|-----BEGIN (?:(?:RSA|EC|OPENSSH) )?PRIVATE KEY-----)/.test(text), `Secret-looking literal in ${file}`);
  assert(!/C:\\Users\\|E:\\Sito\\|OrbiPage-SaaS|FIREBASE_ADMIN_PRIVATE_KEY/.test(text), `Private environment material in ${file}`);
}
const media = json('media/review.json');
assert.deepEqual(media.files.map(asset => asset.file).sort(), [
  'media/orbitpage-chatgpt-promo.gif', 'media/orbitpage-chatgpt-promo.mp4', 'media/promo-poster.jpg'
]);
for (const asset of media.files) {
  assert(expected.includes(asset.file), `Unreviewed media path: ${asset.file}`);
  const bytes = readFileSync(join(root, asset.file));
  assert.equal(bytes.length, asset.bytes); assert.equal(hash(bytes), asset.sha256);
  if (asset.file.endsWith('.mp4')) assert.equal(bytes.subarray(4, 8).toString(), 'ftyp');
  if (asset.file.endsWith('.gif')) assert.match(bytes.subarray(0, 6).toString(), /^GIF8[79]a$/);
}
for (const file of ['README.md', 'docs/README.md']) {
  const markdown = readFileSync(join(root, file), 'utf8');
  for (const match of markdown.matchAll(/(?:\]\(|(?:src|srcset)=")(\.{1,2}\/[^\s)"#]+)/g)) {
    assert(existsSync(resolve(root, dirname(file), decodeURIComponent(match[1]))), `Broken local link in ${file}: ${match[1]}`);
  }
}
console.log(`Public integration package OK: ${expected.length} reviewed files, 9 tool contracts, read-only widget and verified promo bytes.`);
