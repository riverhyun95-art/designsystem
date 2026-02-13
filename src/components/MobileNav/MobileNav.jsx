/**
 * MobileNav component – Figma design system
 * Light panel: white bg, dark text. Header: logo + hamburger + close (X). Vertical links with active state (light gray bg). Bottom: Sign in / Register.
 */
import { HamburgerIcon, CloseIcon } from '../Icons';

export function MobileNav({
  open = false,
  onClose,
  logo,
  sections = [],
  actions,
  activeLinkLabel,
  activeLinkHref,
  className = '',
  ...rest
}) {
  if (!open) return null;

  const isActive = (link) =>
    activeLinkLabel != null && link.label === activeLinkLabel ||
    activeLinkHref != null && (link.href === activeLinkHref || link.href === activeLinkHref?.replace(/^#/, '#'));

  return (
    <>
      <div
        className="fixed inset-0 bg-bg-utilities-overlay z-40"
        aria-hidden
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={[
          'fixed top-0 left-0 bottom-0 w-full max-w-sm',
          'bg-bg-default-default border-r border-border-default',
          'py-sds-400 px-sds-400 flex flex-col gap-sds-400',
          'font-sans z-50 overflow-y-auto',
          className,
        ].filter(Boolean).join(' ')}
        {...rest}
      >
        <div className="flex items-center justify-between shrink-0 gap-sds-200">
          <div className="flex items-center gap-sds-300 shrink-0">
            {logo != null && <div className="flex items-center text-text-default">{logo}</div>}
            <span className="text-text-default [&>svg]:size-5" aria-hidden>
              <HamburgerIcon className="size-5" />
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-sds-200 text-text-default hover:text-text-default-secondary transition-colors rounded-sds-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-default shrink-0"
            aria-label="Close menu"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-sds-100 flex-1">
          {sections.map((section) => (
            <div key={section.title ?? section.links?.[0]?.label}>
              {section.title != null && section.title !== '' && (
                <span className="text-body-small font-body-strong text-text-default-secondary uppercase tracking-wide block mb-sds-200">
                  {section.title}
                </span>
              )}
              <ul className="flex flex-col gap-sds-100 list-none p-0 m-0">
                {(section.links ?? []).map((link) => {
                  const active = isActive(link);
                  return (
                    <li key={link.href ?? link.label}>
                      <a
                        href={link.href ?? '#'}
                        className={`text-body-base font-body-regular block py-sds-200 px-sds-200 rounded-sds-100 transition-colors ${
                          active
                            ? 'bg-bg-default-secondary text-text-default'
                            : 'text-text-default hover:bg-bg-default-secondary hover:text-text-default-secondary'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        {actions != null && (
          <div className="flex items-center gap-sds-200 shrink-0 pt-sds-400 border-t border-border-default">
            {actions}
          </div>
        )}
      </div>
    </>
  );
}

export default MobileNav;
