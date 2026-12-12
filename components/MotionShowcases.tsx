"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const looks = [
  { image: "style", title: "Soft movement", tag: "STYLING" },
  { image: "colour", title: "Luminous colour", tag: "COLOUR" },
  { image: "after", title: "Silken finish", tag: "CARE" },
  { image: "bridal", title: "The occasion", tag: "BRIDAL" },
];
export function ExpandingFilm({ onPlay }: { onPlay: () => void }) {
  const root = useRef<HTMLElement>(null),
    frame = useRef<HTMLDivElement>(null),
    video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (
      !root.current ||
      !frame.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const el = frame.current,
      v = video.current;
    const apply = (p: number) =>
      el.style.setProperty("--film-expansion", String(Math.min(1, p * 1.3)));
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => apply(s.progress),
      onRefresh: (s) => apply(s.progress),
    });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) v?.play().catch(() => {});
        else v?.pause();
      },
      { threshold: 0.3 },
    );
    if (v) observer.observe(v);
    apply(trigger.progress);
    return () => {
      trigger.kill();
      observer.disconnect();
      v?.pause();
    };
  }, []);
  return (
    <section
      className="expanding-film"
      ref={root}
      aria-label="Cinematic film showcase"
    >
      <div
        className="film-expansion-stage"
        ref={frame}
        style={{ "--film-expansion": 0 } as React.CSSProperties}
      >
        <div className="film-expansion-top">
          <span className="kicker">THE ART IN MOTION</span>
          <button
            className="journey-skip"
            onClick={() =>
              document
                .getElementById("films")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore all films <ArrowDown size={15} />
          </button>
        </div>
        <div className="film-expansion-word" aria-hidden="true">
          Movement.
        </div>
        <div className="film-expansion-frame">
          <video
            ref={video}
            src="/media/style.mp4"
            poster="/media/style.webp"
            muted
            playsInline
            loop
            preload="metadata"
            aria-hidden="true"
          />
          <div className="film-expansion-shade" />
          <div className="film-expansion-copy">
            <span className="kicker">A SIGNATURE FINISH</span>
            <h2>
              Art in <em>motion.</em>
            </h2>
            <button className="film-expansion-play" onClick={onPlay}>
              <Play fill="currentColor" size={19} /> Watch the film
            </button>
            <small>Concept film · not actual salon footage</small>
          </div>
        </div>
        <div className="film-expansion-bottom">
          <span>SCROLL TO EXPAND</span>
          <i>
            <b />
          </i>
        </div>
      </div>
    </section>
  );
}
export function PerspectiveGallery() {
  const root = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    rail = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0),
    [selected, setSelected] = useState<number | null>(null);
  const activeRef = useRef(0);
  useEffect(() => {
    const r = root.current,
      s = stage.current,
      t = rail.current;
    if (
      !r ||
      !s ||
      !t ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const apply = (p: number) => {
      let distance = Math.max(
        0,
        t.scrollWidth - s.clientWidth + Math.min(72, s.clientWidth * 0.05),
      );
      t.style.transform = "translate3d(" + -distance * p + "px,0,0)";
      const i = Math.min(looks.length - 1, Math.round(p * (looks.length - 1)));
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
      s.style.setProperty("--gallery-progress", String(p));
    };
    const trigger = ScrollTrigger.create({
      trigger: r,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    apply(trigger.progress);
    return () => trigger.kill();
  }, []);
  useEffect(() => {
    if (selected !== null) {
      dialog.current?.showModal();
    } else dialog.current?.close();
  }, [selected]);
  function jump(i: number) {
    const r = root.current;
    if (!r) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.current?.children[i]?.scrollIntoView({
        block: "nearest",
        inline: "center",
      });
      setActive(i);
      return;
    }
    window.scrollTo({
      top:
        r.getBoundingClientRect().top +
        scrollY +
        (Math.max(0, r.offsetHeight - innerHeight) * i) / (looks.length - 1),
      behavior: "smooth",
    });
  }
  return (
    <section
      ref={root}
      className="perspective-gallery"
      aria-label="Hairstyle inspiration gallery"
    >
      <div
        ref={stage}
        className="perspective-stage"
        style={{ "--gallery-progress": 0 } as React.CSSProperties}
      >
        <div className="perspective-heading">
          <div>
            <span className="kicker">THE LOOKBOOK / CONCEPT STYLES</span>
            <h2>
              Find your <em>signature.</em>
            </h2>
          </div>
          <p>
            Explore the possibilities. Select a portrait to take a closer look.
          </p>
        </div>
        <div className="perspective-viewport">
          <div ref={rail} className="perspective-rail">
            {looks.map((l, i) => (
              <button
                key={l.image}
                className={
                  "perspective-card " +
                  (active === i ? "perspective-active" : "")
                }
                onClick={() => setSelected(i)}
              >
                <img
                  src={"/media/" + l.image + ".webp"}
                  alt={"Illustrative " + l.title}
                />
                <span>
                  <small>{l.tag}</small>
                  {l.title}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="perspective-footer">
          <span>
            0{active + 1} / 0{looks.length} · ILLUSTRATIVE IMAGERY
          </span>
          <div className="perspective-progress">
            <i />
          </div>
          <div className="rail-controls">
            <button
              className="round"
              aria-label="Previous hairstyle"
              disabled={active === 0}
              onClick={() => jump(active - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="round"
              aria-label="Next hairstyle"
              disabled={active === looks.length - 1}
              onClick={() => jump(active + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)}>
        <button
          className="round close-dialog"
          onClick={() => setSelected(null)}
          aria-label="Close hairstyle"
        >
          <X />
        </button>
        {selected !== null && (
          <>
            <img
              src={"/media/" + looks[selected].image + ".webp"}
              alt={"Illustrative " + looks[selected].title}
            />
            <h3>{looks[selected].title}</h3>
            <p>Concept imagery, not an actual salon customer.</p>
          </>
        )}
      </dialog>
    </section>
  );
}
