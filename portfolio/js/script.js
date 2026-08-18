const body = document.body;
const loader = document.querySelector(".loader");
const navPanel = document.querySelector(".nav-panel");
const menuToggle = document.querySelector(".menu-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const progress = document.querySelector(".scroll-progress");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const typingTarget = document.querySelector(".typing");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-panel a")];

body.classList.add("loading");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader?.classList.add("hidden");
    body.classList.remove("loading");
  }, 550);
});

if (window.AOS) {
  AOS.init({
    duration: 850,
    easing: "ease-out-cubic",
    once: true,
    offset: 90,
  });
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  body.classList.add("light");
  themeToggle.querySelector("i").className = "fa-solid fa-sun";
}

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeToggle.querySelector("i").className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
});

menuToggle?.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("open");
  body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navPanel.classList.remove("open");
    body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

const typePhrases = [
  "Flutter Developer",
  "Full Stack Web Developer",
  "Networking Engineer",
  "UI/UX Designer",
];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typingTarget) return;
  const phrase = typePhrases[phraseIndex];
  typingTarget.textContent = phrase.slice(0, letterIndex);

  if (!deleting && letterIndex < phrase.length) {
    letterIndex += 1;
    setTimeout(typeLoop, 72);
    return;
  }

  if (!deleting && letterIndex === phrase.length) {
    deleting = true;
    setTimeout(typeLoop, 1250);
    return;
  }

  if (deleting && letterIndex > 0) {
    letterIndex -= 1;
    setTimeout(typeLoop, 34);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % typePhrases.length;
  setTimeout(typeLoop, 260);
}
typeLoop();

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${percent}%`;

  let activeId = sections[0]?.id;
  sections.forEach((section) => {
    if (scrollTop >= section.offsetTop - 180) activeId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (window.gsap) {
  gsap.registerPlugin(window.ScrollTrigger);

  gsap.from(".reveal-text", {
    y: 34,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out",
    stagger: 0.12,
    delay: 0.25,
  });

  gsap.from(".hero-tagline, .hero-actions, .hero-meta", {
    y: 26,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out",
    stagger: 0.12,
    delay: 0.55,
  });

  gsap.to(".floating-shape", {
    yPercent: -30,
    rotate: 12,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.utils.toArray(".progress span").forEach((bar) => {
    gsap.from(bar, {
      scaleX: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: bar,
        start: "top 86%",
      },
    });
  });
}

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter || 0);
      const duration = 1500;
      const start = performance.now();

      function tick(now) {
        const progressValue = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        el.textContent = Math.round(target * eased);
        if (progressValue < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll("[data-counter]").forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll(".ripple").forEach((element) => {
  element.addEventListener("click", (event) => {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple-burst";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.16}px, ${y * 0.16}px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorRing.animate(
      { left: `${event.clientX}px`, top: `${event.clientY}px` },
      { duration: 420, fill: "forwards", easing: "ease-out" }
    );
  });

  document.querySelectorAll("a, button, input, textarea").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursorRing.style.width = "50px";
      cursorRing.style.height = "50px";
      cursorRing.style.borderColor = "rgba(34, 197, 94, 0.85)";
    });
    item.addEventListener("mouseleave", () => {
      cursorRing.style.width = "34px";
      cursorRing.style.height = "34px";
      cursorRing.style.borderColor = "rgba(56, 189, 248, 0.7)";
    });
  });
}

const form = document.querySelector(".contact-form");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const note = form.querySelector(".form-note");
  const submitButton = form.querySelector('button[type="submit"]');
  const formData = new FormData(form);

  note.textContent = "Sending your message...";
  submitButton.disabled = true;

  try {
    const response = await fetch("submit-message.php", {
      method: "POST",
      body: formData,
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Message could not be saved.");
    }

    note.textContent = result.message;
    form.reset();
  } catch (error) {
    note.textContent = error.message || "Something went wrong. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});

function initHeroScene() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const group = new THREE.Group();
  scene.add(group);

  const colors = [0x38bdf8, 0x22c55e, 0x8b5cf6];
  for (let i = 0; i < 90; i += 1) {
    const geometry = i % 3 === 0
      ? new THREE.IcosahedronGeometry(0.055 + Math.random() * 0.06, 0)
      : new THREE.BoxGeometry(0.06, 0.06, 0.06);
    const material = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      transparent: true,
      opacity: 0.34 + Math.random() * 0.42,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 13,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    mesh.userData.speed = 0.002 + Math.random() * 0.006;
    group.add(mesh);
  }

  const lineMaterial = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.13 });
  const points = [];
  for (let i = 0; i < 44; i += 1) {
    points.push(new THREE.Vector3((Math.random() - 0.5) * 13, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4));
  }
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial);
  scene.add(line);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 0.8;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 0.8;
  }, { passive: true });

  function animate() {
    requestAnimationFrame(animate);
    group.rotation.y += 0.0018;
    group.rotation.x += 0.0008;
    group.position.x += (mouseX - group.position.x) * 0.025;
    group.position.y += (-mouseY - group.position.y) * 0.025;
    group.children.forEach((mesh) => {
      mesh.rotation.x += mesh.userData.speed;
      mesh.rotation.y += mesh.userData.speed * 1.4;
    });
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

initHeroScene();
