import { StarIcon } from '../Icons';

/**
 * Button component – Figma design system
 *
 * Covers three Figma components in one:
 *   - **Button** (text ± icons): variant primary / neutral / subtle
 *   - **Button Danger** (text ± icons): variant danger / danger-subtle
 *   - **Icon Button** (icon-only, circular): iconPosition="only"
 *
 * All colour, spacing, radius and border tokens are mapped 1-to-1
 * from the Figma variables exported in theme.css / tailwind.config.js.
 *
 * @param {string}  label         – Button text (also used as aria-label for icon-only)
 * @param {boolean|ReactNode} icon – true → default StarIcon, or pass custom node
 * @param {ReactNode} iconStart   – Left icon (takes precedence over `icon` with position left)
 * @param {ReactNode} iconEnd     – Right icon (takes precedence over `icon` with position right)
 * @param {'left'|'right'|'only'} iconPosition – Position when using `icon` prop
 * @param {boolean} disabled
 * @param {'primary'|'neutral'|'subtle'|'danger'|'danger-subtle'} variant
 * @param {'medium'|'small'} size
 */
export function Button({
  label = 'Button',
  icon = false,
  iconStart: iconStartProp = null,
  iconEnd: iconEndProp = null,
  iconPosition = 'left',
  disabled = false,
  variant = 'primary',
  size = 'medium',
  className = '',
  children,
  ...rest
}) {
  const displayLabel = label ?? children ?? 'Button';

  /* ── Resolve icons ─────────────────────────────────────── */
  const hasLegacyIcon = Boolean(icon);
  const isIconOnly = hasLegacyIcon && iconPosition === 'only';

  // Icon sizes: 16px (size-4) for text buttons, 20px (size-5) for icon-only
  const iconSizeCls = isIconOnly ? 'size-5' : 'size-4';

  const makeIconEl = (node) => {
    if (!node) return null;
    if (node === true) return <StarIcon className={`shrink-0 ${iconSizeCls}`} aria-hidden />;
    return <span className={`shrink-0 [&>svg]:${iconSizeCls}`} aria-hidden>{node}</span>;
  };

  // Determine effective start/end icons
  let startIcon = iconStartProp ? makeIconEl(iconStartProp) : null;
  let endIcon = iconEndProp ? makeIconEl(iconEndProp) : null;

  if (hasLegacyIcon && !isIconOnly) {
    if (!startIcon && iconPosition === 'left') startIcon = makeIconEl(icon);
    if (!endIcon && iconPosition === 'right') endIcon = makeIconEl(icon);
  }

  const iconOnlyEl = isIconOnly ? makeIconEl(icon) : null;

  /* ── Variant classes ───────────────────────────────────── */

  // For icon-only Neutral, Figma uses different bg/border than text-button Neutral
  const isIconOnlyNeutral = isIconOnly && variant === 'neutral';

  const variantClasses = {
    primary: [
      'bg-bg-brand-default text-text-brand-on border-sds border-border-brand',
      'hover:bg-bg-brand-hover hover:border-border-brand',
      'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
    ].join(' '),

    neutral: isIconOnly
      ? [
          // Icon Button Neutral: bg-default-secondary + border-default-default
          'bg-bg-default-secondary text-text-default border-sds border-border-default',
          'hover:bg-bg-default-secondary-hover hover:border-border-default',
          'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
        ].join(' ')
      : [
          // Text Button Neutral: bg-neutral-tertiary + border-neutral-secondary
          'bg-bg-neutral-tertiary text-text-default border-sds border-border-neutral-secondary',
          'hover:bg-bg-neutral-tertiary-hover hover:border-border-neutral-secondary',
          'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
        ].join(' '),

    subtle: isIconOnly
      ? [
          // Icon Button Subtle: no bg, no border
          'bg-transparent text-text-default border-sds border-transparent',
          'hover:bg-bg-default-default-hover hover:border-transparent',
          'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
        ].join(' ')
      : [
          // Text Button Subtle: no bg, no border → hover adds border only
          'bg-transparent text-text-neutral border-sds border-transparent',
          'hover:bg-transparent hover:border-border-default hover:text-text-default',
          'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
        ].join(' '),

    danger: [
      'bg-bg-danger-default text-text-danger-on border-sds border-border-danger-secondary',
      'hover:bg-bg-danger-hover hover:border-border-danger',
      'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled',
    ].join(' '),

    'danger-subtle': [
      'bg-transparent text-text-danger border-sds border-transparent',
      'hover:bg-bg-danger-tertiary-hover hover:border-border-danger hover:text-text-danger',
      'disabled:bg-bg-disabled disabled:text-text-disabled disabled:border-border-disabled',
    ].join(' '),
  };

  /* ── Size classes ──────────────────────────────────────── */
  const sizeClasses = isIconOnly
    ? { medium: 'p-sds-300 rounded-sds-full', small: 'p-sds-200 rounded-sds-full' }
    : {
        medium: 'p-sds-300 gap-sds-200 text-body-base font-body-regular leading-none rounded-sds-200',
        small: 'p-sds-200 gap-sds-200 text-body-base font-body-regular leading-none rounded-sds-200',
      };

  /* ── Assemble ──────────────────────────────────────────── */
  const cls = [
    'inline-flex items-center justify-center font-sans transition-colors cursor-pointer overflow-clip',
    'disabled:cursor-not-allowed disabled:hover:bg-bg-disabled disabled:hover:border-border-disabled',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand',
    variantClasses[variant] ?? variantClasses.primary,
    sizeClasses[size] ?? sizeClasses.medium,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={isIconOnly ? displayLabel : undefined}
      aria-disabled={disabled}
      className={cls}
      {...rest}
    >
      {startIcon}
      {!isIconOnly && <span>{displayLabel}</span>}
      {endIcon}
      {iconOnlyEl}
    </button>
  );
}

export default Button;
