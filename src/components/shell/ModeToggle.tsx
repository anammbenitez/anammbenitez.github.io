import { useSyncExternalStore } from 'react';
import { getMode, MODES, setMode, subscribeMode } from '@/lib/mode';
import type { Mode } from '@/content/types';

interface Props {
  labels: { group: string; frontend: string; backend: string };
}

/** Server snapshot matches the HTML default; the client corrects it right after hydration. */
const getServerMode = (): Mode => 'frontend';

export default function ModeToggle({ labels }: Props) {
  const mode = useSyncExternalStore(subscribeMode, getMode, getServerMode);

  return (
    <div className="inline-flex border border-muted font-ui text-sm font-semibold" role="group" aria-label={labels.group}>
      {MODES.map((value) => (
        <button
          key={value}
          type="button"
          className="min-h-11 min-w-[4.75rem] cursor-pointer border-0 bg-transparent px-3 sm:min-w-[6rem] sm:px-4 text-fg hover:bg-raised aria-pressed:bg-fg aria-pressed:text-bg"
          aria-pressed={mode === value}
          onClick={() => setMode(value)}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
