import Image from "next/image";
import styles from "./ui.module.css";

interface MediaFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Short looping interaction clip (≤10s, muted) instead of a still */
  video?: boolean;
  priority?: boolean;
}

/** One consistent frame for every screenshot or clip: border, radius, subtle shadow, optional caption. */
export default function MediaFrame({ src, alt, width, height, caption, video = false, priority = false }: MediaFrameProps) {
  return (
    <figure className={styles.media}>
      <div className={styles.mediaBox}>
        {video ? (
          <video src={src} width={width} height={height} autoPlay muted loop playsInline aria-label={alt} />
        ) : (
          <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 1024px) 100vw, 880px" priority={priority} unoptimized={src.endsWith(".gif")} />
        )}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
