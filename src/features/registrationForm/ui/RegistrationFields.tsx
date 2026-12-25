import type { Control, FieldErrors, UseFormRegister } from 'react-hook-form';
import type { RegistrationFormValues } from '../model/schema';
import { PasswordField } from './PasswordField';
import { SocialLinksField } from './SocialLinksField';
import { TextField } from './TextField';

type RegistrationFieldsProps = {
  formId: string;
  control: Control<RegistrationFormValues>;
  register: UseFormRegister<RegistrationFormValues>;
  errors: FieldErrors<RegistrationFormValues>;
  onLinksChange: () => void;
};

export const RegistrationFields = ({
  formId,
  control,
  register,
  errors,
  onLinksChange,
}: RegistrationFieldsProps) => (
  <>
    <TextField
      id={`${formId}-username`}
      label="Имя пользователя"
      error={errors.username?.message}
      inputProps={{
        ...register('username'),
        name: 'username',
        type: 'text',
        autoComplete: 'username',
        autoCapitalize: 'none',
        autoCorrect: 'off',
        spellCheck: false,
        enterKeyHint: 'next',
      }}
    />
    <TextField
      id={`${formId}-email`}
      label="Email"
      error={errors.email?.message}
      inputProps={{
        ...register('email'),
        name: 'email',
        type: 'email',
        autoComplete: 'email',
        autoCapitalize: 'none',
        autoCorrect: 'off',
        spellCheck: false,
        enterKeyHint: 'next',
      }}
    />
    <PasswordField
      id={`${formId}-password`}
      label="Пароль"
      hint="Минимум 6 символов."
      error={errors.password?.message}
      inputProps={{
        ...register('password'),
        name: 'password',
        autoComplete: 'new-password',
        enterKeyHint: 'next',
        minLength: 6,
      }}
    />
    <PasswordField
      id={`${formId}-confirm-password`}
      label="Подтверждение пароля"
      error={errors.confirmPassword?.message}
      inputProps={{
        ...register('confirmPassword', { deps: ['password'] }),
        name: 'confirmPassword',
        autoComplete: 'new-password',
        enterKeyHint: 'done',
      }}
    />
    <SocialLinksField
      control={control}
      register={register}
      errors={errors}
      onLinksChange={onLinksChange}
    />
  </>
);
