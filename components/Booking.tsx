"use client";
import { useEffect, useMemo, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CalendarDays,
  Clock,
  CreditCard,
  Scissors,
  X,
  Plus,
  Minus,
  LockKeyhole,
} from "lucide-react";
import QRCode from "qrcode";
import { AppointmentPicker } from "@/components/ui/appointment-picker";
import { services, stylists, money, duration } from "./catalog";
import {
  bookingTotals,
  availableArtist,
  availableStartTimes,
} from "@/lib/booking";
type Reservation = {
  id: string;
  date: string;
  slot: string;
  stylist: string;
  minutes: number;
  total: number;
  services: string[];
};
const key = "shivas-demo-reservations-v2";
const dateKey = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
const slotLabel = (n: number) => {
  const h = Math.floor(n / 60);
  return (
    (h % 12 || 12) +
    ":" +
    String(n % 60).padStart(2, "0") +
    " " +
    (h >= 12 ? "PM" : "AM")
  );
};
export default function Booking({
  selected,
  setSelected,
  close,
  initialArtist,
}: {
  initialArtist: string;
  selected: string[];
  setSelected: (v: string[]) => void;
  close: () => void;
}) {
  const panel = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0),
    [artist, setArtist] = useState(initialArtist),
    [day, setDay] = useState(""),
    [slot, setSlot] = useState(""),
    [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [email, setEmail] = useState(""),
    [qr, setQr] = useState(""),
    [ref, setRef] = useState(""),
    [saved, setSaved] = useState<Reservation[]>([]),
    [error, setError] = useState("");
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panel.current) return;
      const nodes = Array.from(
        panel.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]),input:not([disabled]),a[href]",
        ),
      );
      if (!nodes.length) return;
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, []);
  const { chosen, total, minutes } = bookingTotals(services, selected);
  const dates = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return {
          key: dateKey(d),
          label: d.toLocaleDateString("en-IN", { weekday: "short" }),
          num: d.getDate(),
          month: d.toLocaleDateString("en-IN", { month: "short" }),
        };
      }),
    [],
  );
  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {}
    setDay(dates[0].key);
  }, [dates]);
  useEffect(() => {
    setSlot("");
  }, [artist, day, minutes]);
  useEffect(() => {
    if (step === 4) {
      const id = "SHV-" + crypto.randomUUID().slice(0, 8).toUpperCase();
      setRef(id);
      QRCode.toDataURL(
        "SHIVAS DEMO ONLY | " +
          id +
          " | INR " +
          total +
          " | NOT A PAYMENT CODE",
        { width: 220, margin: 2, color: { dark: "#18130d", light: "#fffdf8" } },
      )
        .then(setQr)
        .catch(() =>
          setError("QR preview unavailable. You can still simulate checkout."),
        );
    }
  }, [step, total]);
  const artists =
    artist === "any" ? stylists.slice(1).map((a) => a.id) : [artist];
  const available = (start: number) =>
    availableArtist(artists, saved, day, start, minutes);
  const slots = availableStartTimes(
    minutes,
    day === dateKey(new Date()),
    new Date().getHours() * 60 + new Date().getMinutes(),
  );
  const valid =
    step === 0
      ? chosen.length > 0
      : step === 1
        ? !!artist
        : step === 2
          ? !!slot && !!day && !!available(Number(slot))
          : step === 3
            ? name.trim().length >= 2 &&
              /^[6-9]\d{9}$/.test(phone) &&
              (!email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            : true;
  const toggle = (id: string) =>
    setSelected(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id],
    );
  function confirm() {
    let current: Reservation[] = [];
    try {
      current = JSON.parse(localStorage.getItem(key) || "[]");
    } catch {}
    const start = Number(slot);
    const a = availableArtist(artists, current, day, start, minutes);
    if (!a) {
      setError("This slot has been taken in the demo. Choose another.");
      setSaved(current);
      setStep(2);
      setSlot("");
      return;
    }
    const r = {
      id: ref,
      date: day,
      slot,
      stylist: a,
      minutes,
      total,
      services: selected,
    };
    try {
      localStorage.setItem(key, JSON.stringify([...current, r]));
    } catch {
      setError("Browser storage unavailable; confirmation will not persist.");
    }
    setStep(5);
  }
  const labels = ["Services", "Artist", "Schedule", "Details", "Payment"];
  return (
    <div
      className="booking-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        ref={panel}
        className="booking-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Appointment booking"
      >
        <header className="book-head">
          <div>
            <span className="kicker">SHIVA'S / APPOINTMENTS</span>
            <h2>Reserve your chair.</h2>
          </div>
          <button className="round" onClick={close} aria-label="Close booking">
            <X />
          </button>
        </header>
        <div className="booking-progress">
          {labels.map((l, i) => (
            <div key={l} className={step >= i ? "active" : ""}>
              <span>{step > i ? <Check size={13} /> : i + 1}</span>
              <small>{l}</small>
            </div>
          ))}
        </div>
        <div className="booking-body" data-lenis-prevent>
          {step === 0 && (
            <>
              <h3>What are we doing today?</h3>
              <p>
                Choose one or more services. All prices are illustrative demo
                estimates.
              </p>
              <div className="book-services">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => toggle(s.id)}
                    className={selected.includes(s.id) ? "chosen" : ""}
                  >
                    <span>
                      <b>{s.name}</b>
                      <small>
                        {duration(s.minutes)} · {s.category}
                      </small>
                    </span>
                    <strong>{money(s.price)}</strong>
                    {selected.includes(s.id) ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h3>Meet your artist.</h3>
              <p>Select a sample stylist or the next available artist.</p>
              <div className="artist-choices">
                {stylists.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setArtist(a.id)}
                    className={artist === a.id ? "chosen" : ""}
                  >
                    <img
                      src={"/media/" + a.img + ".webp"}
                      alt="Illustrative stylist"
                    />
                    <span>
                      <b>{a.name}</b>
                      <small>{a.role}</small>
                    </span>
                    {artist === a.id && <Check size={19} />}
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h3>Find your moment.</h3>
              <p>Demo availability · opening hours are illustrative.</p>
              <AppointmentPicker
                day={day}
                onDay={setDay}
                slot={slot}
                onSlot={setSlot}
                slots={slots}
                available={available}
                slotLabel={slotLabel}
              />
            </>
          )}
          {step === 3 && (
            <>
              <h3>Tell us about you.</h3>
              <p>
                For this demo, your contact information is not transmitted or
                stored.
              </p>
              <div className="book-fields">
                <label>
                  Full name
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  Mobile number (+91)
                  <input
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="10-digit number"
                    inputMode="numeric"
                    autoComplete="tel"
                  />
                </label>
                <label>
                  Email (optional)
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>
            </>
          )}
          {step === 4 && (
            <>
              <h3>Review & demo payment.</h3>
              <div className="summary">
                <div>
                  <CalendarDays size={18} />
                  {day} · {slotLabel(Number(slot))}
                </div>
                <div>
                  <Scissors size={18} />
                  {stylists.find((a) => a.id === artist)?.name}
                </div>
                <div>
                  <Clock size={18} />
                  {duration(minutes)}
                </div>
                {chosen.map((s) => (
                  <div key={s.id}>
                    <span>{s.name}</span>
                    <b>{money(s.price)}</b>
                  </div>
                ))}
                <div className="summary-total">
                  Estimated total <b>{money(total)}</b>
                </div>
              </div>
              <div className="qr-box">
                {qr && <img src={qr} alt="Non-payment demonstration QR code" />}
                <span>
                  <LockKeyhole size={15} /> DEMO QR · NOT A UPI CODE
                </span>
                <p>
                  No money will be collected. Simulate payment to complete the
                  demonstration.
                </p>
              </div>
            </>
          )}
          {step === 5 && (
            <div className="book-success">
              <div className="success-circle">
                <Check size={45} />
              </div>
              <h3>You're on the list.</h3>
              <p>
                Demo booking created. No real appointment or payment was made.
              </p>
              <div className="reference">{ref}</div>
              <p>
                {day} · {slotLabel(Number(slot))} · {duration(minutes)}
              </p>
              <button className="gold-button" onClick={close}>
                Back to the studio <ArrowRight size={19} />
              </button>
            </div>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
        {step < 5 && (
          <footer className="book-footer">
            <div>
              <small>
                {chosen.length} service{chosen.length !== 1 ? "s" : ""} ·{" "}
                {duration(minutes)}
              </small>
              <strong>{money(total)}</strong>
            </div>
            <div className="book-actions">
              {step > 0 && (
                <button
                  className="round"
                  onClick={() => {
                    setStep(step - 1);
                    setError("");
                  }}
                  aria-label="Previous booking step"
                >
                  <ArrowLeft />
                </button>
              )}
              <button
                className="gold-button"
                disabled={!valid || (step === 4 && !ref)}
                onClick={() => {
                  setError("");
                  if (step === 4) confirm();
                  else setStep(step + 1);
                }}
              >
                {step === 4 ? "Simulate payment" : "Continue"}
                {step === 4 ? (
                  <CreditCard size={18} />
                ) : (
                  <ArrowRight size={18} />
                )}
              </button>
            </div>
          </footer>
        )}
      </section>
    </div>
  );
}
