import { FooterBlock, FooterHeading } from '@/styles/FooterStyles.module.css';

export default function FooterVideo() {
  return (
    <div className={FooterBlock}>
      <h3 className={FooterHeading}>
        <span className="highlight">Latest Video</span>
      </h3>
      <iframe
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0 }}
        src="https://www.youtube.com/embed/vd8k71CLs4o"
        title="I Built a Mini Mega Tree with 1,240 LEDs"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
      <p>
        <a href="https://www.youtube.com/watch?v=vd8k71CLs4o">I Built a Mini Mega Tree with 1,240 LEDs</a>
      </p>
      <a href="/mini-mega-tree">Read More →</a>
    </div>
  );
}
