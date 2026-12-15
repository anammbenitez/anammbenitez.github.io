import { Fragment } from 'react';
import ScrollVelocity from '@/components/reactbits/ScrollVelocity';
import { techStrip } from '@/content/facts';

const Dot = () => <span className="inline-block size-[0.3em] rounded-full bg-violet align-middle" />;

const row = (names: string[]) =>
  names.map((name, index) => (
    <Fragment key={name}>
      {index > 0 && (
        <span className="mx-[0.5em]">
          <Dot />
        </span>
      )}
      {name}
    </Fragment>
  ));

/** Decorative marquee of tech names: frontend row, then backend row in the opposite direction. */
export default function TechStrip() {
  return (
    <ScrollVelocity
      texts={[row(techStrip.frontend), row(techStrip.backend)]}
      velocity={60}
      skewWithVelocity={4}
      fontSize="clamp(1.75rem,5vw,3.75rem)"
      fontWeight={500}
      color="#2b2540"
      className="font-display italic"
      separator={<Dot />}
      gap={40}
      numCopies={4}
      scrollerStyle={{ filter: 'none' }}
    />
  );
}
