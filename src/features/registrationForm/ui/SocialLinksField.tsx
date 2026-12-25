import { useId } from 'react';
import { useFieldArray } from 'react-hook-form';
import type { Control, FieldErrors, UseFormRegister } from 'react-hook-form';
import { FiPlus } from 'react-icons/fi';
import formStyles from 'shared/ui/form/form.module.css';
import type { RegistrationFormValues } from '../model/schema';
import { SocialLinkField } from './SocialLinkField';
import styles from './SocialLinksField.module.css';

type SocialLinksFieldProps = {
  control: Control<RegistrationFormValues>;
  register: UseFormRegister<RegistrationFormValues>;
  errors: FieldErrors<RegistrationFormValues>;
  onLinksChange: () => void;
};

export const SocialLinksField = ({
  control,
  register,
  errors,
  onLinksChange,
}: SocialLinksFieldProps) => {
  const fieldId = useId();
  const { fields, append, remove } = useFieldArray({ control, name: 'links' });

  return (
    <fieldset className={styles.links}>
      <legend className={styles.legend}>Социальные ссылки</legend>
      <div className={styles.content}>
        <p className={formStyles.hint}>
          Укажите полные адреса профилей, начиная с https://.
        </p>
        <div className={styles.list}>
          {fields.map((field, index) => (
            <SocialLinkField
              key={field.id}
              id={`${fieldId}-link-${field.id}`}
              index={index}
              error={errors.links?.[index]?.url?.message}
              inputProps={{
                ...register(`links.${index}.url`),
                type: 'url',
                autoComplete: 'url',
                inputMode: 'url',
                autoCapitalize: 'none',
                autoCorrect: 'off',
                spellCheck: false,
                placeholder: 'https://...',
              }}
              onRemove={() => {
                onLinksChange();
                remove(index);
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.addButton}
          onClick={() => {
            onLinksChange();
            append({ url: '' });
          }}
        >
          <FiPlus size={18} />
          <span>Добавить ссылку</span>
        </button>
      </div>
    </fieldset>
  );
};
