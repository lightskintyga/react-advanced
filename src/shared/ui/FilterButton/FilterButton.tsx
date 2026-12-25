import type { ReactNode } from 'react';
import styles from './FilterButton.module.css';

interface FilterButtonProps {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}

export const FilterButton = ({
  active,
  children,
  onClick,
}: FilterButtonProps) => (
  <button
    type="button"
    className={active ? `${styles.button} ${styles.active}` : styles.button}
    aria-pressed={active}
    onClick={onClick}
  >
    {children}
  </button>
);
