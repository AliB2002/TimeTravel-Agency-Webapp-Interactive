export interface Destination {
  id: string;
  era: string;
  title: string;
  tagline: string;
  description: string;
  riskLevel: "Low" | "Medium" | "High";
  duration: string;
  tags: string[];
  highlights: string[];
  tips: string[];
  images: string[];
  gradient: string;
  heroImageDefault: string;
  videoUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  era: string;
}

export const destinations: Destination[] = [
  {
    id: "prehistory",
    era: "Prehistory",
    title: "Prehistoric Era",
    tagline: "Walk with giants in a world untouched by time",
    description:
      "Journey back 65 million years to witness the majesty of dinosaurs, or explore the dawn of humanity 200,000 years ago. Experience pristine landscapes, massive creatures, and the raw beauty of Earth before civilization. Our expert paleontologists and survival specialists ensure your safety while you explore volcanic landscapes, lush primordial forests, and crystal-clear prehistoric seas.",
    riskLevel: "High",
    duration: "3-7 days",
    tags: ["Immersive", "Adventure"],
    highlights: [
      "Witness real dinosaurs in their natural habitat",
      "Explore untouched primordial forests",
      "Meet early human ancestors",
      "See volcanic landscapes and meteor showers",
      "Swim in prehistoric oceans",
    ],
    tips: [
      "Pack light, breathable clothing",
      "Follow guide instructions at all times",
      "Stay within designated safe zones",
      "Avoid direct contact with wildlife",
      "Bring high-SPF sunscreen",
    ],
    images: [
      "/images/prehistory-1.jpg",
      "/images/prehistory-2.jpg",
      "/images/prehistory-3.jpg",
    ],
    gradient: "from-amber-600 via-orange-700 to-red-900",
    heroImageDefault: "https://images.unsplash.com/photo-1569317002804-ab77bcf1bce4?w=800&q=80",
    videoUrl: "",
  },
  {
    id: "medieval",
    era: "Middle Ages",
    title: "Medieval Times",
    tagline: "Live the age of knights, castles, and legends",
    description:
      "Step into the heart of the Middle Ages, from the courts of Charlemagne to the splendor of the Renaissance. Witness jousting tournaments, explore magnificent castles, and experience the daily life of medieval society. Our historians and cultural experts guide you through royal courts, bustling markets, and ancient monasteries while ensuring modern comforts and safety.",
    riskLevel: "Medium",
    duration: "5-10 days",
    tags: ["Family-friendly", "Cultural", "Immersive"],
    highlights: [
      "Attend a royal feast in a castle",
      "Watch authentic jousting tournaments",
      "Explore medieval cities and markets",
      "Learn sword fighting from knights",
      "Visit legendary historical figures",
    ],
    tips: [
      "Learn basic medieval etiquette",
      "Dress code assistance provided",
      "Currency exchange handled on-site",
      "Vaccinations recommended",
      "Respect local customs and hierarchy",
    ],
    images: [
      "/images/medieval-1.jpg",
      "/images/medieval-2.jpg",
      "/images/medieval-3.jpg",
    ],
    gradient: "from-slate-600 via-stone-700 to-zinc-800",
    heroImageDefault: "https://images.unsplash.com/photo-1519677584237-752f8853252e?w=800&q=80",
    videoUrl: "",
  },
  {
    id: "future",
    era: "Future 2200+",
    title: "The Far Future",
    tagline: "Discover humanity's destiny among the stars",
    description:
      "Leap forward to the 23rd century and beyond, where humanity has spread across the solar system. Experience life on Mars colonies, witness interstellar travel, and explore technologies beyond imagination. Float in zero gravity, meet evolved humans, and see how our civilization flourishes in the cosmos. Our futurist guides help you navigate this advanced world.",
    riskLevel: "Low",
    duration: "4-14 days",
    tags: ["Low risk", "Family-friendly", "Futuristic"],
    highlights: [
      "Visit Mars and lunar colonies",
      "Experience zero-gravity activities",
      "Witness advanced AI and robotics",
      "Explore interstellar spacecraft",
      "See Earth from orbit",
    ],
    tips: [
      "Zero-G orientation provided",
      "Translation devices available",
      "Future tech tutorials included",
      "Dietary needs accommodated",
      "Time adjustment therapy offered",
    ],
    images: [
      "/images/future-1.jpg",
      "/images/future-2.jpg",
      "/images/future-3.jpg",
    ],
    gradient: "from-cyan-600 via-blue-700 to-indigo-900",
    heroImageDefault: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    videoUrl: "",
  },
];

export const faqs: FAQ[] = [
  {
    question: "Is time travel safe?",
    answer:
      "Absolutely! Our temporal shields protect you from paradoxes, and our expert guides ensure you never interact with anything that could alter the timeline. We have a perfect safety record across thousands of journeys.",
  },
  {
    question: "Can I bring items back from my trip?",
    answer:
      "For timeline preservation, physical items cannot be transported. However, you can capture unlimited photos and videos with our temporal-safe recording devices, and we provide detailed digital souvenirs.",
  },
  {
    question: "What if I get sick in another era?",
    answer:
      "All travelers receive comprehensive temporal immunizations before departure. Our on-site medical teams are equipped with both era-appropriate and future medical technology. Emergency extraction is always available.",
  },
  {
    question: "How do language barriers work?",
    answer:
      "Our neural translation implants (temporary and non-invasive) allow real-time translation of any language from any era. You'll communicate seamlessly with anyone you meet.",
  },
  {
    question: "Can I meet my ancestors?",
    answer:
      "While observation is permitted, direct interaction with direct ancestors is restricted to prevent paradoxes. However, you can observe from a safe temporal distance with our cloaking technology.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "Full refund up to 30 days before departure, 50% up to 7 days before. Temporal insurance is available for unexpected timeline fluctuations.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "Adventure Enthusiast",
    text: "Watching a T-Rex from the safety of our temporal bubble was the most incredible experience of my life. The guides were professional and the technology is mind-blowing!",
    era: "Prehistory",
  },
  {
    name: "James Chen",
    role: "History Professor",
    text: "As a medieval historian, I thought I knew everything about the era. Actually experiencing a royal feast at Camelot changed my entire perspective. Invaluable!",
    era: "Middle Ages",
  },
  {
    name: "Elena Rodriguez",
    role: "Tech Executive",
    text: "The future is even more amazing than sci-fi predicted. Walking through the Mars colony and seeing humanity thrive gave me hope for our species.",
    era: "Future 2200+",
  },
];

export const chatExamples = [
  "What's the best era for a family trip?",
  "I want an adrenaline-filled adventure",
  "Tell me about the safety measures",
  "What should I pack for prehistoric era?",
  "How long is the ideal first trip?",
];

export const benefits = [
  {
    title: "Absolute Safety",
    description:
      "Temporal shields and expert guides ensure zero paradox risk and complete protection.",
    icon: "shield",
  },
  {
    title: "Expert Guides",
    description:
      "Historians, scientists, and futurists who know each era intimately guide your journey.",
    icon: "users",
  },
  {
    title: "Personalized Itineraries",
    description:
      "Every trip is custom-crafted to your interests, fitness level, and curiosity.",
    icon: "sparkles",
  },
];

export const whyUs = [
  {
    title: "Proven Technology",
    description: "Over 10,000 successful temporal journeys with zero incidents.",
    icon: "cpu",
  },
  {
    title: "24/7 AI Support",
    description:
      "Our AI assistant is always available to answer questions and customize your experience.",
    icon: "bot",
  },
  {
    title: "Luxury Experience",
    description:
      "Modern comforts in any era - from climate-controlled tents to gourmet era-appropriate cuisine.",
    icon: "gem",
  },
  {
    title: "Flexible Booking",
    description:
      "Easy rescheduling, comprehensive insurance, and payment plans available.",
    icon: "calendar",
  },
];

export const stats = [
  { value: "3", label: "Eras" },
  { value: "24/7", label: "AI Support" },
  { value: "10K+", label: "Happy Travelers" },
  { value: "100%", label: "Safety Record" },
];
