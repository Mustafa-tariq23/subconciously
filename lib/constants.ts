/**
 * lib/constants.ts
 * Central repository for all static data used across the site.
 * Import from "@/lib/constants" — do not duplicate data in component files.
 */

import {
  // Hero
  Brain,
  Sparkles,
  TrendingUp,
  Target,
  Headphones,
  Crown,
  // MeetExpert
  Award,
  BookOpen,
  Users,
  Zap,
  // IssuesShowcase
  Moon,
  // SubscribeSteps
  Download,
  // SiteFooter
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";

/* ─── Shared types ───────────────────────────────────────────────────────── */

export interface Testimonial {
  name: string;
  detail: string;
  quote: string;
  tag: string;
  tagClass: string;
  avatar: string;
  avatarGradient: string;
}

export interface FeaturedSession {
  title: string;
  category: string;
  Icon: LucideIcon;
  sessions: number;
  duration: string;
  listeners: string;
  gradFrom: string;
  gradTo: string;
}

export interface Step {
  number: string;
  icon: LucideIcon;
  label: string;
  headline: string;
  body: string;
  accent: string;
  glowColor: string;
  gradFrom: string;
  gradTo: string;
}

/* ─── HeroSection ────────────────────────────────────────────────────────── */

export const TRUSTED: { name: string; Icon: LucideIcon }[] = [
  { name: "Anxiety Relief", Icon: Brain },
  { name: "Deep Sleep", Icon: Sparkles },
  { name: "Confidence", Icon: TrendingUp },
  { name: "Stress & Burnout", Icon: Target },
  { name: "Focus & Clarity", Icon: Headphones },
  { name: "Phobia Relief", Icon: Crown },
];

export const AVATAR_COLORS = ["#7a5ae6", "#e64a87", "#5e43c7", "#a78bfa"];
export const AVATAR_LABELS = ["A", "B", "C", "D"];

/* ─── TestimonialWall ────────────────────────────────────────────────────── */

export const TESTIMONIAL_ROW_A: Testimonial[] = [
  {
    name: "Sarah M.",
    detail: "Anxiety relief · 3 months",
    quote:
      "I used to lie awake dreading tomorrow. Three weeks in, I sleep like I'm 12 again. I can't explain the science — I'm just endlessly grateful.",
    tag: "Sleep",
    tagClass: "text-violet-400 bg-violet-400/10",
    avatar: "SM",
    avatarGradient: "linear-gradient(135deg, #7a5ae6, #5e43c7)",
  },
  {
    name: "James R.",
    detail: "Confidence · 6 weeks",
    quote:
      "The confidence track rewired how I walk into a boardroom. My team noticed the change before I even did.",
    tag: "Confidence",
    tagClass: "text-emerald-400 bg-emerald-400/10",
    avatar: "JR",
    avatarGradient: "linear-gradient(135deg, #059669, #0d9488)",
  },
  {
    name: "Aisha T.",
    detail: "Mindset reset · 2 months",
    quote:
      "I've tried therapy, journaling, cold showers. This is the only thing that actually stuck. The change feels cellular — it came from somewhere deep.",
    tag: "Mindset",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "AT",
    avatarGradient: "linear-gradient(135deg, #a21caf, #7c3aed)",
  },
  {
    name: "Daniel K.",
    detail: "Habit change · 8 weeks",
    quote:
      "Quit a 10-year smoking habit after 6 sessions. My doctor is baffled. I could feel something shifting in real time.",
    tag: "Habit",
    tagClass: "text-amber-400 bg-amber-400/10",
    avatar: "DK",
    avatarGradient: "linear-gradient(135deg, #d97706, #b45309)",
  },
  {
    name: "Priya S.",
    detail: "Anxiety relief · 5 weeks",
    quote:
      "The subconscious really does respond to this. I didn't believe it at first. Now I recommend it to everyone I care about.",
    tag: "Anxiety",
    tagClass: "text-pink-400 bg-pink-400/10",
    avatar: "PS",
    avatarGradient: "linear-gradient(135deg, #e64a87, #cc3f77)",
  },
  {
    name: "Marcus W.",
    detail: "Anxiety · 4 weeks",
    quote:
      "Worth 10x the price. Anxiety that plagued me for years — gone in three weeks. I feel like myself for the first time in a decade.",
    tag: "Anxiety",
    tagClass: "text-pink-400 bg-pink-400/10",
    avatar: "MW",
    avatarGradient: "linear-gradient(135deg, #7a5ae6, #e64a87)",
  },
  {
    name: "Lena H.",
    detail: "Emotional healing · ongoing",
    quote:
      "I cried during my first session. Happy tears. Something deep unlocked and I haven't been the same since — in the best way possible.",
    tag: "Healing",
    tagClass: "text-rose-400 bg-rose-400/10",
    avatar: "LH",
    avatarGradient: "linear-gradient(135deg, #e11d48, #be185d)",
  },
];

export const TESTIMONIAL_ROW_B: Testimonial[] = [
  {
    name: "Omar F.",
    detail: "Sleep anxiety · 6 weeks",
    quote:
      "I fall asleep before the session even ends. My wife says I've stopped grinding my teeth. That alone was worth every penny.",
    tag: "Sleep",
    tagClass: "text-violet-400 bg-violet-400/10",
    avatar: "OF",
    avatarGradient: "linear-gradient(135deg, #5e43c7, #7a5ae6)",
  },
  {
    name: "Clara B.",
    detail: "Self-worth · 3 months",
    quote:
      "I stopped apologising for existing. That's what this did for me. I don't have another way to describe it.",
    tag: "Confidence",
    tagClass: "text-emerald-400 bg-emerald-400/10",
    avatar: "CB",
    avatarGradient: "linear-gradient(135deg, #10b981, #059669)",
  },
  {
    name: "Reuben A.",
    detail: "Focus & productivity · 1 month",
    quote:
      "The deep focus sessions are unreal. I used to need coffee by noon. Now I put headphones on and the flow state just switches on.",
    tag: "Focus",
    tagClass: "text-sky-400 bg-sky-400/10",
    avatar: "RA",
    avatarGradient: "linear-gradient(135deg, #0284c7, #0369a1)",
  },
  {
    name: "Nadia V.",
    detail: "Phobia release · 7 weeks",
    quote:
      "I flew to Japan alone last month. First flight in 11 years. I genuinely could not have done this without Subconsciously.",
    tag: "Fear",
    tagClass: "text-amber-400 bg-amber-400/10",
    avatar: "NV",
    avatarGradient: "linear-gradient(135deg, #f59e0b, #d97706)",
  },
  {
    name: "Tom W.",
    detail: "Performance anxiety · 2 months",
    quote:
      "I'm a musician. Stage fright nearly ended my career. After 8 weeks I played to 2,000 people — completely present, zero fear.",
    tag: "Performance",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "TW",
    avatarGradient: "linear-gradient(135deg, #7c3aed, #a21caf)",
  },
  {
    name: "Elena S.",
    detail: "Self-sabotage · ongoing",
    quote:
      "I used to derail every good thing in my life. Subconsciously helped me finally see the pattern — and break it for good.",
    tag: "Mindset",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "ES",
    avatarGradient: "linear-gradient(135deg, #e64a87, #7a5ae6)",
  },
  {
    name: "Kevin L.",
    detail: "Stress relief · 5 weeks",
    quote:
      "My resting heart rate dropped 11 bpm in a month. My cardiologist asked what I changed. I said: hypnotherapy. He subscribed.",
    tag: "Stress",
    tagClass: "text-teal-400 bg-teal-400/10",
    avatar: "KL",
    avatarGradient: "linear-gradient(135deg, #0d9488, #059669)",
  },
];

// Highlighted card indices — same logical card in original + duplicate marquee set
export const TESTIMONIAL_ACCENT_A = new Set([2, 2 + TESTIMONIAL_ROW_A.length]);
export const TESTIMONIAL_ACCENT_B = new Set([4, 4 + TESTIMONIAL_ROW_B.length]);

export const TESTIMONIAL_STATS = [
  { value: "4.9★", label: "App Store rating" },
  { value: "50k+", label: "Active listeners" },
  { value: "94%", label: "Report real change" },
  { value: "1M+", label: "Sessions played" },
];

/* ─── MeetExpertSection ──────────────────────────────────────────────────── */

export const CREDENTIALS: {
  icon: LucideIcon;
  label: string;
  sub: string;
  glow: string;
}[] = [
  {
    icon: Award,
    label: "Board Certified CHt",
    sub: "GHR · GHSC registered",
    glow: "rgba(122,90,230,0.18)",
  },
  {
    icon: BookOpen,
    label: "20+ Years Clinical Practice",
    sub: "Private & NHS-adjacent sector",
    glow: "rgba(230,74,135,0.14)",
  },
  {
    icon: Users,
    label: "50,000+ Lives Changed",
    sub: "Across 60+ countries",
    glow: "rgba(122,90,230,0.18)",
  },
  {
    icon: Zap,
    label: "Rapid Change Specialist",
    sub: "Anxiety · Phobia · Habit",
    glow: "rgba(230,74,135,0.14)",
  },
];

export const PULL_QUOTES = [
  {
    text: "His sessions don't just relax you — they fundamentally shift how you think.",
    source: "The Times",
  },
  {
    text: "Aaron is one of the most gifted practitioners working in this field today.",
    source: "BBC Radio 4",
  },
];

/* ─── FaqSection ─────────────────────────────────────────────────────────── */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What exactly is clinical hypnotherapy?",
    a: "Clinical hypnotherapy is a guided, evidence-based practice that helps you enter a deeply relaxed, focused state — a gateway to your subconscious mind. In this receptive state, unhelpful beliefs and patterns held below conscious awareness can finally be updated at their root, rather than managed on the surface.",
  },
  {
    q: "How is this different from meditation apps?",
    a: "Meditation builds awareness of your thoughts. Hypnotherapy actively rewrites the scripts driving those thoughts. It's the difference between watching a habit and dissolving it at its source. Both are valuable — but if deep change is the goal, hypnotherapy works on a different layer entirely.",
  },
  {
    q: "How many sessions until I notice something?",
    a: "Most listeners feel a meaningful shift within 1–3 sessions. Lasting transformation typically consolidates over 4–8 weeks of consistent listening. That said, many people report a turning point after a single breakthrough session — it depends on the issue and your readiness to change.",
  },
  {
    q: "Is it safe? Will I lose control?",
    a: "Completely safe. You remain aware and in full control throughout every session — you simply become very relaxed. You cannot be made to act against your will. You can pause or stop at any point. There are no side effects beyond feeling noticeably calmer afterwards.",
  },
  {
    q: "What issues does the app cover?",
    a: "The library spans anxiety, sleep, confidence, phobias, performance pressure, habit change, grief, self-worth, focus, relationships, procrastination, and more. Aaron adds new sessions monthly based on listener requests, so the catalogue continues to grow.",
  },
  {
    q: "Why audio — can this really work without an in-person session?",
    a: "The subconscious responds to voice, tone, and language — not physical proximity. Audio hypnotherapy has strong clinical backing, and because you can listen anywhere, you actually do it consistently. Consistency is what produces results; convenience is what makes consistency possible.",
  },
  {
    q: "Can I listen while falling asleep?",
    a: "Yes — and for many issues, that's actually the optimal time. The hypnagogic state (the window between waking and sleep) is one of the most receptive states for the subconscious. Aaron's sessions are specifically crafted to work in both active and passive listening modes.",
  },
  {
    q: "Do I need headphones?",
    a: "Headphones are recommended for the best experience, but not required. A quiet space matters more than the delivery method. Binaural elements in some tracks do benefit from stereo separation, so earphones will give you the full effect on those sessions.",
  },
];

/* ─── IssuesShowcase ─────────────────────────────────────────────────────── */

// weight: 3 = featured (large gradient pill)
//         2 = common  (medium tinted pill)
//         1 = standard (small ghost pill)
export const ISSUES: { label: string; weight: 1 | 2 | 3 }[] = [
  { label: "Addiction & Habits", weight: 2 },
  { label: "Anger Management", weight: 1 },
  { label: "Anxiety & Panic", weight: 3 },
  { label: "Binge Eating", weight: 2 },
  { label: "Body Image", weight: 2 },
  { label: "Chronic Pain", weight: 1 },
  { label: "Compulsive Behaviours", weight: 2 },
  { label: "Confidence", weight: 3 },
  { label: "Depression", weight: 3 },
  { label: "Driving Anxiety", weight: 1 },
  { label: "Emotional Eating", weight: 2 },
  { label: "Exam Nerves", weight: 2 },
  { label: "Fear of Flying", weight: 2 },
  { label: "Fear of Rejection", weight: 2 },
  { label: "Focus & ADHD", weight: 2 },
  { label: "Grief & Loss", weight: 2 },
  { label: "Guilt & Shame", weight: 1 },
  { label: "Health Anxiety", weight: 2 },
  { label: "Imposter Syndrome", weight: 2 },
  { label: "Inner Child Healing", weight: 2 },
  { label: "Insomnia", weight: 3 },
  { label: "Low Motivation", weight: 2 },
  { label: "Low Self-Worth", weight: 2 },
  { label: "Mental Fog", weight: 1 },
  { label: "Mindfulness", weight: 2 },
  { label: "Nail Biting", weight: 1 },
  { label: "Negative Thinking", weight: 2 },
  { label: "OCD Tendencies", weight: 2 },
  { label: "Overthinking", weight: 3 },
  { label: "Performance Anxiety", weight: 2 },
  { label: "Phobias", weight: 2 },
  { label: "Procrastination", weight: 2 },
  { label: "PTSD Recovery", weight: 2 },
  { label: "Relationship Anxiety", weight: 2 },
  { label: "Sadness & Grief", weight: 1 },
  { label: "Self-Sabotage", weight: 2 },
  { label: "Sleep Issues", weight: 3 },
  { label: "Social Anxiety", weight: 3 },
  { label: "Stress", weight: 3 },
  { label: "Trauma", weight: 2 },
  { label: "Weight Management", weight: 1 },
  { label: "Worry & Rumination", weight: 2 },
];

export const FEATURED_SESSIONS: FeaturedSession[] = [
  {
    title: "Deep Anxiety Release",
    category: "Anxiety & Panic",
    Icon: Zap,
    sessions: 12,
    duration: "28 min",
    listeners: "18.2k",
    gradFrom: "#7a5ae6",
    gradTo: "#5e43c7",
  },
  {
    title: "Sleep Deeply Tonight",
    category: "Sleep Issues",
    Icon: Moon,
    sessions: 9,
    duration: "32 min",
    listeners: "14.8k",
    gradFrom: "#4f46e5",
    gradTo: "#7c3aed",
  },
  {
    title: "Stop the Spiral",
    category: "Overthinking",
    Icon: Brain,
    sessions: 5,
    duration: "22 min",
    listeners: "9.4k",
    gradFrom: "#e64a87",
    gradTo: "#7a5ae6",
  },
];

export const ISSUES_STATS = [
  { value: "40+", label: "issues addressed" },
  { value: "50k+", label: "listeners" },
  { value: "94%", label: "see results" },
];

/* ─── SubscribeSteps ─────────────────────────────────────────────────────── */

export const STEPS: Step[] = [
  {
    number: "01",
    icon: Download,
    label: "Download the App",
    headline: "Find us on iOS & Android",
    body: "Search 'Subconsciously' on the App Store or Google Play. It takes under 30 seconds to install and create your free account.",
    accent: "rgba(122,90,230,1)",
    glowColor: "rgba(122,90,230,0.22)",
    gradFrom: "#7a5ae6",
    gradTo: "#5e43c7",
  },
  {
    number: "02",
    icon: Sparkles,
    label: "Pick Your Focus",
    headline: "Choose what to work on",
    body: "Browse 50+ expert-recorded sessions by category — anxiety, sleep, confidence, habits, and more. Filter by goal or let Aaron guide you.",
    accent: "rgba(167,139,250,1)",
    glowColor: "rgba(167,139,250,0.20)",
    gradFrom: "#a78bfa",
    gradTo: "#7a5ae6",
  },
  {
    number: "03",
    icon: Headphones,
    label: "Listen & Let Go",
    headline: "Press play, close your eyes",
    body: "That's genuinely it. A 20–30 minute session is all it takes. Most listeners report feeling the shift before the session even ends.",
    accent: "rgba(230,74,135,1)",
    glowColor: "rgba(230,74,135,0.20)",
    gradFrom: "#e64a87",
    gradTo: "#cc3f77",
  },
];

/* ─── SiteFooter ─────────────────────────────────────────────────────────── */

export const NAV_COLS: {
  title: string;
  links: { label: string; href: string; pulse?: boolean }[];
}[] = [
  {
    title: "Product",
    links: [
      { label: "How It Works", href: "#" },
      { label: "Browse Sessions", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Download App", href: "#" },
    ],
  },
  {
    title: "Issues",
    links: [
      { label: "Anxiety & Panic", href: "#" },
      { label: "Sleep Issues", href: "#" },
      { label: "Confidence", href: "#" },
      { label: "View All 40+", href: "#", pulse: true },
    ],
  },
];

export const CONTACT: {
  Icon: LucideIcon;
  text: string;
  href: string | undefined;
}[] = [
  {
    Icon: Mail,
    text: "hello@subconsciously.com",
    href: "mailto:hello@subconsciously.com",
  },
  { Icon: Phone, text: "+44 20 0000 0000", href: "tel:+442000000000" },
  { Icon: MapPin, text: "London, United Kingdom", href: undefined },
];

export const SOCIALS: { Icon: LucideIcon; label: string; href: string }[] = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Twitter, label: "X / Twitter", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

export const LEGAL = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Cookie Settings", href: "#" },
];
