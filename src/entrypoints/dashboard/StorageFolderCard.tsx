import { CircleQuestionMark, FlaskConical, FolderOpen, KeyRound, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { loadRootRecord, saveRootHandle } from '../../engine/file-store/idb-handles';
import { send } from '../../messaging/bus';
import type { FsStatus, SmokeTestResult } from '../../messaging/protocol';
import { Button, Card, FormActions, InlineAlert, StatusBadge } from '../../ui/components';

const PERM_LABEL = { granted: '접근 허용됨', prompt: '재승인 필요', denied: '접근 거부됨' } as const;
const PERM_STATUS = { granted: 'ok', prompt: 'warn', denied: 'error' } as const;

// dashboard는 폴더 선택/재승인만 한다. 파일 쓰기는 offscreen이 전담한다.
export function StorageFolderCard() {
  const [status, setStatus] = useState<FsStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'pick' | 'reauth' | 'smoke' | null>(null);
  const [smoke, setSmoke] = useState<SmokeTestResult | null>(null);
  const [handle, setHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const refresh = useCallback(async () => {
    try {
      setHandle((await loadRootRecord())?.handle ?? null);
      setStatus(await send('fs/status', undefined, { timeoutMs: 30_000 }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const pick = async () => {
    setError(null);
    setBusy('pick');
    try {
      // 선택 창을 문서 폴더에서 연다. 한 번 고른 뒤에는 Chrome이 id별로 마지막 위치를 기억한다.
      const h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'bidmate-root', startIn: 'documents' });
      await saveRootHandle(h);
      await send('fs/root-updated', undefined, { timeoutMs: 30_000 });
      setSmoke(null);
      await refresh();
    } catch (e) {
      if ((e as DOMException).name !== 'AbortError') setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  };

  const reauthorize = async () => {
    if (!handle) return;
    setError(null);
    setBusy('reauth');
    try {
      await handle.requestPermission({ mode: 'readwrite' });
      await send('fs/root-updated', undefined, { timeoutMs: 30_000 });
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  };

  const runSmoke = async () => {
    setError(null);
    setBusy('smoke');
    try {
      setSmoke(await send('fs/smoke-test', undefined, { timeoutMs: 30_000 }));
    } catch (e) {
      setSmoke(null);
      setError(e instanceof Error ? `${(e as { code?: string }).code ?? ''} ${e.message}`.trim() : String(e));
    } finally {
      setBusy(null);
    }
  };

  const perm = status?.permission;

  return (
    <Card
      title="저장 폴더"
      description="공고 파일과 데이터가 저장될 내 컴퓨터의 폴더입니다."
      action={
        <div className="flex items-center gap-2">
          {status?.hasRoot && (
            <Button variant="secondary" icon={<CircleQuestionMark />} onClick={() => setShowGuide(true)}>
              고르는 방법
            </Button>
          )}
          <Button variant="secondary" icon={<FolderOpen />} loading={busy === 'pick'} onClick={pick}>
            폴더 선택
          </Button>
        </div>
      }
    >
      <div className="flex items-center gap-4 rounded-ctl border border-line bg-sunken inset-shadow-sunken px-4 py-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-ctl bg-btn-pri-wash text-btn-pri-ink">
            <FolderOpen className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs text-muted">현재 폴더</div>
            <div className="truncate text-base font-semibold">{status?.hasRoot ? status.rootName : '선택된 폴더 없음'}</div>
          </div>
          {status?.hasRoot && perm ? (
            <StatusBadge status={PERM_STATUS[perm]}>{PERM_LABEL[perm]}</StatusBadge>
          ) : (
            <StatusBadge status="idle">미설정</StatusBadge>
          )}
      </div>

      {/* 폴더가 없을 때는 처음 안내로 바로 보여 주고, 있을 때는 [고르는 방법] 팝업으로 연다 */}
      {status && !status.hasRoot && (
        <InlineAlert tone="info">
          <div className="font-medium">처음 한 번만 폴더를 골라 주세요</div>
          <FolderGuide />
        </InlineAlert>
      )}

      <FormActions>
        <Button
          variant="secondary"
          icon={<FlaskConical />}
          loading={busy === 'smoke'}
          disabled={!status?.hasRoot}
          onClick={runSmoke}
        >
          저장 테스트
        </Button>
        {perm === 'prompt' && handle && (
          <Button icon={<KeyRound />} loading={busy === 'reauth'} onClick={reauthorize}>
            접근 재승인
          </Button>
        )}
      </FormActions>

      {smoke && (
        <InlineAlert tone={smoke.ok ? 'ok' : 'error'}>
          <div className="font-medium">{smoke.ok ? '저장 테스트 통과' : '저장 테스트 실패'}</div>
          <div className="mt-1 text-xs">
            쓰기 {smoke.steps.write ? 'OK' : '실패'}, 읽기 {smoke.steps.read ? 'OK' : '실패'}, 삭제 {smoke.steps.delete ? 'OK' : '실패'}
          </div>
          {smoke.error && <div className="mt-1 wrap-anywhere text-xs">{smoke.error}</div>}
        </InlineAlert>
      )}
      {error && <InlineAlert tone="error">{error}</InlineAlert>}

      <GuideDialog open={showGuide} onClose={() => setShowGuide(false)} />
    </Card>
  );
}

const GUIDE_STEPS: ReactNode[] = [
  <>오른쪽 위 <b>폴더 선택</b>을 누르면 <b>문서</b> 폴더에서 선택 창이 열립니다.</>,
  <>선택 창 왼쪽 아래 <b>새 폴더</b>를 눌러 <b>비드메이트</b> 폴더를 만듭니다.</>,
  <>만든 <b>비드메이트</b> 폴더를 고른 채로 <b>선택</b>을 누르고, 이어서 뜨는 접근 허용 창에서 허용합니다.</>,
];
const GUIDE_NOTE = '바탕화면, 다운로드 폴더 전체, iCloud나 NAS 동기화 폴더는 피해 주세요. 폴더를 바꾸면 기존 폴더의 파일은 옮겨지지 않습니다.';

/** 저장 폴더 고르는 순서. 폴더가 없을 때 카드 안에 바로 보인다. */
function FolderGuide() {
  return (
    <>
      <ol className="mt-1 list-decimal space-y-0.5 pl-5">
        {GUIDE_STEPS.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
      <div className="mt-1 text-xs">{GUIDE_NOTE}</div>
    </>
  );
}

/** 폴더를 이미 고른 뒤 [고르는 방법]으로 여는 팝업. 바깥을 누르거나 Esc로 닫는다 */
function GuideDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="folder-guide-title" className="w-full max-w-md overflow-hidden rounded-card border border-line bg-surface shadow-overlay">
        <div className="flex items-start gap-3 px-6 pt-6">
          <span className="grid size-10 shrink-0 place-items-center rounded-ctl bg-btn-pri-wash text-btn-pri-ink">
            <FolderOpen className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="folder-guide-title" className="text-lg font-semibold text-ink">저장 폴더 고르는 방법</h2>
            <p className="mt-0.5 text-sm text-muted">처음 한 번만 하면 됩니다.</p>
          </div>
          <button type="button" aria-label="닫기" onClick={onClose} className="-mt-1 -mr-2 grid size-8 place-items-center rounded-ctl text-muted hover:bg-sunken hover:text-ink">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <ol className="space-y-3 px-6 pt-5">
          {GUIDE_STEPS.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-ink">{i + 1}</span>
              <div className="min-w-0 pt-0.5">{s}</div>
            </li>
          ))}
        </ol>
        <div className="mx-6 mt-5 rounded-ctl bg-warn-wash px-4 py-3 text-xs leading-relaxed text-ink">{GUIDE_NOTE}</div>
        <div className="mt-5 flex justify-end border-t border-line px-6 py-4">
          <Button ref={closeRef} variant="secondary" onClick={onClose}>확인</Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
