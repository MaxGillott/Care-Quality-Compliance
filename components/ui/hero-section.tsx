"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

function filmSource() {
  return window.matchMedia("(max-width: 700px)").matches
    ? "/video/holding-hands-mobile.mp4"
    : "/video/holding-hands-desktop.mp4";
}

export default function HeroSection() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [filmAvailable, setFilmAvailable] = useState(true);
  const manuallyPaused = useRef(false);

  useEffect(() => {
    const element = video.current;
    const root = section.current;
    if (!element || !root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    let inView = true;
    let ready = false;
    let disposed = false;
    let paint = 0;
    const play = () => {
      if (
        !ready ||
        manuallyPaused.current ||
        reduced.matches ||
        connection?.saveData ||
        !inView ||
        document.hidden
      )
        return;
      if (!element.getAttribute("src")) element.src = filmSource();
      element.play().catch(() => setPlaying(false));
    };
    const visibility = () => {
      if (document.hidden) element.pause();
      else play();
    };
    const preferences = () => {
      if (reduced.matches) element.pause();
      else play();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) play();
        else element.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(root);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", preferences);
    // Paint the heading and responsive poster before the decorative film
    // competes for bandwidth. Manual playback remains available immediately.
    const poster = root.querySelector("img");
    void Promise.all([
      document.fonts.ready,
      poster?.decode().catch(() => undefined),
    ]).then(() => {
      if (disposed) return;
      paint = requestAnimationFrame(() => {
        paint = requestAnimationFrame(() => {
          if (disposed) return;
          ready = true;
          play();
        });
      });
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(paint);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", preferences);
      element.pause();
    };
  }, []);

  function toggleFilm() {
    const element = video.current;
    if (!element) return;
    if (playing) {
      manuallyPaused.current = true;
      element.pause();
    } else {
      manuallyPaused.current = false;
      if (!element.getAttribute("src")) element.src = filmSource();
      element.play().catch(() => setFilmAvailable(false));
    }
  }

  return (
    <section className="cinema-hero" ref={section} aria-labelledby="hero-title">
      <div className="cinema-media" aria-hidden="true">
        <Image
          src="/images/holding-hands-poster.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="cinema-poster"
        />
        <video
          ref={video}
          className="cinema-film"
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setFilmAvailable(false);
          }}
        />
      </div>
      <div className="container cinema-content">
        <h1 id="hero-title">
          Professional expertise,<br />compassionate care
        </h1>
        <div className="cinema-bottom">
          <p>
            Independent health and social care consultancy<br className="desktop-only" />
            {" "}for care providers and families across England.
          </p>
          <div className="cinema-actions">
            <Button asChild variant="light" className="hero-action">
              <Link href="/contact">Let’s talk about your service</Link>
            </Button>
            <Link href="#services" className="text-link film-link">Discover how we help</Link>
          </div>
        </div>
      </div>
      {filmAvailable && (
        <button
          type="button"
          onClick={toggleFilm}
          className="film-control"
          aria-label={playing ? "Pause film" : "Play film"}
        >
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      )}
    </section>
  );
}
