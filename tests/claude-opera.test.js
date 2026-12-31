import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const cases=JSON.parse(readFileSync(new URL('../projects.json',import.meta.url),'utf8'));
test('eight Opera cases are distinct, categorized and evidence-labeled',()=>{
const ids=["claude-opera-job-swap-platform","claude-opera-managed-it-support-website","claude-opera-water-tank-pump-simulation","claude-opera-native-android-iptv-player","claude-opera-windows-digital-signage-player","claude-opera-linkedin-post-drafting","claude-opera-ios-appsflyer-google-ads","claude-opera-windows-xlsx-encryption-utility"];
for(const id of ids){const matches=cases.filter(p=>p.id===id);assert.equal(matches.length,1,id); const p=matches[0]; assert.ok(p.evidence&&p.limitations&&p.role,id); assert.equal(p.visuals.length,3,id); assert.deepEqual(p.visuals.map(v=>v.kind),['concept','concept','concept']); assert.match(p.visuals[0].caption,/not a verified app screenshot/i); for(const v of p.visuals){assert.match(readFileSync(new URL('..'+v.src,import.meta.url),'utf8'),/NOT A VERIFIED APP SCREENSHOT/);}}
});
