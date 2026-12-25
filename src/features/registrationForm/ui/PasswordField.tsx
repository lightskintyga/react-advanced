import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { FiAlertTriangle, FiEye, FiEyeOff } from 'react-icons/fi';
import formStyles from 'shared/ui/form/form.module.css';

type PasswordFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  inputProps: ComponentPropsWithRef<'input'>;
};

export const PasswordField = ({
  id,
  label,
  error,
  hint,
  inputProps,
}: PasswordFieldProps) => {
  const [visible, setVisible] = useState(false);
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
      <div className={formStyles.passwordControl}>
        <input
          {...inputProps}
          id={id}
          type={visible ? 'text' : 'password'}
          className={formStyles.input}
          required
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className={formStyles.toggle}
          aria-pressed={visible}
          aria-controls={id}
          aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          <span>{visible ? 'Скрыть' : 'Показать'}</span>
        </button>
      </div>
      {error && (
        <p className={formStyles.error} id={errorId}>
          <FiAlertTriangle className={formStyles.errorIcon} size={16} />
          {error}
        </p>
      )}
    </div>
  );
};
