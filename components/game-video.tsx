"use client";

import { useEffect, useRef } from "react";

/** Plays silently while it is on screen and stops when it is not. Nothing is downloaded before that. */
export function GameVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stoppedByViewer = false;
    let visible = false;
    const onPause = () => { if (visible) stoppedByViewer = true; };
    const onPlay = () => { stoppedByViewer = false; };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !stoppedByViewer) video.play().catch(() => {});
      else if (!visible) video.pause();
    }, { threshold: 0.5 });
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} aria-label={label} width={540} height={960} controls muted loop playsInline preload="none" />;
}
