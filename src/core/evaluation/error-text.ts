/** 평가 수집 오류 코드별 사용자 문구(대시보드와 나라장터 패널 공용) */
export function evalErrorText(code: string | undefined, message: string): string {
  switch (code) {
    case 'EVAL_NOT_LOGGED_IN': return '나라장터에 로그인한 뒤 다시 시도하세요.';
    case 'EVAL_NO_RESULT': return '평가 결과가 없는 공고입니다. 개찰이 끝난 협상에 의한 계약 공고인지 확인하세요.';
    case 'EVAL_NO_SYSTEM': return '발주기관이 나라장터 평가시스템을 쓰지 않아 평가점수가 없는 공고입니다.';
    case 'EVAL_CS_UNREACHABLE': return '나라장터 탭에 연결하지 못했습니다. 나라장터 탭을 새로고침하거나 닫은 뒤 다시 시도하세요.';
    case 'TIMEOUT': return '응답 시간이 지났습니다. 나라장터 탭을 확인하고 다시 시도하세요.';
    case 'NEEDS_FS_PERMISSION': return '저장 폴더 권한이 필요합니다. 설정에서 폴더를 다시 연결하세요.';
    default: return message || '평가점수를 가져오지 못했습니다.';
  }
}

/**
 * 실패 기록(개발자 진단)에 남기는 평가 오류 고정 문구.
 * 나라장터 응답 문구(ErrorMsg)나 예외 원문은 응답 데이터가 섞일 수 있어 기록하지 않는다(2026-12-17 결정).
 */
const EVAL_FAILURE_TEXT: Readonly<Record<string, string>> = {
  EVAL_NOT_LOGGED_IN: '나라장터 로그인(권한) 필요',
  EVAL_API_ERROR: '나라장터 API 오류 응답',
  EVAL_TIMEOUT: '응답 시간 초과',
  TIMEOUT: '응답 시간 초과',
  EVAL_TAB_FAILED: '나라장터 탭 열기 실패',
  EVAL_TAB_TIMEOUT: '나라장터 탭 로딩 시간 초과',
  EVAL_CS_UNREACHABLE: '나라장터 탭 연결 실패',
  EVAL_PARSE: '평가 데이터 해석 실패',
  EVAL_BAD_ID: '평가 기록 ID 형식 오류',
  DISK_FULL: '저장 공간 부족',
  OFFSCREEN_ERROR: '저장 처리 실패',
  INTERNAL: '내부 오류',
};

/** 오류 코드가 대문자·숫자·밑줄 형식이 아니면 INTERNAL로 바꾼다 */
export function evalFailureCode(code: unknown): string {
  return typeof code === 'string' && /^[A-Z][A-Z0-9_]{0,59}$/.test(code) ? code : 'INTERNAL';
}

export function evalFailureText(code: string): string {
  return EVAL_FAILURE_TEXT[code] ?? '평가 처리 실패';
}
