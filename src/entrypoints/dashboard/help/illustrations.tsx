import type { ReactNode } from 'react';
import { mascotSrc } from '../../../ui/mascot/assets';

/**
 * 사용 설명서 그림. 실제 화면을 단순화한 SVG로, 색은 모두 테마 토큰(var(--color-*))이라 다크 모드에서도 맞는다.
 * 장식용이라 aria-hidden. 설명은 본문 글이 맡는다.
 */

const C = {
  canvas: 'var(--color-canvas)',
  surface: 'var(--color-surface)',
  sunken: 'var(--color-sunken)',
  line: 'var(--color-line)',
  lineStrong: 'var(--color-line-strong)',
  ink: 'var(--color-ink)',
  muted: 'var(--color-muted)',
  faint: 'var(--color-faint)',
  primary: 'var(--color-primary)',
  priWash: 'var(--color-btn-pri-wash)',
  priLine: 'var(--color-btn-pri-line)',
  ok: 'var(--color-ok)',
  okWash: 'var(--color-ok-wash)',
  warn: 'var(--color-warn)',
  warnWash: 'var(--color-warn-wash)',
  danger: 'var(--color-danger)',
  aiWash: 'var(--color-ai-wash)',
  aiLine: 'var(--color-ai-line)',
  aiInk: 'var(--color-ai-ink)',
  star: 'var(--color-star)',
  ins: 'var(--color-diff-ins)',
  insStrong: 'var(--color-diff-ins-strong)',
  del: 'var(--color-diff-del)',
  delStrong: 'var(--color-diff-del-strong)',
};

function Svg({ children, h = 200 }: { children: ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 320 ${h}`} className="block h-auto w-full" aria-hidden focusable="false">
      {children}
    </svg>
  );
}

/** 브라우저 창 틀. 주소창에 url 글자 대신 막대를 둔다 */
function Window({ x = 12, y = 12, w = 296, h = 176, label }: { x?: number; y?: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={C.surface} stroke={C.lineStrong} />
      <path d={`M${x} ${y + 22} H${x + w}`} stroke={C.line} />
      <circle cx={x + 12} cy={y + 11} r={3} fill={C.danger} opacity={0.55} />
      <circle cx={x + 22} cy={y + 11} r={3} fill={C.warn} opacity={0.55} />
      <circle cx={x + 32} cy={y + 11} r={3} fill={C.ok} opacity={0.55} />
      <rect x={x + 44} y={y + 6} width={w - 56} height={10} rx={5} fill={C.sunken} />
      {label && (
        <text x={x + 52} y={y + 14} fontSize={7} fill={C.muted} fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

/** 글줄 자리 표시 막대 */
const Bar = ({ x, y, w, h = 5, fill = C.sunken }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
);

const Mascot = ({ x, y, size, mood = 'happy', variant = 'face' }: { x: number; y: number; size: number; mood?: 'happy' | 'idle'; variant?: 'face' | 'full' }) => (
  <image href={mascotSrc(mood, variant)} x={x} y={y} width={size} height={size} />
);

/** 시작하기 1: 저장 폴더 */
export function FolderArt() {
  return (
    <Svg h={120}>
      <rect x={0} y={0} width={320} height={120} fill={C.priWash} opacity={0.45} />
      <path d="M110 34 h34 l8 9 h58 a6 6 0 0 1 6 6 v50 a6 6 0 0 1 -6 6 h-100 a6 6 0 0 1 -6 -6 v-59 a6 6 0 0 1 6 -6z" fill={C.surface} stroke={C.priLine} strokeWidth={1.5} />
      <path d="M104 52 h112 v47 a6 6 0 0 1 -6 6 h-100 a6 6 0 0 1 -6 -6z" fill={C.priWash} stroke={C.priLine} strokeWidth={1.5} />
      <Bar x={122} y={66} w={52} fill={C.priLine} />
      <Bar x={122} y={77} w={74} fill={C.priLine} />
      <Bar x={122} y={88} w={40} fill={C.priLine} />
      <circle cx={214} cy={38} r={12} fill={C.ok} />
      <path d="M208 38 l4 4 l8 -8" stroke="#fff" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** 시작하기 2: 나라장터 서비스키 */
export function KeyArt() {
  return (
    <Svg h={120}>
      <rect x={0} y={0} width={320} height={120} fill={C.warnWash} opacity={0.6} />
      <rect x={86} y={42} width={148} height={34} rx={8} fill={C.surface} stroke={C.lineStrong} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={104 + i * 12} cy={59} r={3.2} fill={C.ink} opacity={0.75} />
      ))}
      <rect x={196} y={50} width={30} height={18} rx={5} fill={C.primary} />
      <text x={211} y={62} fontSize={8} fill="#fff" textAnchor="middle" fontWeight={700}>저장</text>
      <g transform="translate(58 30) rotate(-30)">
        <circle cx={0} cy={0} r={11} fill="none" stroke={C.warn} strokeWidth={4} />
        <path d="M11 0 h26 M29 0 v8 M35 0 v6" stroke={C.warn} strokeWidth={4} strokeLinecap="round" />
      </g>
      <text x={160} y={96} fontSize={8} fill={C.muted} textAnchor="middle">공공데이터포털 서비스키</text>
    </Svg>
  );
}

/** 시작하기 3: 메일 서비스 */
export function MailServiceArt() {
  return (
    <Svg h={120}>
      <rect x={0} y={0} width={320} height={120} fill={C.okWash} opacity={0.7} />
      <rect x={112} y={30} width={96} height={64} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <path d="M114 34 L160 68 L206 34" fill="none" stroke={C.lineStrong} strokeWidth={1.5} />
      <g>
        <rect x={52} y={44} width={48} height={20} rx={10} fill={C.surface} stroke={C.ok} strokeWidth={1.5} />
        <circle cx={63} cy={54} r={4} fill={C.ok} />
        <Bar x={71} y={52} w={22} h={4} fill={C.ok} />
      </g>
      <g>
        <rect x={220} y={58} width={48} height={20} rx={10} fill={C.surface} stroke={C.lineStrong} />
        <circle cx={231} cy={68} r={4} fill="none" stroke={C.faint} />
        <Bar x={239} y={66} w={22} h={4} fill={C.line} />
      </g>
    </Svg>
  );
}

/** 시작하기 4 / 공고 수집: 나라장터 화면의 비드메이트 알약 */
export function CollectArt({ big = false }: { big?: boolean }) {
  const h = big ? 200 : 120;
  if (!big) {
    return (
      <Svg h={120}>
        <rect x={0} y={0} width={320} height={120} fill={C.aiWash} opacity={0.6} />
        <Window x={60} y={14} w={200} h={92} label="나라장터 공고 상세" />
        <Bar x={74} y={46} w={90} fill={C.line} />
        <Bar x={74} y={58} w={130} />
        <Bar x={74} y={70} w={110} />
        <rect x={168} y={80} width={84} height={20} rx={10} fill={C.surface} stroke={C.priLine} strokeWidth={1.5} />
        <Mascot x={170} y={81} size={18} />
        <text x={216} y={93} fontSize={7.5} fill={C.primary} textAnchor="middle" fontWeight={700}>공고 수집</text>
      </Svg>
    );
  }
  return (
    <Svg h={h}>
      <Window label="www.g2b.go.kr · 입찰공고 상세" />
      <Bar x={28} y={48} w={150} h={8} fill={C.lineStrong} />
      <Bar x={28} y={66} w={220} />
      <Bar x={28} y={78} w={190} />
      <rect x={28} y={94} width={180} height={50} rx={6} fill={C.canvas} stroke={C.line} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Bar x={36} y={103 + i * 13} w={40} fill={C.line} />
          <Bar x={86} y={103 + i * 13} w={100 - i * 18} />
        </g>
      ))}
      {/* 말풍선 */}
      <rect x={176} y={120} width={110} height={22} rx={8} fill={C.ink} />
      <path d="M268 142 l5 6 l3 -6z" fill={C.ink} />
      <text x={231} y={134} fontSize={8} fill={C.surface} textAnchor="middle" fontWeight={600}>이 공고 수집할까요?</text>
      {/* 알약 */}
      <rect x={196} y={150} width={100} height={28} rx={14} fill={C.surface} stroke={C.priLine} strokeWidth={1.8} />
      <Mascot x={199} y={151} size={26} />
      <text x={256} y={168} fontSize={9} fill={C.primary} textAnchor="middle" fontWeight={700}>공고 수집</text>
      <path d="M292 182 l-7 -12 l13 4 l-5 2z" fill={C.ink} stroke={C.surface} strokeWidth={1} />
    </Svg>
  );
}

/** 공고 상세: 탭과 카드 */
export function NoticeDetailArt() {
  const tabs = ['개요', '첨부파일', '이력', '검토'];
  return (
    <Svg>
      <Window label="비드메이트 · 공고 상세" />
      <Bar x={28} y={44} w={160} h={8} fill={C.lineStrong} />
      <path d="M270 44 l2.6 5.3 5.8 .8 -4.2 4.1 1 5.8 -5.2 -2.7 -5.2 2.7 1 -5.8 -4.2 -4.1 5.8 -.8z" fill={C.star} />
      {tabs.map((t, i) => (
        <g key={t}>
          <text x={34 + i * 46} y={76} fontSize={8} fill={i === 0 ? C.ink : C.muted} fontWeight={i === 0 ? 700 : 500}>{t}</text>
          {i === 0 && <rect x={30} y={80} width={28} height={2} rx={1} fill={C.primary} />}
        </g>
      ))}
      <path d="M24 82 H296" stroke={C.line} />
      {/* 카드 3개 */}
      <rect x={28} y={92} width={124} height={84} rx={6} fill={C.canvas} stroke={C.line} />
      <text x={36} y={106} fontSize={7.5} fill={C.ink} fontWeight={700}>일정</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Bar x={36} y={114 + i * 14} w={34} fill={C.line} />
          <Bar x={78} y={114 + i * 14} w={44} />
        </g>
      ))}
      <rect x={118} y={140} width={26} height={12} rx={6} fill={C.warnWash} stroke={C.warn} strokeWidth={0.8} />
      <text x={131} y={149} fontSize={6.5} fill={C.warn} textAnchor="middle" fontWeight={700}>D-3</text>
      <rect x={160} y={92} width={132} height={40} rx={6} fill={C.canvas} stroke={C.line} />
      <text x={168} y={106} fontSize={7.5} fill={C.ink} fontWeight={700}>투찰가 시뮬레이터</text>
      <Bar x={168} y={114} w={90} />
      <rect x={160} y={138} width={132} height={38} rx={6} fill={C.canvas} stroke={C.line} />
      <text x={168} y={152} fontSize={7.5} fill={C.ink} fontWeight={700}>참가 자격(실적)</text>
      <rect x={168} y={159} width={36} height={11} rx={5.5} fill={C.okWash} />
      <text x={186} y={167} fontSize={6.5} fill={C.ok} textAnchor="middle" fontWeight={700}>충족</text>
    </Svg>
  );
}

/** 공고정보 검토: 확인 필요 행과 AI 제안 */
export function ReviewArt() {
  const rows = [
    { tone: C.ok, wash: C.okWash },
    { tone: C.warn, wash: C.warnWash },
    { tone: C.ok, wash: C.okWash },
  ];
  return (
    <Svg>
      <Window label="공고정보 검토" />
      {rows.map((r, i) => (
        <g key={i}>
          <rect x={28} y={44 + i * 26} width={264} height={20} rx={5} fill={i === 1 ? r.wash : C.canvas} stroke={i === 1 ? r.tone : C.line} strokeWidth={i === 1 ? 1 : 0.8} />
          <circle cx={38} cy={54 + i * 26} r={3.5} fill={r.tone} />
          <Bar x={48} y={51.5 + i * 26} w={50} fill={C.lineStrong} />
          <Bar x={112} y={51.5 + i * 26} w={i === 1 ? 40 : 90} />
        </g>
      ))}
      <rect x={232} y={73} width={54} height={14} rx={7} fill={C.aiWash} stroke={C.aiLine} />
      <text x={259} y={82.5} fontSize={6.5} fill={C.aiInk} textAnchor="middle" fontWeight={700}>✦ AI로 찾기</text>
      {/* AI 제안 */}
      <rect x={48} y={124} width={244} height={52} rx={8} fill={C.aiWash} stroke={C.aiLine} />
      <text x={58} y={139} fontSize={7.5} fill={C.aiInk} fontWeight={700}>✦ AI 제안</text>
      <Bar x={58} y={146} w={150} fill={C.aiLine} />
      <Bar x={58} y={157} w={110} fill={C.aiLine} />
      <rect x={232} y={150} width={50} height={16} rx={5} fill={C.primary} />
      <text x={257} y={161} fontSize={7} fill="#fff" textAnchor="middle" fontWeight={700}>이 값 적용</text>
      <path d="M40 98 v40 h8" fill="none" stroke={C.aiLine} strokeWidth={1.5} strokeDasharray="3 3" />
    </Svg>
  );
}

/** 메일 흐름: 공고 → 메일 준비 → 작성 창 */
export function MailFlowArt() {
  const Node = ({ x, title, children }: { x: number; title: string; children: ReactNode }) => (
    <g>
      <rect x={x} y={44} width={84} height={104} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <text x={x + 42} y={62} fontSize={8} fill={C.ink} textAnchor="middle" fontWeight={700}>{title}</text>
      <path d={`M${x} 70 H${x + 84}`} stroke={C.line} />
      {children}
    </g>
  );
  const Arrow = ({ x }: { x: number }) => (
    <g>
      <path d={`M${x} 96 h14`} stroke={C.primary} strokeWidth={2} strokeLinecap="round" />
      <path d={`M${x + 12} 91 l6 5 l-6 5`} fill="none" stroke={C.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  return (
    <Svg>
      <Node x={14} title="수집한 공고">
        <Bar x={24} y={80} w={60} fill={C.lineStrong} />
        <Bar x={24} y={92} w={50} />
        <Bar x={24} y={104} w={56} />
        <rect x={24} y={122} width={64} height={16} rx={5} fill={C.priWash} stroke={C.priLine} />
        <text x={56} y={133} fontSize={6.5} fill={C.primary} textAnchor="middle" fontWeight={700}>메일 작성 준비</text>
      </Node>
      <Arrow x={102} />
      <Node x={122} title="메일 준비">
        <text x={132} y={84} fontSize={6.5} fill={C.muted}>수신 그룹</text>
        <rect x={132} y={88} width={64} height={12} rx={4} fill={C.canvas} stroke={C.line} />
        <text x={132} y={112} fontSize={6.5} fill={C.muted}>템플릿 · 미리보기</text>
        <Bar x={132} y={117} w={60} />
        <Bar x={132} y={126} w={46} />
        <Bar x={132} y={135} w={54} />
      </Node>
      <Arrow x={210} />
      <Node x={230} title="작성 창">
        <text x={240} y={84} fontSize={6.5} fill={C.muted}>받는 사람 · 제목</text>
        <Bar x={240} y={89} w={60} fill={C.ok} />
        <Bar x={240} y={99} w={50} fill={C.ok} />
        <rect x={240} y={108} width={34} height={10} rx={3} fill={C.sunken} />
        <text x={257} y={115.5} fontSize={5.5} fill={C.muted} textAnchor="middle">첨부</text>
        <rect x={262} y={124} width={42} height={16} rx={5} fill={C.primary} />
        <text x={283} y={135} fontSize={7} fill="#fff" textAnchor="middle" fontWeight={700}>보내기</text>
      </Node>
      <text x={160} y={174} fontSize={8} fill={C.muted} textAnchor="middle">비드메이트가 채우고, 마지막 [보내기]는 직접 누릅니다</text>
    </Svg>
  );
}

/** 수신자 그룹과 템플릿 변수 */
export function RecipientsArt() {
  return (
    <Svg h={160}>
      <rect x={16} y={18} width={130} height={124} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <text x={28} y={36} fontSize={8} fill={C.ink} fontWeight={700}>영업팀 그룹</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={34} cy={56 + i * 20} r={7} fill={i === 0 ? C.priWash : C.sunken} stroke={i === 0 ? C.priLine : C.line} />
          <Bar x={48} y={51 + i * 20} w={50 - i * 4} fill={C.lineStrong} />
          <Bar x={48} y={58 + i * 20} w={70 - i * 6} h={4} />
          <text x={132} y={58 + i * 20} fontSize={6.5} fill={C.muted} textAnchor="end">{i < 2 ? 'TO' : 'CC'}</text>
        </g>
      ))}
      <rect x={160} y={18} width={144} height={124} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <text x={172} y={36} fontSize={8} fill={C.ink} fontWeight={700}>템플릿</text>
      <Bar x={172} y={48} w={80} />
      <rect x={172} y={58} width={64} height={13} rx={4} fill={C.priWash} stroke={C.priLine} />
      <text x={204} y={67.5} fontSize={6.5} fill={C.primary} textAnchor="middle" fontWeight={700}>{'{공고명}'}</text>
      <Bar x={240} y={62} w={50} />
      <Bar x={172} y={80} w={110} />
      <rect x={172} y={90} width={60} height={13} rx={4} fill={C.priWash} stroke={C.priLine} />
      <text x={202} y={99.5} fontSize={6.5} fill={C.primary} textAnchor="middle" fontWeight={700}>{'{입찰마감}'}</text>
      <Bar x={236} y={94} w={40} />
      <Bar x={172} y={112} w={96} />
      <Bar x={172} y={124} w={70} />
    </Svg>
  );
}

/** RFP 비교: 두 문서와 바뀐 줄 */
export function RfpArt() {
  const Doc = ({ x, mark }: { x: number; mark: 'del' | 'ins' }) => (
    <g>
      <rect x={x} y={20} width={128} height={150} rx={6} fill={C.surface} stroke={C.lineStrong} />
      <path d={`M${x + 104} 20 v20 h24`} fill={C.sunken} stroke={C.lineStrong} />
      <Bar x={x + 12} y={34} w={70} h={7} fill={C.lineStrong} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const hit = i === 2 || i === 5;
        return (
          <g key={i}>
            {hit && <rect x={x + 6} y={50 + i * 16} width={116} height={13} rx={3} fill={mark === 'del' ? C.del : C.ins} />}
            <Bar x={x + 12} y={54 + i * 16} w={hit ? 60 : 96 - (i % 3) * 14} fill={hit ? (mark === 'del' ? C.delStrong : C.insStrong) : C.sunken} />
          </g>
        );
      })}
    </g>
  );
  return (
    <Svg>
      <Doc x={16} mark="del" />
      <Doc x={176} mark="ins" />
      <circle cx={160} cy={95} r={13} fill={C.surface} stroke={C.priLine} strokeWidth={1.5} />
      <path d="M153 91 h12 l-3 -3 M167 99 h-12 l3 3" fill="none" stroke={C.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <text x={80} y={186} fontSize={8} fill={C.muted} textAnchor="middle">기준(이전 공고)</text>
      <text x={240} y={186} fontSize={8} fill={C.muted} textAnchor="middle">비교 대상(새 공고)</text>
    </Svg>
  );
}

/** 실적과 결과 알림 */
export function ResultArt() {
  const bars = [38, 62, 46, 84, 70, 100];
  return (
    <Svg h={160}>
      <rect x={16} y={16} width={184} height={128} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <text x={28} y={34} fontSize={8} fill={C.ink} fontWeight={700}>월별 투찰 · 낙찰</text>
      {bars.map((b, i) => (
        <g key={i}>
          <rect x={34 + i * 26} y={130 - b * 0.8} width={14} height={b * 0.8} rx={3} fill={C.lineStrong} />
          <rect x={34 + i * 26} y={130 - b * 0.35} width={14} height={b * 0.35} rx={3} fill={i === 5 ? C.star : C.primary} />
        </g>
      ))}
      {/* 알림 토스트 */}
      <rect x={176} y={50} width={130} height={46} rx={8} fill={C.surface} stroke={C.lineStrong} />
      <Mascot x={182} y={56} size={34} />
      <text x={220} y={70} fontSize={7.5} fill={C.ink} fontWeight={700}>낙찰 알림</text>
      <Bar x={220} y={77} w={74} h={4} />
      <Bar x={220} y={85} w={52} h={4} />
      <g transform="translate(286 26)">
        <path d="M-9 8 a9 9 0 0 1 18 0 v4 l3 4 h-24 l3 -4z" fill={C.star} />
        <circle cx={0} cy={19} r={3} fill={C.star} />
      </g>
    </Svg>
  );
}
