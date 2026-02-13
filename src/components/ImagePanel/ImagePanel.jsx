/**
 * ImagePanel – Figma "Panel Image Double" composition
 *
 * Full-width section with tertiary background, displaying images side-by-side.
 * When no `src` is provided for an image, renders a placeholder with
 * `bg-bg-neutral-tertiary` (#E3E3E3) and a generic image icon.
 *
 * Figma specs:
 *   - Background: `bg-bg-default-tertiary`
 *   - Padding: `p-sds-1600` (64px)
 *   - Gap: `gap-sds-1200` (48px)
 *   - Image aspect ratio: 4:3
 *   - Image border radius: `rounded-sds-200` (8px)
 *
 * @param {Array<{src?: string, alt?: string}>} images – Image data (defaults to 2 placeholders)
 */
export function ImagePanel({
  images = [{}, {}],
  className = '',
  ...rest
}) {
  return (
    <section
      className={[
        'w-full bg-bg-default-tertiary',
        'p-sds-1600',
        'flex items-center justify-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <div className="flex flex-wrap gap-sds-1200 w-full max-w-[1200px]">
        {images.map((img, i) => (
          <div
            key={i}
            className="flex-1 min-w-[280px] aspect-[4/3] rounded-sds-200 overflow-hidden"
          >
            {img.src ? (
              <img
                src={img.src}
                alt={img.alt || ''}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-bg-neutral-tertiary flex items-center justify-center">
                {/* Placeholder image icon */}
                <svg
                  className="size-16 text-text-default-tertiary opacity-40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ImagePanel;
