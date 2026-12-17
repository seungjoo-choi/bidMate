/**
 * 크롬 웹스토어 빌드(npm run build:store / zip:store)에서는 나라장터 비공개 API를 쓰는 평가점수 기능을 뺀다(2026-12-17 결정).
 * 값은 wxt.config.ts가 빌드 때 상수로 심는다. 사내 빌드와 테스트(값 없음)는 켜짐.
 */
export const EVAL_SCORES_ENABLED: boolean = import.meta.env.WXT_STORE_BUILD !== '1';

/** 사이드패널 화면 진단(페이지 구조를 파일로 내려받는 개발자 도구). 스토어 빌드는 downloads 권한을 빼므로 함께 뺀다. */
export const PAGE_PROBE_ENABLED: boolean = import.meta.env.WXT_STORE_BUILD !== '1';
