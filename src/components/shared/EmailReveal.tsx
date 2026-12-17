import { useEffect, useRef, useState } from 'react';

interface Props {
  /** Reversed + base64-encoded address (see content/facts.ts). Never plain text in the HTML. */
  encoded: string;
  labels: { reveal: string; copy: string; copied: string; email: string };
  /** Whole-class overrides per part. A provided string replaces the default; nothing is merged. */
  classes?: Partial<Record<'reveal' | 'revealed' | 'address' | 'copy', string>>;
}

const BUTTON =
  'min-h-11 cursor-pointer border border-ink bg-transparent px-5 font-text text-base font-semibold text-ink hover:bg-ink hover:text-paper';
const DEFAULT_CLASSES = {
  reveal: BUTTON,
  revealed: 'inline-flex flex-wrap items-center gap-3',
  address: 'font-text text-lg font-semibold [overflow-wrap:anywhere]',
  copy: BUTTON,
};

type Labels = Props['labels'];

const isLabels = (value: unknown): value is Labels =>
  typeof value === 'object' &&
  value !== null &&
  ['reveal', 'copy', 'copied', 'email'].every((key) => typeof (value as Record<string, unknown>)[key] === 'string');

/** Labels from the nearest `[data-email-labels]` wrapper (kept current by the language swap). */
const readLabels = (from: Element | null): Labels | null => {
  const raw = from?.closest('[data-email-labels]')?.getAttribute('data-email-labels');
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isLabels(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const decode = (encoded: string): string => [...atob(encoded)].reverse().join('');

/**
 * Shows the email only after a deliberate click, so scrapers that read the HTML
 * (or run no JavaScript) never find it. Once revealed it offers mailto + copy.
 */
export default function EmailReveal({ encoded, labels: initialLabels, classes }: Props) {
  const c = { ...DEFAULT_CLASSES, ...classes };
  const [address, setAddress] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [labels, setLabels] = useState<Labels>(initialLabels);
  const anchor = useRef<HTMLSpanElement>(null);

  // Follow the page language: read on mount and after each in-place language swap.
  useEffect(() => {
    const sync = () => setLabels(readLabels(anchor.current) ?? initialLabels);
    sync();
    window.addEventListener('portfolio:langchange', sync);
    return () => window.removeEventListener('portfolio:langchange', sync);
  }, [initialLabels]);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable; the address is visible and selectable anyway.
    }
  };

  // Layout-neutral marker used to find the wrapper that carries the current labels.
  const marker = <span ref={anchor} hidden />;

  if (!address) {
    return (
      <>
        {marker}
        <button type="button" className={c.reveal} onClick={() => setAddress(decode(encoded))}>
          {labels.reveal}
        </button>
      </>
    );
  }

  return (
    <>
      {marker}
      <span className={c.revealed}>
        <a className={c.address} href={`mailto:${address}`}>
          {address}
        </a>
        <button type="button" className={c.copy} onClick={copy}>
          {copied ? labels.copied : labels.copy}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? labels.copied : ''}
        </span>
      </span>
    </>
  );
}
