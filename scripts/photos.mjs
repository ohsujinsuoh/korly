// 사진 준비·검사 스크립트
//   npm run photos        : 코스 사진을 정리 (방향 보정, 긴 변 2400px로 축소, 위치정보 등 메타데이터 제거)
//   npm run photos:check  : 메타데이터(위치정보 포함)가 남은 사진이 있으면 실패 → 빌드 전에 자동 실행
// 저장소가 공개라서, 원본 사진의 GPS 위치가 그대로 올라가지 않게 막는 장치입니다.
import sharp from 'sharp';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'src/content'; // 코스·장소 사진 모두
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const check = process.argv.includes('--check');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.has(extname(e.name).toLowerCase())) yield p;
    else if (/\.(heic|heif)$/i.test(e.name)) {
      console.error(`✗ ${p}: HEIC는 지원하지 않습니다. JPG로 내보내 주세요.`);
      process.exitCode = 1;
    }
  }
}

let bad = 0, fixed = 0;
for await (const file of walk(ROOT)) {
  const buf = await readFile(file);
  const meta = await sharp(buf).metadata();
  const dirty = Boolean(meta.exif || meta.xmp || meta.iptc);
  const big = Math.max(meta.width ?? 0, meta.height ?? 0) > 2400;
  if (check) {
    if (dirty) { console.error(`✗ ${file}: 메타데이터(위치정보 등)가 남아 있습니다. npm run photos 를 먼저 실행하세요.`); bad++; }
    continue;
  }
  if (!dirty && !big) continue;
  const ext = extname(file).toLowerCase();
  let img = sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true });
  img = ext === '.png' ? img.png() : ext === '.webp' ? img.webp({ quality: 85 }) : img.jpeg({ quality: 85, mozjpeg: true });
  await writeFile(file, await img.toBuffer());
  console.log(`✓ ${file} 정리됨`);
  fixed++;
}
if (check && bad) process.exit(1);
if (!check) console.log(`완료: ${fixed}장 정리`);
