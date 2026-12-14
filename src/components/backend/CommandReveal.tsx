import DecryptedText from '@/components/reactbits/DecryptedText';

interface Props {
  program: string;
  args: string;
}

// Same-width glyphs only: JetBrains Mono is fixed-width, so nothing reflows while scrambling.
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789/-_.<>=+*#';

const shared = {
  animateOn: 'view',
  sequential: true,
  speed: 30,
  characters: GLYPHS
} as const;

/**
 * Decrypts a section's shell command into place once, when it scrolls into view.
 * Server HTML and reduced-motion users get the final text (see DecryptedText).
 */
export default function CommandReveal({ program, args }: Props) {
  return (
    <>
      <DecryptedText {...shared} text={program} parentClassName="font-bold text-accent" />
      {args && (
        <>
          {' '}
          <DecryptedText {...shared} text={args} parentClassName="text-fg" />
        </>
      )}
    </>
  );
}
