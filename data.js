const MOCK_CREATORS = [
  {
    id: "ananya",
    name: "Ananya Deka",
    role: "Photographer / Art Direction",
    place: "Guwahati, Assam",
    availability: "Available from June 12",
    verified: "Portfolio Verified",
    signal: "12 completed shoots",
    equipment: "Sony A7IV, 35mm, 85mm, Godox lighting",
    tags: ["Fashion", "Editorial", "Brand Campaigns"],
    industries: ["Fashion", "Tea", "Hospitality"],
    languages: ["Assamese", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    bio:
      "Ananya creates quiet, editorial campaign imagery for fashion, food, and culture-led brands. Her work is strongest when the brief needs natural light, restrained styling, and a clear sense of place.",
  },
  {
    id: "ranjit",
    name: "Ranjit Kharsyntiew",
    role: "Cinematographer",
    place: "Shillong, Meghalaya",
    availability: "Available this month",
    verified: "Professional Verified",
    signal: "Trusted by 4 studios",
    equipment: "FX3, DJI RS3, compact lighting kit",
    tags: ["Documentary", "Music Video", "Tourism"],
    industries: ["Music", "Tourism", "NGO"],
    languages: ["Khasi", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    bio:
      "Ranjit shoots intimate brand films, artist documentaries, and location-led stories across Meghalaya and Assam with a compact, mobile production style.",
  },
  {
    id: "meyi",
    name: "Meyi Jamir",
    role: "Stylist / Creative Producer",
    place: "Dimapur, Nagaland",
    availability: "Open to travel",
    verified: "Portfolio Verified",
    signal: "Repeat collaborations",
    equipment: "Styling kit, vendor network, production crew contacts",
    tags: ["Fashion", "Textiles", "Production"],
    industries: ["Fashion", "Craft", "Editorial"],
    languages: ["Ao", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    bio:
      "Meyi brings styling, sourcing, and crew coordination to fashion and culture projects that need local fluency and careful representation.",
  },
  {
    id: "tomba",
    name: "Tomba Ningthoujam",
    role: "Editor / Motion Designer",
    place: "Imphal, Manipur",
    availability: "Available remotely",
    verified: "Basic Verified",
    signal: "Fast-response collaborator",
    equipment: "DaVinci Resolve, After Effects, 4K workflow",
    tags: ["Editing", "Motion", "Social Cuts"],
    industries: ["Startups", "Events", "Sports"],
    languages: ["Meiteilon", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
    bio:
      "Tomba edits short-form launch videos, event films, reels, and motion graphics for teams that need clear pacing and quick iteration.",
  },
  {
    id: "lalthan",
    name: "Lalthan Sangi",
    role: "Brand Designer",
    place: "Aizawl, Mizoram",
    availability: "Booking July",
    verified: "Portfolio Verified",
    signal: "6 brand systems shipped",
    equipment: "Figma, Illustrator, print-ready systems",
    tags: ["Identity", "Packaging", "Hospitality"],
    industries: ["Food", "Hospitality", "Culture"],
    languages: ["Mizo", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=900&q=80",
    bio:
      "Lalthan designs identity systems for food, hospitality, and cultural organizations with a practical eye for packaging and local rollout.",
  },
  {
    id: "nima",
    name: "Nima Lepcha",
    role: "Producer / Location Fixer",
    place: "Gangtok, Sikkim",
    availability: "Available for crews",
    verified: "Professional Verified",
    signal: "20+ field productions",
    equipment: "Location network, permits, local coordination",
    tags: ["Production", "Travel", "Permits"],
    industries: ["Tourism", "Documentary", "Outdoor"],
    languages: ["Nepali", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    bio:
      "Nima supports productions that need location planning, local coordination, permits, travel schedules, and calm on-ground execution.",
  },
  {
    id: "pahi",
    name: "Pahi Borah",
    role: "Copywriter / Brand Strategist",
    place: "Jorhat, Assam",
    availability: "Available remotely",
    verified: "Portfolio Verified",
    signal: "8 launch narratives",
    equipment: "Brand voice systems, campaign copy, scripts",
    tags: ["Strategy", "Copy", "Launch"],
    industries: ["Tea", "D2C", "Education"],
    languages: ["Assamese", "English", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    bio:
      "Pahi writes brand stories, launch copy, campaign scripts, and naming systems for founders who need regional warmth without generic startup language.",
  },
  {
    id: "lintho",
    name: "Lintho Zeliang",
    role: "Sound Recordist / Music Producer",
    place: "Kohima, Nagaland",
    availability: "Available for field shoots",
    verified: "Professional Verified",
    signal: "Festival and film credits",
    equipment: "Zoom F6, shotgun mics, lav kits, portable studio",
    tags: ["Sound", "Music", "Film"],
    industries: ["Film", "Music", "Events"],
    languages: ["English", "Hindi", "Nagamex"],
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80",
    portrait:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
    bio:
      "Lintho handles field sound, music direction, and post-production audio for films, performances, and cultural documentation.",
  },
];

const MOCK_PROJECT = {
  title: "Launch campaign for a boutique tea brand",
  location: "Guwahati + Jorhat",
  timeline: "3 weeks",
  budget: "Rs 2.5L - Rs 4L",
  deliverables: "Brand film, product photos, social cutdowns",
  roles: ["Director", "Cinematographer", "Photographer", "Editor", "Stylist", "Producer"],
};

const REGIONAL_COLLECTIONS = [
  "Guwahati brand film crew",
  "Shillong fashion shoot talent",
  "Editors available this month",
  "Designers for early-stage startups",
  "Tourism campaign collaborators",
  "Music video production teams",
  "Tea and hospitality storytellers",
  "Festival documentation crew",
];
