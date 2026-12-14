import CircularText from "@/components/reactbits/CircularText";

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
      className="border-2 border-fg bg-coffee-bean-700 font-display tracking-[0.04em] text-lavender-blush-100 uppercase"
    />
  );
}
