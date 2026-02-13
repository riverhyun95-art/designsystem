/**
 * Toggle component – Figma design system (On/Off switch)
 * Uses theme variables from theme.css via Tailwind.
 *
 * @param {boolean} checked - Checked (on) state
 * @param {function} onChange - Change handler
 * @param {string} label - Accessible label (e.g. "On" / "Off" or descriptive)
 * @param {boolean} disabled - Disabled state
 */
export function Toggle({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = '',
  ...rest
}) {
  return (
    <label
      className={`inline-flex items-center gap-sds-200 cursor-pointer ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${className}`}
      {...rest}
    >
      <span
        className={`relative inline-block w-10 h-6 shrink-0 rounded-full border border-sds transition-colors focus-within:ring-2 focus-within:ring-border-default focus-within:ring-offset-0 ${
          checked
            ? 'bg-bg-brand-default border-border-brand'
            : 'bg-bg-default-tertiary border-border-default'
        } ${disabled ? 'opacity-70' : ''}`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="sr-only"
          aria-label={label ?? (checked ? 'On' : 'Off')}
          aria-disabled={disabled}
        />
        <span
          className={`absolute top-sds-100 left-sds-100 w-5 h-5 rounded-full bg-bg-default-default border border-border-default transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
          aria-hidden
        />
      </span>
      {label != null && (
        <span className="text-body-small font-body-regular text-text-default">
          {label}
        </span>
      )}
    </label>
  );
}

export default Toggle;
