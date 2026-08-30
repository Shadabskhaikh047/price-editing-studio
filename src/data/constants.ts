// ── Service type & data ──────────────────────────────────────────────
export interface Service {
  icon: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: "smartphone",
    title: "Reels & Shorts",
    description:
      "High-retention, fast-paced edits designed for vertical platforms to maximize engagement and virality.",
  },
  {
    icon: "play_arrow",
    title: "YouTube Videos",
    description:
      "Narrative-driven long-form content with seamless transitions, sound design, and audience retention strategies.",
  },
  {
    icon: "movie",
    title: "Corporate Films",
    description:
      "Premium brand storytelling, documentaries, and promotional videos that elevate your corporate identity.",
  },
  {
    icon: "favorite",
    title: "Wedding Editing",
    description:
      "Emotional, cinematic wedding highlights and full-length films that beautifully capture your special day.",
  },
  {
    icon: "palette",
    title: "Color Grading",
    description:
      "Professional color correction and grading to achieve a distinct mood and high-end cinematic look.",
  },
  {
    icon: "animation",
    title: "Motion Graphics",
    description:
      "Custom title sequences, lower thirds, and visual effects to add a dynamic layer to your footage.",
  },
];

// ── Portfolio type & data ────────────────────────────────────────────
export interface PortfolioProject {
  title: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  /** Tailwind grid classes for bento layout */
  gridClass: string;
  titleSize: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Neon Drift Campaign",
    category: "COMMERCIAL",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALc0RTggq3_1lFGrGhgy5U2CuyLcYgMw_2BWc16Z1cGCqH1G2vzzTfB-EPfVjtpetoEj5LVWP8wZJM6dne8m1b0k3VscV5rpmNjoP1RyooV9k8mDlUR8vW-oqDj9k4isSxJu-RlYGmXlHTcJRQVhzbyEVimSrED0Uhy5EHNVD-jpa5GyKOV1F_3R4s7BJ5LsG_37CGDRIDy-SGDLwYAotHLE_3HkFq68RRnwaxHUIoVi5C9huOo1dd",
    imageAlt:
      "Cinematic sports-car commercial shot at night through neon-lit rain-soaked streets with electric orange colour grading",
    gridClass: "md:col-span-2 md:row-span-2",
    titleSize: "text-xl md:text-2xl",
  },
  {
    title: "Midnight Echoes",
    category: "MUSIC VIDEO",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDg9O4Hpmp7TipoKLS-KPpPzq13jSERW1dMRcXwE31pr86pz366s7tdNEdz-gPCYtMOQd9Z4erVa8Ip9M9xp5Ql-bvGv3rLZntCl4vGfAISgp172KQFKdh5ZCkV2zkLLDb6CFjPv2OU1P1X0lL9UZuWTFtAqIdBOOD6LXf1pW-NVhvOt17IiFpfCHHEIUSyx_orqersIKkyfyLVrDcmXpNpFQl6mSquqQH61DrghfVHLWvuDB8L1awd",
    imageAlt:
      "Energetic music-video scene of an artist performing under dramatic stage lighting with deep blues and cinematic contrast",
    gridClass: "md:col-span-2",
    titleSize: "text-lg md:text-xl",
  },
  {
    title: "Summit Views",
    category: "DOCUMENTARY",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAf56a7UYdAhyeXynC8gQyv_OebSq4FWCi-esZjGWop_s2yIQV3k63qnvHK4tAmiNf1A80dOugnDGJrfzci1AJmm6I7qotVABZBI6NAfcMarQggyeV3oOML8H4tjOmJbFIMYwx5WIREOFGsGEYJGLaSgcZfkkB7r0xS7pcsnXsW73he4oM5p0D7xNG7jTBkyXVAIuKXQl9RcYdna7VJakbiQJl2vFUTtm2GzTR9GAPtEygvA00rA5qr",
    imageAlt:
      "Aerial drone shot of misty mountain landscape at dawn with cinematic teal and golden-hour colour grading",
    gridClass: "",
    titleSize: "text-lg",
  },
  {
    title: "Aura & Liam",
    category: "WEDDING",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWHkGMvxi90kJS73pmBpAtABME2YNaKJiRLMph-mWnlwc1gBAZm1r30CstjFvQkfWzSELJ1EiP58d8mQEXWWaRfoOBeQrlA6Pyv5qUAYeHPt-W0lYz5fJaunKaFiXzKIBTM345Xd8UVfrLEJEBFS2wnyjCyGoBa-MGiuWk4kQhLO4CPZj-v3pKCJh0CHJtQN4NFCZkNN9R4XZ_yPLPPxDJ_AIfA3vp6ArXab8zC7VSpL9sNo_lzBKr",
    imageAlt:
      "Romantic wedding couple dancing under warm fairy lights with soft bokeh and cinematic shallow depth of field",
    gridClass: "",
    titleSize: "text-lg",
  },
];

// ── "Why us" feature type & data ─────────────────────────────────────
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "speed",
    title: "Fast Turnaround",
    description:
      "Efficient workflows guarantee delivery within agreed timelines without compromising quality.",
  },
  {
    icon: "high_quality",
    title: "Cinematic Quality",
    description:
      "Industry-standard color grading and sound design elevate your footage to film-grade aesthetic.",
  },
  {
    icon: "payments",
    title: "Competitive Pricing",
    description:
      "Transparent packages tailored for independent creators and established luxury brands alike.",
  },
  {
    icon: "autorenew",
    title: "Unlimited Revisions",
    description:
      "We iterate until you are 100% satisfied. Your vision is paramount to our final delivery.",
  },
];

// ── Testimonial type & data ──────────────────────────────────────────
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Prince Editing Studio transformed our raw footage into a cinematic masterpiece. Their attention to pacing and colour grading is unmatched in Delhi.",
    author: "Rahul Kapoor",
    role: "Director, Kapoor Productions",
  },
  {
    quote:
      "My YouTube channel grew 3x after switching to Prince Editing Studio. The retention-focused cuts and sound design keep my audience hooked.",
    author: "Priya Sharma",
    role: "YouTuber, 1.2M Subscribers",
  },
  {
    quote:
      "They delivered our corporate brand film in record time — and the quality exceeded every expectation. Professional, responsive, and exceptionally talented.",
    author: "Arjun Mehta",
    role: "Marketing Head, Nexus Group",
  },
];

// ── Pricing type & data ──────────────────────────────────────────────
export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "per video",
    description: "Perfect for solo creators who need quick, polished edits.",
    features: [
      "Up to 10-minute edit",
      "Basic colour correction",
      "Background music sourcing",
      "2 revision rounds",
      "48-hour delivery",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "₹14,999",
    period: "per video",
    description:
      "For brands and creators who demand cinematic-grade production.",
    features: [
      "Up to 30-minute edit",
      "Cinematic colour grading",
      "Custom sound design & SFX",
      "Motion graphics & titles",
      "Unlimited revisions",
      "24-hour priority delivery",
    ],
    highlighted: true,
    cta: "Start Project",
  },
  {
    name: "Studio",
    price: "₹39,999",
    period: "per month",
    description:
      "Full-service editing partnership for high-volume content teams.",
    features: [
      "Up to 8 videos per month",
      "Dedicated editor assigned",
      "Advanced VFX & compositing",
      "Brand kit integration",
      "Unlimited revisions",
      "Same-day rush available",
    ],
    highlighted: false,
    cta: "Contact Us",
  },
];

// ── Navigation links ─────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "SERVICES", href: "#services" },
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "PRICING", href: "#pricing" },
  { label: "TESTIMONIALS", href: "#testimonials" },
];

// ── Social links ─────────────────────────────────────────────────────
export interface SocialLink {
  label: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "VIMEO", href: "https://vimeo.com" },
  { label: "LINKEDIN", href: "https://linkedin.com" },
  { label: "CONTACT", href: "#contact" },
];
