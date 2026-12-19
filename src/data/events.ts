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
      { title: "Baraat Swagat", details: "8:45 PM", location: "" },
      { title: "Dinner", details: "9:00 PM", location: "Ground Floor - Imperium, The Roman Palace, Noida" },
      { title: "Bidaai", details: "", location: "Taaron Ki Chhaon Mein" },
    ],
  },
];
export const venueDetails = [
  { name:"The Roman Palace Banquet", address:"Sector 121, Parthala Brg, Chowk, Noida, UP, 201316",
    mapUrl:map("The Roman Palace Banquet, Sector 121, Parthala Brg, Chowk, Noida, UP, 201316"), note:"Wedding" },
];
export const rsvpContacts = ["9968673372","9599070470","8802110319"];
