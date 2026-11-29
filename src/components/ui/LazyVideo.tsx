import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  src: string;
  poster: string;
  ariaLabel: string;
  className?: string;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
  captionsSrc?: string;
}

export function LazyVideo({
  src,
  poster,
  ariaLabel,
  className = '',
  width,
  height,
  srcSet,
  sizes,
  captionsSrc
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  );
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoad || !video) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldLoad, inView]);

  const trackSrc = captionsSrc ?? (src.endsWith('.mp4') ? src.replace(/\.mp4$/i, '.vtt') : undefined);

  return (
    <div ref={containerRef} className="w-full">
      {shouldLoad ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          width={width}
          height={height}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={ariaLabel}
          className={className}>
          {trackSrc && <track kind="captions" src={trackSrc} srcLang="en" label="English" />}
        </video>
      ) : (
        <img
          src={poster}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={ariaLabel}
          loading="lazy"
          decoding="async"
          className={className}
        />
      )}
    </div>
  );
}
