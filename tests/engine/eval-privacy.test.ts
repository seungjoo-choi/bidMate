import { describe, expect, it } from 'vitest';
import { EVAL_ENDPOINTS } from '../../src/adapters/g2b/eval-api';
import { fetchEvalRaw } from '../../src/adapters/g2b/eval-fetch';
import { saveEval } from '../../src/engine/evaluation/eval-api';
import { EvalStore } from '../../src/engine/evaluation/eval-store';
import { MemoryStore } from '../helpers/memory-store';

// 실명 잔존 종단 검사: 나라장터 응답 → 콘텐츠 스크립트가 보내는 메시지 → 저장 파일(기록·index).
// 모두 합성 데이터. 민감 값은 전부 'SECRET' 또는 위원번호 'ELMB-NO'를 품게 해서 문자열 검색으로 잡는다.
const ok = (o: Record<string, unknown>) => ({ ErrorCode: 0, ErrorMsg: '', ...o });
const H1 = 'SECRET-HASH-1';
const H2 = 'SECRET-HASH-2';
const OPEN = ok({ result: { etcData: { evlNo: 'E-TEST-1', epropoEvalYn: 'Y', isNego: true }, bidInfo: { evlRprsvNm: 'SECRET-RPRSV' } } });
const BASE = ok({ dlEvlBaseInfoM: { evlNm: '시험 평가', techEvlAlptRt: '80', evlPgstNm: '확정', evlUseEvstCnt: 1, evlPicNm: 'SECRET-PIC', evlPicTlphNo: 'SECRET-PICTEL' } });
const TARGETS = ok({ dlEvlTrgtL: [
  { evlTrgtSqno: 1, bzmnRegNo: '1234567890', etpsNm: '가짜업체A', prsntnOdr: 1, evlExclYn: 'N', etpsPicNm: 'SECRET-A', etpsTlphNo: 'SECRET-TEL', evlRprsvNm: 'SECRET-CEO', rsdsRegNo: 'SECRET-RRN' },
  { evlTrgtSqno: 2, bzmnRegNo: '2345678901', etpsNm: '가짜업체B', prsntnOdr: 2, evlExclYn: 'N' },
] });
const MEMBERS = ok({ dlElmbL: [
  { elmbHashVal: H1, elmbNo: 'ELMB-NO-1', evlExclYn: 'N', evlCmptnYn: 'Y', elmbNm: 'SECRET-NAME-1', elmbNmRlsYn: 'N', elmbNmHashVal: 'SECRET-NH', elmbIdEncrVal: 'SECRET-ENC', elmbLabel: 'SECRET-LABEL' },
  { elmbHashVal: H2, elmbNo: 'ELMB-NO-2', evlExclYn: 'N', evlCmptnYn: 'Y', elmbNm: 'SECRET-NAME-2', elmbNmRlsYn: 'N' },
] });
const ITEMS = ok({ dlEvlFlfmtCrstL: [{ evstNo: 'S1', evlPritmNo: 'I0', upEvlPritmNo: null, evlPritmNmDepth1: '항목', alptScr: 10, evlPritmRsltApprMthdNm: '평균', prsrHashVal: 'SECRET-PRSR' }] });
const SCORES = ok({ dlDtlsPritmEvlRslL: [
  { evlTrgtSqno: 1, elmbHashVal: H1, evlPritmNo: 'I0', evlScr: '9.5', rvsoEvlHistScr: null, evlPicNm: 'SECRET-EP' },
  { evlTrgtSqno: 1, elmbHashVal: H2, evlPritmNo: 'I0', evlScr: '9', rvsoEvlHistScr: null },
  { evlTrgtSqno: 2, elmbHashVal: H1, evlPritmNo: 'I0', evlScr: '8', rvsoEvlHistScr: null },
  { evlTrgtSqno: 2, elmbHashVal: H2, evlPritmNo: 'I0', evlScr: '8.5', rvsoEvlHistScr: null },
] });

const P = Object.fromEntries(Object.entries(EVAL_ENDPOINTS).map(([k, v]) => [k, v.path])) as Record<keyof typeof EVAL_ENDPOINTS, string>;
type Route = () => { status?: number; body: unknown };
const ROUTES: Record<string, Route> = {
  [P.open]: () => ({ body: OPEN }), [P.base]: () => ({ body: BASE }), [P.targets]: () => ({ body: TARGETS }),
  [P.members]: () => ({ body: MEMBERS }), [P.items]: () => ({ body: ITEMS }), [P.scores]: () => ({ body: SCORES }),
};
const fakeFetch = (routes: Record<string, Route>) => (async (url: string) => {
  const r = routes[url.replace('https://www.g2b.go.kr', '')]!();
  const status = r.status ?? 200;
  return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(r.body) } as Response;
}) as unknown as typeof fetch;

const REF = { noticeNo: 'R26BK00000001', round: '000' };
const LEAKS = ['SECRET', 'ELMB-NO', 'elmbNm', 'elmbNo', 'elmbHashVal', 'EncrVal', 'etpsPic', 'etpsTlphNo', 'evlRprsvNm', 'rsdsRegNo', 'prsrHashVal', 'evlPic', 'judgeKeys'];
const expectClean = (where: string, text: string) => {
  for (const k of LEAKS) expect(text.includes(k), `${where}에 ${k}가 남음`).toBe(false);
};

async function collectAndSave(routes: Record<string, Route>) {
  const r = await fetchEvalRaw(REF, { fetch: fakeFetch(routes) });
  if (!r.ok) throw new Error(`수집 실패: ${r.error.code}`);
  // 콘텐츠 스크립트가 서비스 워커로 보내는 응답 그대로(g2b.content.ts 'g2b/eval-fetch')
  const message = JSON.stringify({ raw: r.raw, warnings: r.warnings });
  // 서비스 워커가 오프스크린 'eval/save'로 넘기는 payload와 같은 경로
  const mem = new MemoryStore();
  await saveEval(mem, { ref: REF, raw: r.raw, ...(r.warnings.length > 0 ? { fetchWarnings: r.warnings } : {}) }, { now: () => new Date('2026-12-17T00:00:00Z') });
  return { r, message, mem };
}

describe('평가점수 실명 잔존 종단 검사', () => {
  it('메시지(위원 해시 제외)와 저장 파일 어디에도 실명·위원번호·연락처·해시가 남지 않는다', async () => {
    const { message, mem } = await collectAndSave(ROUTES);
    // 위원 해시는 점수 조인을 위해 메시지까지는 허용(eval-analysis 명세), 그 외 민감 값은 없어야 한다
    expectClean('콘텐츠 스크립트 메시지', message.replaceAll(H1, '').replaceAll(H2, '').replaceAll('elmbHashVal', ''));
    expect(mem.files.size).toBeGreaterThanOrEqual(2); // 기록 파일 + index
    for (const [path, v] of mem.files) expectClean(`저장 파일 ${path}`, typeof v === 'string' ? v : new TextDecoder().decode(v));
  });

  it('저장된 기록은 점수 조인이 맞고 위원은 순번만 가진다', async () => {
    const { mem } = await collectAndSave(ROUTES);
    const rec = await new EvalStore(mem).get('R26BK00000001-000');
    expect(rec?.judges).toEqual([{ index: 1, excluded: false, completed: true }, { index: 2, excluded: false, completed: true }]);
    expect(rec?.scores).toHaveLength(4);
  });

  it('나라장터 오류 문구에 실명이 섞여 와도 저장되는 경고에는 남지 않는다', async () => {
    const { r, message, mem } = await collectAndSave({ ...ROUTES, [P.base]: () => ({ status: 500, body: { ErrorCode: 7, ErrorMsg: 'SECRET-NAME-1 오류' } }) });
    expect(r.ok && r.warnings.length).toBe(1);
    expectClean('콘텐츠 스크립트 메시지', message.replaceAll(H1, '').replaceAll(H2, '').replaceAll('elmbHashVal', ''));
    for (const [path, v] of mem.files) expectClean(`저장 파일 ${path}`, typeof v === 'string' ? v : new TextDecoder().decode(v));
  });
});
