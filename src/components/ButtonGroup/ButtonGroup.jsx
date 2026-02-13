/**
 * ButtonGroup – Figma design system
 * Layout component for arranging two or more buttons with alignment control.
 *
 * @param {'justify'|'start'|'end'|'center'|'stack'} align - Alignment variant
 * @param {React.ReactNode} children - Button elements
 */
export function ButtonGroup({ align = 'justify', children, className = '', ...rest }) {
  const alignClasses = {
    justify: 'flex flex-row items-center gap-sds-400 [&>*]:flex-1 [&>*]:min-w-0',
    start: 'flex flex-row items-center gap-sds-400 justify-start',
    end: 'flex flex-row items-center gap-sds-400 justify-end',
    center: 'flex flex-row items-center gap-sds-400 justify-center',
    stack: 'flex flex-col items-start gap-sds-400 [&>*]:w-full',
  };

  return (
    <div
      className={[alignClasses[align] || alignClasses.justify, className].filter(Boolean).join(' ')}
      role="group"
      {...rest}
    >
      {children}
    </div>
  );
}

export default ButtonGroup;
