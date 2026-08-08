"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import Header from "./Header";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section className="hero" id="top">
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Olive oil in a sunlit landscape"
      >
        <source src="/videos/hero.MP4" type="video/mp4" />
      </video>
      <div className="video-overlay" aria-hidden="true" />

      <Header />

      <div className="hero-copy">
        <h1>
          <span>Extra Virgin Olive Oil makes</span>
          <br />
          <span>everything better.</span>
        </h1>
        <a className="shop-button" href="#shop">
          <span>SHOP NOW</span>
        </a>
      </div>

      <button
        className="video-toggle"
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
      >
        {isPlaying ? (
          <Pause aria-hidden="true" size={19} strokeWidth={2.2} />
        ) : (
          <Play aria-hidden="true" size={18} fill="currentColor" strokeWidth={1.5} />
        )}
      </button>
    </section>
  );
}
