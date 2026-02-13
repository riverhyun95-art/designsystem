import { InfoIcon } from '../Icons';

/**
 * TextBlock component – Figma design system
 * Heading + Subheading or Title + Body; optional icon (Figma SVG from Icons).
 *
 * @param {string} title - Heading or title text
 * @param {string} body - Subheading or body text
 * @param {'heading'|'title'} variant - heading = large title+subtitle, title = small title+body
 * @param {boolean|React.ReactNode} icon - true = default info icon, or custom node
 */
export function TextBlock({
  title = '',
  body = '',
  variant = 'title',
  icon = false,
  className = '',
  ...rest
}) {
  const showIcon = Boolean(icon);

  const iconElement =
    showIcon &&
    (icon === true ? (
      <InfoIcon className="shrink-0 text-icon-default-secondary" aria-hidden />
    ) : (
      <span className="shrink-0 [&>svg]:size-5" aria-hidden>
        {icon}
      </span>
    ));

  const isHeading = variant === 'heading';

  const titleClasses = isHeading
    ? 'text-heading font-heading text-text-default'
    : 'text-subheading font-subheading text-text-default';

  const bodyClasses = isHeading
    ? 'text-body-base font-body-regular text-text-default-secondary mt-sds-100'
    : 'text-body-base font-body-regular text-text-default-secondary mt-sds-100';

  const containerClasses = [
    'font-sans',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses} {...rest}>
      <div className="flex items-start gap-sds-200">
        {showIcon && iconElement}
        <div className="min-w-0">
          {title && <div className={titleClasses}>{title}</div>}
          {body && <div className={bodyClasses}>{body}</div>}
        </div>
      </div>
    </div>
  );
}

export default TextBlock;
