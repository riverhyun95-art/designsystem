/**
 * Input component – Figma design system
 * Label + text field. Optional: leftAdornment (icon), rightButton ("Action").
 * States: default, hover, focus, disabled, error (red border + red text/placeholder).
 */
import { Button } from '../Button';

export function Input({
  label = 'Label',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  error = false,
  size = 'medium',
  leftAdornment,
  rightButton,
  className = '',
  id,
  name,
  ...rest
}) {
  const inputId = id ?? `input-${name ?? 'field'}`;

  const sizeClasses = {
    medium: 'py-sds-200 px-sds-400 text-body-base rounded-sds-200',
    small: 'py-sds-100 px-sds-300 text-body-small rounded-sds-100',
  };

  const textColorClasses = error
    ? 'placeholder:text-text-danger text-text-danger'
    : 'placeholder:text-text-default-tertiary text-text-default';

  const baseInputClasses = [
    'w-full min-w-0 font-sans bg-bg-default-default',
    'border border-sds transition-colors',
    'hover:border-border-default-secondary',
    'focus:outline-none focus:ring-2 focus:ring-border-default focus:ring-offset-0',
    'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled disabled:cursor-not-allowed disabled:hover:border-border-disabled disabled:placeholder:text-text-disabled-on',
    textColorClasses,
    sizeClasses[size],
  ].join(' ');

  const stateClasses = error
    ? 'border-border-danger-default focus:ring-border-danger-default hover:border-border-danger-secondary'
    : 'border-border-default';

  const inputClasses = [baseInputClasses, stateClasses].filter(Boolean).join(' ');

  const hasAdornments = leftAdornment != null || rightButton != null;

  const wrapperBorderClasses = hasAdornments
    ? `rounded-sds-200 border border-sds overflow-hidden ${error ? 'border-border-danger-default' : 'border-border-default'}`
    : '';

  const inputEl = (
    <input
      id={inputId}
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      aria-label={label}
      aria-invalid={error}
      aria-disabled={disabled}
      className={hasAdornments ? 'border-0 rounded-none focus:ring-0 ' + inputClasses : inputClasses}
      {...rest}
    />
  );

  return (
    <div className={'flex flex-col gap-sds-100' + (className ? ' ' + className : '')}>
      {label != null && label !== '' && (
        <label
          htmlFor={inputId}
          className="text-body-small font-body-regular text-text-default"
        >
          {label}
        </label>
      )}
      {hasAdornments ? (
        <div className={`flex min-w-0 ${wrapperBorderClasses}`}>
          {leftAdornment != null && (
            <div className="flex items-center justify-center shrink-0 bg-bg-default-default border-r border-sds border-border-default pl-sds-300 text-icon-default-secondary [&>svg]:size-5">
              {leftAdornment}
            </div>
          )}
          <div className="flex-1 min-w-0">
            {inputEl}
          </div>
          {rightButton != null && (
            <Button
              type="button"
              label={typeof rightButton === 'object' && rightButton !== null && 'label' in rightButton ? rightButton.label : 'Action'}
              variant="primary"
              size={size}
              disabled={disabled}
              className="rounded-none border-0 border-l border-border-default shrink-0"
            />
          )}
        </div>
      ) : (
        inputEl
      )}
      {error && (
        <span className="text-body-small text-text-danger" role="alert">
          This field has an error.
        </span>
      )}
    </div>
  );
}

export default Input;
