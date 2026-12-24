import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const records=JSON.parse(readFileSync(new URL('../projects.json',import.meta.url),'utf8'));
test('all project dossiers reference distinct, valid UI assets with honest source labels',()=>{assert.equal(records.length,59);assert.equal(new Set(records.map(x=>x.id)).size,59);let seen=new Set();for(const p of records){assert.ok(p.visuals?.length,p.id);for(const v of p.visuals){assert.match(v.src,/^\\/assets\\/case-studies\\/[a-z0-9-]+\\.(?:png|jpg|svg)$/);assert.ok(v.caption?.trim());assert.ok(['concept','demo','diagram'].includes(v.kind));assert.ok(!seen.has(v.src));seen.add(v.src);assert.ok(existsSync(new URL('..'+v.src,import.meta.url)),v.src)}}assert.equal(seen.size,86);});
test('both themes render project gallery, cover and frame count',()=>{for(const p of ['../app.js','../themes/studio/app.js']){const s=readFileSync(new URL(p,import.meta.url),'utf8');assert.match(s,/renderPortfolioGallery/);assert.match(s,/caseVisuals\\(p\\)\\[0\\]/);assert.match(s,/visual-count/);assert.match(s,/png\\|svg/)}});
