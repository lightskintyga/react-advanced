import { z } from 'zod';

export const registrationSchema = z
  .object({
    username: z.string().trim().min(1, 'Введите имя пользователя.'),
    email: z
      .string()
      .trim()
      .min(1, 'Введите email.')
      .refine(
        (value) => value.includes('@'),
        'Email должен содержать символ @.'
      ),
    password: z
      .string()
      .min(1, 'Введите пароль.')
      .refine(
        (value) => value.length >= 6,
        'Пароль должен содержать минимум 6 символов.'
      ),
    confirmPassword: z.string().min(1, 'Подтвердите пароль.'),
    links: z.array(
      z.object({
        url: z.url('Некорректный URL'),
      })
    ),
  })
  .superRefine((data, ctx) => {
    if (
      data.password &&
      data.confirmPassword &&
      data.password !== data.confirmPassword
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Пароли не совпадают.',
      });
    }
  });

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
