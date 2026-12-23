/* ============================================================
   SITE CONTENT — edit this file only. No other file needs
   touching to change text, projects, services or contact info.
   ============================================================ */
window.SITE = {

  /* ---------- who you are ---------- */
  name:      "M. Shahmeer",
  role:      "Web Developer & SEO Specialist",
  location:  "Faisalabad, Pakistan",

  /* Shown large on the hero. Keep it to one sentence. */
  tagline:   "I build websites that make businesses look like the real thing.",
  intro:     "Fast, mobile-first websites and custom software for businesses in the UK, USA, Australia, Saudi Arabia and Pakistan — from local service companies to a full accounting platform.",

  /* ---------- contact ---------- */
  phone:     "+92 321 4668439",
  phoneRaw:  "923214668439",          // digits only, for tel: and wa.me links
  email:     "shahmeer1kashif@gmail.com",
  whatsapp:  true,

  /* ---------- the numbers on the hero ---------- */
  stats: [
    { value: "300+", label: "Website and SEO projects" },
    { value: "5",   label: "Countries served"   },
    { value: "4",  label: "Years building"     }
  ],


  /* ============================================================
     HERO SYSTEM — the portal interface.
     Everything the hero renders comes from here.
     ============================================================ */

  /* Swap your photo by changing this one line. Put the file in
     assets/img/ and point at it. A square image works best. */
  PROFILE_IMAGE: "assets/img/shahmeer.webp?v=104",
  PROFILE_FALLBACK: "assets/img/shahmeer.png?v=104",

  /* The wired navigation panels down the left.
     "to" is the id it scrolls to — keep the # . */
  navModules: [
    { n: "01", label: "HOME",       to: "#top",        icon: "home"   },
    { n: "02", label: "ABOUT",      to: "#about",      icon: "user"   },
    { n: "03", label: "SERVICES",   to: "#services",   icon: "layers" },
    { n: "04", label: "WORK",       to: "#work",       icon: "case"   },
    { n: "05", label: "PROCESS",    to: "#process",    icon: "atom"   },
    { n: "06", label: "EXPERIENCE", to: "#experience", icon: "medal"  },
    { n: "07", label: "CONTACT",    to: "#contact",    icon: "send"   }
  ],

  /* The four chips around the portal. */
  portalLabels: {
    top:    "Full stack developer",
    bottom: "Digital strategist",
    left:   "Creative thinker",
    right:  "Problem solver"
  },

  /* The line across the bottom console. The two phrases in `lit` are
     picked out in cyan. */
  heroQuote: {
    text: "I build digital experiences that drive business growth.",
    lit:  ["drive business growth"]
  },

  statusLabel: "Current status",
  statusValue: "Open to projects and remote roles",
  ctaKicker:   "Let’s build",
  ctaKickerEm: "Something amazing",

  /* SYSTEM OUTPUT — the readout panel, top right.
     Figures from the CV: 200+ website builds, 100+ SEO projects,
     freelance since 2022. Change any of them here. */
  systemOutput: [
    { key: "websitesBuilt",   value: 200, suffix: "+", label: "Websites built",     viz: "bars",  icon: "globe" },
    { key: "seoProjects",     value: 100, suffix: "+", label: "SEO projects",       viz: "line",  icon: "chart" },
    { key: "countries",       value: 5,   suffix: "",  label: "Countries served",   viz: "nodes", icon: "badge" },
    { key: "yearsExperience", value: 4,   suffix: "",  label: "Years experience",   viz: "ring",  icon: "clock" }
  ],

  /* CORE EXPERIENCE — the module list, bottom right.
     These are drawn from your own stack and services. The reference
     image you sent belongs to an SEO manager, so its list (Off-Page
     SEO, WooCommerce, Digital Marketing, Automation) is NOT copied in
     here. Add any that are genuinely yours — a client may ask. */
  coreExperience: [
    "Web Development",
    "AI Automation",
    "E-commerce",
    "Custom Systems",
    "Technical SEO",
    "Local SEO",
    "WordPress",
    "Performance"
  ],

  /* The bottom console. The role is split across two lines: the first
     is the headline discipline, the second the supporting list. */
  systemLine:    "WEB DEVELOPER • SEO SPECIALIST • AI AUTOMATION",
  rolePrimary:   "Web developer",
  roleSecondary: "SEO specialist • AI automation developer",
  monogram:      "M",

  /* ---------- what you sell ---------- */
  services: [
    { icon: "layout",  title: "Business Websites",
      text: "WordPress and Elementor Pro, my strongest tools, or hand-coded when speed matters most. Mobile-first sites that load fast, rank well and turn visitors into calls." },
    { icon: "cart",    title: "Online Stores",
      text: "Shopify, WooCommerce, Wix and custom storefronts. Product pages, theme customisation, checkout and orders, set up and working from day one." },
    { icon: "cpu",     title: "Custom Systems",
      text: "Clinic queues, finance ledgers, dashboards and admin panels. The unglamorous software that quietly saves your staff hours every week." },
    { icon: "search",  title: "SEO & Performance",
      text: "Technical, on-page and local SEO, audits, Google Business Profile and Search Console. Getting you found, then keeping the page quick enough to hold people." },
    { icon: "atom",   title: "AI & Automation",
      text: "AI agents, integrations and workflow automation. Repetitive jobs such as sorting enquiries and preparing reports, handed to software so your team gets the time back." },
    { icon: "wrench",  title: "Care & Maintenance",
      text: "Hosting, backups, updates and edits. You send a WhatsApp, it gets fixed. No ticket portal, no waiting a week." }
  ],

  /* ---------- portfolio ----------
     Add a thumbnail by dropping an image in assets/img/ and
     setting  img: "assets/img/yourfile.jpg"
     Leave img blank and a generated gradient card is used.       */
  projects: [
    { title: "ASN Aesthetics",
      tag:   "Healthcare · Local SEO",
      year:  "2026",
      text:  "Doctor-led skin, hair and laser clinic in Faisalabad. A page for every treatment, local SEO and a small online shop. It now shows up in Google for hundreds of different searches.",
      work:  ["Website", "SEO", "Online Shop", "Schema"],
      url:   "https://asnaesthetics.com/",
      img:   "assets/img/work/asn-720.webp",
      study: "work/asn-aesthetics/" },

    { title: "Elite Pest & Termite",
      tag:   "Pest Control · Australia",
      year:  "2026",
      text:  "Website and SEO for a Sydney pest control company. A page for every pest and every area, each ending in a quote form or a call. Its textile pest control page ranks #1 on Google and brings in leads.",
      work:  ["Website", "Local SEO", "Schema", "Lead Generation"],
      url:   "https://elitepestntermite.com.au/",
      img:   "assets/img/work/elite_h-720.webp",
      study: "work/elite-pest-termite/" },

    { title: "LifeCare Physio",
      tag:   "Healthcare · Website",
      year:  "2026",
      text:  "Physiotherapy clinic website with a page for each treatment, appointment links and structured data for local search. Built to bring in patients from Google, not just to exist.",
      work:  ["Website", "SEO", "Booking", "Schema"],
      url:   "https://lifecare-physio.com/",
      img:   "assets/img/work/lifecare-720.webp",
      study: "work/lifecare-physio/" },

    { title: "Handy Gadgets",
      tag:   "E-commerce · UK",
      year:  "2026",
      text:  "My own UK shop for practical car and home products, built from scratch without an e-commerce platform. Product pages, basket, order requests, tracking and the admin desk behind them.",
      work:  ["Custom Shop", "Order Admin", "SEO"],
      url:   "https://www.handygadgets.co.uk/",
      img:   "assets/img/work/handy-720.webp",
      study: "work/handy-gadgets/" },

    { title: "PaidDesk",
      tag:   "SaaS Product",
      year:  "2026",
      text:  "A full accounting platform for UK businesses, sold as a one-time licence instead of a monthly subscription. Invoicing, recurring billing, automatic payment chasing, reporting and a customer portal — plus an AI assistant that performs real accounting tasks from a plain-English sentence.",
      work:  ["Product Design", "Web App", "Stripe & SumUp", "AI Assistant", "Marketing Site"],
      url:   "https://paiddesk.co.uk/",
      img:   "assets/img/work/paiddesk-card.webp",
      study: "work/paiddesk/" },

    { title: "MIRA",
      tag:   "AI Models · Early Access",
      year:  "2026",
      text:  "A workspace for designing, training and testing your own AI models on your own computer. I was involved in its development and am a certified beta tester.",
      work:  ["Machine Learning", "Local Training", "Python Export"],
      url:   "https://buildmira.dev/",
      img:   "assets/img/work/mira-720.webp",
      study: "work/mira/" },

    { title: "Firth",
      tag:   "AI & SaaS",
      year:  "2026",
      text:  "Turns scattered information from a company’s tools into signals people can check and act on, with the evidence attached. My involvement is both entrepreneurial and technical.",
      work:  ["AI Analysis", "GitHub & Slack", "Evidence Tracing"],
      url:   "https://firthhq.com/",
      img:   "assets/img/work/firth-720.webp",
      study: "work/firth/" },

    { title: "Drape FX",
      tag:   "Events · UK",
      year:  "2026",
      text:  "Site for a Midlands event draping company trading since 1994 — LED starcloth, pipe and base, serge, voile and staging. Structured so a bride and a corporate event buyer each find their own service fast, then land on one quote form.",
      work:  ["Website", "Service Structure", "Quote Funnel", "SEO"],
      url:   "https://drapefx.co.uk/",
      img:   "assets/img/work/drapefx-card.webp",
      study: "work/drape-fx/" },

    { title: "LifeCare Clinic Software",
      tag:   "Custom Software",
      year:  "2026",
      text:  "The software behind the clinic’s front desk. One live queue shared by every device, payments that cannot be taken twice, 80mm thermal slips and a daily report. Runs on the clinic Wi-Fi without internet.",
      work:  ["React", "Node.js", "Live Queue", "Payments"],
      url:   "",
      img:   "assets/img/work/queue-card.webp",
      study: "work/lifecare-physio/" },

    { title: "AcuraGold",
      tag:   "Construction · Saudi Arabia",
      year:  "2026",
      text:  "Brand site for a Madinah contractor delivering hotel renovations and MEP works for international operators across the Kingdom. Built to carry real weight — the audience is brand managers signing off work on properties that cannot close.",
      work:  ["Website", "Brand Presentation", "Case Studies"],
      url:   "https://acuragold.com/",
      img:   "assets/img/work/acuragold-card.webp" },

    { title: "BH Garage Door USA",
      tag:   "Service Business · USA",
      year:  "2026",
      text:  "Lead generation site for a Miami garage door company running 24/7 emergency callouts. Every layout decision serves one goal: get someone with a broken door to call or book before they bounce to a competitor.",
      work:  ["Website", "Lead Capture", "Online Booking", "Local SEO"],
      url:   "https://bhgaragedoorusa.com/",
      img:   "assets/img/work/bh-card.webp" },

    { title: "Abdullah Dairy Farm",
      tag:   "Local Business",
      year:  "2026",
      text:  "Daily milk delivery in Faisalabad — cow and buffalo milk, dahi, desi ghee and butter. Bilingual English and Urdu, built for customers ordering on a phone over a patchy connection, with calling and ordering never more than one tap away.",
      work:  ["Website", "Urdu / English", "Mobile-first", "Ordering"],
      url:   "https://abdullahdairyfarm.com/",
      img:   "assets/img/work/dairy-card.webp" }
  ],

  /* ---------- how you work ---------- */
  process: [
    { step: "01", title: "We talk",
      text: "A call or a few WhatsApp messages. What the business does, who you want walking through the door, and what the site has to achieve. No forms, no discovery invoice.",
      points: ["Understand your goals", "Discuss the obstacles", "Agree what success looks like"] },
    { step: "02", title: "I plan it",
      text: "Pages, structure and a fixed quote. You know the price and the timeline before any work starts, and neither moves unless you change the scope.",
      points: ["Page-by-page plan", "Structure and strategy", "Fixed quote, fixed date"] },
    { step: "03", title: "I build it",
      text: "You see it on a live preview link as it comes together — not a mockup, the real thing. Feedback goes in as we go rather than in one painful round at the end.",
      points: ["Live preview from day one", "Your feedback as we go", "Speed and mobile checks"] },
    { step: "04", title: "It goes live",
      text: "Hosting, domain, SSL, Search Console, the lot. Then I stay reachable — because a site that nobody maintains stops earning within a year.",
      points: ["Launch and setup", "Search Console and tracking", "I stay reachable after"] }
  ],

  /* The reassurance bar under the process diagram. */
  processValues: [
    { icon: "shield", title: "Transparent",   text: "You know the price and the date before any work begins." },
    { icon: "people", title: "Collaborative", text: "You watch it being built on a live link, not at the end." },
    { icon: "target", title: "Direct",        text: "You deal with me. No account manager, no agency layers." },
    { icon: "gauge",  title: "Maintained",    text: "I stay reachable after launch, so the site keeps earning." }
  ],

  /* ---------- toolkit ---------- */
  stack: ["HTML5","CSS3","JavaScript","Three.js","PHP","MySQL","Shopify","WordPress","Node.js","Git","SEO / Schema","Figma"]
};
