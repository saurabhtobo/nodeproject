const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "website");

const logo = `<a class="logo" href="index.html">
  <span class="logo-mark" aria-hidden="true">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z" fill="#F5A623"/></svg>
  </span>
  <span>Shree Nathan Power<br><small>Power &amp; Construction</small></span>
</a>`;

function header(active, isHome) {
  const a = (href, label, key) =>
    `<a href="${href}" class="${active === key ? "active" : ""}">${label}</a>`;
  return `
<div class="topbar">
  <div class="container top-links-wrap">
    <div class="top-links">
      <a href="tel:+918285479394">+91-8285479394</a>
      <a href="mailto:shreenathanpower@gmail.com">shreenathanpower@gmail.com</a>
      <span>C-53, Sector 63, Noida</span>
    </div>
    <a class="quote" href="enquiry.html">Get a Quote</a>
  </div>
</div>
<header class="header ${isHome ? "is-home" : ""}">
  <div class="container nav-wrap">
    ${logo}
    <nav class="nav" aria-label="Primary">
      ${a("index.html", "Home", "home")}
      ${a("about.html", "About", "about")}
      <div class="drop">
        <button type="button">Products &amp; Services</button>
        <div class="drop-menu">
          <a href="products-services.html">All Products &amp; Services</a>
          <a href="electrical-panels.html">Electrical Panels</a>
          <a href="ups-power-backup.html">UPS &amp; Power Backup</a>
          <a href="industrial-electrical.html">Industrial Electrical</a>
          <a href="construction.html">Construction</a>
          <a href="ht-power-transmission.html">HT Power Transmission</a>
        </div>
      </div>
      ${a("projects.html", "Projects", "projects")}
      ${a("gallery.html", "Gallery", "gallery")}
      ${a("contact.html", "Contact", "contact")}
    </nav>
    <a class="btn btn-energy" href="enquiry.html">Request a Quote <span class="arrow">→</span></a>
    <button class="hamburger" aria-label="Open menu" aria-expanded="false">☰</button>
  </div>
</header>
<div class="mobile-panel">
  <a href="index.html">Home</a>
  <a href="about.html">About Us</a>
  <a href="products-services.html">Products &amp; Services</a>
  <a href="electrical-panels.html">Electrical Panels</a>
  <a href="ups-power-backup.html">UPS &amp; Power Backup</a>
  <a href="industrial-electrical.html">Industrial Electrical</a>
  <a href="construction.html">Construction</a>
  <a href="ht-power-transmission.html">HT Power Transmission</a>
  <a href="projects.html">Projects</a>
  <a href="gallery.html">Gallery</a>
  <a href="why-choose-us.html">Why Choose Us</a>
  <a href="testimonials.html">Testimonials</a>
  <a href="contact.html">Contact</a>
  <a href="enquiry.html">Request a Quote</a>
</div>`;
}

const footer = `
<section class="cta">
  <div class="circuit"></div>
  <div class="container">
    <p class="eyebrow">Let's build the right solution</p>
    <h2>Have a Power or Engineering Requirement?</h2>
    <p class="muted">Let's discuss your project and build the right solution for your business.</p>
    <div class="hero-actions" style="justify-content:center">
      <a class="btn btn-energy" href="enquiry.html">Request a Quote <span class="arrow">→</span></a>
      <a class="btn btn-ghost" href="tel:+918285479394">Call Us Now</a>
    </div>
  </div>
</section>
<footer class="footer">
  <div class="container footer-grid">
    <div>
      ${logo}
      <p style="margin-top:16px">Electrical panels, UPS systems, industrial electrical work, HT power transmission and construction services from Noida, India.</p>
      <div class="socials">
        <a href="https://wa.me/918285479394" aria-label="WhatsApp">WA</a>
        <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
        <a href="https://www.instagram.com/" aria-label="Instagram">ig</a>
        <a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a>
      </div>
    </div>
    <div>
      <h4>Company</h4>
      <a href="about.html">About Us</a>
      <a href="why-choose-us.html">Why Choose Us</a>
      <a href="projects.html">Projects</a>
      <a href="gallery.html">Gallery</a>
      <a href="testimonials.html">Testimonials</a>
      <a href="contact.html">Contact</a>
    </div>
    <div>
      <h4>Solutions</h4>
      <a href="electrical-panels.html">Electrical Panels</a>
      <a href="ups-power-backup.html">UPS Solutions</a>
      <a href="industrial-electrical.html">Industrial Electrical</a>
      <a href="construction.html">Construction</a>
      <a href="ht-power-transmission.html">HT Power Transmission</a>
      <a href="construction.html">Plumbing</a>
    </div>
    <div>
      <h4>Contact</h4>
      <a href="tel:+918285479394">+91-8285479394</a>
      <a href="mailto:shreenathanpower@gmail.com">shreenathanpower@gmail.com</a>
      <p>C-53, Sector 63,<br>Noida, Gautam Buddha Nagar,<br>Uttar Pradesh, India – 201301</p>
    </div>
  </div>
  <div class="container legal">
    <span>© Shree Nathan Power &amp; Construction. All Rights Reserved.</span>
    <span><a href="privacy.html">Privacy Policy</a> · <a href="terms.html">Terms &amp; Conditions</a></span>
  </div>
</footer>
<a class="wa" href="https://wa.me/918285479394" aria-label="Chat on WhatsApp">
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M20 11.5A8.5 8.5 0 0 1 7.4 18.7L4 20l1.4-3.3A8.5 8.5 0 1 1 20 11.5Zm-8.4 6.3a6.3 6.3 0 1 0-3.3-1l.2.1-1.9.9.9-1.8.1-.3a6.3 6.3 0 0 0 4 2.1Zm3.5-4.7c-.2-.1-1.1-.6-1.3-.6-.2-.1-.3 0-.5.2l-.4.5c-.1.2-.3.2-.5.1s-1-.4-1.9-1.3-1.3-1.9-1.4-2.2 0-.4.2-.5l.4-.5c.1-.1.1-.3.2-.4s0-.3 0-.4l-.6-1.5c-.2-.4-.3-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.6 4 3.5 2.4.9 2.4.6 2.8.6.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1 0-.1-.2-.1-.4-.2Z"/></svg>
</a>
<script src="js/main.js"></script>
`;

function page({ title, desc, active, isHome, body, extraHead = "" }) {
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:type" content="website" />
  <link rel="canonical" href="https://shreenathanpower.com/" />
  <link rel="stylesheet" href="css/styles.css" />
  ${extraHead}
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"LocalBusiness","name":"Shree Nathan Power & Construction Private Limited","telephone":"+91-8285479394","email":"shreenathanpower@gmail.com","address":{"@type":"PostalAddress","streetAddress":"C-53, Sector 63","addressLocality":"Noida","addressRegion":"Uttar Pradesh","postalCode":"201301","addressCountry":"IN"}}
  </script>
</head>
<body>
${header(active, isHome)}
${body}
${footer}
</body>
</html>`;
}

function heroPage(img, crumbs, h1, text) {
  return `<section class="page-hero" style="background-image:url('${img}')">
    <div class="container">
      <p class="crumbs">${crumbs}</p>
      <h1>${h1}</h1>
      <p class="muted" style="color:rgba(255,255,255,.72);max-width:62ch">${text}</p>
    </div>
  </section>`;
}

const states = [
  "Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra & Nagar Haveli and Daman & Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"
].map((s) => `<option>${s}</option>`).join("");

const services = [
  "Meter Panel","ACB Panel","ATS Panel","VCB Panel","FIRE Panel","Starter Panel","Distribution Panel","Inverter / UPS","30 KVA UPS","40 KVA UPS","60 KVA UPS","100 KVA UPS","Industrial Electrical","HT Power Transmission","Construction","Plumbing"
];

const products = [
  ["meter-panel","Meter Panel","panels","images/panel.jpg","Accurate metering enclosures for commercial and industrial power monitoring."],
  ["acb-panel","ACB Panel","panels","images/switchgear.jpg","Air Circuit Breaker panels for high-current protection and reliable switching."],
  ["ats-panel","ATS Panel","panels","images/control.jpg","Automatic Transfer Switch panels for seamless source changeover."],
  ["vcb-panel","VCB Panel","panels","images/ht.jpg","Vacuum Circuit Breaker panels for HT switching and protection."],
  ["fire-panel","FIRE Panel","panels","images/factory.jpg","Fire alarm and associated electrical control panels for life-safety systems."],
  ["starter-panel","Starter Panel","panels","images/industrial.jpg","Motor starter panels for controlled starting and protection of industrial drives."],
  ["distribution-panel","Distribution Panel","panels","images/panel.jpg","LT distribution boards for organised, protected power allocation."],
  ["inverter-ups","Inverter / UPS","ups","images/ups.jpg","Inverter and UPS solutions for continuous power during grid interruptions."],
  ["ups-systems","UPS Systems","ups","images/warehouse.jpg","Industrial UPS systems designed for process continuity and equipment protection."],
  ["30-kva-ups","30 KVA UPS","ups","images/ups.jpg","30 KVA UPS for mid-size commercial and industrial backup requirements."],
  ["40-kva-ups","40 KVA UPS","ups","images/control.jpg","40 KVA UPS for growing facility loads that cannot afford downtime."],
  ["60-kva-ups","60 KVA UPS","ups","images/factory.jpg","60 KVA UPS for substantial industrial and commercial power backup."],
  ["100-kva-ups","100 KVA UPS","power","images/city.jpg","100 KVA UPS for high-capacity industrial and infrastructure backup."],
];

function productCard([, name, cat, img, desc]) {
  return `<article class="card product-card" data-cat="${cat}">
    <img src="${img}" alt="${name}" loading="lazy" />
    <div class="body">
      <h3>${name}</h3>
      <p>${desc}</p>
      <div class="product-actions">
        <a class="btn btn-outline" href="electrical-panels.html">Specifications</a>
        <a class="btn btn-primary" href="enquiry.html">Enquiry</a>
      </div>
    </div>
  </article>`;
}

const pages = {};

pages["index.html"] = page({
  title: "Shree Nathan Power & Construction | Electrical Panels, UPS & Industrial Power",
  desc: "Electrical panel manufacturer, UPS and power backup supplier, and industrial electrical, construction and HT power contractor in Noida.",
  active: "home",
  isHome: true,
  body: `
<section class="hero">
  <div class="hero-media"></div>
  <div class="hero-overlay"></div>
  <div class="circuit"></div>
  <div class="energy-line" style="top:28%"></div>
  <div class="energy-line"></div>
  <div class="energy-line"></div>
  <div class="particles">
    <span style="left:12%;top:30%"></span>
    <span style="left:78%;top:42%"></span>
    <span style="left:62%;top:22%"></span>
  </div>
  <div class="container hero-content">
    <p class="eyebrow">Power · Engineering · Reliability</p>
    <h1>Powering Industries. Building Infrastructure. Delivering Reliability.</h1>
    <p class="lead">Complete electrical, power, industrial and construction solutions engineered for performance, safety and reliability.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="products-services.html">Explore Our Solutions <span class="arrow">→</span></a>
      <a class="btn btn-ghost" href="enquiry.html">Request a Quote</a>
    </div>
  </div>
</section>
<section class="stats">
  <div class="container stats-grid">
    <div class="stat"><b data-count="10" data-suffix="+">0+</b><span>Years of Experience</span></div>
    <div class="stat"><b data-count="100" data-suffix="+">0+</b><span>Projects Delivered</span></div>
    <div class="stat"><b>24/7</b><span>Support</span></div>
    <div class="stat"><b data-count="100" data-suffix="%">0%</b><span>Commitment to Quality</span></div>
  </div>
</section>
<section class="section section-white">
  <div class="container split">
    <div class="media-frame reveal"><img src="images/about.jpg" alt="Industrial engineering team at a facility" /></div>
    <div class="reveal" data-d="1">
      <p class="kicker">About the company</p>
      <h2>Engineering Power. Building Trust.</h2>
      <p class="muted">Shree Nathan Power &amp; Construction Private Limited provides electrical, industrial, power and construction solutions for businesses and infrastructure projects. Based in Noida, we manufacture and supply electrical panels and deliver UPS, industrial electrical, HT transmission and construction work with an experienced team.</p>
      <ul class="checklist">
        <li>Professional expertise in control panel design and site execution</li>
        <li>Quality products including LT, HT, VCB, fire and distribution panels</li>
        <li>Reliable execution from specification through commissioning</li>
        <li>Safety-focused approach for domestic and commercial applications</li>
        <li>Customer support with 24/7 availability</li>
      </ul>
      <a class="btn btn-primary" href="about.html">Know More About Us <span class="arrow">→</span></a>
    </div>
  </div>
</section>
<section class="section section-mist">
  <div class="container">
    <div class="center">
      <p class="kicker">What we deliver</p>
      <h2>Our Core Solutions</h2>
      <p class="muted">Electrical panels, backup power, industrial systems, HT infrastructure and construction — engineered as one capability.</p>
    </div>
    <div class="cards-6" style="margin-top:40px">
      ${[
        ["Electrical Panel Solutions","Meter, ACB, ATS, VCB, fire, starter and distribution panels.","electrical-panels.html"],
        ["UPS & Power Backup","UPS systems including 30, 40, 60 and 100 KVA solutions.","ups-power-backup.html"],
        ["Industrial Electrical Work","Installation, industrial electrical systems and engineering solutions.","industrial-electrical.html"],
        ["HT Power Transmission","High-tension power transmission and related electrical infrastructure.","ht-power-transmission.html"],
        ["Construction Work","Professional construction and infrastructure-related services.","construction.html"],
        ["Plumbing Work","Commercial and industrial plumbing solutions.","construction.html"],
      ].map(([t,d,h],i)=>`<article class="card reveal" data-d="${i%4}">
        <div class="icon">⚡</div>
        <h3>${t}</h3>
        <p>${d}</p>
        <a class="btn btn-outline" href="${h}">Learn More <span class="arrow">→</span></a>
      </article>`).join("")}
    </div>
  </div>
</section>
<section class="section section-white">
  <div class="container">
    <div class="center">
      <p class="kicker">Product range</p>
      <h2>Featured Products</h2>
      <p class="muted">Electrical panel manufacturer and UPS supplier serving Noida and across India.</p>
    </div>
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      <button class="filter" data-filter="panels">Panels</button>
      <button class="filter" data-filter="ups">UPS</button>
      <button class="filter" data-filter="power">Power Systems</button>
    </div>
    <div class="carousel no-scrollbar">
      ${products.map(productCard).join("")}
    </div>
    <p class="center" style="margin-top:28px"><a class="btn btn-primary" href="products-services.html">View All Products</a></p>
  </div>
</section>
<section class="section section-mist">
  <div class="container">
    <div class="center">
      <p class="kicker">Partnership</p>
      <h2>Why Industries Choose Shree Nathan Power</h2>
    </div>
    <div class="cards-4" style="margin-top:36px">
      ${[
        ["Quality Engineering","Panels and systems designed for safety and service life."],
        ["Reliable Products","LT, HT, VCB, fire, PLC and distribution panels."],
        ["Professional Execution","Designers, QA specialists and site teams."],
        ["Safety First","Secure power distribution for industrial duty."],
        ["Timely Delivery","Programme-aware electrical and construction works."],
        ["Technical Expertise","Hassle-free maintenance and accessible spares."],
        ["Customer Support","Responsive support from enquiry to operations."],
        ["End-to-End Solutions","Panels, UPS, HT, construction and plumbing."],
      ].map(([t,d],i)=>`<article class="card reveal" data-d="${i%4}"><div class="icon">✓</div><h3>${t}</h3><p>${d}</p></article>`).join("")}
    </div>
    <p class="center" style="margin-top:28px"><a class="btn btn-outline" href="why-choose-us.html">Why Choose Us</a></p>
  </div>
</section>
<section class="section section-white">
  <div class="container">
    <div class="center">
      <p class="kicker">Client confidence</p>
      <h2>Testimonials</h2>
    </div>
    <div class="testimonial" data-slide>
      <div class="avatar">RK</div>
      <div class="stars">★★★★★</div>
      <p>“The panel work was executed with discipline. Documentation, safety and commissioning support were all at the standard we expect from an industrial contractor.”</p>
      <strong>Rajesh Kumar</strong>
      <p class="muted">Plant Manager, Automotive Component Unit, Noida</p>
    </div>
    <div class="testimonial" data-slide>
      <div class="avatar">AS</div>
      <div class="stars">★★★★★</div>
      <p>“UPS backup and ATS changeover were commissioned cleanly. The team explained the power path clearly and stayed available after handover.”</p>
      <strong>Anita Sharma</strong>
      <p class="muted">Facilities Head, Commercial Facility, Sector 63</p>
    </div>
    <div class="testimonial" data-slide>
      <div class="avatar">VS</div>
      <div class="stars">★★★★★</div>
      <p>“From distribution panels to site electricals, execution was organised. We treat them as a serious engineering partner.”</p>
      <strong>Vikram Singh</strong>
      <p class="muted">Projects Lead, Manufacturing Campus, Greater Noida</p>
    </div>
    <div class="slider-nav">
      <button class="dot on" data-dot></button>
      <button class="dot" data-dot></button>
      <button class="dot" data-dot></button>
    </div>
    <p class="center" style="margin-top:24px"><a href="testimonials.html">Read more testimonials →</a></p>
  </div>
</section>
`,
});

pages["about.html"] = page({
  title: "About Us | Shree Nathan Power & Construction",
  desc: "About Shree Nathan Power & Construction Pvt. Ltd. — electrical panel manufacturer, supplier and exporter based in Noida, India.",
  active: "about",
  body: `
${heroPage("images/about.jpg", `<a href="index.html">Home</a> / About Us`, "About Shree Nathan Power &amp; Construction", "A Noida-based organisation offering premium electrical products, industrial power systems and construction capability.")}
<section class="section section-white">
  <div class="container split">
    <div>
      <p class="kicker">Who we are</p>
      <h2>Manufacturer. Supplier. Engineering partner.</h2>
      <p>Shree Nathan Power &amp; Construction Private Limited is an organisation that offers premium quality electrical products. The company is an electrical panel manufacturer, supplier and exporter based in Noida, India. We offer a wide range of panels including LT panels, power control panels, HT panels, VCB panels, LT distribution panels, fire panels and PLC panels — designed for safe and secure power distribution in domestic and commercial applications.</p>
      <p>We also distribute and supply electrical panels across India, serving customers in Noida and nationwide, alongside UPS / inverter work, HT power transmission, industrial electrical, construction and plumbing.</p>
    </div>
    <div class="media-frame"><img src="images/factory.jpg" alt="Industrial facility" /></div>
  </div>
</section>
<section class="section section-mist">
  <div class="container">
    <p class="kicker">Mission &amp; vision</p>
    <h2>Our team is built for high-quality control panels</h2>
    <p class="muted">Our team consists of accomplished control panel designers, quality assurance specialists, skilled marketing personnel and a hard-working workforce, specially trained to make high-quality electrical control panels. Everyone in our team is interested in exploring new extents of progress by embedding sound efforts in their particular job functions.</p>
    <p class="muted">Excellent performance, hassle-free maintenance, and easy availability of parts are hallmarks of our products.</p>
  </div>
</section>
<section class="section section-white">
  <div class="container">
    <div class="center"><p class="kicker">Culture</p><h2>Our Core Values</h2></div>
    <div class="cards-3" style="margin-top:32px">
      ${[
        ["Accountability","We acknowledge and assume responsibility for our actions, products, decisions and policies."],
        ["Commitment","We have utmost commitment to provide the best services and initiatives that impact lives within and outside the organisation."],
        ["Empowerment","We encourage our employees to take initiative and give their best."],
        ["Balance","We believe in creating synergy to maintain a healthy work-life balance."],
        ["Excellence","We strive towards achieving excellence in every aspect of our business."],
        ["Innovation","We promote creative ideas with the potential to raise engineering standards."],
      ].map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join("")}
    </div>
  </div>
</section>`,
});

const panelDetails = [
  ["Meter Panels","images/panel.jpg","House energy meters and associated protection for transparent, safe billing and monitoring.","Meter isolation, tamper-resistant enclosure, clear access layout.","Commercial buildings, industrial campuses, multi-tenant facilities."],
  ["ACB Panels","images/switchgear.jpg","Protect incoming and outgoing feeders with air circuit breaker interruption and control.","High breaking capacity, draw-out options, protection relays.","Main LT incomer, industrial plants, large commercial loads."],
  ["ATS Panels","images/control.jpg","Automatically transfer load between utility and backup sources.","Auto/manual modes, source sensing, interlock logic.","Hospitals, offices, data rooms, process plants."],
  ["VCB Panels","images/ht.jpg","Interrupt and protect high-tension circuits with vacuum interruption.","Vacuum interruption, compact HT cubicle, safe racking.","HT incoming, industrial substations, infrastructure feeders."],
  ["Fire Panels","images/factory.jpg","Centralise fire detection signalling and related electrical control.","Zone indication, alarm/fault status, interface-ready layout.","Commercial buildings, industrial sheds, warehouses."],
  ["Starter Panels","images/industrial.jpg","Start, stop and protect motors with DOL, star-delta or soft-start configurations.","Overload protection, interlocked starters, local/remote control.","Pumps, compressors, conveyors, process motors."],
  ["Distribution Panels","images/panel.jpg","Distribute incoming power across outgoing circuits with isolation and protection.","MCCB/MCB outgoing, busbar distribution, cable alley.","Factories, commercial floors, campus distribution."],
];

pages["electrical-panels.html"] = page({
  title: "Electrical Panels | Manufacturer & Supplier in Noida",
  desc: "Meter, ACB, ATS, VCB, fire, starter and distribution panels from Shree Nathan Power & Construction, Noida.",
  active: "products",
  extraHead: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Electrical Control Panels","brand":"Shree Nathan Power & Construction","description":"LT, HT, VCB, fire, starter and distribution electrical panels."}</script>`,
  body: `
${heroPage("images/panel.jpg", `<a href="index.html">Home</a> / Electrical Panels`, "Precision-Controlled Power Distribution", "We provide electrical panels across Meter, ATS, Distribution, ACB, Starter, Fire and VCB ranges — manufactured and supplied from Noida.")}
<section class="section section-white">
  <div class="container">
    ${panelDetails.map(([t,img,purpose,feat,app],i)=>`
    <article class="split" style="margin-bottom:56px">
      <div class="media-frame" style="min-height:280px;${i%2?"order:2":""}"><img src="${img}" alt="${t}" loading="lazy" /></div>
      <div>
        <h2>${t}</h2>
        <p><strong>Purpose.</strong> ${purpose}</p>
        <p><strong>Key features.</strong> ${feat}</p>
        <p><strong>Applications.</strong> ${app}</p>
        <div class="spec-grid">
          <div class="spec"><b>Engineering</b> Application-specific</div>
          <div class="spec"><b>Enclosure</b> Industrial grade</div>
          <div class="spec"><b>Support</b> Enquiry to commissioning</div>
        </div>
        <a class="btn btn-primary" href="enquiry.html">Enquire about ${t}</a>
      </div>
    </article>`).join("")}
  </div>
</section>`,
});

pages["ups-power-backup.html"] = page({
  title: "UPS & Power Backup Solutions | 30–100 KVA",
  desc: "Industrial and commercial UPS systems including 30, 40, 60 and 100 KVA solutions in Noida.",
  active: "products",
  body: `
${heroPage("images/ups.jpg", `<a href="index.html">Home</a> / UPS &amp; Power Backup`, "Reliable Power. Zero Compromise.", "Inverters and UPS systems for commercial and industrial continuity, including 30, 40, 60 and 100 KVA ratings.")}
<section class="section section-dark">
  <div class="container center">
    <p class="kicker">Power path</p>
    <h2>Grid → UPS → Battery → Load</h2>
    <div class="flow">
      <div class="node">Grid</div><div class="pipe"></div>
      <div class="node">UPS</div><div class="pipe"></div>
      <div class="node">Battery</div><div class="pipe"></div>
      <div class="node">Load</div>
    </div>
  </div>
</section>
<section class="section section-white">
  <div class="container cards-3">
    ${[
      ["Industrial UPS","Process continuity and equipment protection for manufacturing environments."],
      ["Commercial UPS","Clean backup for offices, retail and building-critical circuits."],
      ["30 KVA UPS","Three-phase backup for mid-size commercial and industrial loads."],
      ["40 KVA UPS","Higher facility loads with stable uninterruptible supply."],
      ["60 KVA UPS","Substantial industrial and commercial backup capacity."],
      ["100 KVA UPS","High-capacity backup for plants and infrastructure sites."],
      ["Inverter Solutions","Inverter / UPS work across ranges with battery interface support."],
    ].map(([t,d])=>`<article class="card"><div class="icon">⏻</div><h3>${t}</h3><p>${d}</p><a class="btn btn-outline" href="enquiry.html">Enquiry</a></article>`).join("")}
  </div>
</section>`,
});

pages["industrial-electrical.html"] = page({
  title: "Industrial Electrical Solutions | Noida Contractor",
  desc: "Industrial electrical installation, power distribution, control systems, maintenance and power management.",
  active: "products",
  body: `
${heroPage("images/industrial.jpg", `<a href="index.html">Home</a> / Industrial Electrical`, "Industrial Electrical Solutions", "Electrical installation, industrial systems and engineering execution for plants and facilities.")}
<section class="section section-white">
  <div class="container">
    ${[
      ["Industrial Electrical Installation","images/industrial.jpg","Plant cabling, terminations, lighting and power circuits installed to drawing and safety standards."],
      ["Power Distribution","images/panel.jpg","Organised LT distribution from incomer to outgoing loads with protection and labelling."],
      ["Electrical Control Systems","images/control.jpg","Starter, PLC-ready and control panels for process and building systems."],
      ["Industrial Maintenance","images/factory.jpg","Support for existing electrical assets with a focus on uptime and safe isolation."],
      ["Electrical Infrastructure","images/warehouse.jpg","Site electrical infrastructure planned for expansion, access and maintainability."],
      ["Power Management","images/ups.jpg","Backup, changeover and monitoring so operations stay in control of power quality."],
    ].map(([t,img,d],i)=>`<article class="split" style="margin-bottom:48px">
      <div class="media-frame" style="min-height:260px;${i%2?"order:2":""}"><img src="${img}" alt="${t}" loading="lazy" /></div>
      <div><h2>${t}</h2><p class="muted">${d}</p><a class="btn btn-primary" href="enquiry.html">Discuss this service</a></div>
    </article>`).join("")}
  </div>
</section>`,
});

pages["construction.html"] = page({
  title: "Construction Services Noida | Industrial & Commercial",
  desc: "Commercial and industrial construction, infrastructure, electrical integration, plumbing and site development.",
  active: "products",
  body: `
${heroPage("images/construction.jpg", `<a href="index.html">Home</a> / Construction`, "Building Strong. Delivering Right.", "Professional construction and infrastructure-related services with integrated electrical and plumbing execution.")}
<section class="section section-white">
  <div class="container cards-3">
    ${[
      ["Commercial Construction","Built environments for offices, campuses and mixed-use facilities."],
      ["Industrial Construction","Plant buildings, sheds and structures prepared for process loads."],
      ["Infrastructure Work","Site infrastructure that supports power, access and operations."],
      ["Electrical Integration","Construction sequenced with panel, cabling and backup-power installation."],
      ["Plumbing","Commercial and industrial plumbing as part of complete site delivery."],
      ["Site Development","Groundwork and development to ready a site for occupancy and utilities."],
    ].map(([t,d])=>`<article class="card"><img src="images/crane.jpg" alt="" style="height:140px;width:100%;object-fit:cover;border-radius:12px;margin-bottom:14px" loading="lazy" /><h3>${t}</h3><p>${d}</p></article>`).join("")}
  </div>
</section>
<section class="section section-mist">
  <div class="container">
    <p class="kicker">Delivery</p>
    <h2>Project timeline</h2>
    <div class="timeline">
      <div class="t-item"><b>01</b><div><h3>Requirement &amp; site review</h3><p class="muted">Scope, constraints and integration with electrical works.</p></div></div>
      <div class="t-item"><b>02</b><div><h3>Planning &amp; coordination</h3><p class="muted">Programme, materials and safety method.</p></div></div>
      <div class="t-item"><b>03</b><div><h3>Execution</h3><p class="muted">Construction, plumbing and electrical integration on site.</p></div></div>
      <div class="t-item"><b>04</b><div><h3>Handover</h3><p class="muted">Inspection, documentation and operational close-out.</p></div></div>
    </div>
  </div>
</section>`,
});

pages["ht-power-transmission.html"] = page({
  title: "HT Power Transmission & Infrastructure",
  desc: "High-tension power transmission, distribution infrastructure and industrial power systems.",
  active: "products",
  body: `
${heroPage("images/ht.jpg", `<a href="index.html">Home</a> / HT Power Transmission`, "High-Tension Power Transmission &amp; Infrastructure", "HT power systems and related electrical infrastructure for industrial and infrastructure duty.")}
<section class="section section-dark">
  <div class="container">
    <div class="circuit" style="position:relative;opacity:.4;min-height:20px"></div>
    <div class="cards-2">
      ${[
        ["HT Power Systems","High-tension systems specified and installed for industrial and infrastructure duty."],
        ["Power Transmission Infrastructure","Transmission-related electrical infrastructure supporting reliable bulk power movement."],
        ["Electrical Installation","Field installation with attention to clearances, earthing and operational safety."],
        ["Distribution Infrastructure","Downstream distribution that connects HT supply to usable industrial power."],
        ["Industrial Power Systems","Complete industrial power architecture from HT incoming through LT utilisation."],
      ].map(([t,d])=>`<article class="card dark"><h3>${t}</h3><p>${d}</p></article>`).join("")}
    </div>
  </div>
</section>`,
});

pages["products-services.html"] = page({
  title: "Products & Services | Electrical Panels, UPS, Construction",
  desc: "All products and services: electrical panels, UPS, industrial work, HT transmission, construction and plumbing.",
  active: "products",
  body: `
${heroPage("images/switchgear.jpg", `<a href="index.html">Home</a> / Products &amp; Services`, "All Products and Services", "We offer products and equipment work with an experienced team — from meter panels to 100 KVA UPS, HT transmission and construction.")}
<section class="section section-white">
  <div class="container">
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      <button class="filter" data-filter="panels">Panels</button>
      <button class="filter" data-filter="ups">UPS</button>
      <button class="filter" data-filter="power">Power Systems</button>
    </div>
    <div class="cards-3">${products.map(productCard).join("")}</div>
    <h2 style="margin-top:56px">Services</h2>
    <div class="cards-3">
      ${services.map((s)=>`<article class="card"><h3>${s}</h3><p>Enquire for specification, supply and installation support.</p><a class="btn btn-outline" href="enquiry.html">Enquiry</a></article>`).join("")}
    </div>
  </div>
</section>`,
});

const projects = [
  ["LT Distribution Panel Installation","Greater Noida, Uttar Pradesh","Electrical","images/panel.jpg","Metering, distribution and protection panels for an industrial campus power network."],
  ["100 KVA UPS Commissioning","Noida, Sector 63","Power","images/ups.jpg","High-capacity UPS, battery interface and load transfer for a commercial facility."],
  ["HT Infrastructure Support","Gautam Buddha Nagar","Power","images/ht.jpg","High-tension transmission and distribution infrastructure support for industrial loads."],
  ["Industrial Electrical Fit-out","NCR Manufacturing Unit","Industrial","images/factory.jpg","Plant electrical installation, starter panels and power management for production."],
  ["Construction & Electrical Integration","Sector 63, Noida","Construction","images/construction.jpg","Civil works coordinated with electrical integration for a commercial site."],
  ["ATS & Backup Power Facility","Noida","Electrical","images/control.jpg","Automatic transfer and backup architecture for uninterrupted facility operations."],
  ["Warehouse Power Distribution","Uttar Pradesh","Industrial","images/warehouse.jpg","Distribution boards, lighting and industrial power circuits for logistics operations."],
  ["Industrial Site Development","Noida","Construction","images/crane.jpg","Site development, plumbing and infrastructure preparation for industrial occupancy."],
];

pages["projects.html"] = page({
  title: "Projects | Electrical, Industrial, Construction & Power",
  desc: "Project portfolio spanning electrical panels, UPS, industrial electrical, construction and HT power work.",
  active: "projects",
  body: `
${heroPage("images/site.jpg", `<a href="index.html">Home</a> / Projects`, "Project Portfolio", "Representative work across electrical, industrial, construction and power infrastructure. Figures are illustrative of typical project types.")}
<section class="section section-white">
  <div class="container">
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      <button class="filter" data-filter="Electrical">Electrical</button>
      <button class="filter" data-filter="Industrial">Industrial</button>
      <button class="filter" data-filter="Construction">Construction</button>
      <button class="filter" data-filter="Power">Power</button>
    </div>
    <div class="cards-3">
      ${projects.map(([t,loc,cat,img,d])=>`<article class="card product-card" data-cat="${cat}">
        <img src="${img}" alt="${t}" loading="lazy" />
        <div class="body">
          <p class="kicker">${cat}</p>
          <h3>${t}</h3>
          <p>${loc}</p>
          <p>${d}</p>
          <a class="btn btn-outline" href="enquiry.html">View Project / Enquire</a>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>`,
});

const gallery = [
  ["images/panel.jpg","Electrical control panel","Electrical Panels"],
  ["images/switchgear.jpg","Industrial switchgear","Electrical Panels"],
  ["images/ups.jpg","UPS equipment room","UPS"],
  ["images/control.jpg","Industrial control systems","UPS"],
  ["images/factory.jpg","Manufacturing environment","Industrial Work"],
  ["images/industrial.jpg","Engineer on industrial systems","Industrial Work"],
  ["images/construction.jpg","Construction site","Construction"],
  ["images/site.jpg","Active site work","Construction"],
  ["images/ht.jpg","HT power lines","Power Infrastructure"],
  ["images/hero.jpg","Electrical substation","Power Infrastructure"],
  ["images/team.jpg","Project team","Team"],
  ["images/about.jpg","Facility engineering","Team"],
  ["images/crane.jpg","Heavy construction","Site Work"],
  ["images/pipes.jpg","Industrial piping","Site Work"],
];

pages["gallery.html"] = page({
  title: "Gallery | Site Work, Panels, UPS & Construction",
  desc: "Visual gallery of electrical panels, UPS, industrial work, construction, power infrastructure and site teams.",
  active: "gallery",
  body: `
${heroPage("images/warehouse.jpg", `<a href="index.html">Home</a> / Gallery`, "Project Gallery", "Electrical panels, UPS, industrial work, construction, power infrastructure, team and site work.")}
<section class="section section-white">
  <div class="container">
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      ${["Electrical Panels","UPS","Industrial Work","Construction","Power Infrastructure","Team","Site Work"].map(c=>`<button class="filter" data-filter="${c}">${c}</button>`).join("")}
    </div>
    <div class="masonry">
      ${gallery.map(([src,alt,cat])=>`<a href="${src}" data-lightbox data-cat="${cat}"><figure><img src="${src}" alt="${alt}" loading="lazy" /><figcaption>${cat}</figcaption></figure></a>`).join("")}
    </div>
  </div>
</section>
<div class="lightbox" role="dialog" aria-label="Image viewer"><button aria-label="Close">×</button><img alt="" /></div>`,
});

pages["why-choose-us.html"] = page({
  title: "Why Choose Us | Shree Nathan Power",
  desc: "Why industries choose Shree Nathan Power for quality engineering, reliable products and professional execution.",
  active: "about",
  body: `
${heroPage("images/city.jpg", `<a href="index.html">Home</a> / Why Choose Us`, "Why Industries Choose Shree Nathan Power", "Quality engineering, reliable products, professional execution and end-to-end electrical and construction capability.")}
<section class="section section-white">
  <div class="container cards-4">
    ${[
      ["Quality Engineering","Panels and systems designed for safety, maintainability and long service life."],
      ["Reliable Products","LT, HT, VCB, fire, PLC and distribution panels for domestic and commercial duty."],
      ["Professional Execution","Experienced designers, QA specialists and site teams from specification to handover."],
      ["Safety First","Safe and secure power distribution practices across applications."],
      ["Timely Delivery","Disciplined project coordination so works stay on programme."],
      ["Technical Expertise","Control-panel design with hassle-free maintenance and accessible spares."],
      ["Customer Support","Responsive support for enquiries, commissioning and operations."],
      ["End-to-End Solutions","From electrical panels and UPS to HT infrastructure, construction and plumbing."],
    ].map(([t,d],i)=>`<article class="card reveal" data-d="${i%4}"><div class="icon">✓</div><h3>${t}</h3><p>${d}</p></article>`).join("")}
  </div>
</section>`,
});

pages["testimonials.html"] = page({
  title: "Testimonials | Shree Nathan Power & Construction",
  desc: "Client feedback on electrical panel, UPS and industrial project delivery.",
  active: "about",
  body: `
${heroPage("images/team.jpg", `<a href="index.html">Home</a> / Testimonials`, "Client Testimonials", "What project stakeholders value in our engineering and execution.")}
<section class="section section-white">
  <div class="container cards-2">
    ${[
      ["RK","Rajesh Kumar","Plant Manager, Automotive Component Unit, Noida","The panel work was executed with discipline. Documentation, safety and commissioning support were all at the standard we expect from an industrial contractor."],
      ["AS","Anita Sharma","Facilities Head, Commercial Facility, Sector 63","UPS backup and ATS changeover were commissioned cleanly. The team explained the power path clearly and stayed available after handover."],
      ["VS","Vikram Singh","Projects Lead, Manufacturing Campus, Greater Noida","From distribution panels to site electricals, execution was organised. We treat them as a serious engineering partner, not a commodity vendor."],
      ["NG","Neha Gupta","Procurement Manager, Infrastructure Client, NCR","Specifications were followed, delivery was coordinated with our programme, and communication stayed professional throughout."],
    ].map(([av,n,c,q])=>`<article class="card"><div class="avatar">${av}</div><div class="stars">★★★★★</div><p>“${q}”</p><strong>${n}</strong><p class="muted">${c}</p></article>`).join("")}
  </div>
</section>`,
});

const enquiryFields = `
    <div class="form-row">
      <div><label>Full Name</label><input name="name" required /></div>
      <div><label>Company Name</label><input name="company" /></div>
    </div>
    <div class="form-row">
      <div><label>Phone Number</label><input name="phone" type="tel" required /></div>
      <div><label>Email</label><input name="email" type="email" required /></div>
    </div>
    <div class="form-row">
      <div><label>City</label><input name="city" /></div>
      <div><label>State</label><select name="state">${states}</select></div>
    </div>
    <div><label>Select Service</label><select name="service">${services.map(s=>`<option>${s}</option>`).join("")}</select></div>
    <div><label>Project Requirement</label><input name="requirement" /></div>
    <div><label>Budget</label><select name="budget"><option>To be discussed</option><option>Under ₹5 Lakh</option><option>₹5–15 Lakh</option><option>₹15–50 Lakh</option><option>₹50 Lakh+</option></select></div>
    <div><label>Message</label><textarea name="message" required></textarea></div>
    <button class="btn btn-primary" type="submit">Submit Enquiry <span class="arrow">→</span></button>
`;

pages["enquiry.html"] = page({
  title: "Request a Quote | Enquiry",
  desc: "Request a customized quote for electrical panels, UPS, industrial electrical, HT or construction work.",
  active: "contact",
  body: `
${heroPage("images/city.jpg", `<a href="index.html">Home</a> / Enquiry`, "Request a Customized Quote", "Share your requirement. Our team will respond with a professional discussion of scope, products and execution.")}
<section class="section section-mist">
  <div class="container" style="max-width:760px">
    <div class="success">Thank you. Your enquiry has been recorded. Our team will contact you on the phone or email you provided.</div>
    <form class="form" data-enquiry>
      ${enquiryFields}
    </form>
  </div>
</section>`,
});

pages["contact.html"] = page({
  title: "Contact Us | Noida — Shree Nathan Power",
  desc: "Contact Shree Nathan Power & Construction at C-53, Sector 63, Noida. Phone +91-8285479394.",
  active: "contact",
  body: `
${heroPage("images/city.jpg", `<a href="index.html">Home</a> / Contact`, "Contact Us", "Speak with the Noida team about electrical panels, UPS, industrial electrical, HT infrastructure or construction.")}
<section class="section section-white">
  <div class="container split">
    <div class="contact-card">
      <h2>Shree Nathan Power &amp; Construction</h2>
      <p>C-53, Sector 63,<br>Noida, Gautam Buddha Nagar,<br>Uttar Pradesh, India – 201301</p>
      <p><a href="tel:+918285479394">+91-8285479394</a><br>
      <a href="mailto:shreenathanpower@gmail.com">shreenathanpower@gmail.com</a></p>
      <a class="btn btn-energy" href="https://wa.me/918285479394">WhatsApp CTA</a>
    </div>
    <div>
      <div class="success">Thank you. Your enquiry has been submitted. We will get back to you shortly.</div>
      <form class="form" data-enquiry>
        <div class="form-row">
          <div><label>Name</label><input name="name" required /></div>
          <div><label>Company</label><input name="company" /></div>
        </div>
        <div class="form-row">
          <div><label>Phone</label><input name="phone" required /></div>
          <div><label>Email</label><input name="email" type="email" required /></div>
        </div>
        <div><label>Service Required</label><select name="service">${services.map(s=>`<option>${s}</option>`).join("")}</select></div>
        <div><label>Message</label><textarea name="message" required></textarea></div>
        <button class="btn btn-primary" type="submit">Submit Enquiry</button>
      </form>
    </div>
  </div>
  <div class="container" style="margin-top:36px">
    <iframe class="map" title="Office location map" src="https://maps.google.com/maps?q=C-53%20Sector%2063%20Noida&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy"></iframe>
  </div>
</section>`,
});

pages["privacy.html"] = page({
  title: "Privacy Policy | Shree Nathan Power & Construction",
  desc: "Privacy policy for enquiries submitted to Shree Nathan Power & Construction.",
  active: "",
  body: `${heroPage("images/city.jpg", `<a href="index.html">Home</a> / Privacy`, "Privacy Policy", "")}
  <section class="section section-white"><div class="container" style="max-width:800px">
    <p>Enquiry forms on this website collect name, company, contact details and project information solely to respond to your request. We do not sell personal data. Contact shreenathanpower@gmail.com for any privacy request.</p>
  </div></section>`,
});

pages["terms.html"] = page({
  title: "Terms & Conditions | Shree Nathan Power & Construction",
  desc: "Website terms for Shree Nathan Power & Construction.",
  active: "",
  body: `${heroPage("images/city.jpg", `<a href="index.html">Home</a> / Terms`, "Terms &amp; Conditions", "")}
  <section class="section section-white"><div class="container" style="max-width:800px">
    <p>Content on this site describes products and services offered by Shree Nathan Power &amp; Construction Private Limited. Quotations, specifications and project figures are confirmed in writing. Opening these HTML files locally does not create a contract until a formal order is accepted.</p>
  </div></section>`,
});

pages["robots.txt"] = `User-agent: *
Allow: /
Sitemap: sitemap.xml
`;

pages["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["index","about","products-services","electrical-panels","ups-power-backup","industrial-electrical","construction","ht-power-transmission","gallery","projects","why-choose-us","testimonials","contact","enquiry","privacy","terms"].map(p=>`  <url><loc>${p}.html</loc></url>`).join("\n")}
</urlset>
`;

for (const [file, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(root, file), html);
  console.log("wrote", file);
}
