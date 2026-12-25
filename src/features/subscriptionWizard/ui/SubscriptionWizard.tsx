import { useActionState } from 'react';
import { FiCheck } from 'react-icons/fi';
import {
  initialSubscriptionWizardState,
  subscriptionWizardAction,
} from '../model/subscriptionWizardAction';
import { ConfirmStep } from './ConfirmStep';
import { EmailStep } from './EmailStep';
import styles from './SubscriptionWizard.module.css';

export const SubscriptionWizard = () => {
  const [state, formAction, isPending] = useActionState(
    subscriptionWizardAction,
    initialSubscriptionWizardState
  );

  return (
    <form
      className={styles.form}
      action={formAction}
      aria-label="Подписка на обновления"
      aria-busy={isPending}
      noValidate
    >
      {state.step === 'email' && (
        <EmailStep email={state.email} error={state.error} />
      )}
      {state.step === 'confirm' && (
        <ConfirmStep email={state.email} isPending={isPending} />
      )}
      {state.step === 'success' && (
        <p className={styles.step}>Подписка оформлена</p>
      )}

      <div
        className={styles.statusRegion}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {isPending && <p className={styles.pending}>Отправляем данные…</p>}
        {state.step === 'success' && (
          <p className={styles.success}>
            <FiCheck className={styles.successIcon} size={18} />
            <span>Письмо с подтверждением отправлено на {state.email}.</span>
          </p>
        )}
      </div>
    </form>
  );
};
