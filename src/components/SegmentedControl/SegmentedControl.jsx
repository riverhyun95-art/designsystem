/**
 * SegmentedControl – Figma design system (two or more options, one selected)
 * Horizontal row of attached buttons; selected = primary, others = subtle.
 *
 * @param {{ value: string, label: string }[]} options - Options to show
 * @param {string} value - Currently selected value
 * @param {function} onChange - (value: string) => void
 * @param {boolean} disabled - Disabled state
 */
export function SegmentedControl({
  options = [],
  value,
  onChange,
  disabled = false,
  className = '',
  ...rest
}) {
  if (options.length === 0) return null;

  return (
    <div
      role="group"
      aria-label="Segmented control"
      className={'inline-flex rounded-sds-200 border border-sds border-border-default overflow-hidden bg-bg-default-default ' + (className || '')}
      {...rest}
    >
      {options.map((opt, i) => {
        const isSelected = value === opt.value;
        const isFirst = i === 0;
        const isLast = i === options.length - 1;
        return (
          <button
            key={opt.value}
            type="button"
            disabled={disabled}
            role="radio"
            aria-checked={isSelected}
            aria-label={opt.label}
            onClick={() => !disabled && onChange?.(opt.value)}
            className={
              'inline-flex items-center justify-center py-sds-200 px-sds-400 text-body-base font-body-regular font-sans transition-colors border-r border-border-default last:border-r-0 ' +
              (isSelected
                ? 'bg-bg-brand-default text-text-brand-on border-transparent'
                : 'bg-bg-default-default text-text-default hover:bg-bg-default-default-hover') +
              (disabled ? ' cursor-not-allowed opacity-60' : ' cursor-pointer') +
              (!isFirst ? '' : '') +
              (!isLast ? '' : '')
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedControl;
