export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  startingAt?: { price: string; plan: string; delivery: string }; // from your Pricing page
  description: string; // short line used on the Services cards
  points: string[]; // checklist shown on the Services cards
  heroTitle: string;
  heroText: string;
  metaTitle: string;
  metaDescription: string;
  included: { title: string; text: string }[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "website-design",
    number: "01",
    startingAt: { price: "14,999", plan: "Growth plan", delivery: "Delivered in 7–10 days" },
    title: "Website Design",
    description: "Custom-designed, pixel-perfect websites built to convert visitors into inquiries.",
    points: [
      "Brand-aligned visual identity",
      "Conversion-focused layout (CRO)",
      "Mobile-first, tested on real devices",
      "Loads in under 2 seconds",
    ],
    heroTitle: "Custom Websites That Turn Visitors Into Inquiries",
    heroText:
      "No templates. We design around your business and your customers, then build it in Next.js so it loads fast on any phone.",
    metaTitle: "Website Design for Local Businesses in India | NodeNet",
    metaDescription:
      "Custom, mobile-first website design for clinics, gyms, restaurants and local businesses in India. Figma prototype first, built in Next.js.",
    included: [
      { title: "Brand-aligned visual identity", text: "Colors, type and layout that match your business, not a stock theme." },
      { title: "Conversion-focused layout", text: "Every section has a job: call, WhatsApp or inquiry form." },
      { title: "Mobile-first build", text: "Designed for phones first and tested on real devices." },
      { title: "Fast loading", text: "Built to load in under 2 seconds on a normal mobile connection." },
      { title: "Figma prototype first", text: "You see and approve the full design before any code is written." },
      { title: "Basic SEO setup", text: "Clean structure, meta tags, sitemap and Google Search Console connected." },
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "A single landing page takes 5–7 days, a 3–5 page website 7–10 days, and a full-stack web app 2–4 weeks. Timing also depends on how quickly you share content and feedback.",
      },
      {
        q: "Do I see the design before you build it?",
        a: "Yes. You get a full Figma prototype and approve it before we write any code.",
      },
      {
        q: "Will the website work well on phones?",
        a: "Yes. We design mobile-first because most local customers browse on their phones, and we test on real devices.",
      },
      {
        q: "Can I update the content myself later?",
        a: "Yes. Our Scale plan includes a CMS (Sanity) so you can change text, photos and prices without touching code. For smaller plans, we can make updates for you.",
      },
      {
        q: "Do you handle the domain and hosting?",
        a: "Yes. We deploy to a global CDN via Vercel and help you connect your domain. The domain stays registered in your name.",
      },
      {
        q: "What do you need from me to start?",
        a: "Your business details, logo if you have one, photos, and a short call so we understand your customers and what makes you different.",
      },
    ],
  },
  {
    slug: "web-applications",
    number: "02",
    startingAt: { price: "25,999", plan: "Scale plan", delivery: "Delivered in 2–4 weeks" },
    title: "Full-Stack Web Applications",
    description: "Booking systems, dashboards, dynamic content — built on Next.js + Supabase.",
    points: [
      "Custom booking / inquiry systems",
      "Database-backed dynamic content",
      "Secure, scalable architecture",
      "Real-time updates, no page reloads",
    ],
    heroTitle: "Booking Systems and Dashboards Built Around How You Work",
    heroText:
      "When a brochure site is not enough: appointment booking, inquiry tracking, admin dashboards and anything that needs a database.",
    metaTitle: "Custom Web Applications & Booking Systems | NodeNet",
    metaDescription:
      "Custom booking systems, dashboards and database-backed web apps for small businesses, built on Next.js and Supabase.",
    included: [
      { title: "Custom booking / inquiry systems", text: "Customers book or inquire online. You see everything in one place." },
      { title: "Database-backed content", text: "Prices, services and listings update from a dashboard, not by editing code." },
      { title: "Admin dashboard", text: "A simple private area to manage bookings, leads and content." },
      { title: "Secure, scalable architecture", text: "Authentication and access rules set up properly from day one." },
      { title: "Real-time updates", text: "Changes show up without page reloads." },
      { title: "WhatsApp and email alerts", text: "Get notified the moment a new booking or inquiry comes in." },
    ],
    faqs: [
      {
        q: "How do I know if I need a web app instead of a website?",
        a: "If customers need to book, log in, pay or see data that changes, or if you currently manage this on paper, WhatsApp or spreadsheets, a web app will save you time.",
      },
      {
        q: "What technology do you use?",
        a: "Next.js for the front end and Supabase for the database and authentication. It is fast, secure and affordable to run.",
      },
      {
        q: "How long does a web application take?",
        a: "Typically 2–4 weeks, depending on the features. We agree the scope and timeline in writing before we start.",
      },
      {
        q: "Who owns the code and the data?",
        a: "You own your data. We will explain exactly what you receive at handover during the project agreement.",
      },
      {
        q: "Can the app grow later?",
        a: "Yes. We build it so features can be added in stages as your business grows.",
      },
      {
        q: "Do you provide support after launch?",
        a: "Yes. We can discuss ongoing maintenance and fixes after launch so the app keeps working as you expect.",
      },
    ],
  },
  {
    slug: "landing-pages",
    number: "03",
    startingAt: { price: "9,999", plan: "Starter plan", delivery: "Delivered in 5–7 days" },
    title: "High-Converting Landing Pages",
    description: "Single-purpose pages built to capture one action, fast.",
    points: [
      "Built and live in days, not weeks",
      "One clear CTA, zero distractions",
      "WhatsApp + form lead capture",
      "A/B-testable structure",
    ],
    heroTitle: "One Page. One Goal. More Inquiries.",
    heroText:
      "A focused page for a single offer or campaign, built to turn ad clicks and shared links into calls, WhatsApp chats and form leads.",
    metaTitle: "Landing Page Design for Ads & Campaigns | NodeNet",
    metaDescription:
      "High-converting landing pages for local businesses in India. Built in days, with WhatsApp and form lead capture.",
    included: [
      { title: "Built and live in days", text: "A focused page does not need weeks of work." },
      { title: "One clear call to action", text: "No menus or distractions pulling visitors away." },
      { title: "WhatsApp + form lead capture", text: "Visitors reach you the way they prefer." },
      { title: "A/B-testable structure", text: "Easy to test a different headline or button later." },
      { title: "Ad-ready speed", text: "Fast loading so you do not pay for clicks that bounce." },
      { title: "Lead tracking", text: "Know which campaign each inquiry came from." },
    ],
    faqs: [
      {
        q: "When do I need a landing page instead of a full website?",
        a: "When you are running ads or promoting one specific offer, like a health check-up package, a gym membership offer or a solar quote campaign.",
      },
      {
        q: "How fast can it be ready?",
        a: "Usually within 5–7 days once you share your offer, photos and contact details.",
      },
      {
        q: "Can leads come straight to WhatsApp?",
        a: "Yes. We add a WhatsApp button with a pre-filled message, and a form that sends inquiries to your email.",
      },
      {
        q: "Can I have several landing pages?",
        a: "Yes. Many businesses run one page per offer or per service so each message stays focused.",
      },
      {
        q: "Will it work with Google or Meta ads?",
        a: "Yes. We can add the tracking you need so you can measure results from your campaigns.",
      },
    ],
  },
  {
    slug: "seo-aio",
    number: "04",
    title: "SEO & AIO",
    description: "Get found on Google and in AI answers like AI Overviews, ChatGPT and Perplexity.",
    points: [
      "Technical SEO audit + fixes",
      "Local SEO + Google Business Profile",
      "Structured data (schema) for search + AI",
      "FAQ content written for AI answers",
    ],
    heroTitle: "Get Found on Google and in AI Answers",
    heroText:
      "People now search on Google and ask AI tools for local recommendations. We structure your site so both can understand you, and send you their questions.",
    metaTitle: "SEO & AIO (AI Optimization) for Local Businesses | NodeNet",
    metaDescription:
      "Local SEO and AI optimization (AIO) for small businesses in India. Rank on Google and show up in AI Overviews and AI assistants.",
    included: [
      { title: "Site audit and technical SEO", text: "Speed, mobile, indexing and structure fixed so Google can read your site." },
      { title: "Local SEO and Google Business Profile", text: "Set up and optimized so you show up in local searches and maps." },
      { title: "On-page optimization", text: "Titles, headings and content aligned with what your customers search." },
      { title: "Structured data (schema)", text: "Markup that helps search engines and AI tools understand your business." },
      { title: "AIO: answer-ready content", text: "Clear FAQs and direct answers written so AI tools can quote you." },
      { title: "Monthly reporting", text: "Plain-language updates on rankings, traffic and inquiries." },
    ],
    faqs: [
      {
        q: "What is AIO?",
        a: "AIO means AI optimization: making your business easy for AI tools like Google AI Overviews, ChatGPT and Perplexity to understand and mention when people ask for local recommendations.",
      },
      {
        q: "How is AIO different from SEO?",
        a: "SEO helps you rank in search results. AIO focuses on being the source AI tools use in their answers. They overlap a lot: clear structure, accurate information and helpful content help with both.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Usually a few months. Local searches can move faster than competitive national terms. We will not promise a fixed ranking, because nobody can honestly guarantee one.",
      },
      {
        q: "Do you guarantee a first-page ranking?",
        a: "No. Anyone who guarantees rankings is not being honest. We guarantee the work: a clean technical setup, optimized content and clear reporting.",
      },
      {
        q: "Do I need a new website for SEO?",
        a: "Not always. We audit your current site first. If it is slow or badly structured, we will tell you whether fixing it or rebuilding it makes more sense.",
      },
      {
        q: "Will you set up my Google Business Profile?",
        a: "Yes. For local businesses it is one of the most important parts of getting found in your area.",
      },
      {
        q: "Can you do SEO for a site you did not build?",
        a: "Yes, as long as we can access and edit the site.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);