// 예전 주소(ohsujinsuoh.github.io/korly/...)로 들어온 사람을 정식 주소의 같은 페이지로 보내는 작은 사이트를 만듭니다.
// GitHub Pages 배포가 dist 대신 이 결과(redirect/)를 올립니다. 정식 주소는 src/config/site.ts 의 primaryUrl.
import { readdirSync, statSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const primary = readFileSync('src/config/site.ts', 'utf8').match(/primaryUrl:\s*'([^']+)'/)[1].replace(/\/$/, '');
const OUT = 'redirect';

const page = (target) => `<!doctype html>
<html><head><meta charset="utf-8">
<title>Korly has moved</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
</head><body><p>Korly has moved to <a href="${target}">${target}</a></p></body></html>
`;

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (p.endsWith('.html')) yield p;
  }
}

let n = 0;
for (const file of htmlFiles('dist')) {
  const rel = relative('dist', file).replace(/index\.html$/, '');
  const out = join(OUT, relative('dist', file));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(`${primary}/${rel}`));
  n++;
}
// 없는 주소: /korly/ 뒤 경로를 그대로 붙여 정식 주소로
writeFileSync(join(OUT, '404.html'), `<!doctype html><html><head><meta charset="utf-8"><title>Korly has moved</title>
<script>location.replace(${JSON.stringify(primary)} + location.pathname.replace(/^\\/korly/, '') + location.search + location.hash)</script>
</head><body><p>Korly has moved to <a href="${primary}/">${primary}</a></p></body></html>
`);
console.log(`✓ 예전 주소 → ${primary} 이동 페이지 ${n}개 + 404`);
