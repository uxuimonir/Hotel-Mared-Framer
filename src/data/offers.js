import { img } from "./img.js";

export const offers = [
  {
    title: "Stay 3, pay 2",
    slug: "stay-3-pay-2",
    tag: "Long stay",
    price: "From €380",
    summary: "Book three nights and the third one is on us. Breakfast included every morning.",
    valid: "Until 31 March",
    image: img("photo-1523191339508-68905a77d5e7", 2000, 2500),
    order: 1,
  },
  {
    title: "Bed & breakfast",
    slug: "bed-breakfast",
    tag: "Classic",
    price: "From €210",
    summary: "A full Portuguese breakfast at Sal, fresh pastries and coffee as long as you like.",
    valid: "All year",
    image: img("photo-1791208843051-ae8c46cde2a6", 2000, 2500),
    order: 2,
  },
  {
    title: "Spa ritual",
    slug: "spa-ritual",
    tag: "Wellness",
    price: "From €290",
    summary: "One night, a 60-minute treatment for two and open access to the hammam and sauna.",
    valid: "Sun – Thu",
    image: img("photo-1716893917077-5b320c1ecfec", 2000, 2500),
    order: 3,
  },
  {
    title: "Book early",
    slug: "book-early",
    tag: "Save 15%",
    price: "15% off",
    summary: "Plan 30 days ahead and save on any room. Free changes up to seven days before arrival.",
    valid: "All year",
    image: img("photo-1579991515244-f8ec47f8263d", 2000, 2500),
    order: 4,
  },
];

export function getOffer(slug) {
  return offers.find((o) => o.slug === slug);
}
