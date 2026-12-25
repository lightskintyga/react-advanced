import { z } from 'zod';

export type SubscriptionWizardState = {
  step: 'email' | 'confirm' | 'success';
  email: string;
  error: string | null;
};

export const initialSubscriptionWizardState: SubscriptionWizardState = {
  step: 'email',
  email: '',
  error: null,
};

const subscriptionEmailSchema = z.email('Некорректный email.');

export const validateSubscriptionEmail = (
  value: string
): { success: true; email: string } | { success: false; error: string } => {
  const email = value.trim();

  if (!email) {
    return { success: false, error: 'Введите email.' };
  }

  const result = subscriptionEmailSchema.safeParse(email);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? 'Некорректный email.',
    };
  }

  return { success: true, email: result.data };
};

export const subscriptionWizardAction = async (
  previousState: SubscriptionWizardState,
  formData: FormData
): Promise<SubscriptionWizardState> => {
  const intent = formData.get('intent');

  if (intent === 'back') {
    return { ...previousState, step: 'email', error: null };
  }

  if (previousState.step === 'email') {
    const rawEmail = formData.get('email');
    const email = typeof rawEmail === 'string' ? rawEmail : '';
    const validation = validateSubscriptionEmail(email);

    if (!validation.success) {
      return {
        step: 'email',
        email: email.trim(),
        error: validation.error,
      };
    }

    return { step: 'confirm', email: validation.email, error: null };
  }

  if (previousState.step === 'confirm') {
    await new Promise((resolve) => {
      setTimeout(resolve, 800);
    });

    return { step: 'success', email: previousState.email, error: null };
  }

  return previousState;
};
