import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Monitor,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Translations } from '../lib/i18n';

interface PWAInstallButtonProps {
  t: Translations;
  compact?: boolean;
}

export function PWAInstallButton({ t, compact = false }: PWAInstallButtonProps) {
  const { isInstalled, isIOS, inIframe, canPromptNative, promptInstall } = usePWAInstall();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (canPromptNative) {
      const accepted = await promptInstall();
      if (accepted) return;
    }
    setModalOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] font-semibold whitespace-nowrap shrink-0 text-[var(--accent-text)] transition-colors hover:bg-[var(--accent)] hover:text-white dark:hover:text-[#0c111d] ${
          compact ? 'px-2.5 py-2 text-xs' : 'px-3 py-2 text-xs'
        }`}
      >
        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{compact ? t.pwaInstallShort : t.pwaInstall}</span>
      </button>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/apple-touch-icon.png"
                  alt=""
                  className="h-11 w-11 rounded-lg border border-[var(--border-hairline)] object-cover"
                />
                <h2
                  id="pwa-install-title"
                  className="font-display text-base font-semibold text-[var(--text-primary)]"
                >
                  {isIOS ? t.pwaModalTitle : t.pwaGenericModalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.pwaGotIt}
                className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mb-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              {inIframe ? t.pwaIframeDesc : t.pwaModalDesc}
            </p>

            {inIframe && (
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setModalOpen(false)}
                className="mb-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-[#0c111d]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.pwaOpenTab}</span>
              </a>
            )}

            {isIOS ? (
              <ol className="mb-5 space-y-2.5 text-xs text-[var(--text-primary)]">
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <Share className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>1. {t.pwaStep1}</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <PlusSquare className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>2. {t.pwaStep2}</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <Download className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>3. {t.pwaStep3}</span>
                </li>
              </ol>
            ) : (
              <ul className="mb-5 space-y-2.5 text-xs text-[var(--text-primary)]">
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <MoreVertical className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{t.pwaGenericStep1}</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <Smartphone className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{t.pwaGenericStep2}</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5">
                  <Monitor className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{t.pwaGenericStep3}</span>
                </li>
              </ul>
            )}

            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className={`w-full rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                inIframe
                  ? 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                  : 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] dark:text-[#0c111d]'
              }`}
            >
              {t.pwaGotIt}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
