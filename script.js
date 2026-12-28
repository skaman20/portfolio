/* =========================================================
   SK AMANULLA — PORTFOLIO INTERACTIVITY (Vanilla JS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dynamic Footer Year ---------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Sticky Navbar & Scroll Progress ---------- */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 24);
    }

    // Active section scroll-spy
    let activeId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        activeId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile Hamburger Menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  const closeMenu = () => {
    if (!hamburger || !navMenu) return;
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  };

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("no-scroll", isOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Typing Effect (Hero) ---------- */
  const typedTextEl = document.getElementById("typedText");
  const roles = [
    "CSE (AI & ML) Student",
    "Python Programmer",
    "C Programmer",
    "Future AI/ML Engineer"
  ];

  if (typedTextEl) {
    if (prefersReducedMotion) {
      typedTextEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const typeTick = () => {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
          charIndex--;
          typedTextEl.textContent = currentRole.slice(0, charIndex);
        } else {
          charIndex++;
          typedTextEl.textContent = currentRole.slice(0, charIndex);
        }

        let delay = isDeleting ? 42 : 78;

        if (!isDeleting && charIndex === currentRole.length) {
          delay = 1750;
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 360;
        }

        setTimeout(typeTick, delay);
      };

      setTimeout(typeTick, 450);
    }
  }

  /* ---------- 3D Hero Parallax Tilt ---------- */
  const scene3d = document.getElementById("scene3d");
  const heroSection = document.getElementById("home");

  if (scene3d && heroSection && !prefersReducedMotion && window.innerWidth > 960) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = scene3d.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateY = ((e.clientX - centerX) / (window.innerWidth / 2)) * 12;
      const rotateX = -((e.clientY - centerY) / (window.innerHeight / 2)) * 10;
      scene3d.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    heroSection.addEventListener("mouseleave", () => {
      scene3d.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ---------- Spotlight Hover Glow on Cards ---------- */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  /* ---------- Scroll Reveal, Counters, Rings & Skill Bars ---------- */
  const animateCounter = (el) => {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";
    const target = Number(el.dataset.target || 0);

    if (prefersReducedMotion || target === 0) {
      el.textContent = String(target);
      return;
    }

    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = String(Math.round(eased * target));
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    };
    requestAnimationFrame(step);
  };

  const animateRing = (circle) => {
    const progress = Number(circle.dataset.progress || 0);
    const circumference = 2 * Math.PI * 27;
    const offset = circumference - (progress / 100) * circumference;
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${offset}`;
  };

  const animateMeter = (bar) => {
    const level = Number(bar.dataset.level || 0);
    bar.style.width = `${level}%`;
  };

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("visible");

          el.querySelectorAll(".counter").forEach(animateCounter);
          el.querySelectorAll(".ring-fill").forEach(animateRing);
          el.querySelectorAll(".meter-bar").forEach(animateMeter);

          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => {
      el.classList.add("visible");
      el.querySelectorAll(".counter").forEach(animateCounter);
      el.querySelectorAll(".ring-fill").forEach(animateRing);
      el.querySelectorAll(".meter-bar").forEach(animateMeter);
    });
  }

  /* ---------- Skill Category Filter ---------- */
  const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-category]");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.skillFilter;

      skillFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const match = filter === "all" || card.dataset.skillCategory === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("visible");
          card.querySelectorAll(".meter-bar").forEach(animateMeter);
        }
      });
    });
  });

  /* ---------- Project Category Filter ---------- */
  const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("[data-project-category]");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;

      projectFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.projectCategory === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("visible");
        }
      });
    });
  });

  /* ---------- Project Details Modal ---------- */
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalStatus = document.getElementById("modalStatus");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalTech = document.getElementById("modalTech");
  const modalClose = document.getElementById("modalClose");
  const modalDismiss = document.getElementById("modalDismiss");

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modal) return;
      modalTitle.textContent = btn.dataset.title || "Project Details";
      modalCategory.textContent = btn.dataset.category || "Project";
      modalStatus.textContent = btn.dataset.status || "Upcoming";
      modalDesc.textContent = btn.dataset.desc || "";

      modalFeatures.innerHTML = "";
      (btn.dataset.features || "")
        .split("|")
        .filter(Boolean)
        .forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item.trim();
          modalFeatures.appendChild(li);
        });

      modalTech.innerHTML = "";
      (btn.dataset.tech || "")
        .split(",")
        .filter(Boolean)
        .forEach((tech) => {
          const span = document.createElement("span");
          span.textContent = tech.trim();
          modalTech.appendChild(span);
        });

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      modalClose?.focus();
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });

  /* ---------- Copy Email Button ---------- */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailLabel = document.getElementById("copyEmailLabel");
  const emailAddress = document.getElementById("emailAddress");

  copyEmailBtn?.addEventListener("click", async () => {
    const email = emailAddress?.textContent?.trim() || "";
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      if (copyEmailLabel) copyEmailLabel.textContent = "Copied!";
    } catch {
      const temp = document.createElement("input");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      if (copyEmailLabel) copyEmailLabel.textContent = "Copied!";
    }

    setTimeout(() => {
      if (copyEmailLabel) copyEmailLabel.textContent = "Copy";
    }, 2200);
  });

  /* ---------- Contact Form Validation (Frontend Demo) ---------- */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("submitBtn");

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message;
  };

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const subject = document.getElementById("subjectInput").value.trim();
    const message = document.getElementById("messageInput").value.trim();

    let valid = true;

    if (name.length < 2) {
      setFieldError("nameInput", "nameError", "Please enter your name.");
      valid = false;
    } else {
      setFieldError("nameInput", "nameError", "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldError("emailInput", "emailError", "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError("emailInput", "emailError", "");
    }

    if (subject.length < 3) {
      setFieldError("subjectInput", "subjectError", "Please add a short subject.");
      valid = false;
    } else {
      setFieldError("subjectInput", "subjectError", "");
    }

    if (message.length < 10) {
      setFieldError("messageInput", "messageError", "Message should be at least 10 characters.");
      valid = false;
    } else {
      setFieldError("messageInput", "messageError", "");
    }

    if (!valid) {
      formFeedback.className = "form-feedback error";
      formFeedback.textContent = "Please review the highlighted fields above.";
      return;
    }

    const btnLabel = submitBtn.querySelector(".btn-label");
    submitBtn.disabled = true;
    if (btnLabel) btnLabel.textContent = "Sending...";

    setTimeout(() => {
      submitBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = "Send Message";
      formFeedback.className = "form-feedback success";
      formFeedback.textContent = `Thanks, ${name}! Your message was validated (demo mode — connect a backend or Formspree to receive emails).`;
      contactForm.reset();
    }, 650);
  });

  /* ---------- Interactive Neural Network Particle Canvas ---------- */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: null, y: null, radius: 130 };
    const colors = ["rgba(168, 85, 247, 0.75)", "rgba(59, 130, 246, 0.75)", "rgba(34, 211, 238, 0.7)"];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(68, Math.max(26, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.8 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    };

    window.addEventListener("resize", resize);
    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener("mouseout", () => {
      mouse.x = null;
      mouse.y = null;
    });

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 135) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mdist / mouse.radius) * 0.3})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    draw();
  }
});
