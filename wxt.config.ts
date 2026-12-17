import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// 크롬 웹스토어 빌드(scripts/store-build.mjs가 BIDMATE_STORE=1로 실행): 평가점수 기능 제외, 출력 폴더와 zip 이름 분리
const STORE_BUILD = process.env.BIDMATE_STORE === '1';

export default defineConfig({
  srcDir: 'src',
  outDir: 'dist',
  ...(STORE_BUILD ? { outDirTemplate: '{{browser}}-mv{{manifestVersion}}-store', zip: { artifactTemplate: '{{name}}-{{packageVersion}}-{{browser}}-store.zip' } } : {}),
  imports: false,
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
    // src/core/build-flags.ts가 읽는다. 사내 빌드는 빈 문자열
    define: { 'import.meta.env.WXT_STORE_BUILD': JSON.stringify(STORE_BUILD ? '1' : '') },
  }),
  manifest: {
    name: '비드메이트',
    description: '입찰 공고 수집·정리·메일 작성 보조',
    // downloads는 사이드패널 화면 진단 파일 저장에만 쓴다. 스토어 빌드는 그 도구를 빼고 권한도 뺀다
    permissions: ['storage', 'scripting', 'offscreen', 'sidePanel', 'tabs', ...(STORE_BUILD ? [] : ['downloads']), 'unlimitedStorage', 'alarms', 'notifications'],
    // debugger는 Chrome이 선택 권한으로 허용하지 않아 뺐다(네이버웍스 입력 2차 수단이 필요해지면 그때 결정).
    optional_permissions: ['clipboardRead'],
    host_permissions: ['https://apis.data.go.kr/*', 'https://www.g2b.go.kr/*'],
    optional_host_permissions: ['https://*/*'],
    background: { type: 'module' },
    web_accessible_resources: [{ resources: ['icon/mascot/*'], matches: ['https://*/*'] }, { resources: ['fonts/PretendardVariable.woff2'], matches: ['https://www.g2b.go.kr/*'] }],
  },
});
