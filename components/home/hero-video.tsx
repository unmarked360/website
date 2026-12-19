"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 0.85;

    function applyRate() {
      if (!video) return;
      video.playbackRate = 0.85;
    }

    video.addEventListener("loadedmetadata", applyRate);
    video.addEventListener("play", applyRate);

    if (reduceMotion) {
      video.pause();
      return () => {
        video.removeEventListener("loadedmetadata", applyRate);
        video.removeEventListener("play", applyRate);
      };
    }

    void video.play().catch(() => {
      video.pause();
    });

    return () => {
      video.removeEventListener("loadedmetadata", applyRate);
      video.removeEventListener("play", applyRate);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero-video"
      poster="/media/hero-poster.jpg"
      width={1920}
      height={1080}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
    >
      <source src="/media/hero.webm" type="video/webm" />
      <source src="/media/hero.mp4" type="video/mp4" />A football match in a stadium at
      night.
    </video>
  );
}
