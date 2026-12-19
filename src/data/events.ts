export type WeddingEvent = {
  id: "wedding";
  dateLabel: string;
  title: string;
  eyebrow: string;
  particle: "leaf" | "marigold" | "rose";
  venue: string;
  subEvents: { title: string; details: string; location?: string }[];
};
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const events: WeddingEvent[] = [
  {
    id: "wedding",
    dateLabel: "Thursday · 25 February 2027",
    title: "Wedding",
    eyebrow: "Together, begins a beautiful forever",
    particle: "rose",
    venue: "The Roman Palace Banquet, Sector 121, Parthala Brg, Chowk, Noida, UP, 201316",
    subEvents: [
      { title: "Ghudchadi", details: "6:00 PM", location: "At Maharaja Agrasen Bhawan, Noida," },
      { title: "Chadhat", details: "7:30 PM", location: "Near The Roman Palace, Noida" },
      { title: "Dinner", details: "9:00 PM", location: "Ground Floor - Imperium, The Roman Palace, Noida" },
    ],
  },
];
export const venueDetails = [
  { name:"Maharaja Agrasen Bhawan", address:"Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh – 201307",
    mapUrl:map("Maharaja Agrasen Bhawan, Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh 201307"), note:"Ghudchadi" },
  { name:"The Roman Palace Banquet", address:"Sector 121, Parthala Brg, Chowk, Noida, UP, 201316",
    mapUrl:map("The Roman Palace Banquet, Sector 121, Parthala Brg, Chowk, Noida, UP, 201316"), note:"Wedding" },
];
export const rsvpContacts = ["9811603807","8130286942","8800184598","8527503992"];
