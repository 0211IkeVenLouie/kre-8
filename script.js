// Kre-8 Digital Solutions — shared layout, site content and interactions.
// All service content comes from the Kre-8 services portfolio.
// Edit contact details here once; every page uses them.

const contact = {
  phone: "+00 0000 0000",
  phoneHref: "+00000000000",
  email: "hello@kre8.example",
  social: "@kre8digital",
  socialHref: "#"
};

const icons = {
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  brush: '<path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  store: '<path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
  home: '<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  cup: '<path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"/><path d="M6 1v3M10 1v3M14 1v3"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/>',
  refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  receipt: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
};

const services = [
  {
    id: "layout", icon: "layout",
    name: "Layout & Publication Design",
    short: "Brochures, catalogs, company profiles, menus, reports and presentations laid out clearly and ready to print.",
    intro: "Professional layout and publication design for print and digital materials. We organize text, images and visual elements to make information clear, attractive and easy to follow.",
    deliverables: "High-resolution PDF, JPG, PNG and print-ready files. Editable source files can be included when specified in the project agreement.",
    items: [
      ["Brochure Design", "Company, product and service brochures."],
      ["Flyer Design", "Promotional flyers for products, services, sales and events."],
      ["Magazine Layout", "Page layout and formatting for magazines and publications."],
      ["Catalog Design", "Product catalogs with images, names, descriptions and pricing."],
      ["Company Profile Layout", "Company introduction, services, credentials and business information."],
      ["Annual Report Layout", "Layouts for company performance, accomplishments and reports."],
      ["Book Layout", "Interior page formatting for books, manuals and e-books."],
      ["Menu Layout", "Food and beverage menus for restaurants, cafés and food businesses."],
      ["Proposal Layout", "Business proposals, project proposals, quotations and presentation documents."],
      ["Tarpaulin & Banner Layout", "Large-format designs for promotions, events and announcements."],
      ["Business Forms", "Invoices, quotations, order forms and other business documents."],
      ["Presentation Layout", "PowerPoint slides and business presentations."]
    ]
  },
  {
    id: "graphic", icon: "brush",
    name: "Graphic Design & Branding",
    short: "Logos, brand identity, packaging, social media graphics and advertising materials that make your brand memorable.",
    intro: "Creative graphic design for branding, advertising and business communication. We create consistent and memorable visuals that help brands stand out.",
    deliverables: "JPG, PNG, PDF, SVG and editable design files, depending on project requirements and the agreed scope.",
    items: [
      ["Logo Design", "Custom logos for businesses, brands, products and organizations."],
      ["Brand Identity Design", "Brand colors, typography, logo variations and visual identity guidelines."],
      ["Business Card Design", "Professional business cards for owners, employees and representatives."],
      ["Social Media Graphics", "Posts, covers, banners and promotional graphics for social platforms."],
      ["Advertising Materials", "Visual materials for product promotions, services, sales and campaigns."],
      ["Product Packaging", "Packaging design for boxes, pouches, wrappers and product containers."],
      ["Product Label Design", "Labels for bottles, food products, containers and merchandise."],
      ["Poster Design", "Promotional, event, informational and advertising posters."],
      ["Photo Editing", "Retouching, color correction, background cleanup and image enhancement."],
      ["Photo Manipulation", "Creative image compositing and combining visual elements."],
      ["Infographic Design", "Visual presentation of data, processes and information."],
      ["Signage Design", "Store signs, outdoor signs, directional signs and business signage."],
      ["T-shirt & Apparel Design", "Custom graphics for shirts, uniforms and merchandise."],
      ["Invitation Design", "Digital or print invitations for events and celebrations."],
      ["Digital Ad Design", "Graphics for online advertising and promotional campaigns."]
    ]
  },
  {
    id: "webdev", icon: "code",
    name: "Website Development",
    short: "Business websites, online stores, booking and management systems built to work reliably and load fast.",
    intro: "Website programming and technical implementation. We build functional websites and online systems that help businesses serve customers and manage operations.",
    deliverables: "A functional website or system, deployment to the agreed hosting environment, and source code/database handover when included in the contract.",
    items: [
      ["Business Website Development", "Websites for company profiles, services, contact details and business information."],
      ["E-commerce Development", "Online stores with product pages, shopping carts and checkout functionality."],
      ["Custom Website Development", "Websites built around specific business requirements and workflows."],
      ["Landing Page Development", "Single-page websites for a specific product, service, offer or campaign."],
      ["Booking System Development", "Online appointment, reservation and scheduling functionality."],
      ["Inventory System", "Basic systems for recording and monitoring stock and product movement."],
      ["Customer Management System", "Systems for organizing customer information and records."],
      ["Database Development", "Database creation and organization for websites or business systems."],
      ["Payment Integration", "Integration with supported online payment gateways, subject to provider approval."],
      ["API Integration", "Connecting websites to compatible external applications and services."],
      ["Website Maintenance", "Technical updates, backups, bug fixes and routine maintenance."],
      ["Website Speed Optimization", "Technical improvements to improve website loading performance."],
      ["Website Security", "Security configuration and basic website protection improvements."],
      ["Website Migration", "Moving a website to a new hosting provider, domain or server."]
    ]
  },
  {
    id: "webdesign", icon: "monitor",
    name: "Website Design & UI/UX",
    short: "Wireframes, prototypes and polished interfaces that guide visitors and work on every screen size.",
    intro: "Website visual design, structure, navigation and user experience. We focus on usability, clarity and presentation before or during development.",
    deliverables: "Website mockups, wireframes, prototypes, UI designs and design specifications for use in development.",
    items: [
      ["Website UI Design", "Visual design of buttons, menus, pages, typography, colors and interface elements."],
      ["Website UX Design", "Improving user journeys, navigation and the overall website experience."],
      ["Homepage Design", "A main page that introduces the business and guides visitors to key information."],
      ["Landing Page Design", "Focused page layouts for promotions, inquiries and lead generation."],
      ["Responsive Web Design", "Layouts that adapt to desktop, tablet and mobile screen sizes."],
      ["E-commerce Web Design", "Design of online stores, product pages, category pages and checkout screens."],
      ["Corporate Website Design", "Professional layouts for company information and corporate services."],
      ["Portfolio Website Design", "Websites that showcase projects, work samples and professional profiles."],
      ["Real Estate Website Design", "Property listings, image galleries, property details and inquiry layouts."],
      ["Dashboard Design", "Interface design for admin panels, reports and business dashboards."],
      ["Website Redesign", "Modernizing an existing website's appearance and usability."],
      ["Wireframe Creation", "Simplified page structures showing where content and functions will appear."],
      ["Website Prototype", "Clickable or interactive previews of proposed website designs."],
      ["Mobile Interface Design", "User interface design for mobile app screens and mobile-first experiences."]
    ]
  },
  {
    id: "marketing", icon: "chart",
    name: "Digital Marketing & SEO",
    short: "SEO, ads management, social media and content marketing that grow visibility and bring in inquiries.",
    intro: "Digital marketing designed to improve your online visibility, attract relevant audiences, generate inquiries and support customer engagement. Strategies and deliverables are tailored to each client's goals.",
    deliverables: "Depending on the service: website audit and recommendations, SEO action plan, advertising campaign setup and reports, social media content calendar, performance summaries and agreed content assets.",
    items: [
      ["Website Optimization", "Improve website structure, usability, loading performance, mobile experience and conversion paths."],
      ["Search Engine Optimization (SEO)", "Optimize content, page titles, keywords, technical structure and other search factors to improve visibility. Rankings are not guaranteed."],
      ["Ads Management", "Plan, set up, monitor and optimize paid campaigns on Facebook, Instagram and Google Ads. Ad spend is separate from management fees."],
      ["Social Media Marketing", "Content planning, page optimization, posting schedules, audience engagement and performance monitoring."],
      ["Content Marketing", "Articles, website copy, social posts, graphics and other materials that educate audiences and build trust."]
    ]
  },
  {
    id: "video", icon: "video",
    name: "Video Editing & Production",
    short: "Reels, promotional and corporate videos, motion graphics and AI-assisted production for every platform.",
    intro: "Video editing and post-production for social media, advertising, business presentations, events and entertainment. We combine footage, audio, graphics and effects to create clear and engaging videos.",
    deliverables: "Final MP4 videos in platform-ready aspect ratios and resolutions as agreed. Project files and licensed assets are subject to the project agreement.",
    items: [
      ["Social Media Reels", "Short-form vertical videos for Facebook Reels, Instagram Reels and TikTok."],
      ["YouTube Video Editing", "Editing for long-form videos, vlogs, tutorials and channel content."],
      ["Business Promotional Videos", "Videos that introduce a company, its products and its services."],
      ["Product Advertisement Videos", "Product-focused videos for online selling and promotions."],
      ["Corporate Videos", "Company introductions, presentations and business videos."],
      ["Real Estate Video Editing", "Property tours, house showcases, walkthroughs and listing videos."],
      ["Wedding Video Editing", "Wedding highlights, ceremony edits and reception videos."],
      ["Event Video Editing", "Highlights of birthdays, seminars, conferences and corporate events."],
      ["AI-Assisted Video Editing", "Editing and assembling AI-generated clips and creative assets."],
      ["AI Video Production", "Creating AI-assisted video scenes and content based on an agreed concept."],
      ["Motion Graphics", "Animated titles, text, graphic elements and visual callouts."],
      ["Logo Animation", "Animated logo introductions, outros and brand reveals."],
      ["Explainer Videos", "Videos that explain a product, service or process."],
      ["Subtitles & Captions", "Adding and synchronizing subtitles and on-screen captions."],
      ["Color Correction & Grading", "Adjusting exposure, white balance and visual color style."],
      ["Audio Enhancement", "Noise reduction, voice enhancement, music balancing and sound effects."],
      ["Video Ads", "Short advertising videos for social media and online campaigns."],
      ["Slideshow Videos", "Photo-based presentations with transitions, titles and music."]
    ]
  }
];

const packages = [
  { id: "startup", name: "Business Startup Package", for: "For new businesses that need a professional identity and online presence.",
    items: ["Logo and brand identity", "Business card design", "Company profile", "Social media graphics", "Business website"], featured: true },
  { id: "realestate", name: "Real Estate Marketing Package", for: "For real estate agents, brokers, property owners and developers.",
    items: ["Real estate website", "Property listing layouts", "Promotional posters", "Property video editing", "Social media marketing", "SEO and website optimization options"] },
  { id: "ecommerce", name: "E-commerce Business Package", for: "For online sellers, retailers and product-based businesses.",
    items: ["E-commerce website", "Product catalog", "Packaging and label design", "Product promotional videos", "Social media marketing", "Ads management options"] },
  { id: "corporate", name: "Corporate Branding Package", for: "For established companies and organizations seeking consistent brand materials.",
    items: ["Company branding", "Company profile", "Corporate website", "Corporate presentation", "Promotional videos", "Digital marketing support"] },
  { id: "food", name: "Restaurant & Food Business Package", for: "For restaurants, cafés, food stalls and food product businesses.",
    items: ["Logo and branding", "Menu design", "Food promotional graphics", "Restaurant website", "Food advertisement videos", "Social media marketing"] }
];

const steps = [
  { t: "Discovery & Briefing", d: "We learn your goals, target audience, requirements and preferred style.",
    c: "Your project goals, target audience, content, preferred style, references and required features." },
  { t: "Proposal & Scope", d: "We confirm deliverables, timeline, pricing, revisions and project terms in a quotation.",
    c: "Review and approve the inclusions, exclusions, deliverables, timeline, revisions and payment terms." },
  { t: "Production", d: "Our team completes the design, development, marketing setup or editing based on the approved brief.",
    c: "Required materials and the agreed initial payment, where applicable. Work begins once these are received." },
  { t: "Review & Optimization", d: "We share drafts, gather your feedback and make the agreed revisions or adjustments.",
    c: "Consolidated feedback within the agreed review period." },
  { t: "Final Delivery & Reporting", d: "We deliver approved files, launch the website or activate the campaign, and provide agreed reports or handover details.",
    c: "Final approval of the delivered work." }
];

const terms = [
  { t: "Pricing", icon: "tag", d: "Fees depend on project complexity, scope, quantity, deadline and technical requirements." },
  { t: "Revisions", icon: "refresh", d: "The quotation states the number of included revisions. Major changes or additional requests may incur extra charges." },
  { t: "Client materials", icon: "folder", d: "The client provides accurate text, images, logos, product details, account access and approvals unless content creation is included in the package." },
  { t: "Third-party costs", icon: "receipt", d: "Domain, hosting, premium tools, stock assets, fonts, music licenses, paid software, platform fees and advertising spend are separate unless expressly included in the quotation." },
  { t: "Marketing results", icon: "chart", d: "Search rankings, leads, sales, reach and advertising performance depend on many factors. Specific results cannot be guaranteed." },
  { t: "Ownership & source files", icon: "file", d: "Transfer of editable files, source code, project files and usage rights must be clearly stated in the agreement." },
  { t: "Timeline", icon: "clock", d: "The schedule begins once required materials, account access, approvals and agreed payments have been received." }
];

const why = [
  { icon: "users", t: "One team, every discipline", d: "Designers, developers, marketers and video editors work together on your project." },
  { icon: "file", t: "Clear scope before we start", d: "Deliverables, timeline, revisions and pricing are confirmed in writing first." },
  { icon: "target", t: "Tailored to your goals", d: "Every strategy and package is shaped around your business and budget." },
  { icon: "shield", t: "Honest and transparent", d: "No guaranteed-ranking promises; third-party costs are always shown separately." }
];

const industries = [
  { icon: "store", t: "Small & medium businesses", d: "Professional brand and online presence" },
  { icon: "home", t: "Real estate", d: "Agents, brokers, developers and contractors" },
  { icon: "cup", t: "Food & retail", d: "Restaurants, cafés, retailers and online sellers" },
  { icon: "building", t: "Corporate", d: "Companies and organizations" },
  { icon: "user", t: "Professionals", d: "Entrepreneurs and individual clients" }
];

const deliver = [
  { icon: "file", t: "Print-ready files", d: "High-resolution PDF, JPG, PNG and print-ready files for every layout and design." },
  { icon: "code", t: "Working websites", d: "Deployed to your hosting, with source code handover when included in the contract." },
  { icon: "chart", t: "Marketing reports", d: "Audits, SEO action plans, campaign reports and content calendars." },
  { icon: "video", t: "Platform-ready video", d: "Final MP4 files in the aspect ratios each platform needs." }
];

{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ic = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ""}</svg>`;
  const $ = (sel) => document.querySelector(sel);
  const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; return el; };
  const page = document.body.dataset.page || "home";
  const quote = (service) => `contact.html?service=${encodeURIComponent(service)}`;

  // ---------- Shared header ----------
  const navItems = [
    ["home", "index.html", "Home"],
    ["services", "services.html", "Services"],
    ["packages", "packages.html", "Packages"],
    ["process", "process.html", "Process"],
    ["about", "about.html", "About"],
    ["terms", "terms.html", "Terms"]
  ];
  fill("#site-header", `
    <a class="skip" href="#main">Skip to content</a>
    <div class="topbar"><div class="wrap topbar-in">
      <span>Full-service creative &amp; digital agency</span>
      <span class="topbar-contact">
        <a href="tel:${esc(contact.phoneHref)}">${esc(contact.phone)}</a>
        <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>
      </span>
    </div></div>
    <header class="header"><div class="wrap header-in">
      <a class="logo" href="index.html" aria-label="Kre-8 Digital Solutions home">
        <span class="logo-mark">K8</span><span class="logo-text">Kre-8<small>Digital Solutions</small></span>
      </a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      <nav id="nav" class="nav" aria-label="Main">
        ${navItems.map(([id, href, label]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        <a href="contact.html" class="btn btn-accent btn-sm"${page === "contact" ? ' aria-current="page"' : ""}>Request a quote</a>
      </nav>
    </div></header>`);

  // ---------- Shared CTA band ----------
  fill("#cta", `
    <section class="cta-band"><div class="wrap cta-in">
      <div><h2>Let's build something great together.</h2><p>From concept to creation, we bring your business ideas to life.</p></div>
      <a href="contact.html" class="btn btn-light">Request a quotation</a>
    </div></section>`);

  // ---------- Shared footer ----------
  fill("#site-footer", `
    <footer class="footer">
      <div class="wrap footer-in">
        <div class="foot-brand">
          <a class="logo" href="index.html"><span class="logo-mark">K8</span><span class="logo-text">Kre-8<small>Digital Solutions</small></span></a>
          <p>Design, web, marketing and digital media for businesses, organizations, entrepreneurs and individuals.</p>
          <p><a href="tel:${esc(contact.phoneHref)}">${esc(contact.phone)}</a><br><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></p>
        </div>
        <div><h3>Services</h3><ul>${services.map((s) => `<li><a href="services.html#${s.id}">${esc(s.name)}</a></li>`).join("")}</ul></div>
        <div><h3>Packages</h3><ul>${packages.map((p) => `<li><a href="packages.html#${p.id}">${esc(p.name.replace(" Package", ""))}</a></li>`).join("")}</ul></div>
        <div><h3>Company</h3><ul>
          <li><a href="about.html">About us</a></li>
          <li><a href="process.html">Our process</a></li>
          <li><a href="terms.html">Service terms</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul></div>
      </div>
      <div class="wrap copy"><span>&copy; ${new Date().getFullYear()} Kre-8 Digital Solutions. All rights reserved.</span><a href="#main">Back to top ↑</a></div>
    </footer>`);

  // ---------- Reusable blocks ----------
  const pkgCard = (p) => `
    <article class="pkg${p.featured ? " featured" : ""}" id="${p.id}">
      ${p.featured ? '<span class="tag">Most popular start</span>' : ""}
      <h3>${esc(p.name)}</h3>
      <p class="for">${esc(p.for)}</p>
      <ul>${p.items.map((x) => `<li>${ic("check")}<span>${esc(x)}</span></li>`).join("")}</ul>
      <a href="${quote(p.name)}" class="btn ${p.featured ? "btn-accent" : "btn-outline"}">Get a quote</a>
    </article>`;

  // Home
  fill("#home-services", services.map((s) => `
    <a class="ov-card" href="services.html#${s.id}">
      <div class="ov-icon">${ic(s.icon)}</div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.short)}</p>
      <span class="more">${s.items.length} services →</span>
    </a>`).join(""));
  fill("#home-packages", packages.slice(0, 3).map(pkgCard).join(""));
  fill("#home-steps", steps.map((s) => `<li><strong>${esc(s.t)}</strong><span>${esc(s.d)}</span></li>`).join(""));
  fill(".why-list", why.map((w) => `<li><div class="ov-icon">${ic(w.icon)}</div><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></li>`).join(""));
  fill(".ind-grid", industries.map((x) => `<li><div class="ov-icon">${ic(x.icon)}</div><strong>${esc(x.t)}</strong><span>${esc(x.d)}</span></li>`).join(""));

  // Services page
  const svcList = fill("#svc-list", services.map((s) => `
    <section class="svc" id="${s.id}">
      <div class="wrap svc-in">
        <div class="svc-intro">
          <div class="ov-icon">${ic(s.icon)}</div>
          <h2>${esc(s.name)}</h2>
          <p>${esc(s.intro)}</p>
          <div class="deliverables"><strong>What you receive</strong>${esc(s.deliverables)}</div>
          <a href="${quote(s.name)}" class="btn btn-accent">Get a quote</a>
        </div>
        <ul class="items">${s.items.map(([n, d]) => `<li>${ic("check")}<div><strong>${esc(n)}</strong><span>${esc(d)}</span></div></li>`).join("")}</ul>
      </div>
    </section>`).join(""));
  const subnav = fill(".subnav-in", services.map((s) => `<a href="#${s.id}">${esc(s.name)}</a>`).join(""));
  if (svcList && subnav && "IntersectionObserver" in window) {
    const links = [...subnav.querySelectorAll("a")];
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
        const act = subnav.querySelector(".active");
        if (act) subnav.scrollTo({ left: act.offsetLeft - 24, behavior: "smooth" });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    svcList.querySelectorAll(".svc").forEach((s) => spy.observe(s));
  }

  // Packages page
  fill("#pkg-all", packages.map(pkgCard).join(""));

  // Process page
  fill(".timeline", steps.map((s) => `
    <li><div>
      <h3>${esc(s.t)}</h3>
      <p>${esc(s.d)}</p>
      <p class="client"><b>What we need from you:</b> ${esc(s.c)}</p>
    </div></li>`).join(""));

  // About page
  fill(".deliver", deliver.map((x) => `<li><div class="ov-icon">${ic(x.icon)}</div><strong>${esc(x.t)}</strong><span>${esc(x.d)}</span></li>`).join(""));

  // Terms page
  fill(".terms-grid", terms.map((x) => `<article class="term"><div class="ov-icon">${ic(x.icon)}</div><h2>${esc(x.t)}</h2><p>${esc(x.d)}</p></article>`).join(""));

  // Contact page
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const k = el.dataset.contact;
    el.textContent = contact[k];
    el.href = k === "phone" ? "tel:" + contact.phoneHref : k === "email" ? "mailto:" + contact.email : contact.socialHref;
  });
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = ic(el.dataset.icon); });
  const select = $('select[name="service"]');
  if (select) {
    select.innerHTML = '<option value="">Choose a service or package</option>' +
      '<optgroup label="Services">' + services.map((s) => `<option>${esc(s.name)}</option>`).join("") + "</optgroup>" +
      '<optgroup label="Packages">' + packages.map((p) => `<option>${esc(p.name)}</option>`).join("") + "</optgroup>" +
      "<option>Not sure yet</option>";
    const pre = new URLSearchParams(location.search).get("service");
    if (pre && [...select.options].some((o) => o.value === pre)) select.value = pre;
  }
  const form = $(".form");
  if (form) {
    const msg = $(".form-msg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const email = String(d.get("email") || "");
      if (!d.get("name") || !d.get("message") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.className = "form-msg error";
        msg.textContent = "Please fill in your name, a valid email and your project details.";
        return;
      }
      msg.className = "form-msg ok";
      msg.textContent = "Thank you! Your request is ready. (Connect this form to an email service before launch.)";
      form.reset();
    });
  }

  // ---------- Header behaviour ----------
  const header = $(".header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const menuBtn = $(".menu-btn");
  const nav = $("#nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // ---------- Reveal on scroll ----------
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const targets = document.querySelectorAll(".ov-card, .pkg, .steps li, .why-list li, .ind-grid li, .term, .deliver li, .timeline li");
    const rv = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    targets.forEach((t) => { t.classList.add("reveal"); rv.observe(t); });
  }
}
