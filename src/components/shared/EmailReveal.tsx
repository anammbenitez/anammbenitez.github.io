import { useState } from 'react';

interface Props {
  /** Reversed + base64-encoded address (see content/facts.ts). Never plain text in the HTML. */
  encoded: string;
  labels: { reveal: string; copy: string; copied: string; email: string };
  /** Whole-class overrides per part. A provided string replaces the default; nothing is merged. */
  classes?: Partial<Record<'reveal' | 'revealed' | 'address' | 'copy', string>>;
}

const BUTTON =
  'min-h-11 cursor-pointer rounded-ui border-2 border-fg bg-transparent px-6 font-ui text-base font-bold text-fg hover:bg-fg hover:text-bg';
const DEFAULT_CLASSES = {
  reveal: BUTTON,
  revealed: 'inline-flex flex-wrap items-center gap-3',
  address: 'font-ui text-lg font-bold [overflow-wrap:anywhere]',
  copy: BUTTON,
};

const decode = (encoded: string): string => [...atob(encoded)].reverse().join('');

/**
 * Shows the email only after a deliberate click, so scrapers that read the HTML
 * (or run no JavaScript) never find it. Once revealed it offers mailto + copy.
 */
export default function EmailReveal({ encoded, labels, classes }: Props) {
  const c = { ...DEFAULT_CLASSES, ...classes };
  const [address, setAddress] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  if (!address) {
    return (
      <button type="button" className={c.reveal} onClick={() => setAddress(decode(encoded))}>
        {labels.reveal}
      </button>
    );
  }

  return (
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
  );
}
