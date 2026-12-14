import { useState } from 'react';
import styles from './EmailReveal.module.css';

interface Props {
  /** Reversed + base64-encoded address (see content/facts.ts). Never plain text in the HTML. */
  encoded: string;
  labels: { reveal: string; copy: string; copied: string; email: string };
  className?: string;
}

const decode = (encoded: string): string => [...atob(encoded)].reverse().join('');

/**
 * Shows the email only after a deliberate click, so scrapers that read the HTML
 * (or run no JavaScript) never find it. Once revealed it offers mailto + copy.
 */
export default function EmailReveal({ encoded, labels, className = '' }: Props) {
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
      <button type="button" className={`${styles.reveal} ${className}`} onClick={() => setAddress(decode(encoded))}>
        {labels.reveal}
      </button>
    );
  }

  return (
    <span className={`${styles.revealed} ${className}`}>
      <a className={styles.address} href={`mailto:${address}`}>
        {address}
      </a>
      <button type="button" className={styles.copy} onClick={copy}>
        {copied ? labels.copied : labels.copy}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? labels.copied : ''}
      </span>
    </span>
  );
}
