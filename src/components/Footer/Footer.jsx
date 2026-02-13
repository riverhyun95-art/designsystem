/**
 * Footer component – Figma design system
 * Logo + icon links + link columns (Use cases, Explore, Resources).
 * variant: 'default' = logo and iconLinks one row, columns in a row below; 'stacked' = logo above iconLinks (left block), link columns to the right; 'compact' = logo|icons one row, link columns stacked in one vertical column.
 * Uses theme variables only.
 */
export function Footer({
  logo,
  iconLinks = [],
  columns = [],
  variant = 'default',
  className = '',
  ...rest
}) {
  const hasLogoOrIcons = logo != null || iconLinks.length > 0;
  const iconLinksEl =
    iconLinks.length > 0 ? (
      <div className="flex items-center gap-sds-300" role="list">
        {iconLinks.map((link, i) => (
          <a
            key={link.href ?? i}
            href={link.href ?? '#'}
            className="text-icon-default-secondary hover:text-icon-default transition-colors [&>svg]:size-5"
            aria-label={link.label ?? 'Link'}
          >
            {link.icon}
          </a>
        ))}
      </div>
    ) : null;

  const columnBlock = (col) => (
    <div key={col.title ?? col.links?.[0]?.label} className="flex flex-col gap-sds-200 min-w-[120px]">
      <span className="text-body-small font-body-strong text-text-default">
        {col.title}
      </span>
      <nav className="flex flex-col gap-sds-100" aria-label={col.title}>
        {(col.links ?? []).map((link) => (
          <a
            key={link.href ?? link.label}
            href={link.href ?? '#'}
            className="text-body-small font-body-regular text-text-default-secondary hover:text-text-default transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );

  return (
    <footer
      className={[
        'w-full bg-bg-default-default border-t border-border-default',
        'py-sds-600 px-sds-400',
        'font-sans',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="flex flex-col gap-sds-600">
        {variant === 'stacked' && hasLogoOrIcons ? (
          <div className="flex flex-wrap gap-sds-600 items-start">
            <div className="flex flex-col gap-sds-400 shrink-0">
              {logo != null && <div className="flex items-center">{logo}</div>}
              {iconLinksEl}
            </div>
            {columns.length > 0 && (
              <div className="flex flex-wrap gap-sds-600 flex-1 min-w-0">
                {columns.map(columnBlock)}
              </div>
            )}
          </div>
        ) : variant === 'compact' ? (
          <>
            {hasLogoOrIcons && (
              <div className="flex items-center justify-between flex-wrap gap-sds-400">
                {logo != null && <div className="flex items-center">{logo}</div>}
                {iconLinksEl}
              </div>
            )}
            {columns.length > 0 && (
              <div className="flex flex-col gap-sds-600">
                {columns.map(columnBlock)}
              </div>
            )}
          </>
        ) : (
          <>
            {hasLogoOrIcons && (
              <div className="flex items-center justify-between flex-wrap gap-sds-400">
                {logo != null && <div className="flex items-center">{logo}</div>}
                {iconLinksEl}
              </div>
            )}
            {columns.length > 0 && (
              <div className="flex flex-wrap gap-sds-600">
                {columns.map(columnBlock)}
              </div>
            )}
          </>
        )}
      </div>
    </footer>
  );
}

export default Footer;
