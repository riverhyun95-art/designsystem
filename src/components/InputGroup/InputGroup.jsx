/**
 * InputGroup – Figma design system (Input with trailing Button)
 * Label + (input + button) row; uses theme variables.
 */
import { Button } from '../Button';

const inputSizeClasses = {
  medium: 'py-sds-200 px-sds-400 text-body-base',
  small: 'py-sds-100 px-sds-300 text-body-small',
};

export function InputGroup({
  label = 'Label',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  error = false,
  size = 'medium',
  buttonLabel = 'Action',
  buttonVariant = 'subtle',
  onButtonClick,
  className = '',
  id,
  name,
  ...rest
}) {
  const inputId = id ?? `inputgroup-${name ?? 'field'}`;

  const inputClasses = [
    'flex-1 min-w-0 font-sans bg-bg-default-default',
    'border-0 border-r border-sds border-border-default',
    'hover:border-border-default-secondary',
    'focus:outline-none focus:ring-0',
    'disabled:bg-bg-disabled disabled:text-text-disabled-on disabled:border-border-disabled disabled:cursor-not-allowed disabled:placeholder:text-text-disabled-on',
    inputSizeClasses[size],
    error
      ? 'border-border-danger-default placeholder:text-text-danger text-text-danger'
      : 'text-text-default placeholder:text-text-default-tertiary',
  ].filter(Boolean).join(' ');

  const wrapperClasses = [
    'flex rounded-sds-200 border border-sds overflow-hidden',
    error ? 'border-border-danger-default' : 'border-border-default',
  ].join(' ');

  return (
    <div className={`flex flex-col gap-sds-100 min-w-0 ${className}`} {...rest}>
      <label
        htmlFor={inputId}
        className="text-body-small font-body-regular text-text-default"
      >
        {label}
      </label>
      <div className={wrapperClasses}>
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
          className={inputClasses}
        />
        <Button
          label={buttonLabel}
          variant={buttonVariant}
          size={size}
          onClick={onButtonClick}
          disabled={disabled}
          className="rounded-l-none shrink-0 border-l border-border-default"
        />
      </div>
      {error && (
        <span className="text-body-small text-text-danger" role="alert">
          This field has an error.
        </span>
      )}
    </div>
  );
}

export default InputGroup;
