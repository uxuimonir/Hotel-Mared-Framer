import { img } from "./img.js";

export const reviews = [
  { guest: "Daniel K.", quote: "“The quietest night’s sleep we’ve had in Lisbon. Staff knew our names by day two.”", from: "Berlin", stay: "Marble Suite · 4 nights", rating: "5.0", photo: img("photo-1714750977930-e7a7f4611257", 200, 200) },
  { guest: "Tomás R.", quote: "“Breakfast alone is worth the trip. The pastéis come out warm at eight.”", from: "Porto", stay: "Garden Double · 2 nights", rating: "5.0", photo: img("photo-1633625576932-348e73c45e82", 200, 200) },
  { guest: "Arjun M.", quote: "“Clean design, no fuss, and the rooftop at sunset is unreal.”", from: "London", stay: "Tagus View Room · 3 nights", rating: "4.9", photo: img("photo-1713456047082-4e844b81c494", 200, 200) },
  { guest: "Lukas B.", quote: "“I came for a week of work and stayed for two. The loft is perfect for it.”", from: "Zurich", stay: "Studio Loft · 14 nights", rating: "5.0", photo: img("photo-1714750977930-e7a7f4611257", 200, 200) },
  { guest: "Hiro S.", quote: "“Thoughtful in every detail, from the soaps to the playlist in the lift.”", from: "Tokyo", stay: "Terrace Suite · 5 nights", rating: "4.9", photo: img("photo-1633625576932-348e73c45e82", 200, 200) },
  { guest: "Marco V.", quote: "“Central but calm. Walked everywhere and came back to total silence.”", from: "Milan", stay: "Courtyard Room · 3 nights", rating: "4.8", photo: img("photo-1713456047082-4e844b81c494", 200, 200) },
];

export const experiences = [
  { title: "Sal Restaurant", slug: "sal-restaurant", category: "Dining", summary: "Seasonal Portuguese cooking. Fish from the morning market, vegetables from Sintra.", hours: "Daily · 07:00 – 23:00", image: img("photo-1616671276441-2f2c277b8bf9", 2000, 2500) },
  { title: "Vidro Wine Bar", slug: "vidro-wine-bar", category: "Bar", summary: "Two hundred natural wines, small plates and a long marble bar.", hours: "Daily · 17:00 – 01:00", image: img("photo-1771995356602-6548d587af25", 2000, 2500) },
  { title: "Hammam & Spa", slug: "hammam-spa", category: "Wellness", summary: "Warm stone, steam and slow treatments. Booking recommended.", hours: "Daily · 09:00 – 21:00", image: img("photo-1716893933701-73d59789bba7", 2000, 2500) },
  { title: "Rooftop Pool", slug: "rooftop-pool", category: "Leisure", summary: "A heated pool above the red roofs, with towels and drinks on the deck.", hours: "Apr – Oct · 08:00 – 20:00", image: img("photo-1776763255585-719989919bc0", 2000, 2500) },
  { title: "City Walks", slug: "city-walks", category: "Discover", summary: "Our concierge maps a slow walk through Alfama, Graça and the old tram lines.", hours: "On request", image: img("photo-1533421821268-87e42c1d70b0", 2000, 2500) },
  { title: "Sauna Room", slug: "sauna-room", category: "Wellness", summary: "Cedar sauna and cold plunge. Ten minutes in, two minutes out, repeat.", hours: "Daily · 07:00 – 22:00", image: img("photo-1583417657209-d3dd44dc9c09", 2000, 2500) },
];

export const faq = [
  { q: "What time is check-in and check-out?", a: "Check-in from 15:00, check-out until 12:00. Ask for early arrival or late departure and we’ll do our best.", open: true },
  { q: "Is breakfast included?", a: "Most rates include breakfast at Sal. You can add it to any room for €24 per person." },
  { q: "Do you have parking?", a: "We partner with a garage two minutes away. Valet costs €28 per night." },
  { q: "Can I cancel my booking?", a: "Flexible rates cancel free up to 48 hours before arrival. Book-early rates are non-refundable." },
  { q: "Are pets welcome?", a: "Small dogs are welcome in Garden and Courtyard rooms, with a bed and bowl waiting." },
  { q: "How far is the airport?", a: "About 20 minutes by car. We can arrange a private transfer for €45." },
];

export const services = [
  { number: "(01)", title: "Breakfast at Sal", text: "Served until 11:00, pastries baked downstairs.", image: img("photo-1728051104003-aa16971b44b3", 1600, 1200) },
  { number: "(02)", title: "Rooftop pool", text: "Heated and open April to October.", image: img("photo-1774284498049-eee34f796ce7", 1600, 1200) },
  { number: "(03)", title: "Hammam & sauna", text: "Warm stone and cedar, free for guests.", image: img("photo-1712659604528-b179a3634560", 1600, 1200) },
  { number: "(04)", title: "Late check-out", text: "Until 14:00 when the room is free.", image: img("photo-1731336478850-6bce7235e320", 1600, 1200) },
  { number: "(05)", title: "Airport transfer", text: "A private car in about 20 minutes.", image: img("photo-1655827763440-7905302b75ff", 1600, 1200) },
  { number: "(06)", title: "Concierge", text: "Tables, tickets and slow city walks.", image: img("photo-1566073771259-6a8506099945", 1600, 1200) },
];

export const menu = [
  { name: "Oysters & lemon", course: "Raw bar", price: "€18", note: "Six Sado oysters on ice, lemon and shallot", venue: "Sal", image: img("photo-1729269524124-1645db0b0ff5", 1200, 1500) },
  { name: "Grilled octopus", course: "Main", price: "€29", note: "Olive oil, crushed potato, a glass of Douro red", venue: "Sal", image: img("photo-1535980156496-87fc2cfcb832", 1200, 1500) },
  { name: "Catch of the day", course: "Main", price: "€32", note: "Whole fish from Peniche, grilled over charcoal", venue: "Sal", image: img("photo-1600175074394-f2f4c500f7ea", 1200, 1500) },
  { name: "Sea bass", course: "Main", price: "€31", note: "Crisp skin, spring vegetables, beurre blanc", venue: "Sal", image: img("photo-1603072996786-fc5ba4d47e18", 1200, 1500) },
  { name: "Salmon, greens", course: "Main", price: "€27", note: "Seared salmon, wilted greens, cucumber salsa", venue: "Sal", image: img("photo-1467003909585-2f8a72700288", 1200, 1500) },
  { name: "Pastéis de nata", course: "Dessert", price: "€6", note: "Warm from the oven, cinnamon and sugar", venue: "Sal", image: img("photo-1716360806681-b4defdfba134", 1200, 1500) },
  { name: "Chocolate fondant", course: "Dessert", price: "€12", note: "Dark chocolate, soft centre, sea salt", venue: "Sal", image: img("photo-1638518963806-4d27451f3fa2", 1200, 1500) },
  { name: "Vidro martini", course: "Drinks", price: "€14", note: "Gin, dry vermouth, lemon twist", venue: "Vidro", image: img("photo-1638884896143-f1b2501e9a61", 1200, 1500) },
  { name: "Sal sour", course: "Drinks", price: "€13", note: "Pisco, lime, egg white, bitters", venue: "Vidro", image: img("photo-1615887026505-00283cf0ff83", 1200, 1500) },
];

export const nav = [
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Offers", href: "/offers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Offers", href: "/offers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Room Details", href: "/rooms/courtyard-room" },
  { label: "Offer Details", href: "/offers/stay-3-pay-2" },
];

export const gallery = [
  img("photo-1631049307264-da0ec9d70304", 800, 1000),
  img("photo-1616671276441-2f2c277b8bf9", 800, 1000),
  img("photo-1776763255585-719989919bc0", 800, 1000),
  img("photo-1533421821268-87e42c1d70b0", 800, 1000),
  img("photo-1716893933701-73d59789bba7", 800, 1000),
];
