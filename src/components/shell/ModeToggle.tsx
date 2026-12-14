import { useSyncExternalStore, type MouseEvent } from 'react';
import { getMode, MODES, setMode, subscribeMode } from '@/lib/mode';
import type { Mode } from '@/content/types';
import styles from './ModeToggle.module.css';

interface Props {
  labels: { group: string; frontend: string; backend: string };
}

/** Server snapshot matches the HTML default; the client corrects it right after hydration. */
const getServerMode = (): Mode => 'frontend';

export default function ModeToggle({ labels }: Props) {
  const mode = useSyncExternalStore(subscribeMode, getMode, getServerMode);

  const choose = (next: Mode) => (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setMode(next, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <div className={styles.toggle} role="group" aria-label={labels.group} data-active={mode}>
      <span className={styles.thumb} aria-hidden="true" />
      {MODES.map((value) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          aria-pressed={mode === value}
          onClick={choose(value)}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
