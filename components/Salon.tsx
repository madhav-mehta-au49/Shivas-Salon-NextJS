"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Play,
  Pause,
  Menu,
  X,
  Phone,
  MapPin,
  Plus,
  Minus,
  Star,
  ShoppingBag,
  Scissors,
  Instagram,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
} from "lucide-react";
import Booking from "./Booking";
import ServiceJourney from "./ServiceJourney";
import ServiceMenu from "./ServiceMenu";
import CinematicOpening from "./CinematicOpening";
import { ExpandingFilm, PerspectiveGallery } from "./MotionShowcases";
import { TestimonialsSection } from "@/components/ui/testimonials-6";
import { services, groups, stylists, money, duration } from "./catalog";
gsap.registerPlugin(ScrollTrigger, useGSAP);
const films = [
  { title: "Precision in every cut", image: "cut", tag: "01 / HAIRCUT" },
  { title: "The colour ritual", image: "process", tag: "02 / COLOUR" },
  { title: "The smooth finish", image: "care", tag: "03 / TREATMENT" },
  { title: "The final look", image: "style", tag: "04 / STYLING" },
];
const gallery = [
  { image: "studio", title: "The studio" },
  { image: "cut", title: "The details" },
  { image: "interior", title: "A moment of calm" },
  { image: "process", title: "Colour artistry" },
  { image: "bridal", title: "The occasion edit" },
];
export default function Salon() {
  const root = useRef<HTMLDivElement>(null),
    hero = useRef<HTMLVideoElement>(null),
    filmDialog = useRef<HTMLDialogElement>(null),
    galleryDialog = useRef<HTMLDialogElement>(null),
    rail = useRef<HTMLDivElement>(null);
  const [preferredArtist, setPreferredArtist] = useState("any");
  const [menu, setMenu] = useState(false),
    [playing, setPlaying] = useState(false),
    [film, setFilm] = useState<number | null>(null),
    [photo, setPhoto] = useState<number | null>(null),
    [booking, setBooking] = useState(false),
    [selected, setSelected] = useState<string[]>([]),
    [category, setCategory] = useState("All"),
    [compare, setCompare] = useState(50),
    [scrolled, setScrolled] = useState(false);
  const total = services
    .filter((s) => selected.includes(s.id))
    .reduce((a, s) => a + s.price, 0);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (film !== null) filmDialog.current?.showModal();
    else filmDialog.current?.close();
  }, [film]);
  useEffect(() => {
    if (photo !== null) galleryDialog.current?.showModal();
    else galleryDialog.current?.close();
  }, [photo]);
  useEffect(() => {
    const v = hero.current;
    if (v && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
  }, []);
  useEffect(() => {
    if (!booking) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBooking(false);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", key);
    };
  }, [booking]);
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;
      const lenis = new Lenis({ duration: 1.15, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.from(".hero-word span", {
        yPercent: 115,
        rotate: 5,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: ".hero", start: "top 82%", once: true },
      });
      gsap.from(".hero-fade", {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.65,
        scrollTrigger: { trigger: ".hero", start: "top 82%", once: true },
      });
      gsap.to(".hero-media", {
        yPercent: 16,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-orbit", {
        rotate: 24,
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, {
          y: 55,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
      );
      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) =>
        gsap.from(el, {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
      );
      gsap.to(".studio-number", {
        xPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { scope: root },
  );
  const book = () => {
    setPreferredArtist("any");
    setMenu(false);
    setBooking(true);
  };
  return (
    <div ref={root}>
      <header className={"site-header " + (scrolled ? "scrolled" : "")}>
        <a className="brand" href="#home">
          <img src="/media/logo.webp" alt="Shiva's salon logo" />
          <span>
            SHIVA'S<small>THE LADIES' EDIT</small>
          </span>
        </a>
        <nav className={menu ? "nav open" : "nav"} aria-label="Main navigation">
          {[
            ["Studio", "studio"],
            ["Services", "services"],
            ["Results", "results"],
            ["Films", "films"],
            ["Reviews", "reviews"],
          ].map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="header-book" onClick={book}>
            Book your chair <ArrowUpRight size={16} />
            {selected.length > 0 && (
              <span className="cart-count">{selected.length}</span>
            )}
          </button>
          <button
            className="menu-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="home">
        <CinematicOpening onBook={book} />
        <section className="hero" id="salon-hero">
          <div className="hero-media">
            <video
              ref={hero}
              muted
              loop
              playsInline
              preload="metadata"
              poster="/media/cut-hero.webp"
              src="/media/cut-hero.mp4"
              aria-hidden="true"
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-orbit" aria-hidden="true">
            <svg viewBox="0 0 700 700">
              {Array.from({ length: 27 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="350"
                  cy="350"
                  rx={320 - i * 3}
                  ry={170 + i * 4}
                  transform={"rotate(" + (-35 + i * 2.5) + " 350 350)"}
                  fill="none"
                  stroke="#cfa45e"
                  strokeOpacity={0.07 + i * 0.012}
                  strokeWidth=".7"
                />
              ))}
            </svg>
          </div>
          <div className="hero-content">
            <div className="kicker hero-fade">
              <span className="live-dot" /> BHAVNAGAR / GUJARAT{" "}
              <span className="dash" />
            </div>
            <h2 className="hero-headline">
              <div className="hero-word">
                <span>Hair is</span>
              </div>
              <div className="hero-word">
                <span>
                  your <em>art.</em>
                </span>
              </div>
            </h2>
            <div className="hero-bottom-copy hero-fade">
              <p>
                Precision cuts. Captivating colour. A personal expression of
                you.
              </p>
              <button className="gold-button" onClick={book}>
                Book your transformation <ArrowUpRight size={21} />
              </button>
            </div>
          </div>
          <div className="hero-side hero-fade">
            <span>01 — THE ART OF YOU</span>
            <strong>
              4.9 <Star size={21} fill="currentColor" />
            </strong>
            <small>95 Google reviews*</small>
          </div>
          <div className="hero-foot">
            <a href="#studio">
              SCROLL TO DISCOVER <ArrowDown size={16} />
            </a>
            <span>HAIR / BEAUTY / BRIDAL</span>
            <button
              className="round"
              aria-label={
                playing ? "Pause background film" : "Play background film"
              }
              onClick={() => {
                if (!hero.current) return;
                if (playing) {
                  hero.current.pause();
                  setPlaying(false);
                } else
                  hero.current
                    .play()
                    .then(() => setPlaying(true))
                    .catch(() => {});
              }}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
          </div>
          <span className="concept">Motion concept · temporary media</span>
        </section>
        <div className="marquee" aria-hidden="true">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                PRECISION CUTS <i>✦</i> COLOUR ARTISTRY <i>✦</i> HAIR RITUALS{" "}
                <i>✦</i> BRIDAL BEAUTY <i>✦</i>
              </span>
            ))}
          </div>
        </div>
        <section className="studio section" id="studio">
          <div className="section-label">
            <span>01 / THE STUDIO</span>
            <span>SHIVA'S · MADE FOR HER</span>
          </div>
          <div className="studio-head" data-reveal>
            <div>
              <h2>
                Step into
                <br />
                <em>your element.</em>
              </h2>
            </div>
            <div>
              <p>
                A space for reinvention, self-expression and the small luxuries
                that make you feel like yourself. Discover a considered approach
                to hair and beauty in Bhavnagar.
              </p>
              <button className="text-button" onClick={book}>
                Experience the studio <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
          <div className="studio-number" aria-hidden="true">
            SHIVA'S
          </div>
          <div className="gallery-grid">
            {gallery.map((g, i) => (
              <button
                key={g.title}
                className={"gallery-tile gallery-" + i}
                data-mask
                onClick={() => setPhoto(i)}
              >
                <img
                  src={"/media/" + g.image + ".webp"}
                  alt={"Concept image: " + g.title}
                  loading="lazy"
                />
                <span>
                  <small>0{i + 1} / STUDIO</small>
                  {g.title}
                </span>
                <ArrowUpRight className="gallery-arrow" size={20} />
              </button>
            ))}
          </div>
          <p className="micro">
            Original concept imagery · replace with the salon's approved photos.
          </p>
        </section>
        <ServiceJourney
          onExplore={(g) => {
            setCategory(g);
            document.getElementById("services")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            });
          }}
        />
        <ServiceMenu
          category={category}
          setCategory={setCategory}
          selected={selected}
          setSelected={setSelected}
          onBook={book}
        />
        <section className="result section" id="results">
          <div className="section-label">
            <span>03 / THE TRANSFORMATION</span>
            <span>DRAG TO DISCOVER</span>
          </div>
          <div className="result-layout">
            <div data-reveal>
              <h2>
                Change
                <br />
                is <em>beautiful.</em>
              </h2>
              <p>
                From texture to shine, discover how a carefully considered
                finish can make a difference.
              </p>
              <span className="kicker">01 / SMOOTH FINISH · ILLUSTRATIVE</span>
              <button className="text-button" onClick={book}>
                Find your transformation <ArrowUpRight size={18} />
              </button>
            </div>
            <div className="comparison" data-mask>
              <img
                src="/media/before.webp"
                alt="Illustrative before: frizzy hair"
              />
              <img
                className="after"
                src="/media/after.webp"
                alt="Illustrative after: glossy hair"
                style={{ clipPath: "inset(0 0 0 " + compare + "%)" }}
              />
              <span className="before-label">BEFORE</span>
              <span className="after-label">AFTER</span>
              <div className="comparison-line" style={{ left: compare + "%" }}>
                <div>
                  <MoveHorizontal size={24} />
                </div>
              </div>
              <input
                aria-label="Before and after comparison"
                type="range"
                min="0"
                max="100"
                value={compare}
                onChange={(e) => setCompare(Number(e.target.value))}
              />
            </div>
          </div>
          <p className="micro">
            Generated demonstration of a possible transformation; not an actual
            customer result.
          </p>
        </section>
        <PerspectiveGallery />
        <ExpandingFilm onPlay={() => setFilm(3)} />
        <section className="films section" id="films">
          <div className="section-label">
            <span>04 / THE MOTION GALLERY</span>
            <span>THE WORK IN MOTION</span>
          </div>
          <div className="section-heading" data-reveal>
            <h2>
              Watch the
              <br />
              <em>art unfold.</em>
            </h2>
            <div>
              <p>
                Cut. Colour. Treat. Style. A dedicated showcase for the salon's
                latest work.
              </p>
              <div className="rail-controls">
                <button
                  className="round"
                  aria-label="Previous films"
                  onClick={() =>
                    rail.current?.scrollBy({ left: -330, behavior: "smooth" })
                  }
                >
                  <ChevronLeft />
                </button>
                <button
                  className="round"
                  aria-label="Next films"
                  onClick={() =>
                    rail.current?.scrollBy({ left: 330, behavior: "smooth" })
                  }
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
          <div ref={rail} className="film-rail">
            {films.map((f, i) => (
              <button
                className="film-card"
                key={f.title}
                onClick={() => setFilm(i)}
              >
                <img
                  src={"/media/" + f.image + ".webp"}
                  alt="Concept film poster"
                  loading="lazy"
                />
                <span className="film-tag">{f.tag}</span>
                <span className="play-circle">
                  <Play fill="currentColor" size={23} />
                </span>
                <span className="film-title">
                  {f.title}
                  <ArrowUpRight size={22} />
                </span>
              </button>
            ))}
          </div>
          <p className="micro">
            Temporary motion films from concept imagery · real haircut,
            treatment and client videos needed before launch.
          </p>
        </section>
        <section className="artists section" id="artists">
          <div className="section-label">
            <span>05 / MEET THE ARTISTS</span>
            <span>THE HANDS BEHIND THE ART</span>
          </div>
          <div className="section-heading" data-reveal>
            <h2>
              Made by
              <br />
              <em>human hands.</em>
            </h2>
            <p>
              Choose an artist who suits the look you have in mind. Sample
              profiles for this demo.
            </p>
          </div>
          <div className="artist-grid">
            {stylists.slice(1).map((a, i) => (
              <article key={a.id} data-reveal>
                <div className="artist-photo">
                  <img
                    src={"/media/" + a.img + ".webp"}
                    alt="Illustrative artist profile"
                  />
                  <span>0{i + 1}</span>
                </div>
                <div>
                  <h3>{a.name}</h3>
                  <p>{a.role}</p>
                  <button
                    className="round"
                    onClick={() => {
                      setPreferredArtist(a.id);
                      setBooking(true);
                    }}
                    aria-label={"Book " + a.name}
                  >
                    <ArrowUpRight />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        <TestimonialsSection />
        <section className="visit section" id="visit">
          <div className="section-label">
            <span>07 / YOUR NEXT CHAPTER</span>
            <span>BHAVNAGAR, INDIA</span>
          </div>
          <div data-reveal>
            <h2>
              Your chair
              <br />
              <em>is waiting.</em>
            </h2>
            <button className="gold-button" onClick={book}>
              Reserve your appointment <ArrowUpRight size={23} />
            </button>
          </div>
          <div className="visit-details">
            <div>
              <MapPin />
              <h3>Find the studio</h3>
              <p>
                Shop No. 118, Nirmal Plaza, Sanskar Mandal, near Indian Bank,
                Rammantr Road, Bhavnagar, Gujarat 364002.
              </p>
              <a
                className="text-button"
                href="https://www.google.com/maps/search/?api=1&query=The+Shivas+Salon+Nirmal+Plaza+Bhavnagar"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={17} />
              </a>
            </div>
            <div>
              <Phone />
              <h3>Let's talk</h3>
              <a href="tel:+919106909231">+91 91069 09231</a>
              <p>Closing time: 8 PM (supplied). Check hours before visiting.</p>
              <a
                className="text-button"
                href="https://wa.me/919106909231"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp enquiry <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <footer>
          <img src="/media/logo.webp" alt="Shiva's salon logo" />
          <div>
            <span>SHIVA'S</span>
            <small>THE LADIES' EDIT · DESIGN DEMO</small>
          </div>
          <a href="#home">BACK TO TOP ↑</a>
          <p>© The Shivas Salon · Demo website · No real payments</p>
        </footer>
      </main>
      {selected.length > 0 && !booking && (
        <button className="floating-cart" onClick={book}>
          <ShoppingBag size={19} />
          <span>
            {selected.length} selected · {money(total)}
          </span>
          <ArrowRight size={18} />
        </button>
      )}
      {booking && (
        <Booking
          initialArtist={preferredArtist}
          selected={selected}
          setSelected={setSelected}
          close={() => setBooking(false)}
        />
      )}
      <dialog ref={filmDialog} onClose={() => setFilm(null)}>
        <button
          className="round close-dialog"
          aria-label="Close film"
          onClick={() => setFilm(null)}
        >
          <X />
        </button>
        {film !== null && (
          <>
            <video
              key={film}
              src={"/media/" + films[film].image + ".mp4"}
              controls
              autoPlay
              muted
              playsInline
              poster={"/media/" + films[film].image + ".webp"}
            />
            <h3>{films[film].title}</h3>
            <p>Temporary concept motion, not actual client footage.</p>
          </>
        )}
      </dialog>
      <dialog ref={galleryDialog} onClose={() => setPhoto(null)}>
        <button
          className="round close-dialog"
          aria-label="Close gallery"
          onClick={() => setPhoto(null)}
        >
          <X />
        </button>
        {photo !== null && (
          <>
            <img
              src={"/media/" + gallery[photo].image + ".webp"}
              alt={gallery[photo].title}
            />
            <div className="gallery-dialog-bottom">
              <button
                className="round"
                aria-label="Previous image"
                onClick={() =>
                  setPhoto((photo + gallery.length - 1) % gallery.length)
                }
              >
                <ChevronLeft />
              </button>
              <h3>{gallery[photo].title}</h3>
              <button
                className="round"
                aria-label="Next image"
                onClick={() => setPhoto((photo + 1) % gallery.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
