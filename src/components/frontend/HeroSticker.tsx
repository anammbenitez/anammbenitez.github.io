import CircularText from '@/components/reactbits/CircularText';
import styles from './HeroSticker.module.css';

interface Props {
  /** Text set around the circle; repeated with a separator by the caller. */
  text: string;
  size: number;
}

/** Rotating round sticker; the centre is an authored bloom passed as children. */
export default function HeroSticker({ text, size }: Props) {
  return (
    <CircularText
      text={text}
      size={size}
      fontSize={Math.round(size / 12.5)}
      fontWeight={700}
      spinDuration={28}
      onHover="slowDown"
      fill={false}
      className={styles.sticker}
    />
  );
}
