import HoloMosaic from '@/components/HoloMosaic';

/**
 * One fixed, full-viewport holographic mosaic for the whole page (mounted once in Base.astro).
 * The hero and section name bands are transparent over it; all reading text sits on opaque
 * paper sheets or pastel slips. Calm pearl pastel.
 * `dpr={1}` renders at CSS pixels to keep it cheap on phones.
 */
export default function HeroBackdrop() {
  return (
    <HoloMosaic
      lightMode
      color="#fdfcff"
      metalColor="#b9b4d6"
      spectrum="pearl"
      tileSize={1.1}
      intensity={0.65}
      saturation={0.6}
      swirl={1}
      ripple={0.8}
      glitter={0.25}
      grain={0.03}
      speed={0.35}
      mouseRadius={0.22}
      opacity={0.9}
      dpr={1}
    />
  );
}
