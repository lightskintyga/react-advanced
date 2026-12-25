import { useId } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import formStyles from 'shared/ui/form/form.module.css';
import styles from './SubscriptionWizard.module.css';

type EmailStepProps = {
  email: string;
  error: string | null;
};

export const EmailStep = ({ email, error }: EmailStepProps) => {
  const emailId = useId();
  const errorId = `${emailId}-error`;

  return (
    <>
      <p className={styles.step}>Шаг 1 из 2</p>
      <div className={formStyles.field}>
        <label className={formStyles.label} htmlFor={emailId}>
          Email
          <span className={formStyles.requiredMark} aria-hidden="true">
            *
          </span>
        </label>
        <input
          className={formStyles.input}
          id={emailId}
          name="email"
          type="email"
          defaultValue={email}
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="you@example.com"
          required
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <p className={formStyles.error} id={errorId} role="alert">
            <FiAlertTriangle className={formStyles.errorIcon} size={16} />
            {error}
          </p>
        )}
      </div>
      <button
        className={styles.primaryButton}
        type="submit"
        name="intent"
        value="next"
      >
        Далее
      </button>
    </>
  );
};
