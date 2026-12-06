import type { Dictionary } from "./bn";

/** English copy deck — must mirror bn.ts key-for-key (test-enforced). */
export const en: Dictionary = {
  meta: {
    siteName: "AgroBridge",
    tagline: "Integrated Agricultural Services & Technology Platform",
    defaultDescription:
      "AgroBridge is an integrated agricultural services company in Bangladesh — combining local service centres, agricultural inputs, drone and machinery services, expert support and a digital platform for farmers.",
    ogAlt: "AgroBridge — Integrated Agricultural Services & Technology Platform",
  },
  skipToContent: "Skip to main content",
  nav: {
    home: "Home",
    about: "About",
    businessModel: "Business Model",
    services: "Services",
    farmers: "For Farmers",
    locations: "Service Centres",
    technology: "Technology",
    impact: "Impact",
    investors: "Investors",
    investorRelations: "Investor Relations",
    partners: "Partnerships",
    resources: "Knowledge Hub",
    news: "News",
    contact: "Contact",
    quality: "Quality & Compliance",
    primaryAriaLabel: "Primary navigation",
    utilityAriaLabel: "Corporate links",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  lang: {
    label: "Choose language",
    bn: "বাংলা",
    en: "English",
  },
  common: {
    learnMore: "Learn more",
    getService: "Get a service",
    registerFarmer: "Farmer registration",
    findCentre: "Find your nearest centre",
    contactUs: "Contact us",
    notReported: "Not reported",
    lastUpdated: "Last updated",
    asOf: "as of",
    available: "Available",
    limited: "Limited",
    pilot: "Pilot",
    comingSoon: "Planned",
    unavailable: "Temporarily unavailable",
    currentPhase: "Current phase",
    statusLabel: "Status",
    readMore: "Read more",
    viewAll: "View all",
    callUs: "Call us",
    quickActions: "Quick actions",
    whatsapp: "WhatsApp",
    emailUs: "Email",
    sendRequest: "Send request",
    sending: "Sending…",
    optional: "Optional",
    requestService: "Request this service",
    centreProfile: "Centre profile",
    askDirections: "Ask for directions & hours",
    sourceLabel: "Source",
    onThisPage: "On this page",
    region: "Rajshahi, Bangladesh",
    included: "What's included",
    relatedServices: "Related services",
    photoBy: "Photo",
  },
  hero: {
    eyebrow: "Integrated agricultural services & technology",
    title: "Every farming need, in one integrated service system.",
    subtitle:
      "Agricultural inputs, drone and machinery services, expert advice and a digital platform — in one integrated system. Operated through our service centres in Rajshahi and built to scale across Bangladesh.",
    primaryCta: "Request a service",
    secondaryCta: "Investor relations",
    imageCaption: "Illustrative photograph",
  },
  snapshot: {
    eyebrow: "Operating snapshot",
    title: "A working model on the ground",
    serviceCentres: "Service centres in operation",
    registeredFarmers: "Registered farmers",
    serviceCategories: "Service categories",
    operatingDistrict: "Operating district",
    operatingDistrictValue: "Rajshahi",
    operatingDistrictHint: "Puthia-focused",
    note: "Unaudited operating snapshot as of {date}. “Registered” counts farmers who completed registration; activity metrics are defined separately.",
    verifyLink: "How we define and verify our numbers",
  },
  model: {
    eyebrow: "The AgroBridge model",
    title: "Physical presence. Digital reach. One system.",
    lead: "Farmers buy where they trust. AgroBridge combines local centres, field services, expert support and a digital platform so that one relationship can meet many farming needs.",
    pillars: [
      {
        title: "Local service centres",
        text: "Where farmers buy inputs, get advice and request field services.",
      },
      {
        title: "Field services",
        text: "Drone and machinery services that bring modern farm technology to the plot.",
      },
      {
        title: "Expert support",
        text: "Guidance from agricultural experts and field staff — at a centre or on request.",
      },
      {
        title: "Digital platform",
        text: "The AgroBridge App connects farmer records, service requests and centres.",
      },
    ],
    cta: "See the business model",
  },
  whatWeDo: {
    eyebrow: "Products & services",
    title: "Products and services for every stage of the season",
    subtitle:
      "Availability, brands and pricing are confirmed by your nearest centre — each service shows its current status.",
    viewAll: "View all services",
  },
  market: {
    eyebrow: "Market context",
    title: "Agriculture is Bangladesh's largest employer",
    lead: "More than 16 million farm households depend on timely access to inputs, machinery, technology and advice. AgroBridge is built to close that access gap.",
    stats: [
      {
        value: "16.9 million",
        label: "agricultural households",
        source: "BBS, Agriculture Census 2019 (final report, 2022)",
      },
      {
        value: "45%",
        label: "of employed people work in agriculture",
        source: "BBS, Labour Force Survey 2022 (45.3%)",
      },
      {
        value: "11%",
        label: "of GDP comes from agriculture",
        source: "BBS national accounts, FY2023-24, provisional (11.02%)",
      },
    ],
    note: "Official statistics are shown for market context only; they are not AgroBridge performance data.",
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "From request to field, in four steps",
    subtitle:
      "Every request receives a reference number. Our team confirms availability, price and timing before any service is delivered — a request is not a confirmed booking.",
    steps: [
      {
        title: "Tell us what you need",
        text: "Choose a product or service and send a request, or visit your nearest centre.",
      },
      {
        title: "Confirmation",
        text: "Our team checks your needs, area, availability and price, and confirms with you.",
      },
      {
        title: "Service delivered",
        text: "Collect products at a centre or receive the service in your field, as confirmed.",
      },
      {
        title: "Follow-up & feedback",
        text: "Your experience is recorded after the service — if something goes wrong, we follow up.",
      },
    ],
  },
  networkHome: {
    eyebrow: "Our network",
    title: "Rooted in Rajshahi, built to expand",
    text: "Two service centres around Puthia anchor our operations. Each centre is designed as a standard operating unit — the template for expansion into new upazilas.",
    cta: "Explore our centres",
  },
  appHome: {
    eyebrow: "Technology",
    title: "From the centre to the app — one connected system",
    text: "The AgroBridge App is the digital layer of our network: farmer profiles, service requests and centre support in one connected system — so every interaction builds a reliable operating record.",
    features: [
      "Farmer profiles and farm information",
      "Service requests and progress tracking",
      "Easy access to centres and expert support",
    ],
    cta: "Learn about the app",
    architecture: {
      title: "Platform architecture",
      farmer: "Farmer",
      app: "AgroBridge App",
      record: "Central operating record",
      centres: "Service centres",
      field: "Field service teams",
    },
  },
  audiences: {
    eyebrow: "Work with AgroBridge",
    title: "One network, three ways to engage",
    items: [
      {
        title: "For farmers",
        text: "Register, request a service or visit your nearest centre.",
        cta: "Farmer services",
      },
      {
        title: "For investors",
        text: "Our model, strategy, reporting principles and due-diligence process.",
        cta: "Investor relations",
      },
      {
        title: "For partners",
        text: "Suppliers, service providers and institutions reaching farmers through our network.",
        cta: "Partnerships",
      },
    ],
  },
  closingCta: {
    eyebrow: "Contact",
    title: "Let's talk about the future of farm services in Bangladesh",
    text: "Farmer, investor or partner — tell us what you need. Every message is logged with a reference number and routed to the responsible team.",
  },
  pages: {
    about: {
      eyebrow: "About AgroBridge",
      title: "Making farm services accessible is our purpose",
      intro:
        "AgroBridge is a technology-enabled, farmer-centric agricultural service network integrating physical sales centres, agricultural inputs, machinery and drone services, expert assistance and a digital farmer platform.",
      visionTitle: "Our vision",
      vision:
        "To make essential agricultural products, technology and services accessible to every farmer.",
      missionTitle: "Our mission",
      mission:
        "To build an integrated service system — physical and digital — where a farmer can meet almost every farming need from one place.",
      philosophyTitle: "How we operate",
      philosophy: [
        { title: "Human expertise", text: "Direct support from agricultural experts and field staff." },
        { title: "Technology", text: "A digital platform that simplifies service access and information management." },
        { title: "Local proximity", text: "Physical centres and services close to the farmer's village." },
        { title: "Accountability", text: "Verified information, transparent records and evidence of completed services." },
      ],
      positioningTitle: "What we are — and what we are not",
      positioning:
        "AgroBridge is not only an agricultural shop, a fertilizer and pesticide retailer, a drone service provider or a mobile app. Those are components of one integrated system. Our strength is the infrastructure to reach farmers directly: local presence, service delivery, farmer relationships and the ability to create digital data.",
      maturityTitle: "Where we are today",
      maturity:
        "AgroBridge is an early-stage company: two service centres operating in Rajshahi, 100 farmers registered and seven service categories. Our priority is to prove the integrated model in Puthia — measurably and repeatably — before we expand.",
      ourStory: {
        eyebrow: "Our story",
        title: "From two centres to one integrated system",
        intro:
          "From two local centres, AgroBridge is building one coordinated system that brings products, services and technology to farmers — physical presence, field support and a digital platform working together.",
        chapters: [
          {
            title: "The problem we started with",
            text: "Travelling to several sellers for inputs, missing the right window for machinery or drone services, and a lack of reliable local advice — the everyday reality for farmers in our area.",
          },
          {
            title: "What we built",
            text: "Inputs, field services and advice under one roof — connected to a digital platform so that every farmer relationship becomes a lasting record.",
          },
          {
            title: "Where we are today",
            text: "Two service centres operating in Rajshahi District, 100 farmers registered and seven service categories — the model is working on the ground.",
          },
          {
            title: "What comes next",
            text: "Prove centre-level economics in Puthia, then replicate the same model in neighbouring upazilas and districts, phase by phase.",
          },
        ],
      },
      governance: {
        eyebrow: "Governance",
        title: "Clear ownership and accountability",
        lead: "Each function has a defined remit — so decisions, data and risks are managed with clear accountability.",
        areas: [
          { title: "Operations", text: "Centre operations, inventory, service delivery and field teams." },
          { title: "Finance", text: "Reconciliation, centre-level P&L and investor reporting." },
          { title: "Agronomy & Compliance", text: "Safe use, licence conditions and product quality." },
          { title: "Technology & Data", text: "The AgroBridge App, data protection and reporting systems." },
        ],
      },
      leadership: {
        eyebrow: "Leadership",
        title: "The people leading AgroBridge",
      },
      aboutCompliance: {
        title: "Quality & Compliance",
        intro:
          "Our policies on licensing, responsible sale and safe use of crop-protection products are set out on the Quality & Compliance page.",
      },
    },
    businessModel: {
      eyebrow: "Business model",
      title: "One integrated, measurable and scalable model",
      intro:
        "The physical network, digital platform, agricultural services and supply ecosystem together create farmer value, business revenue and operating data.",
      diagramTitle: "How the model works",
      diagram: {
        demand: "Farmers & local agricultural demand",
        physical: "Physical network — sales centres, inventory, distribution, farmer relationships",
        digital: "Digital platform — app, farmer records, service requests",
        servicesLayer: "Agricultural services — drone, machinery, tools, field support",
        supply: "Supply ecosystem — manufacturers, distributors, service partners",
        outcome: "Farmer value + business revenue + operating data",
      },
      revenueNote:
        "Current revenue streams and future opportunities are shown separately. Streams that are not yet live are never presented as current revenue.",
      economics: {
        eyebrow: "Revenue streams",
        title: "Economics by revenue stream",
        columns: {
          stream: "Revenue stream",
          payer: "Who pays",
          sold: "What is sold",
          recognition: "Recognition",
          costs: "Direct costs",
          status: "Status",
          owner: "Owner",
        },
        rows: [
          { stream: "Seeds, fertilizers & inputs", payer: "Farmer", sold: "Products", recognition: "At sale", costs: "Procurement & logistics", statusKey: "available", owner: "Operations" },
          { stream: "Pesticides", payer: "Farmer", sold: "Registered products", recognition: "At sale", costs: "Procurement & compliance", statusKey: "limited", owner: "Ops/Compliance" },
          { stream: "Agricultural tools", payer: "Farmer", sold: "Tools", recognition: "At sale", costs: "Purchase cost", statusKey: "available", owner: "Operations" },
          { stream: "Drone services", payer: "Farmer", sold: "Field service", recognition: "On completion", costs: "Operator & equipment", statusKey: "limited", owner: "Drone Operations" },
          { stream: "Machinery rental/services", payer: "Farmer", sold: "Rental/service", recognition: "On completion", costs: "Maintenance", statusKey: "pilot", owner: "Operations" },
          { stream: "Supplier partnerships", payer: "Supplier", sold: "Distribution service", recognition: "Per agreement", costs: "Distribution cost", statusKey: "comingSoon", owner: "Procurement" },
          { stream: "Digital platform", payer: "To be defined", sold: "Platform service", recognition: "Per policy", costs: "Technology operations", statusKey: "comingSoon", owner: "Product" },
          { stream: "Institutional projects", payer: "Institution", sold: "Project services", recognition: "Contract milestones", costs: "Project delivery", statusKey: "comingSoon", owner: "Business Development" },
        ],
      },
      milestones: {
        eyebrow: "Next milestones",
        title: "What we prove next",
        items: [
          "Which categories create the most farmer value and the most gross profit",
          "Repeat-farmer rate and average transactions per farmer",
          "Centre-level operating result and time to break-even",
          "Site-selection and demand-assessment criteria for the next centre",
        ],
      },
    },
    services: {
      eyebrow: "Products & services",
      title: "Our services",
      intro:
        "Seven service categories, each with a clearly stated status. Availability, brands and prices are confirmed by your nearest centre — so we do not show prices or stock online.",
      statusNote:
        "Available — offered today · Limited — offered under specific conditions · Pilot — running as a pilot · Planned — not yet offered",
      photoCreditsTitle: "Photo credits",
      photoCreditsNote:
        "Photographs are illustrative. They show farming practice in Bangladesh and the region — not AgroBridge staff, customers or operations. Sourced from Wikimedia Commons under the licences shown; resized and cropped for the web.",
      drone: {
        title: "Drone Services",
        intro:
          "Drone-based agricultural services delivered in the field. After you send a request, our team checks your phone number, location, crop and land area, then confirms the price, schedule and operator.",
        points: [
          "Drone support for spraying and crop care",
          "Verification, quotation and scheduling after your request",
          "Completion status and evidence recorded for every job",
          "Farmer feedback collected after each service",
        ],
        howTitle: "How to request",
        howText:
          "Complete the form below or contact your nearest centre. Every request receives a reference number; our team verifies it and confirms by phone.",
      },
      agriculturalInputs: {
        title: "Agricultural Inputs",
        intro:
          "Seeds, fertilizers, crop-protection products and other essential farm inputs are available at our centres. Brands, pack sizes and availability vary by centre — please confirm before you buy.",
      },
      seeds: {
        title: "Seeds",
        intro:
          "Seed categories and brands suited to your crop can be checked at our centres. Decide from the product label and information; we make no germination or yield promises.",
        points: [
          "Seed categories, brands and pack sizes",
          "Help choosing by crop compatibility",
          "Availability confirmed by your centre",
        ],
        howTitle: "How to buy",
        howText:
          "Visit your nearest centre to see products in person, or send a request below — the team will confirm available brands and packs.",
      },
      fertilizers: {
        title: "Fertilizers",
        intro:
          "A range of fertilizer types and brands is available at our centres. The right dose depends on crop and soil — no single dose fits every plot. Follow the label and ask an expert when unsure.",
        points: [
          "Fertilizer types, brands and pack sizes",
          "Correct application per label instructions",
          "Help matching fertilizer to crop and soil condition",
        ],
        howTitle: "How to buy",
        howText:
          "Visit a centre to see products, or send a request. For a specific dose recommendation, speak to an expert with your land and crop details.",
      },
      cropProtection: {
        title: "Crop Protection & Pest Management",
        intro:
          "Crop-protection sales follow a label-first, licence-compliant policy; specific products are supplied only where applicable licence conditions are met. No product guarantees a specific outcome.",
        points: [
          "Registered-product information and brands",
          "Follow label dose, crop and warnings",
          "Safe use, including personal protective equipment",
          "Licence-compliant sale with cash memo (policy)",
        ],
        howTitle: "How to buy",
        howText:
          "Visit a centre to inspect the product and label before buying. Never use off-label, mix contrary to instructions or exceed the labelled dose — see Quality & Compliance.",
      },
      machinery: {
        title: "Machinery & Tools",
        intro:
          "Agricultural tool sales are operating today; machinery rental and services are expanding as a pilot. Send a request to confirm which machines are available at which centre.",
        points: [
          "Agricultural tools: products and usage guidance",
          "Machinery services: pilot basis, subject to availability",
          "Operator and schedule confirmed before deployment",
        ],
        howTitle: "How to access the service",
        howText:
          "Describe your requirement in the service request form or contact a centre. The team confirms availability and price — rental rates and prices are not published online.",
      },
    },
    farmers: {
      eyebrow: "For farmers",
      title: "For Farmers",
      intro:
        "Every AgroBridge service from one place — at a centre, by sending a request or through the app. Here is how to start:",
      steps: [
        { title: "Register", text: "Provide only the information needed in the form below, or register at any centre." },
        { title: "Choose a service", text: "From seed and fertilizer to drone and machinery services — tell us what you need." },
        { title: "Service & follow-up", text: "Collect products at a centre or receive field services; we follow up afterwards." },
      ],
      helpTitle: "What we can help with",
      helpItems: [
        "Which centre offers which service",
        "Obtaining agricultural inputs",
        "Drone-service requests and scheduling",
        "Advice from agricultural experts",
        "How to raise a complaint or suggestion",
      ],
      complaintTitle: "Tell us if something goes wrong",
      complaintText:
        "If you face a problem with a service, write to us through the contact form or tell the centre — every complaint is recorded and reviewed by the responsible team.",
      registrationTitle: "Farmer registration",
      registrationNote:
        "Not every field is mandatory — we ask only for what is needed to serve you. Your information is stored and used only with your consent.",
      registerPage: {
        title: "Farmer Registration Request",
        intro:
          "This is a registration request — submitting it does not create an account automatically. Our team verifies your information and completes the registration.",
        notice:
          "After submitting, you will receive a reference number. We may call to verify your information; registration completes after verification.",
      },
      howItWorksPage: {
        title: "How to get a service",
        intro: "The steps from sending a request to receiving a service.",
      },
      rights: {
        eyebrow: "Your rights",
        title: "Farmer rights & support",
        items: [
          { title: "Clear information", text: "You have the right to know why your information is collected and how it will be used. It is not used without your consent." },
          { title: "Correction & deletion", text: "Ask us to correct wrong information or delete it through the contact page or your nearest centre." },
          { title: "Complaint process", text: "Complaints are recorded and reviewed by the responsible team. You can also complain in person at a centre." },
          { title: "Registration is not an order", text: "A registration request does not guarantee approval, a service booking or delivery; confirmation follows team verification." },
        ],
      },
    },
    locations: {
      eyebrow: "Service centres",
      title: "Our service centres",
      intro:
        "Two operating service centres in Rajshahi District are the physical foundation of the AgroBridge network — where farmers buy inputs, get advice and request field services.",
      statusOperating: "Operating",
      districtLabel: "District",
      areaLabel: "Area",
      servicesAtCentre: "Core services at this centre",
      coreServicesNote:
        "Core service categories are offered at both centres; please confirm a specific product or service with the centre before travelling.",
      visitTitle: "Planning a visit?",
      visitText:
        "Send us a message for directions and opening hours — we will confirm the centre that best serves your area.",
      coverageTitle: "Operating coverage",
      coverageText:
        "Our operations are focused on Puthia upazila in Rajshahi District. Service areas for each centre and drone-service zones will be mapped as operations expand.",
    },
    technology: {
      eyebrow: "Technology",
      title: "The AgroBridge App",
      intro:
        "The AgroBridge App is the digital arm of our physical centre network. Farmers use it to access services, view farm information and request support.",
      availableTitle: "Available in the app",
      availableItems: [
        { title: "Farmer profile", text: "Registered farmer and farm details in one place." },
        { title: "Service requests", text: "Submit product and service requests and follow their progress." },
        { title: "Connected to centres", text: "Direct contact with physical centres and field teams." },
      ],
      roadmapTitle: "Roadmap",
      roadmapText:
        "The features below are arriving in phases. Nothing is presented as live until it is production-ready.",
      roadmapItems: ["My Farm and farm records", "Weather information", "Agro Agent assistance", "Offline functionality"],
      downloadTitle: "Start using the app",
      downloadText:
        "Our team at any AgroBridge centre helps farmers get started with the app.",
      downloadCta: "Download the Android app",
      integrationTitle: "Website + app: one system",
      integrationText:
        "Every request sent from this website is logged with a reference number and routed to the responsible AgroBridge team. The design goal is one central operating record behind the website, the app and our centres — not a separate farmer database for each channel.",
    },
    impact: {
      eyebrow: "Impact & progress",
      title: "Progress that is defined, dated and verifiable",
      intro:
        "Every figure on this page carries a definition and a date. Activity and financial metrics are added once they are reconciled — never estimated.",
      todayTitle: "Operating snapshot",
      areas: {
        eyebrow: "Impact areas",
        title: "Where we aim to make a difference",
        items: [
          { title: "Access to services", text: "Inputs, machinery and advice closer to the farmer — less travel, less lost time." },
          { title: "Safe input use", text: "Label-first sales and safe-use guidance — protecting farmers and the environment." },
          { title: "Technology adoption", text: "Drone and digital services within reach of smallholder farmers." },
          { title: "Local capability", text: "Local skills and employment through centres and field teams." },
        ],
      },
      kpis: {
        eyebrow: "What we measure",
        title: "Definitions first, numbers second",
        lead: "The metrics below are defined; they are published or shared with investors once Finance has reconciled and approved them.",
        items: [
          { name: "Monthly active farmers", def: "Registered farmers who received a service or transacted in the last 30 days." },
          { name: "Transacting farmers", def: "Farmers with at least one completed transaction in the period." },
          { name: "Repeat farmer rate", def: "Share of farmers with more than one qualifying transaction." },
          { name: "Sales revenue", def: "Recognised sales revenue — distinct from gross merchandise value (GMV)." },
          { name: "Gross profit", def: "Revenue minus cost of goods and direct costs." },
          { name: "Completed drone operations", def: "Drone jobs completed with a record and evidence." },
        ],
      },
      gmvTitle: "GMV ≠ Revenue ≠ Gross Profit",
      gmvText:
        "When a farmer buys BDT 1,000 of products, that is sales value (GMV). AgroBridge's gross profit depends on purchase price, sale price and direct costs. Reporting the three separately is the basis of investor confidence — so that is what we do.",
      methodology: {
        eyebrow: "Methodology",
        title: "How our numbers are verified",
        points: [
          "Every published figure has a definition, source system, reporting period and approver.",
          "Registered, active, transacting and repeat farmers are separate definitions and are never interchanged.",
          "Unaudited figures are clearly labelled as unaudited.",
          "Anything not yet measured or reconciled is not published — estimated numbers never are.",
        ],
      },
    },
    investors: {
      eyebrow: "Investor Relations",
      title: "An integrated farm-services network for Bangladesh's farmers",
      intro:
        "AgroBridge combines physical service centres, field services and a digital platform into one farmer relationship. As an early-stage company operating in Rajshahi, we are seeking investment partners to prove centre-level economics and expand the model upazila by upazila.",
      primaryCta: "Request the investor pack",
      secondaryCta: "Business model",
      sectionNav: {
        thesis: "Thesis",
        market: "Market",
        model: "Model",
        traction: "Traction",
        strategy: "Strategy",
        risks: "Risks",
        governance: "Governance",
        process: "Process",
      },
      keyFacts: {
        stage: "Company stage",
        stageValue: "Early stage",
        stageHint: "Operating, pre-scale",
        centres: "Service centres in operation",
        farmers: "Registered farmers",
        farmersHint: "Unaudited",
        categories: "Service categories",
        legalEntity: "Legal entity",
        headquarters: "Operating base",
      },
      thesis: {
        eyebrow: "Investment thesis",
        title: "Why this model can win",
        lead: "Rural agricultural commerce in Bangladesh runs on trust, proximity and timing. AgroBridge is designed around all three.",
        pillars: [
          { title: "Trust is local", text: "Farmers buy from people and places they know. Physical centres earn that trust; field services and follow-up keep it." },
          { title: "Many revenue lines, one relationship", text: "Inputs, drone and machinery services and advice are sold to the same farmer — spreading the cost of acquiring each farmer across several revenue lines." },
          { title: "A repeatable centre unit", text: "Site, staffing, inventory, SOPs and reporting — each centre is designed as a standard unit, so expansion means following a playbook." },
          { title: "Data that compounds", text: "Every registration, request and service builds an operating record that improves stocking, scheduling and future partner services." },
          { title: "Evidence-first reporting", text: "Strict definitions — GMV, revenue and gross profit kept separate — so investors can underwrite real numbers." },
        ],
      },
      gap: {
        eyebrow: "Field observations from our operating area",
        title: "The gap we address",
        points: [
          "Inputs spread across several sellers, often far from the village",
          "Limited access to modern technology such as drone spraying",
          "Machinery and drone services hard to secure at the right time",
          "Little reliable, local agronomy advice",
        ],
      },
      model: {
        eyebrow: "Business model",
        title: "Revenue today, and what comes next",
        lead: "Current revenue comes from input sales margins and field-service fees. Partnerships, platform services and institutional projects are future opportunities — never presented as current revenue.",
        liveTitle: "Live",
        pilotTitle: "Pilot",
        plannedTitle: "Planned",
      },
      traction: {
        eyebrow: "Traction",
        title: "What is in place today",
        lead: "An operating business — centres open, farmers registered, services running and a digital platform in place.",
        items: [
          "Two service centres operating in Rajshahi District — Mollapara and Taherpur",
          "100 farmers registered (unaudited)",
          "Seven service categories, from inputs to drone services",
          "The AgroBridge App with farmer profiles and service requests",
        ],
        nextTitle: "Next milestones",
        next: [
          "Convert registered farmers into regular, repeat customers",
          "Reconciled centre-level unit economics",
          "Documented farmer case studies with evidence",
          "Site selection and validation for the next centre",
        ],
      },
      kpi: {
        eyebrow: "Reporting framework",
        title: "The metrics we report to investors",
        lead: "Each KPI carries a definition, source system, reporting period and approver. Figures are shared with qualified investors once Finance has reconciled them.",
        nameHeader: "Metric",
        defHeader: "Definition",
        rows: [
          { name: "CAC per activated farmer", desc: "Acquisition spend ÷ newly activated farmers" },
          { name: "Average order value", desc: "Mean value of completed transactions" },
          { name: "Gross margin by category", desc: "Gross profit rate for each service category" },
          { name: "Repeat farmer rate", desc: "Share of farmers with more than one qualifying transaction" },
          { name: "Centre operating result", desc: "Centre revenue − centre-attributable costs" },
          { name: "Break-even", desc: "Revenue needed to cover a centre's fixed costs" },
        ],
      },
      roadmap: {
        eyebrow: "Expansion strategy",
        title: "A phased path from Puthia to a national network",
        lead: "Each phase is unlocked by evidence from the last — not by a calendar.",
        phases: [
          { name: "Phase 1 · Puthia", text: "Two centres, farmer registration and service validation", statusKey: "available" },
          { name: "Phase 2 · Upazila depth", text: "Union and village penetration, more farmers, greater service capacity", statusKey: "comingSoon" },
          { name: "Phase 3 · Adjacent upazilas", text: "Replicate the validated centre model", statusKey: "comingSoon" },
          { name: "Phase 4 · Multi-district network", text: "Standardised operations, central technology, distributed centres", statusKey: "comingSoon" },
        ],
        note: "Phases 2–4 describe strategy; they are not yet achieved.",
        playbookTitle: "New-centre playbook",
        playbook: [
          "Site selection and local demand assessment",
          "Centre capex, working capital and staffing plan",
          "Procurement, inventory and service-delivery SOPs",
          "Farmer onboarding, grievance handling and quality control",
          "Monthly financial reconciliation and centre profitability reporting",
        ],
      },
      funds: {
        eyebrow: "Use of funds",
        title: "Where capital goes",
        lead: "Capital is released against milestones across seven areas. Raise size, structure and valuation are discussed directly with investors once the financial model is finalised.",
        areas: [
          { title: "Physical expansion", text: "New service centres" },
          { title: "Inventory & working capital", text: "Product stock" },
          { title: "Machinery & drones", text: "Equipment procurement" },
          { title: "Technology", text: "App, backend and analytics" },
          { title: "Field operations", text: "Agronomists and service staff" },
          { title: "Distribution", text: "Logistics and delivery" },
          { title: "Farmer acquisition", text: "Local outreach and training" },
        ],
      },
      risks: {
        eyebrow: "Risk factors",
        title: "Key risks and how we manage them",
        items: [
          { title: "Seasonal demand", text: "Agricultural demand is seasonal — stocking and staffing plans account for seasonal swings." },
          { title: "Inventory & working capital", text: "Input expiry and price volatility affect working capital; inventory control is part of operating SOPs." },
          { title: "Regulatory", text: "Pesticide sales and drone operations are licensed activities; our policy is to operate them only within applicable licences and permissions." },
          { title: "Concentration", text: "Operations are currently concentrated in one area; expansion diversifies weather and demand exposure." },
          { title: "Execution", text: "Standard SOPs, monthly reporting and milestone-based capital release reduce expansion risk." },
          { title: "Data & privacy", text: "Farmer data is handled with role-based access; personal data is never published on the public website." },
        ],
      },
      governance: {
        eyebrow: "Governance",
        title: "Reporting principles investors can rely on",
        principles: [
          { title: "Defined metrics", text: "Every published figure has a definition, source, period and approver." },
          { title: "GMV ≠ revenue ≠ profit", text: "Sales value, revenue and gross profit are always reported separately." },
          { title: "Registered ≠ active", text: "Registered, active, transacting and repeat farmers are distinct measures." },
          { title: "Approved projections", text: "Forward-looking figures are shared only from an approved financial model." },
        ],
        accountabilityTitle: "Functional accountability",
      },
      process: {
        eyebrow: "Due diligence",
        title: "How we work with investors",
        steps: [
          { title: "Enquiry", text: "Share your details and investment focus through the form below." },
          { title: "Introductory call", text: "A conversation with management about the model, stage and fit." },
          { title: "NDA", text: "Mutual confidentiality before any non-public information is shared." },
          { title: "Data room", text: "Investor presentation, financial summary and operating reports — via a controlled channel." },
          { title: "Site visit", text: "Visit our centres in Rajshahi and meet the field team." },
        ],
      },
      enquiry: {
        eyebrow: "Investor enquiry",
        title: "Request the investor pack",
        lead: "Tell us about yourself and your investment focus. Management reviews every enquiry; materials are shared after an introductory call and NDA.",
        confidentiality: "No confidential document is sent automatically from this form.",
      },
      requestInfo: {
        title: "Investor Information Request",
        intro:
          "Management will review your details. Approved presentations or information are shared through a separate approved channel — no confidential document is available through this form.",
      },
    },
    partners: {
      eyebrow: "Partnerships",
      title: "Reach farmers through our network",
      intro:
        "Suppliers, service providers and institutions can join the AgroBridge network to reach farmers directly.",
      cards: [
        { title: "Become a supplier", text: "Supply seed, fertilizer, pesticide, tools and technology into the network.", cta: "Apply as a supplier" },
        { title: "Become a service partner", text: "Deliver drone, machinery and other field services as a partner.", cta: "Apply as a service partner" },
        { title: "Institutional collaboration", text: "Discuss project and institutional collaboration opportunities.", cta: "Talk about collaboration" },
      ],
      whyTitle: "Why partner with AgroBridge",
      why: [
        "Direct reach to registered farmers through physical centres",
        "Field-team support for product education and safe use",
        "A label-first, licence-compliant sales policy",
        "Written, transparent commercial terms",
      ],
      formTitle: "Partnership application",
      suppliers: {
        title: "Become a Supplier",
        intro:
          "Tell us about your organisation, product or service category, brands/portfolio and distribution areas. Our team will review and get back to you.",
      },
      institutions: {
        title: "Institutional Collaboration",
        intro:
          "Share your project or institutional collaboration proposal. Describing its type, area and timeline helps the discussion.",
      },
    },
    resources: {
      eyebrow: "Knowledge Hub",
      title: "Knowledge Hub",
      intro:
        "Practical guidance for farmers and field workers. The information here is educational; for decisions on your specific land and crop, consult an agricultural expert.",
      guidanceLabel: "General guidance",
    },
    news: {
      title: "News & Announcements",
      intro: "Activity, services and corporate announcements from AgroBridge.",
      emptyText:
        "Corporate announcements and media updates will be published here. For media enquiries, please use the contact page.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Talk to AgroBridge",
      intro:
        "Choose the route that fits your enquiry. Every message is logged with a reference number and routed to the responsible team.",
      channelsTitle: "Direct contact",
      routesTitle: "What is your enquiry about?",
      routes: [
        { title: "Farmers", text: "Registration, service requests or advice.", cta: "Farmer services" },
        { title: "Investors", text: "The investor pack and a conversation with management.", cta: "Investor relations" },
        { title: "Partners & suppliers", text: "Supply, field services or institutional collaboration.", cta: "Partnerships" },
      ],
      centresTitle: "Our service centres",
      formTitle: "Send a message",
      formLead: "General questions, media or complaints — write to us about anything.",
      grievance: {
        title: "Complaints & concerns",
        text: "For a complaint about a service, product or use of your information, choose “General contact” in the form and describe it, or raise it at a centre. Every complaint is recorded and reviewed by the responsible team.",
      },
    },
    compliance: {
      eyebrow: "Quality & compliance",
      title: "Quality & Compliance",
      intro:
        "Selling and using agricultural inputs — especially pesticides — is subject to licences and specific conditions. AgroBridge centres operate by the policies below.",
      policiesTitle: "Our policies",
      items: [
        { title: "Licences & conditions", text: "Retail pesticide sales follow the applicable licence conditions — licence display, sale for specified crops, cash memos and manufacturer authorisation." },
        { title: "Label instructions", text: "Buyers are encouraged to follow the dose, crop and warnings printed on each product label." },
        { title: "Safe use", text: "Guidance on personal protective equipment, correct dosing and environmental precautions." },
        { title: "Authorised supply", text: "Products are sourced from authorised suppliers." },
        { title: "Data protection", text: "Farmer data is collected with consent and managed under role-based access." },
        { title: "Grievance handling", text: "Every complaint is recorded, reviewed and followed up." },
      ],
      areasTitle: "Regulatory areas covered by our compliance framework",
      areas: [
        { title: "Company registration", text: "Applicable legal registration" },
        { title: "Trade licence", text: "Local-authority trade licence" },
        { title: "Pesticide retail licence", text: "Applicable authority licence & conditions" },
        { title: "Supplier authorisation", text: "Product/brand-specific permission" },
        { title: "Product registration", text: "Applicable product approval" },
        { title: "Drone operations", text: "Activity-specific permissions & conditions" },
        { title: "Safe-use SOPs", text: "Internal operating guidance" },
        { title: "Privacy & data", text: "Consent, retention and access policy" },
      ],
      docsTitle: "Documentation for partners and investors",
      docsText:
        "Requests for regulatory documentation are handled as part of partner and investor due diligence.",
    },
    privacy: {
      title: "Privacy Policy",
      intro: "Your information matters to us. This policy explains what we collect and how it is used.",
      sections: [
        { title: "What we collect", text: "Information you voluntarily provide through website forms: name, mobile number, address, crop and service details. Only the minimum needed to provide a service is requested." },
        { title: "How it is used", text: "To handle your request, deliver services, follow up and improve quality. Information is never sold or used for unauthorised purposes without your consent." },
        { title: "Where it is stored", text: "Information sent through website forms is processed by our hosting provider (Netlify) and, where configured, delivered to AgroBridge's internal systems. These servers may be located outside Bangladesh. Only authorised AgroBridge staff can access it." },
        { title: "Protection", text: "Internal systems apply role-based access control, audit logs and least-privilege handling of personal data." },
        { title: "Your rights", text: "Contact us through the contact page to view, correct or delete your information." },
      ],
    },
    terms: {
      title: "Terms of Use",
      intro: "The terms governing use of this website are set out below.",
      sections: [
        { title: "General", text: "Information on this site is provided for general information and service discovery. Product availability, brands and prices vary by centre — please verify before purchasing." },
        { title: "Products & services", text: "All products, including pesticides, must be used according to applicable rules and label instructions. Drone and machinery schedules and prices are confirmed after request verification." },
        { title: "Accuracy", text: "We work to keep information current, but liability for unverified or outdated information is limited. Figures and metrics are published only after verification." },
        { title: "Contact", text: "Questions about these terms can be sent through the contact page." },
      ],
    },
    accessibility: {
      title: "Accessibility",
      intro:
        "AgroBridge works to make this website usable for everyone — especially farmers and mobile users.",
      sections: [
        { title: "What we do", text: "Keyboard navigation, visible focus, labelled forms with associated errors, reduced-motion support and large touch targets on mobile are built into this site." },
        { title: "Language & readability", text: "Bangla pages carry the correct language attribute (bn-BD) so screen readers pronounce them properly. Bangla and English versions carry equivalent information." },
        { title: "Feedback", text: "If you have difficulty using a page, tell us through the contact page — we will work to fix it." },
      ],
    },
  },
  footer: {
    blurb:
      "AgroBridge is an integrated agricultural services company connecting farmers with inputs, field services, expert support and digital tools through local service centres in Rajshahi.",
    companyTitle: "Company",
    servicesTitle: "Services",
    stakeholdersTitle: "Stakeholders",
    centresTitle: "Service centres",
    rights: "© {year} {name}. All rights reserved.",
    photoCredit: "Photography: Wikimedia Commons contributors and Unsplash (illustrative).",
    photoCreditsLink: "Photo credits",
  },
  forms: {
    typeLabel: "What is this about?",
    types: {
      farmer: "Farmer registration",
      service: "Service request (drone / machinery / products)",
      investor: "Investment enquiry",
      partner: "Partnership / supply",
      contact: "General contact",
    },
    fields: {
      name: "Name",
      phone: "Mobile number",
      email: "Email",
      village: "Village",
      union: "Union",
      upazila: "Upazila",
      mainCrop: "Main crop",
      farmSize: "Land size",
      preferredCentre: "Preferred centre",
      organisation: "Organisation",
      message: "Message",
      consent:
        "I agree that AgroBridge may use the information I provide to respond to this request and make necessary follow-up contact.",
    },
    placeholders: {
      phone: "01XXXXXXXXX",
      farmSize: "e.g. 2 acres",
      message: "Tell us what you need…",
    },
    successTitle: "Your request has been received.",
    successText:
      "Please keep your reference number. Our team will verify and contact you.",
    referenceLabel: "Reference number",
    errors: {
      name: "Please enter your name.",
      phone: "Enter a valid Bangladeshi mobile number (01XXXXXXXXX).",
      email: "Enter a valid email address.",
      organisation: "Please enter your organisation name.",
      message: "Please write a message (at least 10 characters).",
      village: "Please enter your village name.",
      upazila: "Please enter your upazila name.",
      consent: "Consent is required to proceed.",
      conflict:
        "This request may have already been received. Please try again to send corrected details.",
      generic: "Something went wrong. Please try again.",
      deliveryFailed:
        "Online submission is unavailable right now. Please try again shortly",
      centreFallback: "or contact your nearest centre.",
      callFallback: "or call",
    },
    honeypotLabel: "Leave this field empty",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved.",
    cta: "Back to home",
  },
};
