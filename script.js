(() => {
  "use strict";

  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky Header State & Mobile Drawer
  const header = document.getElementById("site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // 3. Interactive Seawater-to-Hydrogen Cycle Diagram
  const processStages = [
    {
      badge: "STAGE 01 • CLEAN INPUT",
      title: "Offshore Wind & Marine Solar Power",
      description:
        "Dedicated offshore wind and solar arrays supply zero-carbon electricity directly to coastal and floating electrolysis units—eliminating fossil grid dependence from day one.",
      nodes: [0],
      flows: [0],
    },
    {
      badge: "STAGE 02 • SEAWATER FEEDSTOCK",
      title: "Direct Ocean Intake Without Freshwater Drain",
      description:
        "Low-velocity intake screens and salt-tolerant membranes draw abundant ocean water directly into the plant, leaving rivers and municipal freshwater supplies untouched.",
      nodes: [1],
      flows: [1],
    },
    {
      badge: "STAGE 03 • ZERO-EMISSION ELECTROLYSIS",
      title: "Pure Green Hydrogen & Natural Oxygen",
      description:
        "Renewable electricity splits seawater into high-purity green H₂ fuel while returning pure oxygen to the atmosphere and mineral-balanced water back to ocean currents.",
      nodes: [2],
      flows: [1, 2],
    },
    {
      badge: "STAGE 04 • EMISSION-FREE SEA FUEL",
      title: "Clean Propulsion With Water Vapor Exhaust",
      description:
        "Maritime fuel cells convert green hydrogen into quiet, zero-emission propulsion. Only clean water vapor leaves the vessel—completing nature's cycle.",
      nodes: [3],
      flows: [2, 3],
    },
  ];

  const stepButtons = document.querySelectorAll(".process-step");
  const captionContainer = document.getElementById("process-caption");
  const diagramNodes = document.querySelectorAll(".diagram-node");
  const flowPaths = document.querySelectorAll(".flow-path");

  const setActiveProcessStep = (index) => {
    const stage = processStages[index];
    if (!stage) return;

    stepButtons.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    diagramNodes.forEach((node) => {
      const matches = stage.nodes.some((n) => node.classList.contains(`node-${n}`));
      node.classList.toggle("is-highlighted", matches);
    });

    flowPaths.forEach((path) => {
      const matches = stage.flows.some((f) => path.classList.contains(`flow-${f}`));
      path.classList.toggle("is-active", matches);
    });

    if (captionContainer) {
      const badgeEl = captionContainer.querySelector(".caption-badge");
      const titleEl = captionContainer.querySelector("h4");
      const descEl = captionContainer.querySelector("p");
      if (badgeEl) badgeEl.textContent = stage.badge;
      if (titleEl) titleEl.textContent = stage.title;
      if (descEl) descEl.textContent = stage.description;
    }
  };

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.step);
      setActiveProcessStep(idx);
    });
  });
  setActiveProcessStep(0);

  // 4. Interactive Emissions & Seawater Impact Calculator
  const fuelSlider = document.getElementById("fuel-slider");
  const sliderReadout = document.getElementById("slider-readout");
  const co2SavedEl = document.getElementById("co2-saved");
  const h2ProducedEl = document.getElementById("h2-produced");
  const freshwaterSavedEl = document.getElementById("freshwater-saved");

  const formatLiters = (liters) => {
    if (liters >= 1_000_000) {
      return `${(liters / 1_000_000).toFixed(1)}M L`;
    }
    return `${Math.round(liters / 1_000).toLocaleString("en-US")}k L`;
  };

  const updateImpactCalculator = () => {
    if (!fuelSlider) return;
    const dailyTonsDiesel = Number(fuelSlider.value);

    // 1 ton marine diesel ~ 3.16 t CO2; ~0.36 t green H2 needed; ~11,000 L freshwater saved per t H2
    const annualCo2Tons = Math.round(dailyTonsDiesel * 365 * 3.16);
    const annualH2Tons = Math.round(dailyTonsDiesel * 365 * 0.36);
    const annualFreshwaterLiters = annualH2Tons * 11_000;

    if (sliderReadout) {
      sliderReadout.textContent = `${dailyTonsDiesel} ${dailyTonsDiesel === 1 ? "ton" : "tons"} / day`;
    }
    if (co2SavedEl) {
      co2SavedEl.textContent = `${annualCo2Tons.toLocaleString("en-US")} t`;
    }
    if (h2ProducedEl) {
      h2ProducedEl.textContent = `${annualH2Tons.toLocaleString("en-US")} t`;
    }
    if (freshwaterSavedEl) {
      freshwaterSavedEl.textContent = formatLiters(annualFreshwaterLiters);
    }
  };

  if (fuelSlider) {
    fuelSlider.addEventListener("input", updateImpactCalculator);
    updateImpactCalculator();
  }

  // 5. Accessible FAQ Accordion
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!isExpanded));
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });

  // 6. Pilot Inquiry Form Validation & Confirmation
  const pilotForm = document.getElementById("pilot-form");
  const formFeedback = document.getElementById("form-feedback");

  if (pilotForm && formFeedback) {
    pilotForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(pilotForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid) {
        formFeedback.textContent = "Please enter your name and a valid work email address.";
        formFeedback.className = "form-feedback is-error";
        return;
      }

      formFeedback.textContent = `Thank you, ${name}. Your clean hydrogen pilot inquiry has been recorded locally—connect your backend endpoint or email service when deploying.`;
      formFeedback.className = "form-feedback is-success";
      pilotForm.reset();
    });
  }

  // 7. Ambient Ocean Bubble / Particle Canvas
  const canvas = document.getElementById("ocean-canvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      const particles = Array.from({ length: 34 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.2 + Math.random() * 2.4,
        speed: 0.00018 + Math.random() * 0.00035,
        drift: (Math.random() - 0.5) * 0.00025,
        alpha: 0.14 + Math.random() * 0.32,
      }));

      const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener("resize", resize);
      resize();

      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.y -= p.speed;
          p.x += p.drift;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;

          ctx.beginPath();
          ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 229, 195, ${p.alpha})`;
          ctx.fill();
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }
  }
})();
