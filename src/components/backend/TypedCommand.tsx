import { useEffect, useState } from 'react';

interface Props {
  /** Full command, e.g. "whoami". The server renders it complete. */
  command: string;
}

const KEY_DELAY_MS = 85;
const START_DELAY_MS = 350;

/**
 * Types its command once when the view first becomes visible. Server HTML and
 * reduced-motion users get the full static text; the effect only runs when motion is allowed.
 */
export default function TypedCommand({ command }: Props) {
  const [typed, setTyped] = useState(command.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let count = 0;
    let interval: number | undefined;
    setTyped(0);
    setTyping(true);
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= command.length) {
          window.clearInterval(interval);
          setTyping(false);
        }
      }, KEY_DELAY_MS);
    }, START_DELAY_MS);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [command]);

  return (
    <>
      <span className="sr-only">{command}</span>
      <span aria-hidden="true" className="font-bold text-accent">
        {command.slice(0, typed)}
        {typing && <span className="ml-px inline-block h-[1.1em] w-[1ch] bg-fg align-text-bottom" />}
      </span>
    </>
  );
}
