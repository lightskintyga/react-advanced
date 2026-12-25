import { FiArrowLeft } from 'react-icons/fi';
import styles from './SubscriptionWizard.module.css';

type ConfirmStepProps = {
  email: string;
  isPending: boolean;
};

export const ConfirmStep = ({ email, isPending }: ConfirmStepProps) => (
  <>
    <p className={styles.step}>Шаг 2 из 2</p>
    <p className={styles.confirmation}>
      Подтвердите подписку на обновления для <strong>{email}</strong>.
    </p>
    <div className={styles.actions}>
      <button
        className={styles.primaryButton}
        type="submit"
        name="intent"
        value="confirm"
        disabled={isPending}
      >
        {isPending ? 'Отправляем…' : 'Подтвердить подписку'}
      </button>
      <button
        className={styles.secondaryButton}
        type="submit"
        name="intent"
        value="back"
        disabled={isPending}
        formNoValidate
      >
        <FiArrowLeft size={18} />
        <span>Назад</span>
      </button>
    </div>
  </>
);
