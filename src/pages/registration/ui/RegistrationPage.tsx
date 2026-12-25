import { RegistrationForm } from 'features/registrationForm';
import { SubscriptionWizard } from 'features/subscriptionWizard';
import styles from './RegistrationPage.module.css';

export const RegistrationPage = () => (
  <main className={styles.page}>
    <section className={styles.card} aria-labelledby="registration-title">
      <h1 className={styles.title} id="registration-title">
        Регистрация
      </h1>
      <p className={styles.subtitle}>Создайте аккаунт, чтобы начать работу.</p>
      <RegistrationForm />
    </section>

    <section className={styles.card} aria-labelledby="subscription-title">
      <h2 className={styles.sectionTitle} id="subscription-title">
        Подписка на обновления
      </h2>
      <p className={styles.subtitle}>
        Двухшаговая форма с использованием useActionState.
      </p>
      <SubscriptionWizard />
    </section>
  </main>
);
