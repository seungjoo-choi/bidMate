// 크롬 웹스토어용 빌드·zip. 빌드 모드는 production 그대로 두고 BIDMATE_STORE=1만 넘긴다.
// (wxt --mode store는 process.env.NODE_ENV를 'store'로 정의해 React 개발판이 번들에 들어간다)
// 사용: node scripts/store-build.mjs build | zip
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cmd = process.argv[2];
if (cmd !== 'build' && cmd !== 'zip') {
  console.error('사용법: node scripts/store-build.mjs build|zip');
  process.exit(2);
}
// wxt는 package.json을 exports에 두지 않아 require.resolve로 찾을 수 없다. 프로젝트 node_modules 경로를 직접 쓴다
const wxtBin = fileURLToPath(new URL('../node_modules/wxt/bin/wxt.mjs', import.meta.url));
const r = spawnSync(process.execPath, [wxtBin, cmd], { stdio: 'inherit', env: { ...process.env, BIDMATE_STORE: '1' } });
process.exit(r.status ?? 1);
