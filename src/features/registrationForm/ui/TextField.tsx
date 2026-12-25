import type { ComponentPropsWithRef } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import formStyles from 'shared/ui/form/form.module.css';

type TextFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  inputProps: ComponentPropsWithRef<'input'>;
};

export const TextField = ({
  id,
  label,
  error,
  hint,
  inputProps,
}: TextFieldProps) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const describedBy =
    [hintId, error ? errorId : undefined].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor={id}>
        {label}
        <span className={formStyles.requiredMark} aria-hidden="true">
          *
        </span>
      </label>
      {hint && (
        <span className={formStyles.hint} id={hintId}>
          {hint}
        </span>
      )}
      <input
        {...inputProps}
        id={id}
        className={formStyles.input}
        required
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
      />
      {error && (
        <p className={formStyles.error} id={errorId}>
          <FiAlertTriangle className={formStyles.errorIcon} size={16} />
          {error}
        </p>
      )}
    </div>
  );
};
