"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Clock,
  Search,
  Plus,
  Minus,
  X,
  ShoppingBag,
  ArrowRight,
  Info,
} from "lucide-react";
import { services, groups, money, duration, type Service } from "./catalog";
import { bookingTotals } from "@/lib/booking";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const categoryArt: Record<string, { image: string; subtitle: string }> = {
  All: { image: "studio", subtitle: "Discover every ritual" },
  Haircuts: { image: "style", subtitle: "Shape & movement" },
  Colour: { image: "colour", subtitle: "Light & dimension" },
  Treatments: { image: "after", subtitle: "Care & nourishment" },
  Beauty: { image: "facial", subtitle: "The little luxuries" },
  Bridal: { image: "bridal", subtitle: "Memorable moments" },
};
const art: Record<string, string> = {
  wash: "blowdry",
  trim: "cut",
  layers: "fringe",
  fringe: "fringe",
  style: "style",
  root: "process",
  global: "colour",
  highlights: "colour",
  balayage: "colour",
  spa: "care",
  keratin: "after",
  botox: "care",
  nano: "after",
  facial: "facial",
  mani: "nails",
  brows: "facial",
  wax: "facial",
  party: "bridal",
  bridal: "bridal",
};
const packages = [
  {
    name: "Signature Refresh",
    image: "style",
    ids: ["wash", "trim", "style"],
    desc: "Cleanse, shape and finish — an easy way to plan a complete refresh.",
  },
  {
    name: "Colour Transformation",
    image: "colour",
    ids: ["global", "trim", "spa"],
    desc: "Personalized colour, a considered cut and nourishing hair care.",
  },
];
export default function ServiceMenu({
  category,
  setCategory,
  selected,
  setSelected,
  onBook,
}: {
  category: string;
  setCategory: (v: string) => void;
  selected: string[];
  setSelected: (v: string[]) => void;
  onBook: () => void;
}) {
  const [query, setQuery] = useState(""),
    [detail, setDetail] = useState<Service | null>(null),
    [sort, setSort] = useState("recommended");
  const dialog = useRef<HTMLDialogElement>(null),
    root = useRef<HTMLElement>(null),
    list = useRef<HTMLDivElement>(null),
    feature = useRef<HTMLDivElement>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const hover = useRef(false);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = services.filter(
      (s) =>
        (category === "All" || s.category === category) &&
        (!q ||
          [s.name, s.desc, s.category].join(" ").toLowerCase().includes(q)),
    );
    return sort === "price-low"
      ? [...rows].sort((a, b) => a.price - b.price)
      : sort === "duration"
        ? [...rows].sort((a, b) => a.minutes - b.minutes)
        : rows;
  }, [category, query, sort]);
  const preview = filtered.find((s) => s.id === previewId) ?? filtered[0];
  const previewImage = preview
    ? art[preview.id] || categoryArt[preview.category].image
    : categoryArt[category].image;
  useEffect(() => {
    if (
      !root.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = gsap.context(() => {
      gsap.from(".menu-title-line span", {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.14,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".menu-heading",
          start: "top 88%",
          once: true,
        },
      });
      gsap.from(".menu-editorial-tabs", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".menu-editorial-tabs",
          start: "top 92%",
          once: true,
        },
      });
      if (feature.current)
        gsap.to(feature.current, {
          "--menu-motion": 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".menu-editorial-grid",
            start: "top 85%",
            end: "bottom top",
            scrub: 0.5,
          },
        });
    }, root.current);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const rows = Array.from(
      el.querySelectorAll<HTMLElement>("[data-service-id]"),
    );
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (hover.current) return;
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort(
              (a, b) =>
                Math.abs(a.boundingClientRect.top - innerHeight * 0.45) -
                Math.abs(b.boundingClientRect.top - innerHeight * 0.45),
            );
          if (visible[0])
            setPreviewId(
              (visible[0].target as HTMLElement).dataset.serviceId ?? null,
            );
        },
        { rootMargin: "-23% 0px -48% 0px", threshold: 0 },
      );
      rows.forEach((r) => observer.observe(r));
      const ctx = gsap.context(
        () =>
          rows.forEach((r, i) =>
            gsap.fromTo(
              r,
              { opacity: 0, y: 22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                delay: Math.min(i, 4) * 0.045,
                ease: "power3.out",
                scrollTrigger: { trigger: r, start: "top 96%", once: true },
              },
            ),
          ),
        el,
      );
      ScrollTrigger.refresh();
      return () => {
        observer.disconnect();
        ctx.revert();
      };
    }
  }, [filtered]);
  const { chosen, total, minutes } = bookingTotals(services, selected);
  const toggle = (id: string) =>
    setSelected(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id],
    );
  useEffect(() => {
    if (detail && !dialog.current?.open) dialog.current?.showModal();
    else if (!detail && dialog.current?.open) dialog.current.close();
  }, [detail]);
  function addPackage(ids: string[]) {
    setSelected(Array.from(new Set([...selected, ...ids])));
  }
  return (
    <section
      ref={root}
      className="service-catalog section editorial-menu"
      id="services"
    >
      <div className="section-label">
        <span>02 / THE SERVICE MENU</span>
        <span>SELECT YOUR RITUAL</span>
      </div>
      <div className="section-heading menu-heading">
        <div>
          <span className="kicker">THE SHIVA'S / SIGNATURE SERVICES</span>
          <h2>
            <span className="menu-title-line">
              <span>The art of</span>
            </span>
            <span className="menu-title-line">
              <span>
                <em>looking good.</em>
              </span>
            </span>
          </h2>
        </div>
        <p>
          From a refined cut to a complete transformation. Explore the service
          edit and create a ritual that feels entirely yours.
        </p>
      </div>
      <div
        className="menu-editorial-tabs"
        role="group"
        aria-label="Choose service category"
      >
        {groups.map((g) => (
          <button
            key={g}
            aria-pressed={category === g}
            className={category === g ? "menu-tab-active" : ""}
            onClick={() => {
              setCategory(g);
              setQuery("");
              setPreviewId(null);
            }}
          >
            <span>{g === "All" ? "All rituals" : g}</span>
            <small>
              {g === "All"
                ? services.length
                : services.filter((s) => s.category === g).length}
            </small>
            <i />
          </button>
        ))}
      </div>
      <div className="menu-filter-row">
        <div className="menu-search">
          <Search size={20} />
          <input
            type="search"
            aria-label="Search salon services"
            placeholder="Search haircuts, colour, treatments..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery("")}>
              <X size={16} />
            </button>
          )}
        </div>
        <div className="menu-filter-right">
          <span aria-live="polite">
            {filtered.length} service{filtered.length === 1 ? "" : "s"}
          </span>
          <label>
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort services"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: low to high</option>
              <option value="duration">Shortest duration</option>
            </select>
          </label>
        </div>
      </div>
      <div className="menu-editorial-grid">
        <div
          ref={feature}
          className="menu-editorial-feature"
          style={{ "--menu-motion": 0 } as React.CSSProperties}
        >
          <div className="menu-feature-image" key={`image-${previewImage}`}>
            <img
              src={"/media/" + previewImage + ".webp"}
              alt={
                preview
                  ? "Illustrative " + preview.name
                  : "Illustrative salon service"
              }
            />
          </div>
          <div className="menu-feature-shade" />
          <div className="menu-feature-index">
            <span>THE SERVICE EDIT</span>
            <span>{preview?.category ?? category}</span>
          </div>
          <div
  className="menu-feature-caption"
  key={`caption-${preview?.id ?? category}`}
>
            <span className="kicker">A MOMENT FOR YOU</span>
            <h3>{preview?.name ?? categoryArt[category].subtitle}</h3>
            {preview && (
              <p>
                From {money(preview.price)} · {duration(preview.minutes)}
              </p>
            )}
            <span className="menu-feature-line" />
          </div>
        </div>
        <div
          className="menu-editorial-list"
          ref={list}
          onPointerLeave={() => {
            hover.current = false;
          }}
          key={category + "-" + query + "-" + sort}
        >
          <div className="menu-list-head">
            <span>{category === "All" ? "The complete edit" : category}</span>
            <span>PRICE / TIME</span>
          </div>
          {filtered.map((s, i) => (
            <article
              data-service-id={s.id}
              className={
                "menu-editorial-row " +
                (selected.includes(s.id) ? "row-selected" : "") +
                (preview?.id === s.id ? " row-preview" : "")
              }
              key={s.id}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  hover.current = true;
                  setPreviewId(s.id);
                }
              }}
              onFocusCapture={() => setPreviewId(s.id)}
            >
              <div className="menu-row-number">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="menu-row-copy">
                <span className="kicker">{s.category}</span>
                <h3>
                  <button onClick={() => setDetail(s)}>{s.name}</button>
                </h3>
                <p>{s.desc}</p>
                <button className="menu-row-info" onClick={() => setDetail(s)}>
                  Service details <Info size={12} />
                </button>
              </div>
              <div className="menu-row-price">
                <strong>{money(s.price)}</strong>
                <small>
                  <Clock size={12} />
                  {duration(s.minutes)}
                </small>
              </div>
              <button
                className="menu-row-add"
                aria-label={
                  (selected.includes(s.id) ? "Remove " : "Add ") + s.name
                }
                aria-pressed={selected.includes(s.id)}
                onClick={() => toggle(s.id)}
              >
                {selected.includes(s.id) ? (
                  <Check size={19} />
                ) : (
                  <Plus size={19} />
                )}
              </button>
            </article>
          ))}
          {!filtered.length && (
            <div className="menu-empty">
              <h3>No matching services.</h3>
              <p>Try another search or view all our demo services.</p>
              <button
                className="text-button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
              >
                Show all services
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="menu-package-head">
        <div>
          <span className="kicker">THE RITUAL EDIT</span>
          <h3>
            Better <em>together.</em>
          </h3>
        </div>
        <p>
          Suggested combinations for the demo. Prices are the sum of individual
          services, not advertised salon offers.
        </p>
      </div>
      <div className="menu-packages">
        {packages.map((p) => {
          const items = services.filter((s) => p.ids.includes(s.id));
          const price = items.reduce((a, s) => a + s.price, 0),
            time = items.reduce((a, s) => a + s.minutes, 0);
          const all = p.ids.every((id) => selected.includes(id));
          return (
            <article className="menu-package" key={p.name}>
              <img
                src={"/media/" + p.image + ".webp"}
                alt="Illustrative salon look"
              />
              <div className="menu-package-info">
                <span className="kicker">PROPOSED COMBINATION</span>
                <h4>{p.name}</h4>
                <p>{p.desc}</p>
                <small>{items.map((s) => s.name).join(" · ")}</small>
                <strong>
                  {money(price)} <span>· {duration(time)}</span>
                </strong>
                <button
                  className="menu-add"
                  disabled={all}
                  onClick={() => addPackage(p.ids)}
                >
                  {all ? <Check size={17} /> : <Plus size={17} />}{" "}
                  {all ? "Included in your selection" : "Add combination"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <div className="menu-book-summary">
        <div className="menu-summary-icon">
          <ShoppingBag size={25} />
        </div>
        <div className="menu-summary-copy">
          <span className="kicker">YOUR APPOINTMENT</span>
          <strong aria-live="polite">
            {chosen.length} service{chosen.length !== 1 ? "s" : ""} ·{" "}
            {duration(minutes)}
          </strong>
          <div className="menu-selected-chips">
            {chosen.map((s) => (
              <button
                key={s.id}
                onClick={() => toggle(s.id)}
                aria-label={"Remove " + s.name}
              >
                {s.name}
                <X size={13} />
              </button>
            ))}
          </div>
        </div>
        <div className="menu-summary-total">
          <small>ESTIMATED TOTAL</small>
          <strong>{money(total)}</strong>
        </div>
        <button className="gold-button" onClick={onBook}>
          Review & book <ArrowRight size={19} />
        </button>
      </div>
      <p className="menu-disclaimer">
        Illustrative images, services and starting prices. Final quotes may
        depend on hair length, thickness, product and consultation. Packages and
        availability require salon confirmation.
      </p>
      <dialog
        ref={dialog}
        className="menu-detail-dialog"
        onClose={() => setDetail(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDetail(null);
        }}
      >
        {detail && (
          <div className="menu-detail-content">
            <button
              className="round close-dialog"
              onClick={() => setDetail(null)}
              aria-label="Close service details"
            >
              <X />
            </button>
            <img
              src={
                "/media/" +
                (art[detail.id] || categoryArt[detail.category].image) +
                ".webp"
              }
              alt={"Illustrative " + detail.name}
            />
            <div>
              <span className="kicker">
                {detail.category} / SERVICE DETAILS
              </span>
              <h3>{detail.name}</h3>
              <p>{detail.desc}</p>
              <div className="menu-detail-meta">
                <span>
                  <Clock size={17} /> {duration(detail.minutes)}
                </span>
                <strong>From {money(detail.price)}</strong>
              </div>
              <p className="menu-detail-note">
                Your stylist will confirm suitability, exact price, service
                duration and any applicable length-based charges at
                consultation. Demo service information.
              </p>
              <button
                className="gold-button"
                onClick={() => {
                  toggle(detail.id);
                  setDetail(null);
                }}
              >
                {selected.includes(detail.id) ? (
                  <Minus size={18} />
                ) : (
                  <Plus size={18} />
                )}{" "}
                {selected.includes(detail.id)
                  ? "Remove from selection"
                  : "Add to booking"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
