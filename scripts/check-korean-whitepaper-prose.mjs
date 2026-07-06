import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const docsRoot = path.join(root, 'src/content/docs');
const errors = [];
const banned = ['MVP', '초안', '1차', '후속 단계', '중요한 역할', '핵심적인 요소', '혁신적인 접근', '이를 통해 사용자는', '더 안전하고 효율적인', '마킹되는', '레버리지'];
const suspicious = ['핵심적인', '중요한 시사점', '매우 중요', '강력한 기능', '원활한 경험', '최적화된 경험'];
const strongSecurityTerms = ['보장', '불가능', '항상', '완전히', '절대', '막는다', '안전하다', '확실'];
const strongTermCaveats = ['뜻은 아니다', '공개 문서', '설계', '설명', '확인하기 어렵', '추가 확인', '검토', '근거', '독립', 'SourceNote', 'trust anchor'];
const maxWhitepaperParagraphChars = 560;
function walk(dir) { const out=[]; for (const entry of fs.readdirSync(dir,{withFileTypes:true})) { const p=path.join(dir,entry.name); if (entry.isDirectory()) out.push(...walk(p)); else if (p.endsWith('.mdx')) out.push(p); } return out; }
for (const file of walk(docsRoot)) {
  const rel = path.relative(root, file); const text = fs.readFileSync(file, 'utf8');
  for (const term of banned) if (text.includes(term)) errors.push(`${rel}: banned public-copy term "${term}"`);
  for (const term of suspicious) if (text.includes(term)) errors.push(`${rel}: suspicious AI-like phrase "${term}"`);
  if (/\*\*[^*]{1,18}:\*\*/.test(text)) errors.push(`${rel}: bold inline header pattern detected`);
}
const whitepaper = fs.readFileSync(path.join(docsRoot, 'projects/apple-pcc/whitepaper.mdx'), 'utf8');
for (const required of ['Apple', '공개 문서', '독립', 'attestation', 'transparency', '남는 질문']) if (!whitepaper.includes(required)) errors.push(`whitepaper missing required evidence-tone phrase: ${required}`);
function cleanBlock(block) { return block.split(String.fromCharCode(10)).map((line)=>line.trim()).filter(Boolean).filter((line)=>!line.startsWith('import ')).filter((line)=>!line.startsWith('---')).filter((line)=>!line.startsWith('|')).filter((line)=>!line.startsWith('<')&&!line.startsWith('</')).join(' ').replace(/`[^`]+`/g,'').replace(/\[[^\]]+\]\([^)]*\)/g,'').trim(); }
whitepaper.split(/\n\s*\n/).forEach((block, index) => { const cleaned=cleanBlock(block); if (!cleaned || cleaned.startsWith('#') || cleaned.startsWith('- ')) return; if (cleaned.length > maxWhitepaperParagraphChars) errors.push(`whitepaper paragraph ${index+1} too long for review-grade prose: ${cleaned.length} chars`); });
const whitepaperLines = whitepaper.split(String.fromCharCode(10));
whitepaperLines.forEach((line,index)=>{ if (!strongSecurityTerms.some((term)=>line.includes(term))) return; const nearby=whitepaperLines.slice(Math.max(0,index-3),index+4).join(' '); if (!strongTermCaveats.some((term)=>nearby.includes(term))) errors.push(`whitepaper line ${index+1}: strong security wording needs nearby source/caveat language`); });
if (errors.length) { console.error(errors.map((e)=>`- ${e}`).join(String.fromCharCode(10))); process.exit(1); }
console.log('OK Korean whitepaper prose check');
