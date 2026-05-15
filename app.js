const heroImage = "https://images.unsplash.com/photo-1634730336473-8b8ab5f1796d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85";
const heroFeatureImage = "https://images.unsplash.com/photo-1758410473735-c76baff30a79?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85";
const galleryImages = [
  "https://images.unsplash.com/photo-1631755218195-8d8e7b2c04d6?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1707312900236-12d6fefd2bbb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1638013529337-a06052555375?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1680946496238-5272d3c407fc?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
];

const site = {
  packages: [
    { name: "Loop Hourly", price: "₹99/hr", description: "Premium PC access for quick ranked sessions.", features: ["RTX-class PCs", "144Hz displays", "Fiber internet", "Discord-ready audio"] },
    { name: "Alpha Pass", price: "₹349/day", description: "Best value for squads, grinding, and cafe days.", features: ["All-day access", "Priority seat booking", "Tournament practice", "Cafe credit perks"], highlighted: true },
    { name: "VIP Pod", price: "₹599/session", description: "Private high-performance setup for creators and teams.", features: ["Private pod", "Console + PC setup", "Streaming-ready", "Team seating"] }
  ],
  events: [
    { title: "Valorant Friday Rush", date: "Every Friday", prize: "₹5K prize pool", format: "5v5 Knockout" },
    { title: "BGMI Akurdi Clash", date: "Monthly", prize: "Cafe pass rewards", format: "Squad Battle" },
    { title: "FC 26 Duel Night", date: "Weekend Special", prize: "Winner takes credits", format: "1v1 League" }
  ],
  games: ["Valorant", "CS2", "BGMI", "Fortnite", "GTA V", "FC 26", "Apex Legends", "Dota 2"]
};

const navItems = ["features", "games", "pricing", "gallery", "events", "contact"];
const features = [
  ["Tournament-grade rigs", "RTX-class PCs, sharp displays, tuned peripherals, and ergonomic seating."],
  ["Low-latency fiber", "Stable internet for ranked matches, scrims, and online qualifiers."],
  ["Squad-first layout", "Designed for friends, teams, birthday battles, and creator meetups."],
  ["Premium comfort", "Dark lounge ambience, chilled seating zones, and clean focused spaces."]
];

const icon = (name, className = "", size = 24) => `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line>',
  radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path><path d="M7.8 16.2a6 6 0 0 1 0-8.5"></path><circle cx="12" cy="12" r="2"></circle><path d="M16.2 7.8a6 6 0 0 1 0 8.5"></path><path d="M19.1 4.9c3.9 3.9 3.9 10.2 0 14.1"></path>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.6a1.3 1.3 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path>',
  trophy: '<path d="M10 14.7a6 6 0 0 1-4-5.7V5h12v4a6 6 0 0 1-4 5.7"></path><path d="M8 21h8"></path><path d="M12 17v4"></path><path d="M18 5h2a2 2 0 0 1 0 4h-2"></path><path d="M6 5H4a2 2 0 0 0 0 4h2"></path>',
  map: '<path d="M20 10c0 4.5-8 12-8 12S4 14.5 4 10a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>',
  zap: '<path d="M4 14a1 1 0 0 1-.8-1.6l9-10A1 1 0 0 1 14 3v7h6a1 1 0 0 1 .8 1.6l-9 10A1 1 0 0 1 10 21v-7z"></path>',
  gamepad: '<line x1="6" x2="10" y1="11" y2="11"></line><line x1="8" x2="8" y1="9" y2="13"></line><line x1="15" x2="15.01" y1="12" y2="12"></line><line x1="18" x2="18.01" y1="10" y2="10"></line><path d="M17.3 5H6.7a4 4 0 0 0-3.9 3.1l-1 4.5A4 4 0 0 0 5.7 17H6a3 3 0 0 0 2.4-1.2L9.6 14h4.8l1.2 1.8A3 3 0 0 0 18 17h.3a4 4 0 0 0 3.9-4.4l-1-4.5A4 4 0 0 0 17.3 5Z"></path>'
}[name] || ""}</svg>`;

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function render() {
  const year = new Date().getFullYear();
  document.getElementById("root").innerHTML = `
    <div class="App"><div class="alphaloop-app">
      <header class="site-header">
        <button class="brand-mark" data-scroll="home" aria-label="Go to Alphaloop home"><span class="brand-symbol">α</span><span>Alphaloop</span></button>
        <nav class="desktop-nav">${navItems.map(item => `<button data-scroll="${item}">${item}</button>`).join("")}</nav>
        <button class="nav-cta" data-scroll="contact">Plan Visit</button>
      </header>
      <main>
        <section id="home" class="hero-section">
          <div class="hero-bg" style="background-image:url(${heroImage})"></div><div class="orb orb-one"></div><div class="orb orb-two"></div>
          <div class="hero-content reveal">
            <p class="eyebrow">Premium gaming cafe • Akurdi, Pune</p>
            <div class="hero-title-stage"><img class="hero-title-media" src="${heroFeatureImage}" alt="Gamers playing inside a neon esports lounge"><div class="hero-title-scan"></div><h1>Enter the loop. Own the game.</h1></div>
            <p class="hero-copy">Alphaloop is a modern esports lounge built for high-FPS play, squad nights, creator sessions, and weekend tournaments.</p>
            <div class="hero-actions"><button class="primary-btn" data-scroll="pricing">View Packages</button><button class="secondary-btn" data-scroll="events">Explore Events</button></div>
          </div>
          <div class="hero-stats">${["144Hz+ displays", "Fiber low ping", "VIP team pods"].map((s, i) => `<div class="stat-card reveal" style="animation-delay:${0.18 + i * 0.1}s">${s}</div>`).join("")}</div>
        </section>
        <section id="features" class="section"><div class="section-kicker">Why Alphaloop</div><div class="section-heading-row"><h2>Built like an esports lounge, priced like your daily hangout.</h2><p>Everything is tuned for fast sessions, long grinds, and nights where one more match becomes five.</p></div><div class="bento-grid">${features.map((f, i) => `<article class="feature-card feature-${i + 1}">${icon(["monitor", "radio", "users", "shield"][i], "feature-icon")}<h3>${f[0]}</h3><p>${f[1]}</p></article>`).join("")}</div></section>
        <section id="games" class="section compact-section"><div class="split-panel"><div><div class="section-kicker">Games Library</div><h2>Your current rotation, ready on launch.</h2><p>From tactical shooters to sports nights and battle royale marathons, Alphaloop keeps the most-played titles ready.</p></div><div class="game-cloud">${site.games.map((g, i) => `<div class="game-chip">${icon(["zap", "zap", "gamepad", "zap", "monitor", "trophy", "gamepad", "monitor"][i], "", 16)} ${g}</div>`).join("")}</div></div></section>
        <section id="pricing" class="section"><div class="section-kicker">Packages</div><h2 class="center-title">Pick your loop.</h2><div class="pricing-grid">${site.packages.map(plan => `<article class="pricing-card ${plan.highlighted ? "featured" : ""}">${plan.highlighted ? '<span class="popular-badge">Most popular</span>' : ""}<h3>${plan.name}</h3><div class="price">${plan.price}</div><p>${plan.description}</p><ul>${plan.features.map(f => `<li>${f}</li>`).join("")}</ul><button class="${plan.highlighted ? "primary-btn" : "secondary-btn"} full" data-scroll="contact">Enquire Now</button></article>`).join("")}</div></section>
        <section id="gallery" class="section"><div class="section-heading-row"><div><div class="section-kicker">Cafe Atmosphere</div><h2>Neon-lit, focused, squad-ready.</h2></div><p>A premium dark lounge look for gaming sessions, meetups, and tournament nights in Akurdi.</p></div><div class="gallery-grid">${galleryImages.map((img, i) => `<figure class="gallery-tile tile-${i + 1}"><img src="${img}" alt="Alphaloop premium gaming cafe visual ${i + 1}"></figure>`).join("")}</div></section>
        <section id="events" class="section events-section"><div class="section-kicker">Events & Tournaments</div><h2 class="center-title">Weekly battles. Local legends.</h2><div class="events-grid">${site.events.map(event => `<article class="event-card">${icon("trophy", "event-icon")}<h3>${event.title}</h3><p>${event.date}</p><div class="event-meta"><span>${event.prize}</span><span>${event.format}</span></div></article>`).join("")}</div></section>
        <section id="contact" class="section contact-section"><div class="contact-grid"><form class="contact-form"><div class="section-kicker">Contact</div><h2>Book a visit or ask about events.</h2><label>Name<input name="name" placeholder="Your name" required minlength="2"></label><label>Email<input name="email" type="email" placeholder="you@example.com" required></label><label>Phone<input name="phone" placeholder="+91 98765 43210" required minlength="7"></label><label>Interest<select name="interest"><option>Alpha Pass</option><option>Loop Hourly</option><option>VIP Pod</option><option>Tournaments</option></select></label><label>Message<textarea name="message" placeholder="Tell us preferred time, squad size, or event interest."></textarea></label><button class="primary-btn full">Send Inquiry</button></form><aside class="location-card">${icon("map", "location-icon")}<h3>Alphaloop, Akurdi</h3><p>Near Akurdi Railway Station, Pune, Maharashtra</p><div class="contact-line">Phone: +91 98765 43210</div><div class="contact-line">Instagram: @alphaloop.pune</div><div class="map-placeholder"><span>Akurdi • Pune</span></div></aside></div></section>
      </main>
      <footer class="site-footer"><div class="footer-shell"><div class="footer-brand-block"><button class="footer-brand" data-scroll="home" aria-label="Go to Alphaloop home"><span class="brand-symbol">α</span><span>Alphaloop</span></button><p>Premium gaming cafe in Pune, Akurdi for esports sessions, squad nights, tournaments, and VIP gaming pods.</p><button class="primary-btn footer-cta" data-scroll="contact">Plan Your Visit</button></div><div class="footer-column"><h4>Explore</h4>${[{label:"Features",target:"features"},{label:"Games",target:"games"},{label:"Packages",target:"pricing"},{label:"Gallery",target:"gallery"},{label:"Events",target:"events"},{label:"Contact",target:"contact"}].map(l => `<button data-scroll="${l.target}">${l.label}</button>`).join("")}</div><div class="footer-column"><h4>Cafe Hours</h4><p>Mon–Fri: 11:00 AM – 11:00 PM</p><p>Sat–Sun: 10:00 AM – 1:00 AM</p><p>Tournament slots open every weekend.</p></div><div class="footer-column"><h4>Akurdi Base</h4><p>Near Akurdi Railway Station, Pune, Maharashtra</p><a href="tel:+919876543210">+91 98765 43210</a><a href="https://instagram.com/alphaloop.pune" target="_blank" rel="noreferrer">@alphaloop.pune</a></div></div><div class="footer-bottom"><span>© <span>${year}</span> Alphaloop Gaming Cafe</span><span>Low ping. High energy. Endless loop.</span></div></footer>
    </div></div>`;

  document.querySelectorAll("[data-scroll]").forEach(el => {
    el.addEventListener("click", () => scrollToSection(el.dataset.scroll));
  });

  document.querySelector(".contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.textContent = "Sending...";
    setTimeout(() => {
      button.textContent = "Send Inquiry";
      event.currentTarget.reset();
      alert("Inquiry sent. Alphaloop will contact you soon.");
    }, 450);
  });
}

render();
