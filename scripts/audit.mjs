// 공개 운영 정책 8: 방문자에게 가는 부품에 심각(high) 취약점이 있으면 배포하지 않음.
// Cloudflare(korlytrip.com) 빌드는 `npm run build`만 실행하므로 prebuild에서 이 파일을 부릅니다.
// 내 컴퓨터에서 하는 빌드는 건너뜁니다 (직접 확인: npm run audit:public).
import { spawnSync } from 'node:child_process';

const forced = process.argv.includes('--force');
if (!process.env.WORKERS_CI && !forced) process.exit(0);

const { status } = spawnSync('npm', ['audit', '--omit=dev', '--audit-level=high'], { stdio: 'inherit' });
if (status !== 0) {
  console.error('✗ 심각한 취약점이 있거나 검사하지 못해 배포를 멈춥니다.');
  process.exit(1);
}
console.log('✓ 부품 보안 검사 통과');
