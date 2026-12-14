import ScrollFloat from '@/components/reactbits/ScrollFloat';

interface Props {
  id: string;
  text: string;
}

/** Section heading: the letters float in on scroll; the heading keeps one accessible name (the text). */
export default function SectionTitle({ id, text }: Props) {
  return (
    <ScrollFloat
      id={id}
      containerClassName="flex items-center gap-6 py-[0.12em] -my-[0.12em] after:h-0.5 after:flex-[1_1_2rem] after:bg-current after:content-['']"
      textClassName="min-w-0 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance [font-variation-settings:'wdth'_90,'opsz'_72]"
    >
      {text}
    </ScrollFloat>
  );
}
