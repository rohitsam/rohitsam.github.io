(function () {
  'use strict';

  // Mobile Menu Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // EV Charging Design-to-Certification Matrix
  const stages = {
    codesign: {
      title: 'Hardware / Firmware Co-Design & Bring-Up',
      tag: 'Phase 01 — Bench & Schematic',
      summary:
        'Work directly alongside hardware and mechanical teams during component selection, enclosure thermal/RF trade-offs, and first-article board bring-up before firmware architecture locks.',
      targets: 'ARM Cortex-M/A, STM32, ESP32, BeagleBone, Raspberry Pi',
      interfaces: 'SPI, I2C, UART, CAN, RS485, GPIO',
      output: 'Verified schematic/pinmux baseline & early driver bring-up'
    },
    firmware: {
      title: 'Core Firmware & Fault-Tolerant Architecture',
      tag: 'Phase 02 — System Architecture',
      summary:
        'Architect multi-threaded firmware across Embedded Linux and RTOS with deterministic interrupt handling, memory management, and safe-state recovery across EV charging product lines.',
      targets: 'Embedded Linux, RTOS, Bare-metal C',
      interfaces: 'Multi-threading, ISRs, Watchdogs, Memory Mgmt',
      output: 'Scalable, fault-tolerant platform firmware across hardware SKUs'
    },
    telemetry: {
      title: 'IoT Connectivity, Protocols & FOTA',
      tag: 'Phase 03 — Field Telemetry',
      summary:
        'Build and validate reliable device-to-cloud telemetry and remote Over-The-Air update pipelines so deployed chargers and industrial IoT nodes remain serviceable at scale.',
      targets: 'FOTA pipelines, Node-RED, LoRaWAN servers',
      interfaces: 'MQTT / EMQX, LoRaWAN, Wi-Fi, Bluetooth, GSM',
      output: 'End-to-end data integrity, concurrency & safe fleet updates'
    },
    qc: {
      title: 'Automated QC & Production Validation',
      tag: 'Phase 04 — Manufacturing Line',
      summary:
        'Replace manual bench checks with automated Quality Control (QC) and production test frameworks that catch hardware defects and firmware regressions before units leave the floor.',
      targets: 'Python test harnesses, Shell, Node-RED',
      interfaces: 'CANalyzer, automated bench fixtures, serial logs',
      output: 'Faster release cycles & lower manual QA overhead'
    },
    cert: {
      title: 'Standards Compliance & Field Triage',
      tag: 'Phase 05 — Certification & Scale',
      summary:
        'De-risk firmware releases against evolving EV charging standards and act as primary escalation owner for complex hardware-firmware field issues from root-cause analysis to closure.',
      targets: 'EVSE product lines, field telemetry & diagnostics',
      interfaces: 'CANalyzer traces, compliance checks, RCA',
      output: 'Certified, field-hardened charging hardware'
    }
  };

  const lcTabs = document.querySelectorAll('.lc-tab');
  const lcTitle = document.getElementById('lc-title');
  const lcTag = document.getElementById('lc-tag');
  const lcSummary = document.getElementById('lc-summary');
  const lcTargets = document.getElementById('lc-targets');
  const lcInterfaces = document.getElementById('lc-interfaces');
  const lcOutput = document.getElementById('lc-output');

  function selectStage(key) {
    const data = stages[key];
    if (!data || !lcTitle) return;

    lcTitle.textContent = data.title;
    lcTag.textContent = data.tag;
    lcSummary.textContent = data.summary;
    lcTargets.textContent = data.targets;
    lcInterfaces.textContent = data.interfaces;
    lcOutput.textContent = data.output;

    lcTabs.forEach((btn) => {
      const active = btn.dataset.stage === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  lcTabs.forEach((btn) => {
    btn.addEventListener('click', () => selectStage(btn.dataset.stage));
  });

  selectStage('codesign');

  // Project Category Filtering
  const filterBtns = document.querySelectorAll('.proj-filter');
  const projRows = document.querySelectorAll('.proj-row');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projRows.forEach((row) => {
        const cats = (row.dataset.category || '').split(' ');
        row.classList.toggle('hidden', filter !== 'all' && !cats.includes(filter));
      });
    });
  });

  // Copy Email
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'rohit7svp@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  }

  // Ragno Story: Sideways Scroll + < / > Button & Key Navigation
  const ragnoShell = document.getElementById('ragno-shell');
  const ragnoTrack = document.getElementById('ragno-track');
  const ragnoCards = ragnoTrack ? Array.from(ragnoTrack.querySelectorAll('.ragno-card')) : [];
  const ragnoPrev = document.getElementById('ragno-prev');
  const ragnoNext = document.getElementById('ragno-next');
  const ragnoCounter = document.getElementById('ragno-counter');
  const ragnoJumps = Array.from(document.querySelectorAll('.ragno-jump'));

  if (ragnoShell && ragnoTrack && ragnoCards.length) {
    let currentStep = 0;

    function updateRagnoUI(idx) {
      currentStep = Math.max(0, Math.min(ragnoCards.length - 1, idx));
      const activeCard = ragnoCards[currentStep];
      if (ragnoCounter && activeCard) {
        ragnoCounter.textContent =
          activeCard.dataset.label ||
          `${String(currentStep + 1).padStart(2, '0')} / ${String(ragnoCards.length).padStart(2, '0')}`;
      }
      ragnoCards.forEach((card, i) => card.classList.toggle('is-active', i === currentStep));
      ragnoJumps.forEach((btn, i) => btn.classList.toggle('active', i === currentStep));
      if (ragnoPrev) ragnoPrev.disabled = currentStep === 0;
      if (ragnoNext) ragnoNext.disabled = currentStep === ragnoCards.length - 1;
    }

    function goToStep(idx) {
      const targetIdx = Math.max(0, Math.min(ragnoCards.length - 1, idx));
      const card = ragnoCards[targetIdx];
      if (!card) return;

      const paddingLeft = parseFloat(getComputedStyle(ragnoTrack).paddingLeft) || 0;
      ragnoTrack.scrollTo({
        left: Math.max(0, card.offsetLeft - paddingLeft),
        behavior: 'smooth'
      });
      updateRagnoUI(targetIdx);
    }

    if (ragnoPrev) {
      ragnoPrev.addEventListener('click', () => goToStep(currentStep - 1));
    }
    if (ragnoNext) {
      ragnoNext.addEventListener('click', () => goToStep(currentStep + 1));
    }

    ragnoJumps.forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = Number(btn.dataset.step);
        if (!Number.isNaN(step)) goToStep(step);
      });
    });

    // Sync active indicator when user scrolls sideways manually
    let scrollTick = null;
    ragnoTrack.addEventListener('scroll', () => {
      if (scrollTick) return;
      scrollTick = requestAnimationFrame(() => {
        scrollTick = null;
        const paddingLeft = parseFloat(getComputedStyle(ragnoTrack).paddingLeft) || 0;
        const scrollLeft = ragnoTrack.scrollLeft + paddingLeft + 24;
        let closest = 0;
        let minDist = Infinity;

        ragnoCards.forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft - scrollLeft);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        updateRagnoUI(closest);
      });
    });

    // Support '>' / ArrowRight and '<' / ArrowLeft keys when focused or section is in view
    function isRagnoInView() {
      const rect = ragnoShell.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    }

    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) {
        return;
      }
      const focusedInside = ragnoShell.contains(document.activeElement);
      if (!focusedInside && !isRagnoInView()) return;

      if (e.key === '>' || e.key === 'ArrowRight') {
        e.preventDefault();
        goToStep(currentStep + 1);
      } else if (e.key === '<' || e.key === 'ArrowLeft') {
        e.preventDefault();
        goToStep(currentStep - 1);
      }
    });

    updateRagnoUI(0);
  }
})();
