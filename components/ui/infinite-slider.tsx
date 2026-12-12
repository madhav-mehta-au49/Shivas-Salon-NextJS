"use client";
import { useRef, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
export function InfiniteSlider({
  children,
  className,
  direction = "vertical",
  speed = 30,
  speedOnHover = 15,
  paused = false,
}: {
  children: ReactNode;
  className?: string;
  direction?: "vertical";
  speed?: number;
  speedOnHover?: number;
  paused?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null),
    first = useRef<HTMLDivElement>(null);
  const [seconds, setSeconds] = useState(30),
    [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!first.current) return;
    const node = first.current;
    const measure = () =>
      setSeconds(Math.max(8, node.getBoundingClientRect().height / speed));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [speed]);
  const rate = (n: number) =>
    track.current?.getAnimations().forEach((a) => a.updatePlaybackRate(n));
  return (
    <div
      className={cn("review-slider", reduced && "is-reduced", className)}
      onMouseEnter={() => rate(speedOnHover / speed)}
      onMouseLeave={() => rate(1)}
      data-direction={direction}
    >
      <div
        ref={track}
        className="review-track"
        style={{
          animationDuration: seconds + "s",
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        <div ref={first} className="review-stack">
          {children}
        </div>
        {!reduced && (
          <div className="review-stack" aria-hidden="true">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
