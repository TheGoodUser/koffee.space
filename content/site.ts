export const siteConfig = {
  brandName: "Koffee Space",
  ownerName: "Siddharth Roy",
  domain: "koffee.space",
  email: "hello@koffee.space",
  phoneDisplay: "6260585708",
  phoneHref: "tel:+916260585708",
  whatsappNumber: "916260585708",
  whatsappPrefill:
    "Namaste Siddharth, I saw your website and want to discuss a project.",
  location: "Bhilai, Chhattisgarh, India",
  hoursLine: "Available every day, 11am to 10pm IST. No weekends off.",
  lastUpdated: "[18 December 2026]",
};

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappPrefill);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Start a project", href: "/start", isPrimary: true },
];

export const footerLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "How I work", href: "/how-i-work" },
  { label: "Privacy", href: "/privacy" },
];

export const responseTimes = [
  { channel: "Call", time: "answered instantly" },
  { channel: "WhatsApp", time: "within 30 minutes" },
  { channel: "Website form", time: "within 2 to 4 hours" },
  { channel: "Email", time: "within 4 to 5 hours" },
];

export const testimonials = [
  {
    id: "naveen-morla",
    avatar: "/naveen-morla.jpg",
    quoteHinglish:
      "Bahut achha experience raha. Inhone hamari baat ko samjha aur ek achhi news website banakar di. Website chalana aur news update karna bhi kaafi aasan hai. Kaam se hum khush hain.",
    quoteEnglish:
      "A very good experience. He understood what we needed and built us a good news website. Running the site and updating news is also quite easy. We are happy with the work.",
    author: "Naveen Morla",
    role: "Editor, Alpha Ground News, Bijapur",
  },
  {
    id: "deepak-markam",
    avatar: "/deepak-markam.jpg",
    quoteHinglish:
      "🙏 दिल से धन्यवाद मेरे प्यारे सिद्धार्थ राय जी 🙏\n\nआज मैं बहुत खुश हूँ और गर्व महसूस कर रहा हूँ।\n\nसिद्धार्थ राय आपने मेरे लिए CG24 Bastar 24x7 News बना कर दिया है। ये सिर्फ एक नाम या पेज नहीं है, ये मेरी मेहनत, मेरे सपने और बस्तर की आवाज़ को आगे बढ़ाने का एक बड़ा सहारा है।\n\nराय जी आपका काम बहुत ही शानदार है, जिस प्रकार सभी को ध्यान मे रखते हुए अच्छी सोच अच्छे ढंग, बेहतरीन तरीके आप ने सोच, आपकी मेहनत और आपका साथ देखकर दिल खुश हो गया। आपने बिना किसी स्वार्थ के और अच्छे, कम दाम में मेरे लिए इतना अच्छा काम किया, ये हर कोई नहीं करता।\n\nजय सेवा, सेवा जोहार 🙏",
    quoteEnglish:
      "Heartfelt thanks to Siddharth Roy ji. You built CG 24 Bastar 24x7 News for me—it's not just a name or page, it's a big support for my hard work, dreams, and raising Bastar's voice. Your work, thoughtful approach, and support at such an honest, affordable price made me truly happy.",
    author: "Deepak Markam",
    role: "CG 24 Bastar 24x7 News, Bastar",
  },
];

export const whatIBuild = [
  {
    title: "Websites",
    description:
      "Fast, clear websites that look right on every phone, so readers or customers find what they need in seconds.",
    exampleHref: "/work/alpha-ground-news",
  },
  {
    title: "Android apps",
    description:
      "Custom apps that keep working on slow internet, with notifications, secure login and payments.",
    exampleHref: "/work/vyoma",
  },
  {
    title: "News publishing system",
    description:
      "A simple dashboard where your team writes, edits and publishes stories, with space for advertisers built in.",
    exampleHref: "/work/alpha-ground-news",
  },
  {
    title: "Behind the scenes",
    description:
      "The servers, databases, logins, payments and cloud setup that keep everything safe and running.",
    exampleHref: "/services#backend-and-cloud",
  },
  {
    title: "Complete system planning",
    description:
      "I design how all the parts fit together so your product can grow without costly rebuilds.",
    exampleHref: "/services#system-planning",
  },
  {
    title: "Security and care",
    description:
      "Safety checks, backups, updates and real support after launch.",
    exampleHref: "/services#security-and-care",
  },
];

export const howItWorksSteps = [
  {
    step: "1",
    title: "Tell me about it.",
    description: "Fill the short brief or message me.",
  },
  {
    step: "2",
    title: "Get a clear plan.",
    description: "You receive a plan, timeline and price before anything starts.",
  },
  {
    step: "3",
    title: "See it being built.",
    description: "I share progress so there are no surprises.",
  },
  {
    step: "4",
    title: "Launch and stay supported.",
    description: "I stay available after it goes live.",
  },
];

export interface CaseStudy {
  slug: string;
  name: string;
  shortLine: string;
  liveUrl?: string;
  statusLabel?: string;
  screenshotPlaceholder: string;
  problem: string;
  built: string;
  result: string;
  testimonialId?: string;
  builtWith: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "alpha-ground-news",
    name: "Alpha Ground News",
    shortLine:
      "Independent local news for Bijapur, Chhattisgarh, run by editor Naveen Morla.",
    liveUrl: "https://alphagroundnews.com",
    screenshotPlaceholder: "[Screenshot: Alpha Ground News homepage]",
    problem:
      "[Add a line on the main problem solved and the build time once confirmed.]",
    built:
      "A news website with its own publishing dashboard, so the editor publishes stories without waiting for a developer.",
    result:
      "545+ stories published and 26,613+ story views so far (as of 18 Dec 2026).",
    testimonialId: "naveen-morla",
    builtWith: "Next.js, Supabase",
  },
  {
    slug: "cg-24-bastar",
    name: "CG 24 Bastar 24x7 news",
    shortLine:
      "Independent local reporting for Bastar, curated by Deepak Markam.",
    liveUrl: "https://cg24bastar.com",
    screenshotPlaceholder: "[Screenshot: CG 24 Bastar 24x7 news homepage]",
    problem: "[Add the problem and build time once confirmed.]",
    built:
      "A news website with a clean reading experience and a page where advertisers can book space.",
    result: "Live local news platform with advertiser booking support.",
    testimonialId: "deepak-markam",
    builtWith: "Next.js, Supabase",
  },
  {
    slug: "vyoma",
    name: "Vyoma",
    shortLine:
      "An Android news publishing app, in development, coming to the Play Store.",
    statusLabel: "In development",
    screenshotPlaceholder: "[Screenshot: Vyoma Android app preview]",
    problem:
      "Local publishers need a fast mobile-first way to publish and read news on mid-range Android phones.",
    built: "An Android news publishing app built for reliable mobile use.",
    result: "In development, coming to the Play Store. [Play Store link when available]",
    builtWith: "Flutter, FastAPI, Supabase",
  },
];

export const pragyaCard = {
  name: "Pragya Today News",
  shortLine: "A live news website.",
  liveUrl: "https://pragyatodaynews.com",
};

export const alsoBuiltItems = [
  {
    title: "Offline news content app",
    description: "A news content app that works offline.",
    linkLabel: "Details on request",
  },
  {
    title: "Employee attendance and task app",
    description: "An employee attendance and task app for daily team tracking.",
    linkLabel: "Details on request",
  },
  {
    title: "Social discovery app",
    description: "A social discovery app that reached Play Store beta.",
    linkLabel: "Details on request",
  },
];

export const servicesList = [
  {
    id: "websites",
    title: "Websites",
    meaning: "News sites, business sites, and web apps that load fast and read clearly on every phone.",
    included: [
      "Mobile-first design",
      "Fast loading on 4G connections",
      "Contact forms",
      "Basic search visibility setup",
    ],
    suits: "Local businesses, news publishers, and founders who need a dependable site.",
  },
  {
    id: "android-apps",
    title: "Android apps",
    meaning: "Custom Android apps built with Flutter that keep working even on slow internet.",
    included: [
      "Secure login",
      "Push notifications",
      "Offline use",
      "Payments where needed",
      "Play Store publishing help",
    ],
    suits: "Publishers, local services, and teams needing a dedicated mobile app.",
  },
  {
    id: "news-publishing-system",
    title: "News publishing system (CMS)",
    meaning: "A simple dashboard where your team writes, edits, and publishes stories without calling a developer.",
    included: [
      "Dashboard for writers and editors",
      "Categories and image uploads",
      "Story scheduling",
      "Advertiser booking space",
    ],
    suits: "Independent newsrooms and regional publishers.",
  },
  {
    id: "backend-and-cloud",
    title: "Backend and cloud",
    meaning: "The behind-the-scenes systems that keep your website or app fast, safe, and connected.",
    included: [
      "APIs and databases",
      "User logins",
      "Payments (Razorpay)",
      "Notifications",
      "Deployment and cloud setup",
    ],
    suits: "Growing products that need reliable data and payment handling.",
  },
  {
    id: "system-planning",
    title: "Complete system planning",
    meaning: "Architecture and design so that growth does not mean a costly rebuild later.",
    included: [
      "Clear system diagram and data flow",
      "Technology choices explained in plain words",
      "Step-by-step build roadmap",
    ],
    suits: "Founders starting a new product or fixing a messy existing setup.",
  },
  {
    id: "security-and-care",
    title: "Security and care",
    meaning: "Ongoing protection, backups, updates, and real support after launch.",
    included: [
      "Regular backups and safety checks",
      "Software updates",
      "Direct support when something breaks",
      "Simple care plan: ₹299/month (monthly backups, security checks & direct support)",
    ],
    suits: "Live news sites and businesses that cannot afford downtime.",
  },
];

export const pricingRows = [
  {
    service: "News Website & CMS",
    startingAt: "Under ₹1,999",
    included: "Mobile-first news portal, easy publishing dashboard, and advertiser space.",
    changesPrice: "Number of pages, features, advertiser space",
  },
  {
    service: "Monthly Care Plan",
    startingAt: "₹299 / mo",
    included: "Automated backups, security checks, updates, and direct support.",
    changesPrice: "Size of the site or app",
  },
  {
    service: "Android App",
    startingAt: "From ₹4,999",
    included: "Flutter Android app with login, notifications, and offline support.",
    changesPrice: "Screens, features, logins, payments",
  },
  {
    service: "Backend & Cloud",
    startingAt: "From ₹2,500",
    included: "APIs, database setup, Razorpay payments, and cloud deployment.",
    changesPrice: "Size and complexity",
  },
];
