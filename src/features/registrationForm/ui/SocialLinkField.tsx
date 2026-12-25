import type { ComponentPropsWithRef } from 'react';
import { FiAlertTriangle, FiTrash2 } from 'react-icons/fi';
import formStyles from 'shared/ui/form/form.module.css';
import styles from './SocialLinksField.module.css';

type SocialLinkFieldProps = {
  id: string;
  index: number;
  error?: string;
  inputProps: ComponentPropsWithRef<'input'>;
  onRemove: () => void;
};

export const SocialLinkField = ({
  id,
  index,
  error,
  inputProps,
  onRemove,
}: SocialLinkFieldProps) => {
  const errorId = `${id}-error`;

  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor={id}>
        Ссылка {index + 1}
        <span className={formStyles.requiredMark} aria-hidden="true">
          *
        </span>
      </label>
      <div className={styles.control}>
        <input
          {...inputProps}
          id={id}
          className={formStyles.input}
          required
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
        <button
          type="button"
          className={styles.removeButton}
          aria-label={`Удалить ссылку ${index + 1}`}
          onClick={onRemove}
        >
          <FiTrash2 size={18} />
          <span>Удалить</span>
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
