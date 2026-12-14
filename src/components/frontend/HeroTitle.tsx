import SplitText from "@/components/reactbits/SplitText";

/*
 * The name is the poster's headline. Size follows the viewport so the longest line
 * ("Marrero Benítez", set condensed) fits from 320px up; it may wrap, it never clips.
 * Hero.astro makes the text column a size container: the longest line is ~7.2em wide.
 */
const TITLE =
  "flex max-w-full flex-col items-start font-display text-[min(6rem,13.6cqi)] leading-none font-extrabold tracking-[-0.035em] [font-variation-settings:'wdth'_100,'opsz'_96] [&_.split-char-mask]:[overflow-clip-margin:0.1em]!";
/* SplitText clips its box (overflow hidden): pad it so accents and descenders stay inside. SplitText hides its text until
   the animation is ready; without JS that would never happen, hence the scripting:none override. */
const LINE =
  "m-[-0.12em_-0.06em_-0.16em] block max-w-full p-[0.12em_0.06em_0.16em] whitespace-nowrap! [@media(scripting:none)]:visible!";
const SECOND = "font-medium [font-variation-settings:'wdth'_75,'opsz'_96]";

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
    <h1 className={TITLE}>
      <SplitText
        tag="span"
        text={lines[0]}
        className={LINE}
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
        className={`${LINE} ${SECOND}`}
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
