(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Project case-study data for modal details (sourced from Resume & GitHub KrsnaOn)
  const PROJECTS = {
    "local-rag": {
      title: "Local RAG (Retrieval-Augmented Generation) System",
      summary:
        "A complete, offline-capable local RAG pipeline using Ollama (Llama3 / Llama3.2), FAISS vector search, and all-MiniLM-L6-v2 sentence embeddings — built at iSignal Research.",
      metrics: [
        { label: "Local LLM", value: "Llama3.2" },
        { label: "Vector index", value: "FAISS" },
        { label: "Embeddings", value: "MiniLM-L6" },
      ],
      bullets: [
        "Built an end-to-end local retrieval-augmented generation pipeline running Ollama (Llama3 / Llama3.2) with FAISS vector similarity search and all-MiniLM-L6-v2 sentence embeddings.",
        "Shipped a modular iSignalRAG class supporting live URL ingestion so new web sources can be embedded and queried on demand.",
        "Created both an interactive terminal chatbot (chat.py) and a reproducible Jupyter notebook walkthrough for learners and researchers.",
        "Builds upon an earlier GPT-style transformer implemented from scratch, used to validate the retrieval and generation pipeline end to end.",
      ],
      stack: ["Python", "Ollama", "Llama3 / 3.2", "FAISS", "SentenceTransformers", "Jupyter"],
      repo: "https://github.com/KrsnaOn",
      demo: null,
    },
    "corpus-builder": {
      title: "LLM Corpus Builder Pipeline",
      summary:
        "A full training-corpus curation pipeline for LLMs featuring Scrapy crawling, trafilatura content extraction, MinHash near-duplicate removal, and FAISS indexing — backed by 43 passing tests.",
      metrics: [
        { label: "Passing tests", value: "43" },
        { label: "Deduplication", value: "MinHash" },
        { label: "Vector index", value: "FAISS" },
      ],
      bullets: [
        "Designed and shipped a complete corpus-building pipeline for LLM pretraining and RAG knowledge bases at iSignal Research.",
        "Implemented targeted web crawling with Scrapy and clean main-text extraction via trafilatura to strip boilerplate HTML, navigation, and noise.",
        "Added MinHash near-duplicate removal to prevent redundant documents from skewing downstream training or retrieval quality, followed by FAISS indexing.",
        "Covered extraction, normalization, and deduplication logic with 43 passing automated tests to guarantee pipeline reliability.",
      ],
      stack: ["Python", "Scrapy", "trafilatura", "MinHash", "FAISS", "Automated Testing"],
      repo: "https://github.com/KrsnaOn",
      demo: null,
    },
    "siri-llm": {
      title: "Siri-LLM — Transformer & BPE From Scratch",
      summary:
        "From-scratch GPT-style language model and custom Byte-Pair Encoding (BPE) tokenizer built in Python and Jupyter to demystify embeddings, self-attention, and transformer blocks.",
      metrics: [
        { label: "Tokenizer", value: "Custom BPE" },
        { label: "Architecture", value: "MiniGPT" },
        { label: "Domain", value: "5G / Telecom" },
      ],
      bullets: [
        "Trained a custom Byte-Pair Encoding (BPE) tokenizer on 5G and wireless telecom-domain vocabulary and visualized the complete token + positional embedding pipeline.",
        "Authored a Transformer Block deep-dive notebook covering Layer Normalization, GELU activations, residual connections, and a from-scratch MiniGPT class.",
        "Built a step-by-step NLP pipeline walkthrough spanning raw corpus cleaning through multi-head self-attention with detailed inline documentation.",
        "Designed a self-attention presentation deck used for educational delivery at iSignal Research.",
      ],
      stack: ["Python", "PyTorch", "Jupyter", "BPE Tokenizer", "Multi-Head Attention", "MiniGPT"],
      repo: "https://github.com/KrsnaOn/Siri-LLM",
      demo: null,
    },
    "vulnex": {
      title: "VULNEX — AI Smart Contract Auditor",
      summary:
        "AI-assisted Solidity smart contract auditing platform that detects vulnerabilities, suggests fixes, diffs audit versions, hashes reports with SHA-256, and attests records on Ethereum Sepolia.",
      metrics: [
        { label: "Attestation", value: "Sepolia" },
        { label: "Integrity", value: "SHA-256" },
        { label: "Wallet", value: "ethers v6" },
      ],
      bullets: [
        "Scans Solidity contracts for security vulnerabilities, explains risks in plain language, and generates AI-assisted remediation patches via OpenRouter.",
        "Supports re-testing modified contracts and side-by-side comparison across audit versions, alongside SHA-256 hashing of generated audit reports.",
        "Replaces simulated attestation with real MetaMask + Ethereum Sepolia transactions via a custom AuditRegistry.sol smart contract and ethers v6.",
        "Includes a lightweight Node/Express server forwarding read-only Sepolia RPC calls and AI prompts, plus QR-coded verification against on-chain hashes.",
      ],
      stack: ["Solidity", "ethers v6", "Ethereum Sepolia", "MetaMask", "Node.js", "OpenRouter AI"],
      repo: "https://github.com/KrsnaOn/VULNEX",
      demo: "https://vulnex-one.vercel.app",
    },
    "legal-aid": {
      title: "AI Legal Aid Multi-Agent System",
      summary:
        "A modular multi-agent AI system built behind a FastAPI orchestrator with TF-IDF RAG retrieval to assist users with contract review, regulatory compliance, legal Q&A, and case research.",
      metrics: [
        { label: "Specialized agents", value: "4" },
        { label: "Retrieval", value: "TF-IDF RAG" },
        { label: "API", value: "FastAPI" },
      ],
      bullets: [
        "Architected a FastAPI backend routing queries through an Orchestrator coordinating four specialized agents: Contract Reviewer, Compliance Checker, Q&A RAG, and Case Research.",
        "Built a TF-IDF retrieval engine over a curated legal corpus (legal_corpus/*.txt) to ground conversational legal Q&A with transparent disclaimers.",
        "Integrated Groq API (Llama-3.3-70B-Versatile) with a swap-in client designed to map onto IBM Langflow, IBM Orchestrate, and IBM Granite models.",
        "Exposed structured REST endpoints (/qa, /contract/review) consumed by a clean frontend dashboard.",
      ],
      stack: ["Python", "FastAPI", "Multi-Agent AI", "TF-IDF RAG", "Groq / IBM Granite", "Langflow"],
      repo: "https://github.com/KrsnaOn/-AI-Legal-Aid-Multi-Agent-System",
      demo: null,
    },
    "sahi-jagah": {
      title: "Sahi Jagah — Multilingual Civic Grievance Router",
      summary:
        "AI-powered civic tech prototype that routes Indian citizen complaints to the exact owning ministry or state jurisdiction in Hindi, English, Chhattisgarhi, or Tamil — built for Build What Moves India.",
      metrics: [
        { label: "Screens", value: "4" },
        { label: "Routing", value: "OpenAI" },
        { label: "Deploy", value: "Vercel" },
      ],
      bullets: [
        "Solves misrouted civic grievances by replacing ~90 confusing ministry dropdowns with a single natural-language input supporting Hindi, English, Chhattisgarhi, and Tamil.",
        "Uses an OpenAI model paired with a curated jurisdiction taxonomy to return the owning office, confidence score, plain-language reason, and two switchable alternates.",
        "Warns citizens before drafting when an issue falls under state jurisdiction or a statutory ombudsman rather than a central ministry.",
        "Generates side-by-side editable drafts in the citizen's language and formal officer-ready English without inventing unstated facts, plus an acknowledgement tracker.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "OpenAI API", "Jurisdiction Taxonomy", "Vercel"],
      repo: "https://github.com/KrsnaOn/Sahi_Jagah",
      demo: "https://sahi-jagah-t8k9.vercel.app/",
    },
    "medveil": {
      title: "MEDVEIL — Private Healthcare, Verifiable Claims",
      summary:
        "2nd Runner-Up in the Web3 Track at Hack a Sol 5.0 (IIIT-Naya Raipur). Privacy-preserving healthcare and insurance claim verification platform using Groth16 Zero-Knowledge Proofs, EdDSA, AES-256-GCM, and IPFS.",
      metrics: [
        { label: "Hack a Sol 5.0", value: "2nd Runner-Up" },
        { label: "ZK Proofs", value: "Groth16" },
        { label: "Off-Chain", value: "AES-256 + IPFS" },
      ],
      bullets: [
        "Verified insurance claim eligibility, policy limits, and active treatment dates via Groth16 Zero-Knowledge Proofs (BN254) without exposing patient diagnoses, clinical notes, or prescriptions.",
        "Authenticated hospital claims with BabyJubJub EdDSA digital signatures over canonical Poseidon hashes.",
        "Integrated Solidity smart contracts to verify ZK proofs, consume deterministic nullifiers to prevent duplicate claims, and trigger automated settlement.",
        "Encrypted sensitive medical records off-chain with AES-256-GCM and stored ciphertexts on IPFS so private clinical data never touches the public blockchain.",
        "Built with teammates Jyoti Dhimar and Aayush Verma at IIIT-Naya Raipur's Hack a Sol 5.0.",
      ],
      stack: ["Zero-Knowledge Proofs", "Groth16", "EdDSA", "Solidity", "AES-256-GCM", "IPFS", "Next.js"],
      repo: "https://github.com/KrsnaOn/MEDVEIL",
      demo: null,
    },
    "deal-id": {
      title: "Deal-ID Layer — Transaction-Level Freeze",
      summary:
        "Built for GeeksforGeeks × Google Cloud DCGC 2.0 Hack Sprint (Problem Statement 7): freezes only a single disputed payment via a cryptographically sealed Deal ID rather than locking an innocent user's entire account.",
      metrics: [
        { label: "Isolation", value: "3 Roles" },
        { label: "Integrity", value: "SHA-256" },
        { label: "Risk AI", value: "Gemini" },
      ],
      bullets: [
        "Replaced indiscriminate collateral bank account freezes with transaction-scoped holds tied to a cryptographically sealed Deal ID.",
        "Implemented strict Payer, Payee, and Reviewer role separation with pre-settlement risk scoring and a 72-hour dispute SLA countdown.",
        "Built versioned inflow-spike explanations with timestamps and SHA-256 proof packs so reviewers can verify whether explanations pre-date a complaint.",
        "Integrated optional Gemini-powered risk analysis and a 12-step guided fraud-scenario demo tour hosted on Firebase.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "SHA-256", "Gemini API", "Firebase Hosting"],
      repo: "https://github.com/KrsnaOn/Deal-ID-Layer-Transaction-level-freeze",
      demo: "https://dead-id.web.app",
    },
  };

  // 1. Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {}
    if (sunIcon && moonIcon) {
      const isDark = theme === "dark";
      sunIcon.classList.toggle("hidden", !isDark);
      moonIcon.classList.toggle("hidden", isDark);
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  applyTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  // 2. Scroll Progress Bar, Navbar Blur, Active Nav Spy & Experience Timeline Line
  const progressBar = document.getElementById("scroll-progress");
  const headerEl = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.navLink))
    .filter(Boolean);
  const expTimeline = document.getElementById("experience-timeline");
  const expLine = document.getElementById("experience-line");

  let scrollRaf = 0;
  function updateOnScroll() {
    scrollRaf = 0;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if (headerEl) {
      const scrolled = scrollY > 16;
      headerEl.classList.toggle("border-line", scrolled);
      headerEl.classList.toggle("py-2.5", scrolled);
      headerEl.classList.toggle("backdrop-blur-xl", scrolled);
      headerEl.classList.toggle("border-transparent", !scrolled);
      headerEl.classList.toggle("py-5", !scrolled);
      headerEl.style.backgroundColor = scrolled ? "var(--nav-blur)" : "transparent";
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > window.innerHeight * 0.85);
    }

    // Active section highlight
    const threshold = window.innerHeight * 0.34;
    let activeId = "home";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= threshold) {
        activeId = sec.id;
      }
    }
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && sections.length) {
      activeId = sections[sections.length - 1].id;
    }
    for (const link of navLinks) {
      const isActive = link.dataset.navLink === activeId;
      link.setAttribute("aria-current", isActive ? "true" : "false");
      link.classList.toggle("text-fg", isActive);
      link.classList.toggle("text-faint", !isActive);
    }

    // Experience timeline vertical fill
    if (expTimeline && expLine) {
      if (prefersReducedMotion) {
        expLine.style.transform = "scaleY(1)";
      } else {
        const rect = expTimeline.getBoundingClientRect();
        const start = window.innerHeight * 0.72;
        const end = window.innerHeight * 0.58;
        const total = rect.height + (start - end);
        const passed = start - rect.top;
        const scale = total > 0 ? Math.min(1, Math.max(0, passed / total)) : 0;
        expLine.style.transform = `scaleY(${scale})`;
      }
    }
  }

  function requestScrollUpdate() {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateOnScroll();

  // 3. Mobile Menu Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const barTop = document.getElementById("menu-bar-top");
  const barBottom = document.getElementById("menu-bar-bottom");
  let menuOpen = false;

  function setMenuOpen(open) {
    menuOpen = open;
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (barTop && barBottom) {
      barTop.style.transform = open ? "translateY(5px) rotate(45deg)" : "translateY(0) rotate(0deg)";
      barBottom.style.transform = open ? "translateY(-5px) rotate(-45deg)" : "translateY(0) rotate(0deg)";
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => setMenuOpen(!menuOpen));
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    });
  }

  // 4. Hero Stagger & Typewriter
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero-stagger").forEach((el) => {
      el.classList.add("is-visible");
    });
  });

  const typedEl = document.getElementById("hero-typed");
  const roles = [
    "Krishna · AI/ML Engineer",
    "Generative AI & NLP Builder",
    "RAG Systems & LLM Tooling",
    "CSE (AI & ML) · SSTC Bhilai",
  ];
  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      let idx = 0;
      let text = "";
      let deleting = false;
      function tickTypewriter() {
        const target = roles[idx % roles.length];
        if (!deleting && text === target) {
          deleting = true;
          setTimeout(tickTypewriter, 1900);
          return;
        }
        if (deleting && text === "") {
          deleting = false;
          idx = (idx + 1) % roles.length;
          setTimeout(tickTypewriter, 420);
          return;
        }
        text = deleting ? target.slice(0, text.length - 1) : target.slice(0, text.length + 1);
        typedEl.textContent = text;
        setTimeout(tickTypewriter, deleting ? 26 : 58);
      }
      tickTypewriter();
    }
  }

  // 5. Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // 6. Magnetic CTA Buttons
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const strength = 8;
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        btn.style.transform = `translate3d(${(dx * strength).toFixed(2)}px, ${(dy * strength).toFixed(2)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // 7. Ambient 3D Neural-Lattice Canvas in Hero (mirrors Three.js minimalist aesthetic)
  const canvas = document.getElementById("hero-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // Generate deterministic Fibonacci sphere + inner neural lattice points
    const NODE_COUNT = 54;
    const nodes = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = i % 3 === 0 ? 0.62 : 1;
      nodes.push({
        x: Math.cos(theta) * radiusAtY * scale,
        y: y * scale,
        z: Math.sin(theta) * radiusAtY * scale,
      });
    }

    function resizeCanvas() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    if (finePointer) {
      window.addEventListener(
        "pointermove",
        (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
        },
        { passive: true }
      );
    }

    let angleY = 0.4;
    let angleX = 0.25;
    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);
      const isDark = currentTheme() === "dark";
      const rgb = isDark ? "255, 255, 255" : "0, 0, 0";

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      angleY += 0.0018;
      angleX += 0.0007;

      const rx = angleX + mouseY * 0.8;
      const ry = angleY + mouseX * 0.8;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const cx = width > 900 ? width * 0.74 : width * 0.5;
      const cy = height * 0.48;
      const sphereRadius = Math.min(width, height) * (width > 900 ? 0.31 : 0.36);

      const projected = nodes.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const depth = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * sphereRadius * depth,
          sy: cy + y2 * sphereRadius * depth,
          z: z2,
          depth,
        };
      });

      // Draw sparse lattice connections
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const distSq = dx * dx + dy * dy;
          const maxDist = sphereRadius * 0.58;
          if (distSq < maxDist * maxDist) {
            const strength = 1 - Math.sqrt(distSq) / maxDist;
            const avgZ = (projected[i].z + projected[j].z) * 0.5;
            const alpha = Math.max(0.02, strength * (0.11 + avgZ * 0.06));
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const pt of projected) {
        const alpha = Math.min(0.45, Math.max(0.08, 0.22 + pt.z * 0.16));
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 1.5 * pt.depth, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(renderCanvas);
    }

    requestAnimationFrame(renderCanvas);
  }

  // 8. Project Case-Study Modal
  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("project-modal-backdrop");
  const modalClose = document.getElementById("project-modal-close");
  const modalBody = document.getElementById("project-modal-body");
  let lastFocusedEl = null;

  function renderProjectModal(projectId) {
    const p = PROJECTS[projectId];
    if (!p || !modal || !modalBody) return;

    const metricsHtml = p.metrics
      .map(
        (m) => `
      <div class="bg-bg px-3 py-5 text-center">
        <dt class="sr-only">${m.label}</dt>
        <dd>
          <span class="block font-display text-2xl font-semibold tracking-tight">${m.value}</span>
          <span class="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-faint">${m.label}</span>
        </dd>
      </div>`
      )
      .join("");

    const bulletsHtml = p.bullets
      .map(
        (b, i) => `
      <li class="flex gap-4 text-sm leading-relaxed">
        <span aria-hidden="true" class="shrink-0 pt-px font-mono text-[11px] text-faint">${String(
          i + 1
        ).padStart(2, "0")}</span>
        <span class="text-muted">${b}</span>
      </li>`
      )
      .join("");

    const stackHtml = p.stack
      .map(
        (s) =>
          `<li class="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">${s}</li>`
      )
      .join("");

    const githubIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .96-.3 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.48 3.14-1.18 3.14-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12A11.5 11.5 0 0 0 12 .5Z"></path></svg>`;
    const arrowUpRight = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg>`;

    const actionsHtml = [
      p.repo
        ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 border border-fg px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-fg hover:text-bg">${githubIcon}View on GitHub${arrowUpRight}</a>`
        : "",
      p.demo
        ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 border border-line-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg">Live Demo${arrowUpRight}</a>`
        : "",
    ]
      .filter(Boolean)
      .join("");

    modalBody.innerHTML = `
      <div class="pr-10">
        <span class="mono-label">Case study</span>
        <h3 class="mt-4 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">${p.title}</h3>
        <p class="mt-4 leading-relaxed text-muted">${p.summary}</p>
        <dl class="mt-8 grid grid-cols-3 gap-px border border-line bg-line">${metricsHtml}</dl>
        <h4 class="mono-label mt-10 text-fg">// what it does</h4>
        <ul class="mt-5 space-y-4">${bulletsHtml}</ul>
        <h4 class="mono-label mt-10 text-fg">// stack</h4>
        <ul class="mt-4 flex flex-wrap gap-1.5">${stackHtml}</ul>
        <div class="mt-10 flex flex-wrap items-center gap-3">${actionsHtml}</div>
      </div>
    `;

    lastFocusedEl = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-project-open]").forEach((btn) => {
    btn.addEventListener("click", () => renderProjectModal(btn.dataset.projectOpen));
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeProjectModal();
    }
  });

  // 9. Contact Form Validation & Backend Submission
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  const contactSubmit = document.getElementById("contact-submit");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showContactErrors(fields, errors) {
    fields.forEach((f) => {
      const input = document.getElementById(`contact-${f}`);
      const err = document.getElementById(`contact-${f}-error`);
      if (!input || !err) return;
      if (errors[f]) {
        err.textContent = `↳ ${errors[f]}`;
        err.classList.remove("hidden");
        input.classList.add("border-fg");
        input.classList.remove("border-line-strong");
      } else {
        err.textContent = "";
        err.classList.add("hidden");
        input.classList.remove("border-fg");
        input.classList.add("border-line-strong");
      }
    });
  }

  if (contactForm) {
    const fields = ["name", "email", "message"];
    fields.forEach((f) => {
      const input = document.getElementById(`contact-${f}`);
      const err = document.getElementById(`contact-${f}-error`);
      if (input && err) {
        input.addEventListener("input", () => {
          err.textContent = "";
          err.classList.add("hidden");
          input.classList.remove("border-fg");
          input.classList.add("border-line-strong");
          if (contactStatus) contactStatus.textContent = "";
        });
      }
    });

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("contact-name").value.trim();
      const emailVal = document.getElementById("contact-email").value.trim();
      const msgVal = document.getElementById("contact-message").value.trim();

      const errors = {};
      if (!nameVal) errors.name = "Please tell me your name.";
      if (!emailVal) errors.email = "An email address is required.";
      else if (!emailRegex.test(emailVal)) errors.email = "That does not look like a valid email address.";
      if (!msgVal) errors.message = "Please add a short message.";

      showContactErrors(fields, errors);
      if (Object.keys(errors).length > 0) return;

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.classList.add("opacity-50", "cursor-not-allowed");
      }
      if (contactStatus) contactStatus.textContent = "Sending message…";

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: nameVal, email: emailVal, message: msgVal }),
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && data.ok) {
          contactForm.reset();
          if (contactStatus) {
            contactStatus.textContent = data.emailed
              ? "Message sent and delivered to Krishna."
              : `Message #${data.id} saved — Krishna will reply soon.`;
          }
          return;
        }

        if (res.status === 400 && data.errors) {
          showContactErrors(fields, data.errors);
          if (contactStatus) contactStatus.textContent = "Please check the highlighted fields.";
          return;
        }

        throw new Error(data.error || `Server responded with ${res.status}`);
      } catch (err) {
        // Fallback to mailto only if opened statically without server.py
        const subject = `Portfolio enquiry from ${nameVal}`;
        const body = `${msgVal}\n\n—\n${nameVal}\n${emailVal}`;
        window.location.href = `mailto:Krishnabarnwal484@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        if (contactStatus) {
          contactStatus.textContent = "Backend unavailable — opening your email client…";
        }
      } finally {
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.classList.remove("opacity-50", "cursor-not-allowed");
        }
      }
    });
  }

  // 10. Custom Blend-Mode Cursor (desktop fine-pointer only)
  if (finePointer && !prefersReducedMotion) {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const hand = document.getElementById("cursor-hand");

    if (dot && ring && hand) {
      document.body.classList.add("custom-cursor");
      let mx = window.innerWidth / 2;
      let my = window.innerHeight / 2;
      let rx = mx;
      let ry = my;
      let scale = 1;
      let targetScale = 1;
      let visible = false;
      let hovering = false;

      const syncOpacity = () => {
        const showNormal = visible && !hovering;
        const showHand = visible && hovering;
        dot.style.opacity = showNormal ? "1" : "0";
        ring.style.opacity = showNormal ? "1" : "0";
        hand.style.opacity = showHand ? "1" : "0";
        hand.style.scale = showHand ? "1" : "0.7";
      };

      window.addEventListener(
        "pointermove",
        (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!visible) {
            visible = true;
            syncOpacity();
          }
        },
        { passive: true }
      );

      window.addEventListener(
        "pointerover",
        (e) => {
          const isInteractive = !!e.target?.closest?.(
            'a, button, [role="button"], .card, input, textarea, label'
          );
          if (isInteractive !== hovering) {
            hovering = isInteractive;
            targetScale = hovering ? 2.1 : 1;
            syncOpacity();
          }
        },
        { passive: true }
      );

      document.addEventListener("pointerleave", () => {
        visible = false;
        syncOpacity();
      });

      const handOffsetX = (9.5 / 24) * 30;
      const handOffsetY = 5.625;

      function tickCursor() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        scale += (targetScale - scale) * 0.14;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
        hand.style.transform = `translate3d(${mx - handOffsetX}px, ${my - handOffsetY}px, 0)`;
        requestAnimationFrame(tickCursor);
      }

      requestAnimationFrame(tickCursor);
    }
  }
})();
