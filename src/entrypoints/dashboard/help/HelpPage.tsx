import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  ArrowRight, Bell, BookOpen, Check, ChevronDown, GitCompareArrows, Lightbulb, ListChecks, Mail,
  MousePointerClick, Settings as SettingsIcon, Sparkles, Trophy, Users, type LucideIcon,
} from 'lucide-react';
import { Mascot } from '../../../ui/mascot';
import {
  CollectArt, FolderArt, KeyArt, MailFlowArt, MailServiceArt, NoticeDetailArt, RecipientsArt, ResultArt, ReviewArt, RfpArt,
} from './illustrations';

/**
 * 사용 설명서. 일반 사용자 대상, 크롬 웹스토어 빌드 기준(평가점수 기능은 설명하지 않는다).
 * 화면 문구를 바꾸면 여기 [버튼 이름]도 함께 맞춘다.
 */

/** 섹션별 색. 테마 토큰만 쓰므로 다크 모드에서도 맞는다(Tailwind가 읽도록 클래스는 글자 그대로 둔다) */
const TONES = {
  blue: { chip: 'bg-btn-pri-wash text-btn-pri-ink', dot: 'bg-primary', text: 'text-primary', wash: 'bg-btn-pri-wash', ring: 'border-btn-pri-line' },
  green: { chip: 'bg-ok-wash text-ok', dot: 'bg-ok', text: 'text-ok', wash: 'bg-ok-wash', ring: 'border-ok-line' },
  violet: { chip: 'bg-ai-wash text-ai-ink', dot: 'bg-ai-ink', text: 'text-ai-ink', wash: 'bg-ai-wash', ring: 'border-ai-line' },
  amber: { chip: 'bg-warn-wash text-warn', dot: 'bg-warn', text: 'text-warn', wash: 'bg-warn-wash', ring: 'border-warn/25' },
  gold: { chip: 'bg-star-wash text-star', dot: 'bg-star', text: 'text-star', wash: 'bg-star-wash', ring: 'border-star/30' },
} as const;
type Tone = keyof typeof TONES;
const ToneCtx = createContext<Tone>('blue');
const useTone = () => TONES[useContext(ToneCtx)];

const LIFT = 'shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_28px_-14px_rgb(0_0_0/0.18)]';

/** 본문 안의 버튼·메뉴 이름 */
const K = ({ children }: { children: ReactNode }) => (
  <span className="mx-0.5 inline-block rounded-[5px] border border-b-2 border-line-strong bg-surface px-1.5 py-px text-[0.8125rem] leading-snug font-semibold whitespace-nowrap text-ink">
    {children}
  </span>
);

/** 메뉴 경로. 설정 › 저장 폴더 */
const Path = ({ items }: { items: string[] }) => (
  <span className="font-semibold text-ink">{items.join(' › ')}</span>
);

const SECTIONS: Array<{ id: string; label: string; Icon: LucideIcon }> = [
  { id: 'start', label: '처음 시작하기', Icon: BookOpen },
  { id: 'collect', label: '공고 수집', Icon: MousePointerClick },
  { id: 'notices', label: '공고 살펴보기', Icon: ListChecks },
  { id: 'review', label: '검토와 AI', Icon: Sparkles },
  { id: 'mail', label: '메일 보내기', Icon: Mail },
  { id: 'recipients', label: '수신자와 템플릿', Icon: Users },
  { id: 'rfp', label: 'RFP 비교', Icon: GitCompareArrows },
  { id: 'results', label: '팔로우·알림·실적', Icon: Trophy },
  { id: 'settings', label: '설정 한눈에', Icon: SettingsIcon },
  { id: 'faq', label: '자주 묻는 질문', Icon: Lightbulb },
];

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 목차 링크. 해시 라우터와 겹치지 않게 href 대신 스크롤로 이동한다 */
function jump(id: string) {
  document.getElementById(`help-${id}`)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
}

/** 화면 위쪽에 걸친 섹션을 목차에 표시한다 */
function useActiveSection(): string {
  const [active, setActive] = useState('start');
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(`help-${s.id}`)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.slice('help-'.length));
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}

function Section({ id, tone, eyebrow, title, lead, art, flip = false, children, more }: {
  id: string; tone: Tone; eyebrow: string; title: string; lead: ReactNode; art?: ReactNode; flip?: boolean; children: ReactNode; more?: ReactNode;
}) {
  const t = TONES[tone];
  const Icon = SECTIONS.find((s) => s.id === id)?.Icon ?? BookOpen;
  const cols = flip ? 'lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]';
  return (
    <ToneCtx.Provider value={tone}>
      <section id={`help-${id}`} className={`scroll-mt-8 overflow-hidden rounded-[14px] border border-line bg-surface ${LIFT}`}>
        <header className="flex items-start gap-4 px-8 pt-7">
          <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${t.chip}`}>
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <div className={`text-xs font-bold tracking-[0.08em] ${t.text}`}>{eyebrow}</div>
            <h2 className="mt-0.5 text-[1.375rem] leading-tight font-bold tracking-tight text-ink">{title}</h2>
            <p className="mt-1.5 text-base text-muted">{lead}</p>
          </div>
        </header>
        <div className={`gap-8 px-8 pt-6 ${more ? 'pb-6' : 'pb-8'} ${art ? `grid items-center ${cols}` : ''}`}>
          <div className="min-w-0 space-y-5 text-base leading-relaxed text-ink">{children}</div>
          {art && (
            <figure className={`relative overflow-hidden rounded-xl border p-3 ${t.wash} ${t.ring} ${flip ? 'lg:order-first' : ''}`}>
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-surface)_1px,transparent_1.4px)] [background-size:14px_14px] opacity-60" />
              <div className="relative">{art}</div>
            </figure>
          )}
        </div>
        {more && <div className="space-y-5 border-t border-dashed border-line px-8 pt-6 pb-8 text-base leading-relaxed text-ink">{more}</div>}
      </section>
    </ToneCtx.Provider>
  );
}

/** 번호 매긴 단계. 번호를 세로선으로 잇는다 */
function Steps({ items }: { items: ReactNode[] }) {
  const t = useTone();
  return (
    <ol>
      {items.map((it, i) => (
        <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
          {i < items.length - 1 && <span aria-hidden className="absolute top-8 bottom-1 left-[13px] w-0.5 rounded-full bg-line" />}
          <span className={`relative grid size-7 shrink-0 place-items-center rounded-full text-[0.8125rem] font-bold text-surface ${t.dot}`}>{i + 1}</span>
          <div className="min-w-0 pt-0.5">{it}</div>
        </li>
      ))}
    </ol>
  );
}

/** 기능 목록. 색 체크 + 굵은 제목 + 설명 */
function Points({ items }: { items: Array<[ReactNode, ReactNode]> }) {
  const t = useTone();
  return (
    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
      {items.map(([title, desc], i) => (
        <div key={i} className="flex gap-3">
          <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg ${t.chip}`}>
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          <div className="min-w-0">
            <dt className="font-semibold text-ink">{title}</dt>
            <dd className="mt-0.5 text-sm leading-relaxed text-muted">{desc}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-info-wash px-4 py-3.5 text-sm leading-relaxed">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-warn">
        <Lightbulb className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 pt-1 text-ink"><b className="mr-1">팁</b>{children}</div>
    </div>
  );
}

const FLOW: Array<{ label: string; Icon: LucideIcon }> = [
  { label: '공고 수집', Icon: MousePointerClick },
  { label: '검토·정리', Icon: Sparkles },
  { label: '메일 알림', Icon: Mail },
];

function Hero() {
  return (
    <div className={`relative overflow-hidden rounded-[18px] border border-btn-pri-line bg-[linear-gradient(135deg,var(--color-btn-pri-wash)_0%,var(--color-surface)_55%,var(--color-ai-wash)_100%)] ${LIFT}`}>
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-ai-ink/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(var(--color-btn-pri-line)_1px,transparent_1.4px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent)] opacity-70" />

      <div className="relative flex items-center gap-10 px-12 py-11">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-btn-pri-line bg-surface/80 px-3 py-1 text-xs font-bold text-btn-pri-ink backdrop-blur">
            <BookOpen className="size-3.5" aria-hidden />
            비드메이트 사용 설명서
          </div>
          <h1 className="mt-5 text-[2rem] leading-[1.25] font-extrabold tracking-tight text-ink">
            공고 모으기부터 메일 보내기까지,
            <br />
            <span className="bg-[linear-gradient(90deg,var(--color-primary),var(--color-ai-ink))] bg-clip-text text-transparent">비드메이트가 함께합니다</span>
          </h1>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted">
            나라장터 공고를 수집해 첨부파일까지 정리하고, 중요한 항목을 확인한 뒤 담당자에게 메일로 알리는 과정을 도와줍니다.
          </p>

          <ol className="mt-6 flex flex-wrap items-center gap-2">
            {FLOW.map(({ label, Icon }, i) => (
              <li key={label} className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 py-1.5 pr-3.5 pl-1.5 text-sm font-semibold text-ink">
                  <span className="grid size-6 place-items-center rounded-full bg-btn-pri-wash text-btn-pri-ink"><Icon className="size-3.5" aria-hidden /></span>
                  {label}
                </span>
                {i < FLOW.length - 1 && <ArrowRight className="size-4 text-faint" aria-hidden />}
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap gap-2">
            <button type="button" onClick={() => jump('start')} className="inline-flex items-center gap-1.5 rounded-btn bg-primary px-4.5 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover motion-reduce:transition-none">
              처음 시작하기
              <ArrowRight className="size-4" aria-hidden />
            </button>
            <button type="button" onClick={() => jump('faq')} className="rounded-btn border border-line-strong bg-surface px-4.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sunken motion-reduce:transition-none">
              자주 묻는 질문
            </button>
          </div>
        </div>

        <div className="relative hidden shrink-0 pt-10 md:block">
          <div className="absolute -top-1 right-24 w-max rounded-2xl rounded-br-sm border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_6px_20px_-8px_rgb(0_0_0/0.2)]">
            안녕하세요! 같이 시작해 볼까요?
          </div>
          <div aria-hidden className="absolute inset-x-8 bottom-2 h-6 rounded-[50%] bg-ink/15 blur-md" />
          <Mascot mood="guide" size={200} />
        </div>
      </div>
    </div>
  );
}

const START: Array<{ title: string; body: ReactNode; Art: () => ReactNode; tone: Tone }> = [
  { title: '저장 폴더 고르기', tone: 'blue', Art: FolderArt, body: <><Path items={['설정', '저장 폴더']} />에서 공고와 첨부파일을 모아 둘 PC 폴더를 고르고 접근을 허용합니다.</> },
  { title: '서비스키 넣기', tone: 'amber', Art: KeyArt, body: <><Path items={['설정', '나라장터 OpenAPI']} />에 공공데이터포털에서 받은 서비스키를 붙여 넣고 저장합니다.</> },
  { title: '메일 서비스 선택', tone: 'green', Art: MailServiceArt, body: <><Path items={['설정', '메일 서비스']} />에서 네이버웍스나 Gmail을 고르고 접근을 허용합니다.</> },
  { title: '첫 공고 수집', tone: 'violet', Art: () => <CollectArt />, body: <>나라장터 공고 상세 화면 오른쪽 아래 비드메이트를 눌러 <K>공고 수집</K>을 누릅니다.</> },
];

function StartGrid() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {START.map(({ title, body, Art, tone }, i) => {
        const t = TONES[tone];
        return (
          <li key={title} className={`group flex flex-col overflow-hidden rounded-[14px] border border-line bg-surface transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${LIFT}`}>
            <div className="relative border-b border-line">
              <Art />
              <span className={`absolute -bottom-4 left-4 grid size-8 place-items-center rounded-full text-sm font-extrabold text-surface ring-4 ring-surface ${t.dot}`}>{i + 1}</span>
            </div>
            <div className="flex-1 px-4 pt-6 pb-5">
              <h3 className="font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const FAQ: Array<[string, ReactNode]> = [
  ['수집하다가 일부 파일이 실패했어요.', <>수집 완료 카드의 <K>실패 파일 재시도</K>를 누르거나, 공고 상세 화면 위쪽 <K>다시 수집</K>을 누르세요. 어떤 파일이 빠졌는지는 <K>첨부파일</K> 탭에서 볼 수 있습니다.</>],
  ['왼쪽 아래 저장 폴더가 "재승인 필요"로 바뀌었어요.', <>브라우저를 다시 열면 폴더 접근 허락이 풀릴 수 있습니다. 왼쪽 아래 <b>저장 폴더</b>를 눌러 설정 화면으로 간 뒤 다시 허용하면 됩니다. 저장해 둔 공고는 그대로 남아 있습니다.</>],
  ['나라장터 화면에 "새로고침 필요"가 보여요.', <>비드메이트가 업데이트되면 이미 열려 있던 페이지와 연결이 끊깁니다. 그 페이지를 새로고침하면 다시 동작합니다.</>],
  ['AI 키가 없어도 AI 기능을 쓸 수 있나요?', <>네. <Path items={['설정', 'AI로 다시 찾기']} />에서 <b>프롬프트 복사·붙여넣기</b> 방식을 고르면, 비드메이트가 질문을 복사해 주고 사용자가 평소 쓰는 AI 대화 사이트에 붙여 넣어 답을 가져옵니다. 여러 공고 일괄 실행, 여러 AI 비교, 공고에 질문하기는 API 키가 있어야 합니다.</>],
  ['메일이 저절로 발송되나요?', <>아니요. 비드메이트는 메일 작성 창을 열어 내용을 채우기만 하고, <K>보내기</K>는 사용자가 직접 누릅니다. 보낸 뒤에는 발송 기록이 남습니다.</>],
  ['제 정보는 어디에 저장되나요?', <>공고, 첨부파일, 메일 기록은 직접 고른 PC 저장 폴더에, 설정과 키는 이 브라우저에만 저장됩니다. 비드메이트는 별도 서버를 운영하지 않습니다.</>],
  ['공고를 지우면 되돌릴 수 있나요?', <>공고 삭제는 되돌릴 수 없습니다. 다시 필요하면 나라장터에서 그 공고를 다시 수집하세요.</>],
];

const SETTINGS: Array<[string, string, boolean]> = [
  ['저장 폴더', '공고와 첨부파일, 메일 기록을 저장할 PC 폴더', true],
  ['메일 서비스', '메일 작성에 쓸 서비스와 트래커봇 메일을 받는 서비스', true],
  ['나라장터 OpenAPI', '공공데이터포털 서비스키', true],
  ['파일 이름 태그', '저장 파일 이름 앞에 붙일 보안등급 같은 문구', false],
  ['자동 메일 작성', '수집 후 메일 준비 화면으로 바로 이동, 검수 기준과 기본 수신 그룹', false],
  ['AI로 다시 찾기', 'AI 사용 방식(API 호출, 복사·붙여넣기)과 API 키', false],
  ['우리 회사 · 실적 목록', '자격 판정에 쓸 회사 정보와 수행 실적(엑셀 가져오기 가능)', false],
  ['알림', '개찰 순위, 최종 결과, 마감 하루 전 알림', false],
  ['화면 테마', '시스템 설정, 라이트, 다크', false],
];

function Toc() {
  const active = useActiveSection();
  return (
    <nav aria-label="설명서 목차" className="hidden lg:block">
      <div className="sticky top-8">
        <div className="px-3 pb-2 text-xs font-bold tracking-[0.08em] text-faint">목차</div>
        <div className="relative space-y-0.5 border-l border-line pl-2">
          {SECTIONS.map(({ id, label, Icon }) => {
            const on = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jump(id)}
                aria-current={on ? 'location' : undefined}
                className={`relative flex w-full items-center gap-2.5 rounded-ctl px-3 py-2 text-left text-sm transition-colors motion-reduce:transition-none ${
                  on ? 'bg-btn-pri-wash font-semibold text-btn-pri-ink' : 'font-medium text-muted hover:bg-sunken hover:text-ink'
                }`}
              >
                {on && <span aria-hidden className="absolute top-1.5 bottom-1.5 -left-[9px] w-0.5 rounded-full bg-primary" />}
                <Icon className="size-4 shrink-0" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export function HelpPage() {
  return (
    <div className="space-y-8">
      <Hero />

      <div className="grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <Toc />

        <div className="min-w-0 space-y-8">
          <section id="help-start" className="scroll-mt-8 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold tracking-[0.08em] text-primary">STEP 0</div>
                <h2 className="mt-0.5 text-[1.375rem] leading-tight font-bold tracking-tight text-ink">처음 시작하기</h2>
                <p className="mt-1.5 text-base text-muted">설치하고 한 번만 하면 되는 준비입니다. 5분이면 끝납니다.</p>
              </div>
            </div>
            <StartGrid />
            <div className="flex items-center gap-3 rounded-xl border border-ok-line bg-ok-wash px-4 py-3 text-sm text-ink">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ok text-surface"><Check className="size-3.5" strokeWidth={3} aria-hidden /></span>
              <span>왼쪽 메뉴 맨 아래 <b>저장 폴더</b>가 <b className="text-ok">연결됨</b>으로 보이면 준비가 끝난 것입니다.</span>
            </div>
          </section>

          <Section id="collect" tone="blue" eyebrow="STEP 1" title="공고 수집" lead="나라장터에서 보던 공고를 버튼 하나로 가져옵니다." art={<CollectArt big />}
            more={
              <Points
                items={[
                  ['툴바 아이콘으로', <>브라우저 오른쪽 위 비드메이트 아이콘을 눌러 <K>이 공고 수집</K>을 눌러도 됩니다.</>],
                  ['트래커봇 메일에서', <>메일함에서 트래커봇 메일을 열면 공고마다 <K>공고 수집</K> 버튼이 붙습니다.</>],
                  ['사이드 패널', <>수집한 공고를 다시 열면 상태 칩을 눌러 오른쪽 사이드 패널에서 요약을 봅니다.</>],
                  ['저장 경로 복사', <>완료 카드의 <K>경로 복사</K>로 첨부파일이 저장된 폴더 위치를 복사합니다.</>],
                ]}
              />
            }
          >
            <Steps
              items={[
                <>나라장터에서 입찰공고나 사전규격 <b>상세 화면</b>을 엽니다.</>,
                <>오른쪽 아래 비드메이트가 <b>"이 공고 수집할까요?"</b> 하고 묻습니다. 눌러서 펼친 뒤 <K>공고 수집</K>을 누르세요.</>,
                <>공고 정보와 첨부파일이 저장 폴더에 정리되고, 진행 상황이 카드로 보입니다.</>,
                <>끝나면 카드에서 <K>상세</K>로 공고를 보거나 <K>메일 작성</K>으로 바로 메일을 준비합니다.</>,
              ]}
            />
          </Section>

          <Section id="notices" tone="green" flip eyebrow="STEP 2" title="공고 살펴보기" lead="수집한 공고는 대시보드의 홈과 공고 메뉴에 모입니다." art={<NoticeDetailArt />}
            more={
              <>
                <Points
                  items={[
                    ['개요', '일정과 D-day, 투찰가 시뮬레이터, 예상 정량 점수, 참가 자격(실적) 판정, 계약 진행 상황'],
                    ['첨부파일', '저장된 파일과 실패하거나 건너뛴 파일을 나눠 보여 줍니다'],
                    ['수집과 메일 이력', '수집부터 메일 작성, 발송까지 단계별 기록과 같은 공고의 다른 차수'],
                    ['공고정보 검토', '입찰 방식, 평가 기준 같은 핵심 항목이 제대로 뽑혔는지 확인합니다'],
                  ]}
                />
                <Tip>
                  공고 상세 위쪽 <K>이 공고에서 검색</K>으로 공고문과 첨부 문서 전체를 한 번에 검색할 수 있습니다. 따옴표로 묶으면 그 문구 그대로 찾습니다.
                </Tip>
              </>
            }
          >
            <p>
              <b>홈</b>에서는 전체 공고 수, 최근 7일 수집, 메일 작성 대기, 입찰마감 임박 건수와 함께 14일 안의 <b>마감 일정</b>을 한눈에 봅니다.
            </p>
            <p>
              <b>공고</b> 메뉴에서는 <K>즐겨찾기</K> <K>확인 필요</K> <K>마감 임박</K> <K>팔로우</K> 같은 탭과 검색으로 원하는 공고를 찾습니다.
            </p>
          </Section>

          <Section id="review" tone="violet" eyebrow="STEP 3" title="공고정보 검토와 AI" lead="자동으로 뽑은 값이 애매하면 표시해 주고, AI가 다시 찾아 제안합니다." art={<ReviewArt />}
            more={
              <>
                <Points
                  items={[
                    ['API 호출 방식', 'AI 서비스 API 키를 넣어 두면 버튼 한 번으로 바로 결과를 받습니다. 여러 공고 일괄 보완과 여러 AI 비교도 됩니다.'],
                    ['복사·붙여넣기 방식', '키가 없어도 됩니다. 질문을 복사해 AI 사이트에 붙여 넣고, 답을 다시 붙여 넣어 반영합니다.'],
                  ]}
                />
                <Tip>
                  API 키가 있으면 공고 상세에서 <K>질문하기</K>로 "보증금 비율이 얼마야?" 같은 질문을 할 수 있습니다. 답에는 근거가 된 공고 문장이 함께 나옵니다.
                </Tip>
              </>
            }
          >
            <Steps
              items={[
                <>공고 상세의 <K>공고정보 검토</K> 탭을 엽니다. 확인이 필요한 항목은 노란색으로 표시됩니다.</>,
                <>값이 맞으면 <K>이 값이 맞음</K>, 고쳐야 하면 직접 입력하고 <K>저장</K>을 누릅니다.</>,
                <>찾기 어려운 항목은 <K>AI로 찾기</K>를 누르세요. AI 제안은 <K>이 값 적용</K>을 눌러야 반영됩니다.</>,
              ]}
            />
          </Section>

          <Section id="mail" tone="amber" flip eyebrow="STEP 4" title="메일 보내기" lead="공고 내용을 템플릿에 채워 담당자에게 보낼 메일을 만듭니다." art={<MailFlowArt />}
            more={
              <Points
                items={[
                  ['네이버웍스', '첨부파일까지 자동으로 넣어 줍니다.'],
                  ['Gmail', '받는 사람, 참조, 제목, 본문(서식 없음)을 채웁니다. 첨부와 서식은 직접 넣어 주세요.'],
                  ['메일 관리', <><K>작성 중인 메일</K>에서 이어 쓰고, <K>발송 이력</K>에서 보낸 메일을 기간별로 봅니다.</>],
                  ['자동 메일 작성', <><Path items={['설정', '자동 메일 작성']} />을 켜면 수집이 끝나자마자 메일 준비 화면이 열립니다.</>],
                ]}
              />
            }
          >
            <Steps
              items={[
                <>공고 상세에서 <K>메일 작성 준비</K>를 누릅니다(수집 완료 카드의 <K>메일 작성</K>도 같습니다).</>,
                <>받을 <b>수신 그룹</b>과 템플릿을 확인하고, <K>내용 편집</K>에서 문구를 다듬은 뒤 <K>미리보기</K>로 확인합니다.</>,
                <>작성 창을 열면 비드메이트가 받는 사람, 참조, 제목, 본문을 채웁니다. 확인하고 <K>보내기</K>만 누르세요.</>,
              ]}
            />
          </Section>

          <Section id="recipients" tone="blue" eyebrow="준비" title="수신자와 템플릿" lead="누구에게, 어떤 문장으로 보낼지 미리 정해 두면 메일 작성이 한 번에 끝납니다." art={<RecipientsArt />}
            more={
              <Points
                items={[
                  ['수신자 등록', <><b>수신자</b> 메뉴에서 <K>새 수신자 추가</K>로 이름과 메일 주소를 등록합니다. 네이버웍스 주소록에서 한꺼번에 불러올 수도 있습니다.</>],
                  ['그룹 만들기', <>자주 함께 보내는 사람을 그룹으로 묶고 TO·CC를 정합니다. <K>메일 기본으로</K>를 누르면 메일 작성 때 먼저 선택됩니다.</>],
                  ['템플릿 만들기', <><b>템플릿</b> 메뉴에서 입찰공고용과 사전규격용 템플릿을 따로 만듭니다. 제목, 인사말, 섹션, 맺음말로 나뉩니다.</>],
                  ['변수 넣기', <>입력칸에 <K>{'{'}</K>를 치거나 <K>변수 목록</K>을 누르면 공고명, 마감일 같은 값이 목록으로 나옵니다. 메일을 만들 때 실제 공고 값으로 바뀝니다.</>],
                ]}
              />
            }
          >
            <p>메일을 처음 쓰기 전에 받을 사람과 기본 문구를 한 번 정해 두세요. 이후에는 공고마다 그룹만 고르면 됩니다.</p>
          </Section>

          <Section id="rfp" tone="green" flip eyebrow="분석" title="RFP 비교" lead="재공고나 다음 차수 공고에서 무엇이 바뀌었는지 요구사항 단위로 비교합니다." art={<RfpArt />}
            more={
              <Tip>
                키보드로 빠르게 검토할 수 있습니다. <K>↑</K><K>↓</K> 이동, <K>Space</K> 확인 표시, <K>N</K> 다음 미확인 항목.
              </Tip>
            }
          >
            <Steps
              items={[
                <><b>RFP 비교</b> 메뉴에서 기준(이전 공고)과 비교 대상(새 공고) 문서를 고릅니다. 공고 상세의 더보기 메뉴에서 <K>변경점 비교</K>로 바로 시작할 수도 있습니다.</>,
                <><K>변경점 비교하기</K>를 누르면 요구사항끼리 짝을 지어 추가·삭제·변경된 내용을 색으로 보여 줍니다.</>,
                <><K>수치 바뀐 것만</K> <K>미확인만</K> 필터로 중요한 변경을 먼저 봅니다.</>,
              ]}
            />
          </Section>

          <Section id="results" tone="gold" eyebrow="사후 관리" title="팔로우·알림·실적" lead="입찰한 공고의 결과를 놓치지 않고, 우리 회사 성과를 모아 봅니다." art={<ResultArt />}
            more={
              <Points
                items={[
                  [<span className="inline-flex items-center gap-1.5"><Bell className="size-4" aria-hidden />팔로우</span>, <>공고의 팔로우 버튼에서 <K>개찰 결과만</K> <K>낙찰까지</K> <K>재공고까지</K> 중 범위를 고르면 결과를 계속 확인합니다.</>],
                  ['알림', <>팔로우한 공고의 개찰 순위, 최종 결과(낙찰·탈락·유찰), 입찰마감 하루 전을 알려 줍니다. <Path items={['설정', '알림']} />에서 켜고 끕니다.</>],
                  ['실적', <><b>실적</b> 메뉴에서 연도별 투찰·낙찰 건수와 금액, 순위 분포, 발주기관별 결과를 봅니다.</>],
                  ['참가 자격 판정', <><Path items={['설정', '실적 목록']} />에 수행 실적을 등록해 두면 공고마다 참가 자격 충족 여부를 참고로 보여 줍니다.</>],
                ]}
              />
            }
          >
            <p>입찰한 공고를 <b>팔로우</b>해 두면 비드메이트가 나라장터 결과를 주기적으로 확인합니다. 결과가 나오면 알림으로 알려 주고, 모인 결과는 <b>실적</b> 메뉴에서 통계로 봅니다.</p>
          </Section>

          <Section id="settings" tone="blue" eyebrow="참고" title="설정 한눈에" lead="왼쪽 메뉴의 설정에서 바꿀 수 있는 항목입니다. 필수 세 가지만 하면 바로 쓸 수 있습니다.">
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {SETTINGS.map(([name, desc, required]) => (
                <li key={name} className={`rounded-xl border px-4 py-3.5 ${required ? 'border-btn-pri-line bg-btn-pri-wash/50' : 'border-line bg-canvas'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink">{name}</span>
                    {required && <span className="rounded-full bg-primary px-2 py-0.5 text-[0.6875rem] font-bold text-primary-ink">필수</span>}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p>
                </li>
              ))}
            </ul>
          </Section>

          <section id="help-faq" className={`scroll-mt-8 rounded-[14px] border border-line bg-surface px-8 py-7 ${LIFT}`}>
            <div className="flex items-center gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-btn-pri-wash">
                <Mascot variant="face" mood="idle" size={44} />
              </div>
              <div>
                <h2 className="text-[1.375rem] leading-tight font-bold tracking-tight text-ink">자주 묻는 질문</h2>
                <p className="mt-1 text-sm text-muted">막히는 곳이 있으면 여기부터 보세요.</p>
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group rounded-xl border border-line bg-canvas transition-colors open:border-btn-pri-line open:bg-surface motion-reduce:transition-none">
                  <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-btn-pri-wash text-xs font-extrabold text-btn-pri-ink">Q</span>
                    <span className="flex-1">{q}</span>
                    <ChevronDown className="size-4 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
                  </summary>
                  <div className="px-5 pb-5 pl-14 text-sm leading-relaxed text-muted">{a}</div>
                </details>
              ))}
            </div>
          </section>

          {/* 마무리 안내 */}
          <div className={`relative overflow-hidden rounded-[18px] border border-btn-pri-line bg-[linear-gradient(120deg,var(--color-btn-pri-wash),var(--color-ai-wash))] ${LIFT}`}>
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-btn-pri-line)_1px,transparent_1.4px)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,transparent,black)] opacity-60" />
            <div className="relative flex items-center gap-6 px-8 py-7">
              <Mascot mood="happy" size={96} hops={2} className="hidden shrink-0 sm:block" />
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold tracking-tight text-ink">준비가 끝났다면, 첫 공고를 수집해 보세요</h2>
                <p className="mt-1 text-sm text-muted">필수 설정 세 가지를 마치고 나라장터 공고 상세 화면을 열면 비드메이트가 기다리고 있습니다.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a href="#/settings" className="inline-flex items-center gap-1.5 rounded-btn bg-primary px-4 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover motion-reduce:transition-none">
                  설정 열기
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a href="#/notices" className="rounded-btn border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sunken motion-reduce:transition-none">
                  공고 목록
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
