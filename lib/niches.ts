// lib/niches.ts
// One entry = one page at /websites-for/<slug>. These are the searches a new domain can actually win
// ("website for clinics in India") instead of "web design agency India".
// Edit the copy so it sounds like you, and add real screenshots or a case study per industry as you get them.
// Don't pad: a page only deserves to exist if it says something specific to that industry.

import type { FaqItem } from "./faqs";
import { inr, plans } from "./site";

const [starter, growth, scale] = plans;

export type Niche = {
  slug: string;
  label: string; // plural, used in headings and nav
  singular: string; // used in sentences: "my clinic"
  title: string;
  description: string;
  h1: string;
  intro: string;
  problems: string[];
  features: { title: string; body: string }[];
  faqs: FaqItem[];
};

export const niches: Niche[] = [
  {
    slug: "clinics",
    label: "Clinics & Doctors",
    singular: "clinic",
    title: "Website Design for Clinics & Doctors in India | NodeNet",
    description: `Fast, mobile-first websites for clinics and doctors in India: treatments, timings, map and one-tap WhatsApp appointment requests. From ${inr(starter.price)}.`,
    h1: "Clinic websites that turn searches into appointments",
    intro:
      "Patients look at your website and Google listing before they ever call. NodeNet builds fast, clear clinic websites that answer the first questions patients ask (what you treat, when you're open, where you are) and make booking a one-tap action.",
    problems: [
      "Patients can't quickly tell what you treat, who the doctor is, or whether you're open.",
      "Phone-only booking loses enquiries that arrive after clinic hours.",
      "Slow, template-based sites look untrustworthy on a phone.",
    ],
    features: [
      {
        title: "A page for every doctor and treatment",
        body: "Clear pages for each doctor and each treatment you offer, written in plain language so patients and search engines understand what you do.",
      },
      {
        title: "WhatsApp appointment requests",
        body: "A short request form and a click-to-chat button that send the patient's name, concern and preferred time to you.",
      },
      {
        title: "Timings, map and directions",
        body: "Opening hours, an embedded Google Map and a one-tap directions button that works properly on mobile.",
      },
      {
        title: "Built to be found locally",
        body: "Fast load times, local business structured data and a Google Business Profile checklist, so your site and your listing say the same thing.",
      },
    ],
    faqs: [
      {
        q: "How much does a clinic website cost?",
        a: `A single-page clinic site starts at ${inr(starter.price)}. A 3–5 page site with separate treatment pages and WhatsApp lead capture starts at ${inr(growth.price)}.`,
      },
      {
        q: "Can patients book appointments online?",
        a: `Patients can send an appointment request through a form or WhatsApp, and you confirm the slot. A custom booking system with a dashboard is available in the Scale plan, from ${inr(scale.price)}.`,
      },
      {
        q: "How long does it take to launch a clinic website?",
        a: `A single-page site is delivered in ${starter.delivery} and a multi-page site in ${growth.delivery}. Sending doctor details, photos and timings at the start keeps the schedule on track.`,
      },
    ],
  },
  {
    slug: "gyms",
    label: "Gyms & Fitness Studios",
    singular: "gym",
    title: "Website Design for Gyms & Fitness Studios in India | NodeNet",
    description: `Websites for gyms and fitness studios in India with membership plans, class timings and free-trial enquiries sent to WhatsApp. From ${inr(starter.price)}.`,
    h1: "Gym websites that fill your free-trial list",
    intro:
      "Most gym enquiries start with the same three questions: what does it cost, what are the timings, and can I try it first? NodeNet builds gym websites that answer all three on one fast page and send trial requests straight to you.",
    problems: [
      "Prospects ask about fees and timings over DMs and calls, and many never follow up.",
      "There's no way to capture a free-trial enquiry outside opening hours.",
      "The current site doesn't show plans, trainers or the space, so there's no reason to visit.",
    ],
    features: [
      {
        title: "Membership plans and offers",
        body: "Plans, prices and current offers on one page, so the “what does it cost?” question is answered before anyone calls.",
      },
      {
        title: "Class and batch timetable",
        body: "Batch timings, class schedule and trainer availability in a clean mobile layout.",
      },
      {
        title: "Free-trial lead capture",
        body: "A short trial-pass form and a click-to-chat button that send the name, phone number and goal to you.",
      },
      {
        title: "Trainers and gallery",
        body: "Trainer profiles and photos of the floor and equipment, so visitors can picture themselves training there.",
      },
    ],
    faqs: [
      {
        q: "How much does a gym website cost?",
        a: `A one-page gym site with plans, timings and a trial form starts at ${inr(starter.price)}. A multi-page site with trainer profiles, a gallery and more starts at ${inr(growth.price)}.`,
      },
      {
        q: "Can the website collect free-trial enquiries?",
        a: "Yes. Enquiries come in through a contact form and, on the Growth and Scale plans, a WhatsApp button that messages you directly.",
      },
      {
        q: "What should a gym website include?",
        a: "At minimum: membership plans and prices, class or batch timings, location with a map, trainer profiles, photos, and a free-trial form. The Starter plan covers these on one page; Growth spreads them across 3–5 pages.",
      },
    ],
  },
  {
    slug: "restaurants",
    label: "Restaurants & Cafés",
    singular: "restaurant",
    title: "Website Design for Restaurants & Cafés in India | NodeNet",
    description: `Fast restaurant and café websites for India with a mobile menu, location, photos and WhatsApp table or order requests. From ${inr(starter.price)}.`,
    h1: "Restaurant websites that bring in direct orders and bookings",
    intro:
      "People decide where to eat on their phones, usually in a hurry. NodeNet builds restaurant and café websites with a menu that loads instantly, the address and timings up top, and a one-tap way to book a table or order on WhatsApp.",
    problems: [
      "PDF and image menus that are slow to load and hard to read on a phone.",
      "Delivery apps take a commission on every order, and the customer relationship stays with them.",
      "Guests can't find your timings, location and phone number in one glance.",
    ],
    features: [
      {
        title: "A menu that loads instantly",
        body: "A real web menu with categories and prices (not a PDF), designed for small screens and slow connections.",
      },
      {
        title: "WhatsApp orders and table requests",
        body: "Click-to-chat buttons with a prefilled message, so guests can book a table or place an order directly with you.",
      },
      {
        title: "Location, timings and phone up top",
        body: "Address, opening hours, Google Map and a call button visible without scrolling.",
      },
      {
        title: "Photos that sell the food",
        body: "A fast photo gallery and highlight sections for signature dishes and offers.",
      },
    ],
    faqs: [
      {
        q: "How much does a restaurant website cost?",
        a: `A one-page restaurant site with menu, location and WhatsApp buttons starts at ${inr(starter.price)}. A multi-page site with a gallery and separate menu sections starts at ${inr(growth.price)}.`,
      },
      {
        q: "Can customers order food through the website?",
        a: `Customers can send an order or table request to you on WhatsApp from the site. Larger custom needs, such as a booking or order dashboard, fall under the Scale plan, from ${inr(scale.price)}.`,
      },
      {
        q: "Does a website replace delivery apps?",
        a: "No. It gives guests a direct way to find, book and order from you, which sits alongside any delivery apps you already use.",
      },
    ],
  },
  {
    slug: "auto-shops",
    label: "Auto Shops & Garages",
    singular: "garage",
    title: "Website Design for Auto Shops & Garages in India | NodeNet",
    description: `Websites for auto repair shops and garages in India: services, brands you handle, service-estimate requests and Google reviews. From ${inr(starter.price)}.`,
    h1: "Garage websites that turn “is this shop any good?” into service bookings",
    intro:
      "Car and bike owners search for a garage when something is already wrong, and they pick the one that looks trustworthy and easy to reach. NodeNet builds auto shop websites that show what you service, who you are, and how to get an estimate in seconds.",
    problems: [
      "Customers can't tell which vehicles and repairs you handle.",
      "Estimates happen over long phone calls where details get lost.",
      "An unknown garage has no way to show trust next to a dealership's website.",
    ],
    features: [
      {
        title: "Service and brand pages",
        body: "Clear pages for the repairs you do (general service, AC, tyres, denting and painting) and the makes you work on.",
      },
      {
        title: "Service-estimate requests",
        body: "A form that asks for vehicle make, model, year and the problem, so you can quote without a long phone call.",
      },
      {
        title: "Proof of work",
        body: "Photos of completed jobs, your workshop and team, plus a link to your Google reviews.",
      },
      {
        title: "Easy to find",
        body: "Map, timings, a call button, and pickup-and-drop details if you offer them.",
      },
    ],
    faqs: [
      {
        q: "How much does a garage website cost?",
        a: `A single-page website with your services, location and an estimate form starts at ${inr(starter.price)}. A multi-page site with separate service pages starts at ${inr(growth.price)}.`,
      },
      {
        q: "Can customers request a service estimate on the website?",
        a: "Yes. A request form collects the vehicle details and the problem; on the Growth and Scale plans it also reaches you on WhatsApp.",
      },
      {
        q: "Will my garage show up on Google?",
        a: "A good website helps, but local visibility depends mostly on your Google Business Profile and reviews. NodeNet's SEO & AIO service covers both and is quoted per project.",
      },
    ],
  },
  {
    slug: "solar-companies",
    label: "Solar Installers",
    singular: "solar company",
    title: "Website Design for Solar Companies in India | NodeNet",
    description: `Lead-focused websites for solar installers in India: quote requests, project gallery, service areas and enquiries. From ${inr(starter.price)}.`,
    h1: "Solar installer websites that bring in qualified quote requests",
    intro:
      "A solar installation is a big purchase, so buyers look for proof before they pick up the phone. NodeNet builds solar company websites that show completed projects, explain the process clearly and collect the details you need to quote.",
    problems: [
      "Buyers can't see proof: completed installations, system sizes, locations.",
      "Enquiries arrive as vague phone calls with no bill, roof or location details.",
      "The site doesn't say which towns or districts you serve.",
    ],
    features: [
      {
        title: "A quote form that pre-qualifies leads",
        body: "Captures monthly electricity bill, roof type, city and phone number, so each enquiry arrives with the details you need.",
      },
      {
        title: "Project gallery with real numbers",
        body: "Completed installations with system size, location and photos, which is the proof buyers look for.",
      },
      {
        title: "Clear service areas",
        body: "The towns and districts you cover are stated plainly; extra town pages can be added as the site grows.",
      },
      {
        title: "Process and FAQ",
        body: "A plain-language walkthrough of survey, installation and after-sales support, with answers to the questions buyers ask most.",
      },
    ],
    faqs: [
      {
        q: "How much does a solar company website cost?",
        a: `A one-page site with your services, projects and a quote form starts at ${inr(starter.price)}. A multi-page site with a project gallery and process pages starts at ${inr(growth.price)}.`,
      },
      {
        q: "What details can the quote form collect?",
        a: "Whatever you need to pre-qualify a lead: name, phone, city, monthly electricity bill, roof type and property type. Submissions reach you by form and, on the Growth and Scale plans, on WhatsApp.",
      },
      {
        q: "Can the site explain subsidies and net metering?",
        a: "Yes. An FAQ section can explain the process in general terms. Because subsidy and net-metering rules change, the page links to official government sources instead of quoting figures.",
      },
    ],
  },
];
