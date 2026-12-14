import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

interface Props {
  items: string[];
}

/** Stack names scrolling along the bottom of the first viewport, reacting to page scroll speed. */
export default function StackStrip({ items }: Props) {
  const line = (
    <>
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex shrink-0 items-center after:mx-[0.7em] after:size-[0.45em] after:rounded-full after:bg-accent"
        >
          {item}
        </span>
      ))}
    </>
  );

  return (
    <div className="bg-fg text-bg" aria-hidden="true">
      <ScrollVelocity
        texts={[line]}
        velocity={60}
        numCopies={4}
        parallaxClassName="relative overflow-hidden"
        scrollerClassName="flex py-3 font-display text-[clamp(1.5rem,4vw,2.75rem)] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap uppercase"
      />
    </div>
  );
}
