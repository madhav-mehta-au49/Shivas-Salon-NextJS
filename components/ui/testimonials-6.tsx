"use client";
import { useState } from "react";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
type Testimonial = { quote: string; name: string; role: string };
const testimonials: Testimonial[] = [
  {
    quote: "Very nice and such a beautiful look. Thanks Shiva’s salon 🥰",
    name: "Priya Ba Vegad",
    role: "Google review",
  },
  {
    quote:
      "Wonderful experience, quality work and friendly nature of all professionals.",
    name: "Google reviewer",
    role: "Google review",
  },
  {
    quote: "Good staff. Amazing service and very professional staff!",
    name: "Google reviewer",
    role: "Google review",
  },
  {
    quote:
      "I like the staffs nature also they are providing best services ... in reasonable price.",
    name: "Soniya Gohil",
    role: "Google review",
  },
  {
    quote:
      "If you are go for hair cut this place was good but this salon was not good for hair colour",
    name: "Anjali Dave",
    role: "Google review",
  },
  {
    quote: "Superb work ...in bhavnagar I have experience....",
    name: "Google reviewer",
    role: "Google review",
  },
];
const columns = [
  testimonials.slice(0, 2),
  testimonials.slice(2, 4),
  testimonials.slice(4, 6),
];
const maps =
  "https://www.google.com/maps/search/?api=1&query=The+Shivas+Salon+Nirmal+Plaza+Bhavnagar";
function TestimonialsCard({ testimonial: t }: { testimonial: Testimonial }) {
  return (
    <figure className="testimonial-card">
      <div className="testimonial-top">
        <span className="google-letter" aria-hidden="true">
          G
        </span>
        <span>GOOGLE REVIEW</span>
      </div>
      <blockquote>“{t.quote}”</blockquote>
      <figcaption>
        <Avatar className="size-10">
          <AvatarFallback className="testimonial-avatar">
            {t.name
              .split(" ")
              .map((x) => x[0])
              .slice(0, 2)
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <cite>{t.name}</cite>
          <small>{t.role}</small>
        </div>
      </figcaption>
    </figure>
  );
}
export function TestimonialsSection() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="reviews-motion section" id="reviews">
      <div className="section-label">
        <span>06 / KIND WORDS</span>
        <span>THE COMMUNITY</span>
      </div>
      <div className="reviews-intro">
        <span className="review-pill">
          <span className="google-letter">G</span> GOOGLE REVIEWS
        </span>
        <h2>
          Beauty, in <em>their words.</em>
        </h2>
        <div className="review-score">
          <strong>4.9</strong>
          <span aria-label="4.9 out of 5 stars">★★★★★</span>
          <small>95 reviews*</small>
        </div>
        <p>Hear what the community has shared about their salon experience.</p>
      </div>
      <div className="review-sliders">
        <InfiniteSlider
          className="review-column-mobile"
          speed={30}
          speedOnHover={15}
          paused={paused}
        >
          {testimonials.map((t, i) => (
            <TestimonialsCard key={i} testimonial={t} />
          ))}
        </InfiniteSlider>
        <InfiniteSlider speed={30} speedOnHover={15} paused={paused}>
          {columns[0].map((t, i) => (
            <TestimonialsCard key={i} testimonial={t} />
          ))}
        </InfiniteSlider>
        <InfiniteSlider
          className="review-column-two"
          speed={50}
          speedOnHover={25}
          paused={paused}
        >
          {columns[1].map((t, i) => (
            <TestimonialsCard key={i} testimonial={t} />
          ))}
        </InfiniteSlider>
        <InfiniteSlider
          className="review-column-three"
          speed={35}
          speedOnHover={17}
          paused={paused}
        >
          {columns[2].map((t, i) => (
            <TestimonialsCard key={i} testimonial={t} />
          ))}
        </InfiniteSlider>
      </div>
      <div className="reviews-actions">
        <button
          className="round"
          aria-pressed={paused}
          aria-label={
            paused ? "Resume review animation" : "Pause review animation"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
        <a className="text-button" href={maps} target="_blank" rel="noreferrer">
          Find Google reviews <ArrowUpRight size={16} />
        </a>
      </div>
      <p className="micro">
        *Rating, count and excerpts supplied in project brief; not live
        verified. Profile initials are used instead of customer photos.
      </p>
    </section>
  );
}
export default TestimonialsSection;
