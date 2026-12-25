import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('<script>');
const end = html.lastIndexOf('</script>');
const script = start >= 0 && end > start ? html.slice(start + 8, end) : '';

test('ClipForge inline script has valid JavaScript syntax', () => {
  assert.ok(script.length > 0);
  new vm.Script(script);
});

test('ClipForge uses the expected Worker action and keeps its fallback', () => {
  assert.ok(html.includes("action:'clipforge'"));
  assert.ok(html.includes('soft-glade-3782odiy-ai-tutor.bekiuz67.workers.dev'));
  assert.ok(html.includes('current=build(t,kind,audience,duration,tone,platform)'));
  assert.ok(html.includes('Offline generator'));
});

test('ClipForge UI describes the actual integration', () => {
  assert.ok(html.includes('AI ssenariy Cloudflare Worker orqali yaratiladi'));
  assert.ok(!html.includes('Hozirgi versiya lokal aqlli generator; tashqi AI API ulanmagan'));
});
