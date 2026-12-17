import VariableProximity from '@/components/reactbits/VariableProximity';

/**
 * The h1 name: letters swell towards the pointer. Language-neutral, so it is safe inside an island.
 * Set as a diagonal cascade (Ana María / Marrero / Benítez), each line stepping right like the
 * diagonal stroke of the monogram behind it. Screen readers get the name once, in one piece.
 */
export default function HeroName({ name }: { name: string }) {
  const words = name.split(' ');
  const lines = words.length === 4 ? [`${words[0]} ${words[1]}`, words[2], words[3]] : [name];
  return (
    <span className="block text-[clamp(3rem,15vw,7rem)] leading-[0.95] tracking-[-0.01em]">
      <span className="sr-only">{name}</span>
      {lines.map((line, i) => (
        <span key={line} className="block" style={{ paddingLeft: `${i * 0.7}em` }} aria-hidden="true">
          <VariableProximity
            label={line}
            className="font-display text-ink"
            fromFontVariationSettings="'wght' 350"
            toFontVariationSettings="'wght' 850"
            radius={200}
            falloff="gaussian"
            fromColor="var(--ink)"
            toColor="var(--violet)"
            introWave
          />
        </span>
      ))}
    </span>
  );
}
