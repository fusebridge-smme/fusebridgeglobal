/* ============================================================
   Fuse Bridge Global — Interactive Experience Logic
   ============================================================ */

(function () {
  "use strict";

  // Centralized inbox email & FormSubmit AJAX endpoint
  const CONTACT_EMAIL = "fusebridge@gmail.com";
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

  // Safe HTML escaping helper for dynamic drawer markup
  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Progressive enhancement gate for scroll reveals
  document.documentElement.classList.add("js-ready");

  // 1. Sticky header border state
  const header = document.getElementById("siteHeader");
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  // 2. Mobile menu drawer
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMobileMenu = (restoreFocus) => {
    if (!mobileMenu || !mobileToggle) return;
    if (!mobileMenu.classList.contains("open")) return;
    mobileMenu.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (restoreFocus) mobileToggle.focus();
  };

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMobileMenu(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMobileMenu(false);
    });
  }

  // 3. Scroll reveal choreography
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // 4. Case study filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      caseCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 5. Case study data & slide-over drawer
  const caseStudies = {
    ccc: {
      index: "Case 01 · Branding & Digital Strategy",
      title: "CCC",
      image: "assets/case-ccc.jpg",
      alt: "CCC brand identity and digital showcase",
      challenge: "Position CCC with a cohesive, modern brand identity and dependable digital execution pipeline capable of supporting ambitious growth.",
      strategy: "Built a clean visual direction, structured campaign execution, and aligned digital touchpoints through close collaboration with the CCC leadership team.",
      scope: "Brand Identity · Digital Strategy · Execution Support · Campaign Assets",
      metrics: [
        { value: "Add Verified %", label: "Lead / Inquiry Lift (TBD)" },
        { value: "Add Verified Metric", label: "Delivery Turnaround (TBD)" }
      ],
      quote: "Exceptional results and a fantastic team to work with.",
      author: "Rahul — CCC"
    },
    "moms-recipe": {
      index: "Case 02 · Food D2C & Content",
      title: "Mom's Recipe",
      image: "assets/case-moms-recipe.jpg",
      alt: "Mom's Recipe artisanal food photography",
      challenge: "Elevate an authentic food brand visually so it stands out across digital storefronts, social feeds, and modern retail consumers.",
      strategy: "Delivered a seamless end-to-end brand experience pairing warm editorial food styling with clear storytelling and consistent digital rollout.",
      scope: "Creative Direction · Content & Photography · Social Launch · Brand Experience",
      metrics: [
        { value: "Add Verified %", label: "Engagement / Reach Growth (TBD)" },
        { value: "Add Verified %", label: "Conversion / Order Lift (TBD)" }
      ],
      quote: "A seamless experience from start to finish. Highly recommend!",
      author: "Monica — Mom's Recipe"
    },
    cosally: {
      index: "Case 03 · Product Identity & Web",
      title: "Cosally",
      image: "assets/case-cosally.jpg",
      alt: "Cosally minimalist product visualization",
      challenge: "Create a crisp, contemporary product identity and web presentation strong enough to compete with international lifestyle brands.",
      strategy: "Focused on refined product visualization, minimalist packaging aesthetics, and clean digital hierarchy designed to build instant buyer trust.",
      scope: "Visual Identity · Product Visualization · Web Design · Social Graphics",
      metrics: [
        { value: "Add Verified %", label: "Website Conversion Rate (TBD)" },
        { value: "Add Verified Metric", label: "Time-to-Launch (TBD)" }
      ],
      quote: "Client testimonial slot — add a direct quote from the Cosally team for your global deck.",
      author: "Cosally Team (To Add)"
    },
    "extra-mile": {
      index: "Case 04 · EdTech & Content Engine",
      title: "Extra Mile Learning",
      image: "assets/case-extra-mile.jpg",
      alt: "Extra Mile Learning EdTech workspace",
      challenge: "Clarify Extra Mile Learning's brand voice quickly and establish an efficient digital communication system that resonates with learners.",
      strategy: "Translated core educational strengths into sharp messaging, disciplined content workflows, and responsive creative execution from day one.",
      scope: "Brand Voice · Content Strategy · Digital Design · Social Management",
      metrics: [
        { value: "Add Verified %", label: "Enrollment / Lead Growth (TBD)" },
        { value: "Add Verified Metric", label: "Content Output / Month (TBD)" }
      ],
      quote: "Quick, efficient, and truly understood our brand voice from day one.",
      author: "Naveen — Extra Mile"
    }
  };

  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("caseDrawer");
  const drawerIndex = document.getElementById("drawerIndex");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");
  let lastFocusedEl = null;

  const closeDrawer = () => {
    if (!drawer || !backdrop) return;
    backdrop.classList.remove("open");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  const openDrawer = (projectKey, triggerEl) => {
    const data = caseStudies[projectKey];
    if (!data || !drawer || !backdrop || !drawerBody || !drawerIndex || !drawerTitle) return;

    lastFocusedEl = triggerEl || document.activeElement;
    drawerIndex.textContent = data.index;
    drawerTitle.textContent = data.title;

    const metricsHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-slot">
          <strong>${escapeHTML(m.value)}</strong>
          <span>${escapeHTML(m.label)}</span>
        </div>`
      )
      .join("");

    drawerBody.innerHTML = `
      <img src="${escapeHTML(data.image)}" alt="${escapeHTML(data.alt)}" class="drawer-image" />
      <div>
        <span class="mono-label">Selected Case Study</span>
        <h3 class="drawer-title">${escapeHTML(data.title)}</h3>
      </div>
      <div class="drawer-block">
        <h4>The Challenge</h4>
        <p>${escapeHTML(data.challenge)}</p>
      </div>
      <div class="drawer-block">
        <h4>Our Strategy</h4>
        <p>${escapeHTML(data.strategy)}</p>
      </div>
      <div class="drawer-block">
        <h4>Scope Delivered</h4>
        <p>${escapeHTML(data.scope)}</p>
      </div>
      <div class="drawer-block">
        <h4>Verified Impact Slots (Editable Before Publish)</h4>
        <div class="drawer-metrics">
          ${metricsHTML}
        </div>
      </div>
      <blockquote class="drawer-quote">
        “${escapeHTML(data.quote)}”
        <cite>${escapeHTML(data.author)}</cite>
      </blockquote>
      <a href="#contact" class="btn btn-primary" id="drawerCta">Build Something Similar ↗</a>
    `;

    const drawerCta = document.getElementById("drawerCta");
    if (drawerCta) drawerCta.addEventListener("click", closeDrawer);

    backdrop.classList.add("open");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    drawer.scrollTop = 0;
    document.body.style.overflow = "hidden";
    if (drawerClose) drawerClose.focus();
  };

  document.querySelectorAll(".case-card-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openDrawer(trigger.dataset.project, trigger));
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawer && drawer.classList.contains("open")) closeDrawer();
      else closeMobileMenu(true);
    }

    // Focus trap inside open drawer
    if (e.key === "Tab" && drawer && drawer.classList.contains("open")) {
      const focusables = drawer.querySelectorAll(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // 6. Services Accordion
  const serviceItems = document.querySelectorAll(".service-item");
  serviceItems.forEach((item) => {
    const trigger = item.querySelector(".service-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      serviceItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".service-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 7. Currency switcher for pricing tiers
  const currencyBtns = document.querySelectorAll(".currency-btn");
  const tierPrices = document.querySelectorAll(".tier-price");

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const curr = btn.dataset.currency.toLowerCase();
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      tierPrices.forEach((el) => {
        el.textContent = el.dataset[curr] || el.dataset.usd;
      });
    });
  });

  // Pre-select tier in contact form when clicking pricing button
  document.querySelectorAll("[data-select-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tierSelect = document.getElementById("clientTier");
      if (!tierSelect) return;
      const targetVal = btn.dataset.selectTier;
      const hasOption = Array.from(tierSelect.options).some((opt) => opt.value === targetVal);
      if (hasOption) tierSelect.value = targetVal;
    });
  });

  // 8. Live global timezone clocks
  const clocks = [
    { id: "clockIST", tz: "Asia/Kolkata" },
    { id: "clockGST", tz: "Asia/Dubai" },
    { id: "clockLDN", tz: "Europe/London" },
    { id: "clockNYC", tz: "America/New_York" }
  ];

  const updateClocks = () => {
    const now = new Date();
    clocks.forEach(({ id, tz }) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(now);
    });
  };
  updateClocks();
  setInterval(updateClocks, 30000);

  // 9. Discovery Brief Form — sends directly to fusebridge@gmail.com via FormSubmit AJAX
  const form = document.getElementById("briefForm");
  const submitBtn = document.getElementById("submitBriefBtn");
  const statusBox = document.getElementById("formStatus");
  const statusText = document.getElementById("formStatusText");
  const statusActions = document.getElementById("formStatusActions");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const attachFallbackActions = (summary, company) => {
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-secondary btn-sm";
    copyBtn.style.color = "#f4f1ea";
    copyBtn.style.borderColor = "#4e4a43";
    copyBtn.textContent = "Copy Brief Summary";
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(summary)
          .then(() => {
            copyBtn.textContent = "Copied ✓";
          })
          .catch(() => {
            copyBtn.textContent = "Copy unavailable";
          });
      } else {
        copyBtn.textContent = "Copy unavailable";
      }
    });

    const mailLink = document.createElement("a");
    mailLink.className = "btn btn-accent btn-sm";
    mailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Global Project Brief — " + company
    )}&body=${encodeURIComponent(summary)}`;
    mailLink.textContent = "Open in Email App ↗";

    statusActions.appendChild(copyBtn);
    statusActions.appendChild(mailLink);
  };

  if (form && submitBtn && statusBox && statusText && statusActions) {
    const defaultBtnHTML = submitBtn.innerHTML;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Honeypot bot check
      const honeypot = document.getElementById("honeypot");
      if (honeypot && honeypot.value.trim() !== "") return;

      const nameEl = document.getElementById("clientName");
      const emailEl = document.getElementById("clientEmail");
      const companyEl = document.getElementById("clientCompany");
      const tierEl = document.getElementById("clientTier");
      const messageEl = document.getElementById("clientMessage");

      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const company = companyEl.value.trim() || "Not specified";
      const tier = tierEl.value;
      const message = messageEl.value.trim();

      statusActions.innerHTML = "";
      statusBox.classList.remove("is-success", "is-error");

      if (!name) {
        statusText.textContent = "Please enter your name before sending.";
        statusBox.classList.add("visible", "is-error");
        nameEl.focus();
        return;
      }

      if (!email || !emailPattern.test(email)) {
        statusText.textContent = "Please provide a valid work email address before sending.";
        statusBox.classList.add("visible", "is-error");
        emailEl.focus();
        return;
      }

      if (!message) {
        statusText.textContent = "Please share your project goals and target market before sending.";
        statusBox.classList.add("visible", "is-error");
        messageEl.focus();
        return;
      }

      const summary = [
        "Fuse Bridge Discovery Brief",
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Tier: ${tier}`,
        `Goals: ${message}`
      ].join("\n");

      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = "Sending Brief...";

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            Name: name,
            Email: email,
            _replyto: email,
            Company: company,
            Engagement_Tier: tier,
            Project_Goals: message,
            _subject: `New Global Project Brief — ${company}`,
            _template: "table",
            _captcha: "false"
          })
        });

        const result = await response.json().catch(() => ({}));
        const isSuccess = response.ok && (result.success === true || result.success === "true");

        if (isSuccess) {
          statusText.innerHTML = `<strong>Thank you, ${escapeHTML(name)}!</strong> Your project brief has been sent directly to Fuse Bridge. Our team will respond within one business day.`;
          statusBox.classList.add("visible", "is-success");
          form.reset();
        } else {
          const detail = result.message ? ` (${result.message})` : "";
          statusText.textContent = `Could not deliver automatically right now${detail}. Please send it directly via your email app or copy the summary below.`;
          statusBox.classList.add("visible", "is-error");
          attachFallbackActions(summary, company);
        }
      } catch (_err) {
        statusText.textContent =
          "Could not reach the mail server (make sure the site is hosted on http/https and you are online). Use one of the quick options below instead:";
        statusBox.classList.add("visible", "is-error");
        attachFallbackActions(summary, company);
      } finally {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        submitBtn.innerHTML = defaultBtnHTML;
      }
    });
  }
})();