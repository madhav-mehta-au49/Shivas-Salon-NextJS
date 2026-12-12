"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);

export default function CinematicOpening({ onBook }: { onBook: () => void }) {
  const section = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false),
    [loaded, setLoaded] = useState(false),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const v = video.current;
    if (!v || reduced || failed) return;
    const controller = new AbortController();
    let url = "";
    fetch("/media/golden-thread.mp4", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Video unavailable");
        return response.blob();
      })
      .then((blob) => {
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        v.src = url;
        v.load();
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [reduced, failed]);
  useEffect(() => {
    const element = section.current,
      v = video.current,
      frame = stage.current;
    if (!element || !v || !frame || reduced || failed) return;
    let target = 0,
      raf = 0,
      disposed = false;
    // Latest requested position wins: avoid queuing expensive seeks during rapid scrolling.
    const seek = () => {
      raf = 0;
      if (disposed || v.readyState < 1 || v.seeking) return;
      if (Math.abs(v.currentTime - target) > 0.024) {
        v.currentTime = target;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(seek);
    };
    const apply = (p: number) => {
      const duration = Number.isFinite(v.duration) ? v.duration : 8;
      target = Math.max(0, Math.min(duration - 0.045, p * duration));
      frame.style.setProperty("--opening-progress", String(p));
      frame.style.setProperty(
        "--opening-title",
        String(Math.max(0, 1 - p * 3.7)),
      );
      frame.style.setProperty(
        "--opening-reveal",
        String(Math.max(0, Math.min(1, (p - 0.66) / 0.27))),
      );
      frame.style.setProperty(
        "--opening-mid",
        String(Math.max(0, 1 - Math.abs(p - 0.48) * 4.3)),
      );
      queue();
    };
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    const onReady = () => {
      setLoaded(true);
      v.pause();
      apply(trigger.progress);
    };
    const onSeek = () => {
      if (Math.abs(v.currentTime - target) > 0.024) queue();
    };
    v.addEventListener("loadeddata", onReady);
    v.addEventListener("seeked", onSeek);
    if (v.readyState >= 2) onReady();
    apply(trigger.progress);
    return () => {
      disposed = true;
      trigger.kill();
      cancelAnimationFrame(raf);
      v.removeEventListener("loadeddata", onReady);
      v.removeEventListener("seeked", onSeek);
    };
  }, [reduced, failed]);
  function enter() {
    document
      .getElementById("salon-hero")
      ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }
  return (
    <section
      ref={section}
      className={
        "cinematic-opening " + (reduced || failed ? "opening-static" : "")
      }
      aria-label="Golden Thread cinematic opening"
    >
      <div
        ref={stage}
        className="opening-frame"
        style={
          {
            "--opening-progress": 0,
            "--opening-title": 1,
            "--opening-reveal": 0,
            "--opening-mid": 0,
          } as React.CSSProperties
        }
      >
        <div className="opening-poster" aria-hidden="true" />
        {!reduced && !failed && (
          <video
            ref={video}
            className={loaded ? "opening-video ready" : "opening-video"}
            poster="/media/golden-thread.webp"
            muted
            playsInline
            preload="auto"
            onError={() => setFailed(true)}
            aria-hidden="true"
          />
        )}
        <div className="opening-vignette" aria-hidden="true" />
        <div className="opening-top">
          <span className="kicker">THE ART OF TRANSFORMATION / 001</span>
          <button className="opening-skip" onClick={enter}>
            Skip introduction <ArrowDown size={15} />
          </button>
        </div>
        <div className="opening-title">
          <span>SHIVA'S / THE LADIES' EDIT</span>
          <h1>
            Beauty begins
            <br />
            <em>in motion.</em>
          </h1>
          <p>A signature experience, designed around you.</p>
        </div>
        <div className="opening-mid" aria-hidden="true">
          Unfold your <em>signature.</em>
        </div>
        <div className="opening-reveal" aria-hidden="true">
          <img src="/media/logo.webp" alt="" />
          <p>THE SHIVA'S SALON</p>
          <h2>
            Make it <em>yours.</em>
          </h2>
        </div>
        <div className="opening-bottom">
          <div className="opening-progress">
            <span>SCROLL TO UNFOLD</span>
            <i>
              <b />
            </i>
          </div>
          <button className="gold-button opening-cta" onClick={onBook}>
            Book your experience <ArrowUpRight size={18} />
          </button>
          <button
            className="round opening-down"
            aria-label="Continue to salon website"
            onClick={enter}
          >
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
