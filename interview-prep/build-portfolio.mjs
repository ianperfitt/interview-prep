import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const d=JSON.parse(readFileSync('curriculum-progress.json','utf8'));
assert.equal(d.schemaVersion,1);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function render(d){
 const concepts=d.demonstratedConcepts??[], names=[...new Set(d.masteredProblems??[])], evidence=d.masteryEvidence??{};
 const groups=[...new Set(concepts.map(c=>c.category))];
 const date=v=>v?esc(v):'Completion date not recorded';
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Software Engineering Mastery Portfolio</title><style>
 :root{font-family:system-ui,sans-serif;color:#18252c;background:#f5f7f8;line-height:1.6}*{box-sizing:border-box}body{margin:0}main{max-width:980px;margin:auto;padding:56px 24px}header{border-bottom:2px solid #203d45;padding-bottom:28px}h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;letter-spacing:-.045em;margin:12px 0}h2{font-size:1.5rem;margin:36px 0 14px}h3{margin:0 0 8px;font-size:1.08rem}p{margin:6px 0}.muted,small{color:#53646c}.eyebrow{font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:#35665d;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}.card{background:white;border:1px solid #dce3e5;border-radius:12px;padding:20px}.item+.item{border-top:1px solid #e3e8ea;margin-top:16px;padding-top:16px}.stats{display:flex;gap:36px;flex-wrap:wrap;margin-top:24px}.stats strong{display:block;font-size:2rem;color:#245c50}.tag{color:#245c50;font-weight:650;font-size:.85rem}.metrics{display:flex;gap:30px;flex-wrap:wrap;margin:14px 0}.metrics strong{display:block;font-size:1.3rem}footer{margin-top:40px;border-top:1px solid #ccd6da;padding-top:20px;font-size:.85rem;color:#53646c}@media print{body{background:white}main{padding:0}.card{break-inside:avoid}header{padding-bottom:12px}}
 </style></head><body><main><header><div class="eyebrow">Professional development portfolio</div><h1>Software Engineering Mastery</h1><p>Java · Data Structures &amp; Algorithms · Technical problem solving</p><p class="muted">Last updated ${date(d.updatedAt)}</p><div class="stats"><div><strong>${concepts.length}</strong>Demonstrated competency groups</div><div><strong>${names.length}</strong>Mastered coding problems</div></div></header>
 <section><h2>Demonstrated technical competencies</h2><div class="grid">${groups.map(g=>`<article class="card"><h3>${esc(g)}</h3>${concepts.filter(c=>c.category===g).map(c=>`<div class="item"><strong>${esc(c.concept)}</strong><p>${esc(c.evidence)}</p><small>${date(c.date)}</small></div>`).join('')}</article>`).join('')}</div></section>
 <section><h2>Mastered coding problems</h2><p class="muted">NeetCode 150 · Independent assessment</p><div class="grid">${names.map(n=>{const e=evidence[n]??{};return `<article class="card"><div class="tag">✓ Mastered</div><h3>${esc(n)}</h3><small>${[e.difficulty,e.language,e.category].filter(Boolean).map(esc).join(' · ')}</small><div class="metrics">${e.time?`<div><small>Time complexity</small><strong>${esc(e.time)}</strong></div>`:''}${e.auxiliarySpace?`<div><small>Auxiliary space</small><strong>${esc(e.auxiliarySpace)}</strong></div>`:''}</div><p>${esc(e.evidence??'Mastery recorded; detailed evidence not yet recorded.')}</p><small>${date(e.date)}</small></article>`}).join('')}</div></section>
 <footer><strong>Assessment methodology</strong><p>Achievements are recorded through structured, AI-assisted technical study, practical implementation and independent explanations. These are learning assessments, not accredited certifications or employer endorsements.</p></footer></main></body></html>`;
}
const html=render(d);
assert.ok(html.includes('Software Engineering Mastery'));
for(const c of d.demonstratedConcepts??[])assert.ok(html.includes(esc(c.concept)));
for(const n of d.masteredProblems??[])assert.ok(html.includes(esc(n)));
assert.ok(!html.includes('localStorage'));
assert.ok(!html.includes('Interview readiness'));
assert.ok(!html.includes('<script'));
assert.ok(render({...d,masteredProblems:['<script>bad</script>']}).includes('&lt;script&gt;bad'));
assert.ok(render({...d,masteredProblems:[],demonstratedConcepts:[]}).includes('Mastered coding problems'));
mkdirSync('portfolio-dist',{recursive:true});
writeFileSync('portfolio-dist/index.html',html);
console.log('Portfolio rendering, record coverage, read-only and escaping checks passed');
