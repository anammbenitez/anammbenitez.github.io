import { useSyncExternalStore, type MouseEvent } from 'react';
import { getMode, MODES, setMode, subscribeMode } from '@/lib/mode';
import type { Mode } from '@/content/types';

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
    <div className="group relative inline-grid grid-cols-2 rounded-ui border-2 border-fg bg-bg p-[3px] font-ui text-sm font-bold" role="group" aria-label={labels.group} data-active={mode}>
      <span className="absolute inset-y-[3px] start-[3px] w-[calc(50%-3px)] rounded-[calc(var(--radius-ui)-2px)] bg-fg transition-transform duration-[450ms] ease-out group-data-[active=backend]:translate-x-full motion-reduce:transition-none" aria-hidden="true" />
      {MODES.map((value) => (
        <button
          key={value}
          type="button"
          className="relative min-h-10 min-w-[5.75rem] cursor-pointer rounded-[inherit] border-0 bg-transparent px-4 text-fg transition-colors duration-300 ease-out aria-pressed:text-bg motion-reduce:transition-none"
          aria-pressed={mode === value}
          onClick={choose(value)}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
