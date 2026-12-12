export const groups = [
  "All",
  "Haircuts",
  "Colour",
  "Treatments",
  "Beauty",
  "Bridal",
] as const;
export type Service = {
  id: string;
  name: string;
  category: string;
  price: number;
  minutes: number;
  desc: string;
};
export const services: Service[] = [
  {
    id: "wash",
    name: "Hair wash & blow dry",
    category: "Haircuts",
    price: 350,
    minutes: 30,
    desc: "Cleanse, condition and a polished finish.",
  },
  {
    id: "trim",
    name: "Classic haircut",
    category: "Haircuts",
    price: 499,
    minutes: 45,
    desc: "A considered cut and shape for your natural texture.",
  },
  {
    id: "layers",
    name: "Butterfly / layered cut",
    category: "Haircuts",
    price: 799,
    minutes: 60,
    desc: "Face-framing layers and effortless movement.",
  },
  {
    id: "fringe",
    name: "Fringe & face framing",
    category: "Haircuts",
    price: 299,
    minutes: 20,
    desc: "Refresh your look with a precision fringe.",
  },
  {
    id: "style",
    name: "Signature styling",
    category: "Haircuts",
    price: 699,
    minutes: 45,
    desc: "Soft waves, sleek finish or occasion styling.",
  },
  {
    id: "root",
    name: "Root touch-up",
    category: "Colour",
    price: 999,
    minutes: 75,
    desc: "Refresh your regrowth with a tailored shade.",
  },
  {
    id: "global",
    name: "Global hair colour",
    category: "Colour",
    price: 2499,
    minutes: 120,
    desc: "Rich, personalized all-over colour.",
  },
  {
    id: "highlights",
    name: "Highlights",
    category: "Colour",
    price: 2999,
    minutes: 150,
    desc: "Multi-dimensional ribbons of light.",
  },
  {
    id: "balayage",
    name: "Signature balayage",
    category: "Colour",
    price: 4499,
    minutes: 180,
    desc: "Hand-painted tones with a soft natural blend.",
  },
  {
    id: "spa",
    name: "Deep nourishing hair spa",
    category: "Treatments",
    price: 999,
    minutes: 60,
    desc: "A relaxing conditioning and scalp ritual.",
  },
  {
    id: "keratin",
    name: "Keratin smoothening",
    category: "Treatments",
    price: 3999,
    minutes: 180,
    desc: "A customizable smoothing consultation.",
  },
  {
    id: "botox",
    name: "Hair repair / botox",
    category: "Treatments",
    price: 3499,
    minutes: 150,
    desc: "A tailored conditioning and repair ritual.",
  },
  {
    id: "nano",
    name: "Nanoplastia consultation",
    category: "Treatments",
    price: 5999,
    minutes: 180,
    desc: "Smoothness and shine; suitability assessed first.",
  },
  {
    id: "facial",
    name: "Signature facial",
    category: "Beauty",
    price: 899,
    minutes: 60,
    desc: "A refreshing skin-care ritual.",
  },
  {
    id: "mani",
    name: "Manicure & pedicure",
    category: "Beauty",
    price: 1299,
    minutes: 75,
    desc: "Care, shape and polish.",
  },
  {
    id: "brows",
    name: "Brow shaping",
    category: "Beauty",
    price: 99,
    minutes: 15,
    desc: "Neat, natural brow definition.",
  },
  {
    id: "wax",
    name: "Waxing consultation",
    category: "Beauty",
    price: 399,
    minutes: 30,
    desc: "Select preferred areas at your consultation.",
  },
  {
    id: "party",
    name: "Party hair & makeup",
    category: "Bridal",
    price: 1999,
    minutes: 90,
    desc: "An expressive look for your celebration.",
  },
  {
    id: "bridal",
    name: "Bridal beauty trial",
    category: "Bridal",
    price: 2999,
    minutes: 120,
    desc: "Collaborate on your wedding-day look.",
  },
];
export const stylists = [
  {
    id: "any",
    name: "Any available artist",
    role: "Best available match",
    img: "care",
  },
  { id: "a", name: "Artist A", role: "Cut & colour · sample", img: "artist" },
  { id: "b", name: "Artist B", role: "Treatments · sample", img: "cut" },
  {
    id: "c",
    name: "Artist C",
    role: "Occasion styling · sample",
    img: "bridal",
  },
];
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const duration = (n: number) =>
  n >= 60
    ? Math.floor(n / 60) + "h " + (n % 60 ? (n % 60) + "m" : "")
    : n + " min";
