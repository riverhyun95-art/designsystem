/**
 * Header (NavBar) component – Figma design system
 * Logo + horizontal nav links + right-side actions (e.g. Sign in, Register).
 * Uses theme variables; actions typically use Button component.
 */
export function Header({
  logo,
  navItems = [],
  actions,
  className = '',
  ...rest
}) {
  return (
    <header
      className={[
        'flex items-center justify-between gap-sds-400 w-full',
        'bg-bg-default-default border-b border-border-default',
        'py-sds-200 px-sds-400',
        'font-sans',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="flex items-center gap-sds-600 shrink-0">
        {logo != null && <div className="flex items-center">{logo}</div>}
        <nav className="hidden sm:flex items-center gap-sds-400" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href ?? item.label}
              href={item.href ?? '#'}
              className="text-body-base font-body-regular text-text-default-secondary hover:text-text-default transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-sds-200 shrink-0">
        {actions != null ? actions : null}
      </div>
    </header>
  );
}

export default Header;
