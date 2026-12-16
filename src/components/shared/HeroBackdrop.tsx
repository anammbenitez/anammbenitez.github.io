import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import HoloMosaic from '@/components/HoloMosaic';

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const isDark = () => document.documentElement.dataset.theme === 'dark';

/**
 * One fixed, full-viewport holographic mosaic for the whole page (mounted once in Base.astro).
 * The hero and section name bands are transparent over it; all reading text sits on opaque
 * paper sheets or pastel slips. Calm pearl pastel.
 * `dpr={1}` renders at CSS pixels to keep it cheap on phones; `maxFps={30}` halves the sustained
 * GPU load (the drift runs at speed 0.35, so 30 fps is indistinguishable from 60).
 * The drift is `burstOnly`: it moves on load, on a language swap and on a theme switch, then
 * settles; pointer hover and click ripples always respond.
 */
export default function HeroBackdrop() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const [pulse, setPulse] = useState(0);
  const mounted = useRef(false);

  useEffect(() => {
    // Mount already starts a burst; only later theme switches pulse again.
    if (mounted.current) setPulse((n) => n + 1);
    mounted.current = true;
  }, [dark]);

  useEffect(() => {
    const onLang = () => setPulse((n) => n + 1);
    window.addEventListener('portfolio:langchange', onLang);
    return () => window.removeEventListener('portfolio:langchange', onLang);
  }, []);

  return (
    <HoloMosaic
      lightMode={!dark}
      color={dark ? '#17141f' : '#fdfcff'}
      metalColor={dark ? '#6d6697' : '#b9b4d6'}
      spectrum="pearl"
      tileSize={1.1}
      intensity={dark ? 0.3 : 0.65}
      saturation={dark ? 0.3 : 0.6}
      swirl={dark ? 0.5 : 1}
      ripple={dark ? 0.4 : 0.8}
      glitter={dark ? 0.1 : 0.25}
      grain={0.03}
      speed={0.35}
      burstOnly
      pulse={pulse}
      mouseRadius={0.22}
      opacity={dark ? 0.6 : 0.9}
      dpr={1}
      maxFps={30}
    />
  );
}
