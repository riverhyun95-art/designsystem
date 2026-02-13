/**
 * Hero section – Figma design system
 *
 * Figma "Hero Image" composition: full-width, centre-aligned title + subtitle + children.
 * Background image is optional (transparent/white when omitted).
 *
 * Typography tokens:
 *   - title: text-title-hero / font-title-hero  (72px, bold, tracking -0.03em, line-height 1.2)
 *   - subtitle: text-subtitle / font-subtitle    (32px, regular, line-height 1.2)
 *
 * @param {string}  title           – Main heading
 * @param {string}  subtitle        – Sub-heading
 * @param {string}  backgroundImage – Optional background image URL
 * @param {React.ReactNode} children – Action area (e.g. ButtonGroup)
 */
export function Hero({
  title = '',
  subtitle = '',
  backgroundImage,
  children,
  className = '',
  ...rest
}) {
  return (
    <section
      className={[
        'w-full flex flex-col items-center justify-center text-center',
        'py-sds-1600 px-sds-800 gap-sds-600',
        'bg-bg-default-default',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
      {...rest}
    >
      {/* Text content */}
      <div className="flex flex-col items-center gap-sds-400 max-w-[960px]">
        {title && (
          <h1 className="font-title-hero text-title-hero font-title-hero text-text-default leading-[1.2] tracking-[-0.03em]">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="font-subtitle text-subtitle font-subtitle text-text-default-secondary leading-[1.2]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Actions (ButtonGroup etc.) */}
      {children && <div className="flex items-center justify-center">{children}</div>}
    </section>
  );
}

export default Hero;
