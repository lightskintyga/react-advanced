import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiCheck } from 'react-icons/fi';
import {
  registrationSchema,
  type RegistrationFormValues,
} from '../model/schema';
import { RegistrationFields } from './RegistrationFields';
import styles from './RegistrationForm.module.css';

export const RegistrationForm = () => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    mode: 'onTouched',
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      links: [{ url: '' }],
    },
  });
  const formId = useId();

  const onSubmit = (values: RegistrationFormValues) => {
    setSuccessMessage(
      `Аккаунт «${values.username}» успешно создан. Социальных ссылок: ${values.links.length}.`
    );
    reset();
  };

  return (
    <form
      className={styles.form}
      aria-labelledby="registration-title"
      noValidate
      onChange={() => {
        if (successMessage) setSuccessMessage(null);
      }}
      onSubmit={handleSubmit(onSubmit)}
    >
      <p className={styles.requiredNote}>
        Поля, отмеченные <span aria-hidden="true">*</span>, обязательны.
      </p>

      <RegistrationFields
        formId={formId}
        control={control}
        register={register}
        errors={errors}
        onLinksChange={() => setSuccessMessage(null)}
      />

      <button className={styles.submit} type="submit" disabled={isSubmitting}>
        Создать аккаунт
      </button>

      <div role="status" aria-live="polite" aria-atomic="true">
        {successMessage && (
          <p className={styles.status}>
            <FiCheck className={styles.statusIcon} size={18} />
            <span>{successMessage}</span>
          </p>
        )}
      </div>
    </form>
  );
};
