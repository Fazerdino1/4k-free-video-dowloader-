(() => {
  "use strict";

  const RELEASE_BASE = "https://github.com/Fazerdino1/4k-free-video-dowloader-/releases/download/v0.5.1";

  const OS_TARGETS = {
    android: {
      label: "Télécharger l'APK Android (arm64)",
      meta: "Android 7.0+ (arm64-v8a) • APK 198 Mo (youtubedl-android 0.18.1 + FFmpeg embarqués)",
      url: `${RELEASE_BASE}/4k-free-video-dowloader_0.5.1_android_arm64.apk`,
    },
    windows: {
      label: "Télécharger pour Windows x64 (.zip)",
      meta: "Windows 10/11 x64 • Archive portable 9,1 Mo (4k free video dowloader.exe + WebView2Loader.dll + CLI)",
      url: `${RELEASE_BASE}/4k.free.video.dowloader_0.5.1_windows_x64.zip`,
    },
    ubuntu: {
      label: "Télécharger pour Ubuntu / Debian (.deb)",
      meta: "Paquet natif .deb x86_64 (4,6 Mo) • Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin, Kali",
      url: `${RELEASE_BASE}/4k.free.video.dowloader_0.5.1_amd64.deb`,
    },
    fedora: {
      label: "Télécharger pour Fedora / RHEL (.rpm)",
      meta: "Paquet natif .rpm x86_64 (4,6 Mo) • Fedora, Nobara, RHEL, AlmaLinux, Rocky, openSUSE",
      url: `${RELEASE_BASE}/4k.free.video.dowloader-0.5.1-1.x86_64.rpm`,
    },
    linux: {
      label: "Télécharger pour Linux (AppImage)",
      meta: "AppImage universel x86_64 (102 Mo) • Fonctionne sur Arch, CachyOS, Manjaro, SteamOS, Bazzite",
      url: `${RELEASE_BASE}/4k.free.video.dowloader_0.5.1_amd64.AppImage`,
    },
  };

  function detectTargetOS() {
    const platform = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
    const ua = navigator.userAgent.toLowerCase();
    if (platform.includes("android") || ua.includes("android")) return "android";
    if (platform.includes("win") || ua.includes("windows")) return "windows";
    if (ua.includes("ubuntu") || ua.includes("debian") || ua.includes("mint")) return "ubuntu";
    if (ua.includes("fedora") || ua.includes("red hat") || ua.includes("centos") || ua.includes("suse")) return "fedora";
    if (platform.includes("linux") || ua.includes("linux")) return "linux";
    return "windows";
  }

  function initDownloadDetector() {
    const heroBtn = document.getElementById("hero-download-btn");
    const heroBtnLabel = document.getElementById("hero-download-label");
    const heroMeta = document.getElementById("hero-download-meta");
    if (!heroBtn || !heroBtnLabel || !heroMeta) return;

    const targetKey = detectTargetOS();
    const info = OS_TARGETS[targetKey] || OS_TARGETS.windows;
    heroBtn.href = info.url;
    heroBtnLabel.textContent = info.label;
    heroMeta.textContent = info.meta;
  }

  function initResponsiveNavbar() {
    const header = document.querySelector(".site-header");
    const inner = header?.querySelector(".header-inner");
    const menu = document.getElementById("site-menu");
    const menuBtn = header?.querySelector(".menu-button");
    if (!header || !inner || !menu) return;

    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
    }

    let lastWidth = header.clientWidth;

    const updateLayout = () => {
      const wasOpen = menu.matches(":popover-open, .\\:popover-open");
      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");
      const fits = inner.scrollWidth <= inner.clientWidth;
      header.classList.toggle("is-wide", fits);

      if (!fits) {
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch (_) {
            // Ignored
          }
        }
      } else if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
      }

      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    };

    updateLayout();

    const ro = new ResizeObserver(() => {
      const currentWidth = header.clientWidth;
      if (header.classList.contains("is-wide") || currentWidth > lastWidth) {
        updateLayout();
      }
      lastWidth = currentWidth;
    });
    ro.observe(header);
    ro.observe(menu);

    menu.addEventListener("toggle", (event) => {
      if (menuBtn && !header.classList.contains("is-wide")) {
        menuBtn.setAttribute("aria-expanded", String(event.newState === "open"));
      }
    });

    menu.addEventListener("click", (event) => {
      if (!header.classList.contains("is-wide") && event.target.closest("a")) {
        if (typeof menu.hidePopover === "function") {
          try {
            menu.hidePopover();
          } catch (_) {
            // Ignored
          }
        }
      }
    });
  }

  function initShowcaseTabs() {
    const tablist = document.querySelector(".showcase-tablist");
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

    const selectTab = (nextTab, focusTab = false) => {
      for (const tab of tabs) {
        const isSelected = tab === nextTab;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
      }

      for (const panel of panels) {
        const matches = panel.getAttribute("aria-labelledby") === nextTab.id;
        if (matches) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "until-found");
        }
      }

      if (focusTab) nextTab.focus();
      nextTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    };

    tablist.addEventListener("click", (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) selectTab(tab, false);
    });

    tablist.addEventListener("keydown", (event) => {
      const current = event.target.closest('[role="tab"]');
      if (!current) return;

      const idx = tabs.indexOf(current);
      let nextIdx = -1;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== -1) {
        event.preventDefault();
        selectTab(tabs[nextIdx], true);
      }
    });

    document.addEventListener("beforematch", (event) => {
      const panel = event.target.closest('[role="tabpanel"]');
      if (!panel) return;
      const ownerId = panel.getAttribute("aria-labelledby");
      const ownerTab = tabs.find((t) => t.id === ownerId);
      if (ownerTab) selectTab(ownerTab, false);
    });
  }

  function initCliExplorer() {
    const buttons = Array.from(document.querySelectorAll(".preset-btn"));
    const codeEl = document.getElementById("cli-command-code");
    const copyBtn = document.getElementById("cli-copy-btn");
    if (!buttons.length || !codeEl || !copyBtn) return;

    for (const btn of buttons) {
      btn.addEventListener("click", () => {
        for (const b of buttons) b.setAttribute("aria-pressed", String(b === btn));
        codeEl.textContent = btn.dataset.cmd || "";
        copyBtn.textContent = "Copier";
      });
    }

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeEl.textContent || "");
        copyBtn.textContent = "Copié";
        setTimeout(() => {
          copyBtn.textContent = "Copier";
        }, 1600);
      } catch (_) {
        copyBtn.textContent = "Sélectionnez et Ctrl+C";
      }
    });
  }

  function initSpotlightCards() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const cards = document.querySelectorAll(".hero-visual-card, .cap-card, .os-card, .pipeline-step");
    for (const card of cards) {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      }, { passive: true });
    }
  }

  function initScrollRevealFallback() {
    if (CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const targets = document.querySelectorAll(".reveal-card");
    if (!targets.length) return;
    for (const el of targets) el.classList.add("reveal-fallback");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    for (const el of targets) observer.observe(el);
  }

  initDownloadDetector();
  initResponsiveNavbar();
  initShowcaseTabs();
  initCliExplorer();
  initSpotlightCards();
  initScrollRevealFallback();
})();
