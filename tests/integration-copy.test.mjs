import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/g)].map(match => match[1]);

test('ClipForge inline scripts have valid JavaScript syntax', () => {
  assert.ok(scripts.length > 0);
  for (const script of scripts) new vm.Script(script);
});

test('ClipForge calls the expected Worker action and keeps an offline fallback', () => {
  assert.match(html, /action:'clipforge'/);
  assert.match(html, /soft-glade-3782odiy-ai-tutor\\.bekiuz67\\.workers\\.dev/);
  assert.match(html, /current=build\\(t,kind,audience,duration,tone,platform\\)/);
  assert.match(html, /Offline generator/);
});

test('ClipForge UI describes the actual AI and fallback behavior', () => {
  assert.match(html, /AI ssenariy Cloudflare Worker orqali yaratiladi/);
  assert.doesNotMatch(html, /Hozirgi versiya lokal aqlli generator; tashqi AI API ulanmagan/);
});
