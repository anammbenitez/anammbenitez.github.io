import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa6';
import { TbSql } from 'react-icons/tb';
import {
  SiAstro,
  SiCss,
  SiDocker,
  SiJavascript,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop';

/** `size` is the glyph's share of the disc: square badges read heavy, thin marks need more room. */
const tech: { title: string; Icon: IconType; color: string; size: number }[] = [
  { title: 'React', Icon: SiReact, color: '#087ea4', size: 0.58 },
  { title: 'Astro', Icon: SiAstro, color: '#bc52ee', size: 0.54 },
  { title: 'TypeScript', Icon: SiTypescript, color: '#3178c6', size: 0.5 },
  { title: 'Tailwind CSS', Icon: SiTailwindcss, color: '#0891b2', size: 0.56 },
  { title: 'CSS', Icon: SiCss, color: '#2965f1', size: 0.5 },
  { title: 'JavaScript', Icon: SiJavascript, color: '#a88a00', size: 0.5 },
  { title: 'Java', Icon: FaJava, color: '#d9480f', size: 0.52 },
  { title: 'Spring Boot', Icon: SiSpringboot, color: '#4a8f1d', size: 0.5 },
  { title: 'Python', Icon: SiPython, color: '#3776ab', size: 0.5 },
  { title: 'SQL', Icon: TbSql, color: 'var(--ink)', size: 0.62 },
  { title: 'PostgreSQL', Icon: SiPostgresql, color: '#336791', size: 0.54 },
  { title: 'Docker', Icon: SiDocker, color: '#1d63ed', size: 0.6 },
];

/** Every mark sits in the same ink disc (it takes the brand colour on hover), so they weigh the same. */
const logos: LogoItem[] = tech.map(({ title, Icon, color, size }) => ({
  node: (
    <span className="grid size-[1em] place-items-center rounded-full bg-current">
      <Icon className="text-paper" style={{ width: `${size}em`, height: `${size}em` }} />
    </span>
  ),
  title,
  ariaLabel: title,
  hoverColor: color,
}));

/** Decorative ReactBits LogoLoop of the stack's technology symbols (names appear on hover). */
export default function TechStrip() {
  return (
    <LogoLoop
      logos={logos}
      speed={70}
      logoHeight={60}
      gap={28}
      pauseOnHover
      fadeOut
      scaleOnHover
      draggable={false}
      ariaLabel="Stack"
      style={{ color: 'var(--ink)' }}
    />
  );
}
