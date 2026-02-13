import { InfoIcon } from '../Icons';

/**
 * CardGridIcon – Figma design system
 * A responsive card grid with icon, title and body text.
 *
 * @param {'desktop'|'mobile'} platform - Layout variant
 * @param {string} heading - Section heading
 * @param {string} subheading - Section subheading
 * @param {Array<{icon?, title: string, body: string}>} cards - Card data
 */
export function CardGridIcon({
  platform = 'desktop',
  heading = 'Heading',
  subheading = 'Subheading',
  cards = [],
  className = '',
  ...rest
}) {
  const isMobile = platform === 'mobile';

  return (
    <div
      className={[
        'bg-bg-default-default flex flex-col items-start',
        isMobile ? 'p-sds-600 gap-sds-1200' : 'p-sds-1600 gap-sds-1200',
        isMobile ? 'w-[375px]' : 'w-full max-w-[1200px]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {/* Section heading */}
      <div className="flex flex-col gap-sds-200 items-start w-full">
        <h2 className="font-heading text-heading font-heading tracking-[-0.48px] text-text-default w-full">
          {heading}
        </h2>
        {subheading && (
          <p className="font-subheading text-subheading font-subheading text-text-default-secondary w-full leading-[1.2]">
            {subheading}
          </p>
        )}
      </div>

      {/* Cards grid */}
      <div
        className={[
          'flex flex-wrap items-center w-full',
          isMobile ? 'gap-sds-600' : 'gap-sds-1600',
        ].join(' ')}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            className="flex flex-wrap gap-sds-600 items-start min-w-[240px] flex-1"
          >
            {/* Icon */}
            <span className="shrink-0 size-8 text-icon-default">
              {card.icon || <InfoIcon className="size-8" />}
            </span>

            {/* Body */}
            <div className="flex flex-col gap-sds-400 items-start flex-1 min-w-[160px]">
              <div className="flex flex-col gap-sds-200 items-start w-full">
                <h3 className="font-heading text-heading font-heading tracking-[-0.48px] text-text-default w-full">
                  {card.title}
                </h3>
                <p className="font-body text-body-base font-body-regular text-text-default-secondary w-full leading-[1.4]">
                  {card.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardGridIcon;
