import { Delete, RotateCcw, X } from 'lucide-react';
import { KB_LETTERS, KB_MARKS } from '../lib/calculator';
import { Translations } from '../lib/i18n';

interface ArabicKeyboardProps {
  t: Translations;
  isMobile?: boolean;
  onInsert: (text: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onClose?: () => void;
}

export function ArabicKeyboard({
  t,
  isMobile = false,
  onInsert,
  onBackspace,
  onClear,
  onClose,
}: ArabicKeyboardProps) {
  return (
    <div
      dir="rtl"
      className={`mt-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${
        isMobile ? 'p-2' : 'p-2.5 sm:p-3'
      }`}
      aria-label={t.btnKeyboard}
    >
      {/* Arabic Letters: 9×4 grid on mobile, 12×3 grid on desktop (36 keys total) */}
      <div
        className={`grid ${
          isMobile ? 'grid-cols-9 gap-1' : 'grid-cols-9 gap-1 sm:grid-cols-12 sm:gap-1.5'
        }`}
      >
        {KB_LETTERS.map((ch) => (
          <button
            key={ch}
            type="button"
            lang="ar"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsert(ch)}
            className={`font-arabic flex items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] leading-none text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] active:scale-[0.97] ${
              isMobile ? 'h-[38px] text-[1.3rem]' : 'h-[38px] text-[1.3rem] sm:h-[42px] sm:text-2xl'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Ḥarakāt & Tanwīn: single 9-column row */}
      <div
        className={`mt-1.5 grid grid-cols-9 border-t border-[var(--border-hairline)] pt-1.5 ${
          isMobile ? 'gap-1' : 'gap-1 sm:mt-2 sm:gap-1.5 sm:pt-2'
        }`}
      >
        {KB_MARKS.map((ch) => (
          <button
            key={ch}
            type="button"
            lang="ar"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsert(ch)}
            title={`U+${ch.charCodeAt(0).toString(16).toUpperCase()}`}
            className={`font-arabic flex items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] leading-none text-[var(--el-mark)] transition-colors hover:border-[var(--accent)] active:scale-[0.97] ${
              isMobile ? 'h-[34px] text-[1.35rem]' : 'h-[36px] text-[1.35rem] sm:h-[40px] sm:text-2xl'
            }`}
          >
            {'ـ' + ch}
          </button>
        ))}
      </div>

      {/* Compact single-row keyboard controls */}
      <div className="mt-1.5 flex items-center gap-1.5 border-t border-[var(--border-hairline)] pt-1.5 sm:mt-2 sm:pt-2" dir="ltr">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(' ')}
          className={`flex-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] ${
            isMobile ? 'h-[36px]' : 'h-[36px] sm:h-[38px]'
          }`}
        >
          {t.spaceKey}
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onBackspace}
          className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium whitespace-nowrap text-[var(--el-fire)] transition-colors hover:border-[var(--el-fire)] sm:px-3 ${
            isMobile ? 'h-[36px]' : 'h-[36px] sm:h-[38px]'
          }`}
        >
          <Delete className="h-3.5 w-3.5" aria-hidden="true" />
          <span className={isMobile ? 'sr-only' : 'hidden sm:inline'}>{t.btnBackspace}</span>
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onClear}
          className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] sm:px-3 ${
            isMobile ? 'h-[36px]' : 'h-[36px] sm:h-[38px]'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className={isMobile ? 'sr-only' : 'hidden sm:inline'}>{t.btnClear}</span>
        </button>
        {onClose && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={onClose}
            aria-label={t.btnCancel}
            className={`inline-flex shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] ${
              isMobile ? 'h-[36px]' : 'h-[36px] sm:h-[38px]'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
