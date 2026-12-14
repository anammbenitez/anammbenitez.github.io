import ScrollVelocity from '@/components/reactbits/ScrollVelocity';
import styles from './StackStrip.module.css';

interface Props {
  items: string[];
}

/** Stack names scrolling along the bottom of the first viewport, reacting to page scroll speed. */
export default function StackStrip({ items }: Props) {
  const line = (
    <>
      {items.map((item) => (
        <span key={item} className={styles.item}>
          {item}
        </span>
      ))}
    </>
  );

  return (
    <div className={styles.strip} aria-hidden="true">
      <ScrollVelocity
        texts={[line]}
        velocity={60}
        numCopies={4}
        parallaxClassName={styles.parallax}
        scrollerClassName={styles.scroller}
      />
    </div>
  );
}
