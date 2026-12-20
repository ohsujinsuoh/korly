// 공개 운영 정책 검사 (CLAUDE.md "공개 운영 정책"). 어기면 빌드·배포가 실패합니다.
//   node scripts/check-public.mjs        : 저장소 글 검사 (빌드 전 자동)
//   node scripts/check-public.mjs --dist : 완성된 사이트 검사 (빌드 후 자동)
// 금지 단어 추가: node scripts/check-public.mjs --hash 단어  → 나온 값을 public-policy.json에 넣기
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const policy = JSON.parse(readFileSync('scripts/public-policy.json', 'utf8'));
const hash = (w) => createHash('sha256').update('korly:' + w.toLowerCase()).digest('hex').slice(0, 16);
const banned = new Set(policy.privateWordHashes);
const problems = [];
const fail = (file, why) => problems.push(`✗ ${file}: ${why}`);

if (process.argv.includes('--hash')) {
  console.log(hash(process.argv[process.argv.indexOf('--hash') + 1]));
  process.exit(0);
}

// 1. 개인정보: 영문·숫자 단어는 통째로, 한글은 2~3글자 조각으로 해시를 비교
function hasPrivateWord(text) {
  for (const word of text.match(/[A-Za-z0-9_]+/g) ?? []) if (banned.has(hash(word))) return true;
  for (const run of text.match(/[가-힣]+/g) ?? [])
    for (let n = 2; n <= 3; n++) for (let i = 0; i + n <= run.length; i++) if (banned.has(hash(run.slice(i, i + n)))) return true;
  return false;
}

// 4. 비밀값: 흔한 키·토큰 모양
const SECRET = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/, /\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
  /\bsk-[A-Za-z0-9_-]{20,}\b/, /\bAIza[0-9A-Za-z_-]{35}\b/, /\bxox[abpr]-[A-Za-z0-9-]{10,}\b/,
  /(password|passwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*['"][^'"\s]{8,}['"]/i,
];

function checkRepo() {
  const files = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean);
  for (const f of files) {
    if (/(^|\/)\.env(\.|$)/.test(f)) fail(f, '.env 파일은 저장소에 올리지 않습니다');
    if (/\.(jpe?g|png|webp|gif|woff2?|ico)$/i.test(f) || f === 'package-lock.json') continue;
    let text;
    try { text = readFileSync(f, 'utf8'); } catch { continue; }
    if (f !== 'scripts/public-policy.json' && hasPrivateWord(text)) fail(f, '개인 정보(이름·개인 계정 등) 단어가 있습니다. "운영자"로 바꿔 주세요');
    for (const re of SECRET) if (re.test(text)) fail(f, '비밀번호·키처럼 보이는 값이 있습니다');
    // 2. 방문 날짜는 월까지만
    if (/^src\/content\/courses\/.*\.ya?ml$/.test(f) && /^visitedOn:\s*['"]?\d{4}-\d{2}-\d{2}/m.test(text)) fail(f, 'visitedOn은 월까지만 적습니다 (예: \'2026-12\')');
  }
}

// 6. 외부 주소·스크립트: 완성된 사이트 HTML에서 허용 목록 밖이면 실패
function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (p.endsWith('.html')) yield p;
  }
}
function checkDist() {
  const hosts = new Set(policy.allowedHosts);
  for (const f of htmlFiles('dist')) {
    const html = readFileSync(f, 'utf8');
    for (const [, host] of html.matchAll(/https?:\/\/([a-zA-Z0-9.-]+)/g)) if (!hosts.has(host)) fail(f, `허용 목록에 없는 외부 주소: ${host}`);
    for (const [, src] of html.matchAll(/<script[^>]*\ssrc="(https?:[^"]+)"/g)) if (!policy.allowedScripts.includes(src)) fail(f, `허용되지 않은 외부 스크립트: ${src}`);
    if (/\/ko\//.test(f) && !/noindex/.test(html)) fail(f, '한국어 미리보기는 검색 제외(noindex)여야 합니다');
    if (/\/ko\//.test(f) && /cloud\.umami\.is/.test(html)) fail(f, '한국어 미리보기는 측정에서 빠져야 합니다');
  }
}

if (process.argv.includes('--dist')) checkDist(); else checkRepo();
if (problems.length) { console.error(problems.join('\n')); console.error(`\n공개 운영 정책 위반 ${problems.length}건 (CLAUDE.md "공개 운영 정책")`); process.exit(1); }
console.log(`✓ 공개 운영 정책 검사 통과${process.argv.includes('--dist') ? ' (사이트)' : ' (저장소)'}`);
