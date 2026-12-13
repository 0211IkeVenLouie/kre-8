// Kre-8 Digital Solutions — site content and interactions.
// All service content comes from the Kre-8 services portfolio.

const services = [
  {
    id: "layout",
    name: "Layout & Publication",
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
    id: "graphic",
    name: "Graphic Design & Branding",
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
    id: "webdev",
    name: "Website Development",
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
    id: "webdesign",
    name: "Website Design & UI/UX",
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
    id: "marketing",
    name: "Digital Marketing & SEO",
    intro: "Digital marketing designed to improve your online visibility, attract relevant audiences, generate inquiries and support customer engagement. Strategies are tailored to each client's goals.",
    deliverables: "Depending on the service: website audit and recommendations, SEO action plan, ad campaign setup and reports, social media content calendar, performance summaries and agreed content assets.",
    items: [
      ["Website Optimization", "Improve structure, usability, loading performance, mobile experience and conversion paths."],
      ["Search Engine Optimization (SEO)", "Optimize content, page titles, keywords and technical structure to improve search visibility. Rankings are not guaranteed."],
      ["Ads Management", "Plan, set up, monitor and optimize paid campaigns on Facebook, Instagram and Google Ads. Ad spend is separate from management fees."],
      ["Social Media Marketing", "Content planning, page optimization, posting schedules, audience engagement and performance monitoring."],
      ["Content Marketing", "Articles, website copy, social posts, graphics and other content that educates audiences and builds trust."]
    ]
  },
  {
    id: "video",
    name: "Video Editing & Production",
    intro: "Video editing and post-production for social media, advertising, business presentations, events and entertainment. We combine footage, audio, graphics and effects into clear, engaging videos.",
    deliverables: "Final MP4 videos in platform-ready aspect ratios and resolutions as agreed. Project files and licensed assets are subject to the project agreement.",
    items: [
      ["Social Media Reels", "Short-form vertical videos for Facebook Reels, Instagram Reels and TikTok."],
      ["YouTube Video Editing", "Long-form videos, vlogs, tutorials and channel content."],
      ["Business Promotional Videos", "Videos that introduce a company, its products and its services."],
      ["Product Advertisement Videos", "Product-focused videos for online selling and promotions."],
      ["Corporate Videos", "Company introductions, presentations and business videos."],
      ["Real Estate Video Editing", "Property tours, house showcases, walkthroughs and listing videos."],
      ["Wedding Video Editing", "Wedding highlights, ceremony edits and reception videos."],
      ["Event Video Editing", "Highlights of birthdays, seminars, conferences and corporate events."],
      ["AI-Assisted Video Editing", "Editing and assembling AI-generated clips and creative assets."],
      ["AI Video Production", "AI-assisted video scenes and content based on an agreed concept."],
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
  { name: "Business Startup", for: "For new businesses that need a professional identity and online presence.",
    items: ["Logo and brand identity", "Business card design", "Company profile", "Social media graphics", "Business website"], featured: true },
  { name: "Real Estate Marketing", for: "For real estate agents, brokers, property owners and developers.",
    items: ["Real estate website", "Property listing layouts", "Promotional posters", "Property video editing", "Social media marketing", "SEO and website optimization options"] },
  { name: "E-commerce Business", for: "For online sellers, retailers and product-based businesses.",
    items: ["E-commerce website", "Product catalog", "Packaging and label design", "Product promotional videos", "Social media marketing", "Ads management options"] },
  { name: "Corporate Branding", for: "For established companies and organizations seeking consistent brand materials.",
    items: ["Company branding", "Company profile", "Corporate website", "Corporate presentation", "Promotional videos", "Digital marketing support"] },
  { name: "Restaurant & Food Business", for: "For restaurants, cafés, food stalls and food product businesses.",
    items: ["Logo and branding", "Menu design", "Food promotional graphics", "Restaurant website", "Food advertisement videos", "Social media marketing"] }
];

const steps = [
  ["Discovery & Briefing", "We learn your goals, target audience, requirements and preferred style."],
  ["Proposal & Scope", "We confirm deliverables, timeline, pricing, revisions and project terms."],
  ["Production", "We design, develop, set up marketing or edit based on the approved brief."],
  ["Review & Optimization", "You review drafts and give feedback; we make the agreed revisions."],
  ["Delivery & Reporting", "We deliver approved files, launch the website or campaign, and hand over reports."]
];

const terms = [
  ["Pricing", "Fees depend on project complexity, scope, quantity, deadline and technical requirements."],
  ["Revisions", "The quotation states the number of included revisions. Major changes or additional requests may incur extra charges."],
  ["Client materials", "You provide accurate text, images, logos, product details, account access and approvals unless content creation is included in the package."],
  ["Third-party costs", "Domain, hosting, premium tools, stock assets, fonts, music licenses, paid software, platform fees and advertising spend are separate unless expressly included in the quotation."],
  ["Marketing results", "Search rankings, leads, sales, reach and advertising performance depend on many factors. Specific results cannot be guaranteed."],
  ["Ownership & source files", "Transfer of editable files, source code, project files and usage rights must be clearly stated in the agreement."],
  ["Timeline", "The schedule begins once required materials, account access, approvals and agreed payments have been received."]
];

{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel) => document.querySelector(sel);

  // Services tabs
  const tabs = $(".tabs");
  const panel = $(".panel");
  tabs.innerHTML = services.map((s, i) =>
    `<button class="tab" role="tab" id="tab-${s.id}" aria-selected="${i === 0}" aria-controls="panel" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${esc(s.name)}</button>`
  ).join("");
  panel.id = "panel";

  const showService = (i) => {
    const s = services[i];
    tabs.querySelectorAll(".tab").forEach((t, j) => {
      t.setAttribute("aria-selected", j === i);
      t.tabIndex = j === i ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${s.id}`);
    panel.innerHTML = `
      <div class="panel-intro">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.intro)}</p>
        <div class="deliverables"><strong>What you receive</strong>${esc(s.deliverables)}</div>
        <a href="#contact" class="btn btn-accent" data-service="${esc(s.name)}" style="margin-top:20px">Get a quote</a>
      </div>
      <ul class="items">${s.items.map(([n, d]) => `<li><strong>${esc(n)}</strong><span>${esc(d)}</span></li>`).join("")}</ul>`;
  };
  showService(0);

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) showService(Number(b.dataset.i));
  });
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const cur = [...tabs.children].findIndex((t) => t.getAttribute("aria-selected") === "true");
    const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + services.length) % services.length;
    showService(next);
    tabs.children[next].focus();
    tabs.children[next].scrollIntoView({ block: "nearest", inline: "nearest" });
  });

  // Packages
  $(".pkg-grid").innerHTML = packages.map((p) => `
    <article class="pkg${p.featured ? " featured" : ""}">
      ${p.featured ? '<span class="tag">Most popular start</span>' : ""}
      <h3>${esc(p.name)} Package</h3>
      <p class="for">${esc(p.for)}</p>
      <ul>${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <a href="#contact" class="btn ${p.featured ? "btn-ghost" : "btn-accent"}" data-service="${esc(p.name)} Package">Get a quote</a>
    </article>`).join("");

  // Process
  $(".steps").innerHTML = steps.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("");

  // Terms
  $(".terms-list").innerHTML = terms.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join("");

  // Footer + form service options
  $(".foot-services").innerHTML = services.map((s) => `<li><a href="#services" data-tab="${services.indexOf(s)}">${esc(s.name)}</a></li>`).join("");
  const select = document.querySelector('select[name="service"]');
  select.innerHTML = '<option value="">Choose a service or package</option>' +
    services.map((s) => `<option>${esc(s.name)}</option>`).join("") +
    packages.map((p) => `<option>${esc(p.name)} Package</option>`).join("") +
    "<option>Not sure yet</option>";

  // "Get a quote" buttons pre-fill the service field; footer links open a tab
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-service]");
    if (q) select.value = q.dataset.service;
    const f = e.target.closest("[data-tab]");
    if (f) showService(Number(f.dataset.tab));
  });

  // Mobile menu
  const menuBtn = $(".menu-btn");
  const nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // Contact form (not connected to a backend yet)
  const form = $(".form");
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
    msg.textContent = "Thanks! Your request is ready. (Connect this form to an email service before launch.)";
    form.reset();
  });

  $("#year").textContent = new Date().getFullYear();
}
