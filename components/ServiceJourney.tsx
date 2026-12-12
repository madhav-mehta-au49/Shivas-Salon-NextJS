"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const chapters = [
  {
    label: "01 / PRECISION",
    title: "Shape.",
    subtitle: "A cut that moves with you.",
    image: "cut",
    category: "Haircuts",
    copy: "From a subtle refresh to expressive layers, find a silhouette that feels entirely yours.",
  },
  {
    label: "02 / DIMENSION",
    title: "Colour.",
    subtitle: "Light, depth and expression.",
    image: "process",
    category: "Colour",
    copy: "Explore luminous tones, thoughtful highlights and a look designed around your natural beauty.",
  },
  {
    label: "03 / RENEWAL",
    title: "Restore.",
    subtitle: "The ritual of feeling good.",
    image: "care",
    category: "Treatments",
    copy: "Take a moment for care, smoothness and a beautifully considered finish.",
  },
  {
    label: "04 / OCCASION",
    title: "Celebrate.",
    subtitle: "A look worth remembering.",
    image: "bridal",
    category: "Bridal",
    copy: "Discover styling and beauty ideas for the moments that matter most.",
  },
];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export default function ServiceJourney({
  onExplore,
}: {
  onExplore: (category: string) => void;
}) {
  const section = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0),
    [reduced, setReduced] = useState(false);
  const activeRef = useRef(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (reduced || !section.current || !stage.current) return;
    const apply = (p: number) => {
      const i = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
      const local = clamp((p - i / chapters.length) * chapters.length);
      stage.current?.style.setProperty("--journey-progress", String(p));
      stage.current?.style.setProperty("--chapter-progress", String(local));
    };
    const trigger = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    apply(trigger.progress);
    return () => trigger.kill();
  }, [reduced]);
  function jump(index: number) {
    if (!section.current) return;
    const r = section.current.getBoundingClientRect();
    const top = window.scrollY + r.top;
    const travel = section.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (Math.max(0, travel) * (index + 0.06)) / chapters.length,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  const current = chapters[active];
  return (
    <section
      ref={section}
      id="service-journey"
      className={"service-journey " + (reduced ? "journey-reduced" : "")}
    >
      <div
        className="journey-stage"
        ref={stage}
        style={
          {
            "--journey-progress": 0,
            "--chapter-progress": 0,
          } as React.CSSProperties
        }
      >
        <div className="journey-background" aria-hidden="true">
          {chapters.map((c, i) => (
            <div
              key={c.category}
              className={"journey-picture " + (i === active ? "is-active" : "")}
            >
              <img src={"/media/" + c.image + ".webp"} alt="" />
            </div>
          ))}
        </div>
        <div className="journey-shade" />
        <div
          className="journey-editorial-word"
          aria-hidden="true"
          key={"word-" + current.category}
        >
          {current.title}
        </div>
        <div
          className="journey-foreground"
          aria-hidden="true"
          key={"foreground-" + current.category}
        >
          <img src={"/media/" + current.image + ".webp"} alt="" />
        </div>

        <div className="journey-top">
          <div className="kicker">
            <span className="live-dot" /> THE SHIVA'S SERVICE EXPERIENCE
          </div>
          <button className="journey-skip" onClick={() => onExplore("All")}>
            Skip to menu <ArrowDown size={16} />
          </button>
        </div>
        <div className="journey-copy" key={current.category}>
          <span className="journey-chapter">{current.label}</span>
          <h2>{current.title}</h2>
          <p className="journey-subtitle">{current.subtitle}</p>
          <p className="journey-description">{current.copy}</p>
          <button
            className="gold-button"
            onClick={() => onExplore(current.category)}
          >
            Explore {current.category.toLowerCase()} <ArrowUpRight size={18} />
          </button>
        </div>
        <div className="journey-side">
          <span>SCROLL TO TRANSFORM</span>
          <strong>
            0{active + 1}
            <small> / 04</small>
          </strong>
          <div className="journey-progress">
            <i />
          </div>
        </div>
        <div className="journey-bottom">
          <div className="journey-tabs" aria-label="Service chapters">
            {chapters.map((c, i) => (
              <button
                key={c.category}
                aria-current={active === i ? "step" : undefined}
                onClick={() => jump(i)}
              >
                <span>0{i + 1}</span>
                {c.category}
              </button>
            ))}
          </div>
          <span className="journey-scroll-hint">
            THE SERVICE EDIT / SCROLL EXPERIENCE
          </span>
          <div className="journey-controls">
            <button
              className="round"
              aria-label="Previous service chapter"
              disabled={active === 0}
              onClick={() => jump(active - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="round"
              aria-label="Next service chapter"
              disabled={active === 3}
              onClick={() => jump(active + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div className="journey-static">
        <div className="section-label">
          <span>THE SERVICE EXPERIENCE</span>
          <span>SHIVA'S</span>
        </div>
        <h2>
          Find your <em>ritual.</em>
        </h2>
        <div>
          {chapters.map((c) => (
            <button key={c.category} onClick={() => onExplore(c.category)}>
              <img src={"/media/" + c.image + ".webp"} alt="" />
              <span>
                {c.title}
                <small>{c.subtitle}</small>
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
        <button className="gold-button" onClick={() => onExplore("All")}>
          View complete service menu <ArrowDown />
        </button>
      </div>
    </section>
  );
}
