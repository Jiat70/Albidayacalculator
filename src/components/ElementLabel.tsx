import { ELEMENT_CSS_VAR, ELEMENT_GLYPH } from '../lib/calculator';
import { ElementKey } from '../lib/i18n';

interface ElementLabelProps {
  element: ElementKey;
  label: string;
  suffix?: string;
}

export function ElementLabel({ element, label, suffix }: ElementLabelProps) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap"
      style={{ color: ELEMENT_CSS_VAR[element] }}
    >
      <span aria-hidden="true" className="text-[11px] leading-none">
        {ELEMENT_GLYPH[element]}
      </span>
      <span>
        {label}
        {suffix ? ` ${suffix}` : ''}
      </span>
    </span>
  );
}
