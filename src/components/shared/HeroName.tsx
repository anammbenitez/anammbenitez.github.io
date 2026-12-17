import VariableProximity from '@/components/reactbits/VariableProximity';

/** The h1 name: letters swell towards the pointer. Language-neutral, so it is safe inside an island. */
export default function HeroName({ name }: { name: string }) {
  return (
    <VariableProximity
      label={name}
      className="font-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] tracking-[-0.01em] text-ink"
      fromFontVariationSettings="'wght' 350"
      toFontVariationSettings="'wght' 850"
      radius={200}
      falloff="gaussian"
      fromColor="var(--ink)"
      toColor="var(--violet)"
      introWave
    />
  );
}
