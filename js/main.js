const PAGE = document.body.dataset.page || "home";
const WA = "https://wa.me/919351498696";
const MAIL = "anjujoshi038@gmail.com";
const PHONE = "+91 9351498696";
const LINKEDIN = "https://www.linkedin.com/in/anju-soni-583419280/";

const ICONS = {
  arrow: '<svg class="i" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  menu: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

function headerHTML() {
  const link = (href, label, id) =>
    `<a href="${href}" class="${PAGE === id ? "on" : ""}">${label}</a>`;
  return `
    <a class="skip" href="#main">Skip to content</a>
    <div id="prog"></div>
    <header>
      <div class="nv">
        <a class="logo" href="index.html" aria-label="Anju Soni — home">
          <span class="mark">AS</span>
          <span>ANJU <b>SONI</b></span>
        </a>
        <nav id="nav" aria-label="Main">
          ${link("about.html", "About", "about")}
          ${link("services.html", "Services", "services")}
          ${link("work.html", "Work", "work")}
          ${link("experience.html", "Experience", "experience")}
          ${link("contact.html", "Contact", "contact")}
          <a class="mo" href="contact.html">Let’s talk</a>
        </nav>
        <a class="btn dk" href="contact.html">Let’s talk</a>
        <button id="mb" type="button" aria-label="Open menu">${ICONS.menu}</button>
      </div>
    </header>`;
}

function footerHTML() {
  return `
    <footer>
      <div class="wrap">
        <div class="fm">
          <a class="logo" href="index.html"><span class="mark">AS</span><span>ANJU <b>SONI</b></span></a>
          <p class="lead">Anju Soni is a senior Flutter developer building iOS and Android products that stay fast under real traffic.</p>
        </div>
        <div class="fg">
          <div>
            <h4>Studio</h4>
            <p>Bikaner, Rajasthan, India</p>
            <p id="clock">India · --:-- IST</p>
          </div>
          <div>
            <h4>Pages</h4>
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="services.html">Services</a>
            <a href="work.html">Work</a>
            <a href="experience.html">Experience</a>
            <a href="contact.html">Contact</a>
          </div>
          <div>
            <h4>Services</h4>
            <a href="services.html">Flutter apps</a>
            <a href="services.html">iOS development</a>
            <a href="services.html">Real-time tracking</a>
            <a href="services.html">Store launch</a>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="${WA}">WhatsApp</a>
            <a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="tel:+919351498696">${PHONE}</a>
            <a href="mailto:${MAIL}">${MAIL}</a>
            <a href="assets/Anju_Soni_Resume.pdf" download>Download resume</a>
          </div>
        </div>
        <div class="big">ANJU</div>
        <div class="cp">
          <span>© 2026 Anju Soni · Mobile Application Developer</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
    <a class="wa" href="${WA}" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24"><path d="M20 11.5A8.5 8.5 0 0 1 7.4 19L4 20l1.1-3.3A8.5 8.5 0 1 1 20 11.5z"/><path d="M9.2 9.4c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .6.5l.8 1.8c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.4-.1.7.4.7 1.2 1.5 2 1.9.3.2.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.8.8c.3.1.5.3.5.5 0 .8-.4 1.6-1.1 1.9-1.6.7-5.3-.4-7.2-3.3-1.3-2-.9-3.7.0-4.5z"/></svg>
    </a>
    <button id="topbtn" type="button" aria-label="Back to top">↑</button>
    <div class="chat">
      <p>Hi! How can I help?</p>
      <a href="contact.html">I have a project</a>
      <a href="about.html">Tell me more</a>
    </div>
    <dialog id="lb">
      <div class="lbh">
        <div><small id="lb-k"></small><h3 id="lb-t"></h3></div>
        <button id="lb-x" type="button" aria-label="Close">✕</button>
      </div>
      <div id="lb-b"></div>
    </dialog>`;
}

function mountChrome() {
  document.body.insertAdjacentHTML("afterbegin", headerHTML());
  document.body.insertAdjacentHTML("beforeend", footerHTML());
}

function tickClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  el.textContent = `India · ${t} IST`;
}

function rotateWords() {
  const el = document.querySelector("[data-rotate]");
  if (!el) return;
  const words = el.dataset.rotate.split("|");
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    el.textContent = words[i];
  }, 2400);
}

function setupNav() {
  const mb = document.getElementById("mb");
  const nav = document.getElementById("nav");
  mb?.addEventListener("click", () => nav.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
}

function setupScroll() {
  const prog = document.getElementById("prog");
  const topbtn = document.getElementById("topbtn");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = `${(scrollY / Math.max(max, 1)) * 100}%`;
    topbtn.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topbtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

function setupBars() {
  const bars = document.querySelectorAll(".bar i");
  if (!bars.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.style.width = e.target.dataset.w;
    });
  }, { threshold: 0.4 });
  bars.forEach((b) => io.observe(b));
}

function setupTrack() {
  const track = document.getElementById("track");
  if (!track) return;
  document.getElementById("prev")?.addEventListener("click", () => track.scrollBy({ left: -360, behavior: "smooth" }));
  document.getElementById("next")?.addEventListener("click", () => track.scrollBy({ left: 360, behavior: "smooth" }));
}

function setupLightbox() {
  const lb = document.getElementById("lb");
  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => {
      document.getElementById("lb-k").textContent = card.dataset.kind || "";
      document.getElementById("lb-t").textContent = card.dataset.project;
      const shots = (card.dataset.imgs || card.dataset.img || "").split("|").filter(Boolean);
      const gallery = shots.length > 1
        ? `<div class="gallery">${shots.map((src) => `<img src="${src}" alt="${card.dataset.project}">`).join("")}</div>`
        : shots[0] ? `<img src="${shots[0]}" alt="${card.dataset.project}">` : "";
      const store = card.dataset.link && card.dataset.link.includes("play.google.com") ? "Google Play" : "the App Store";
      const link = card.dataset.link ? `<p><a href="${card.dataset.link}" target="_blank" rel="noopener">View on ${store}</a></p>` : "";
      document.getElementById("lb-b").innerHTML = `<p>${card.dataset.desc || ""}</p>${link}${gallery}`;
      lb.showModal();
    });
  });
  document.getElementById("lb-x")?.addEventListener("click", () => lb.close());
}

function setupFilters() {
  const tabs = document.querySelectorAll(".tabs button");
  const cards = document.querySelectorAll(".pj");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      const f = btn.dataset.filter;
      cards.forEach((c) => {
        c.style.display = f === "all" || c.dataset.kind === f ? "" : "none";
      });
    });
  });
}

function setupForm() {
  document.querySelectorAll("form[data-mail]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const body = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Portfolio enquiry from " + (data.get("name") || "visitor"))}&body=${encodeURIComponent(body)}`;
      const ok = form.querySelector("#ok");
      if (ok) ok.textContent = "Opening your email app so you can send the message.";
    });
  });
}

mountChrome();
setupNav();
setupScroll();
setupBars();
setupTrack();
setupLightbox();
setupFilters();
setupForm();
rotateWords();
tickClock();
setInterval(tickClock, 30000);
