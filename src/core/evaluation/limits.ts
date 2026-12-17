/** 평가 점수 수집의 대기 시간. SW(eval-collector)와 대시보드가 함께 쓴다. */
/** 평가분석 진입 시 참여 공고를 골라 일괄로 가져오자고 묻는 기능. 비공개 API 이용 범위가 확인될 때까지 끈다(2026-12-17 결정, 수동 단건 조회만 유지). */
export const EVAL_AUTO_OFFER_ENABLED = false;
export const EVAL_TAB_LOAD_WAIT_MS = 20_000;
export const EVAL_RETRY_MS = 700;
export const EVAL_RETRY_MAX_MS = 15_000;
/** 열려 있던 나라장터 탭이 이만큼 응답이 없으면 CS가 없다고 보고 새로고침한다 */
export const EVAL_REUSE_PROBE_MS = 3_000;
/** CS의 전체 제한(60초)보다 길게 둔다. */
export const EVAL_FETCH_WAIT_MS = 70_000;

/** 한 건의 최악 경로(열린 탭 확인 + 새로고침 실패 + 새 탭 로딩 + 수신자 재시도 + 응답 대기)에 앞선 FIFO 1건과 여유 10초를 더한 UI 대기 시간 */
export const EVAL_PROBE_UI_TIMEOUT_MS = 2 * (EVAL_REUSE_PROBE_MS + 2 * EVAL_TAB_LOAD_WAIT_MS + EVAL_RETRY_MAX_MS + EVAL_FETCH_WAIT_MS) + 10_000;

/** 저장(offscreen eval/save) 대기 */
export const EVAL_SAVE_WAIT_MS = 30_000;
/** 저장까지 하는 eval/collect의 UI 대기 시간 */
export const EVAL_COLLECT_UI_TIMEOUT_MS = EVAL_PROBE_UI_TIMEOUT_MS + EVAL_SAVE_WAIT_MS;
