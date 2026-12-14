import SplitText from '@/components/reactbits/SplitText';
import styles from './HeroTitle.module.css';

interface Props {
  /** The two lines of the name, e.g. ["Ana María", "Marrero Benítez"]. */
  lines: [string, string];
}

/**
 * The page's one authored motion moment: the name rises in, letter by letter.
 * The SSR markup already contains the full text, so it stays readable without JS.
 */
export default function HeroTitle({ lines }: Props) {
  return (
    <h1 className={styles.title}>
      <SplitText
        tag="span"
        text={lines[0]}
        className={styles.first}
        trigger="load"
        effect="rise"
        textAlign="left"
        delay={35}
        duration={1}
        mask
      />
      <SplitText
        tag="span"
        text={lines[1]}
        className={styles.second}
        trigger="load"
        effect="rise"
        textAlign="left"
        delay={35}
        duration={1}
        mask
      />
    </h1>
  );
}
