/**
 * ============================================================================
 * ARTIST TEMPLATE CONFIG
 * Swap these values for any new artist client in minutes.
 * ============================================================================
 */
const ARTIST_CONFIG = {
  sections: {
    showSocials: true, // Set to false to hide Socials
    showTourDates: true, // Set to false for artists without tour dates yet
  },

  name: "Brent Faiyaz",
  origin: "Columbia, MD",
  releaseTag: "Icon · Feb 13, 2026",
  releaseSubtitle: "Icon · 10-Track LP & 2026 Arena Run",
  bio: "Independent R&B vocalist and producer Christopher Wood, known professionally as Brent Faiyaz, pairs unvarnished late-night songwriting with stark analog production. Executive produced by Raphael Saadiq, his third studio album Icon (released February 13, 2026 via ISO Supremacy / UnitedMasters) features the #1 Adult R&B single \"Have To\" and anchors a three-city US arena run.",
  footerCopy: "© 2026 Brent Faiyaz · Lost Kids / ISO Supremacy",
  agencyCredit: {
    label: "Site by JAROCK DIGITAL",
    url: "mailto:jarockdigital@gmail.com",
  },

  colorTheme: {
    bg: "#0F0C0A",
    surface: "#171310",
    ink: "#F2ECE1",
    muted: "#9E9386",
    accent: "#C4833F",
    accentInk: "#0F0C0A",
    border: "#2A221B",
  },

  coverArt: {
    src: "icon.jpg",
    alt: "Brent Faiyaz — Icon album cover art",
    title: "Icon",
  },

  audioPreview: {
    trackTitle: "Have To (Snippet)",
    albumTitle: "Icon · 2026",
    src: "songpre.mp3",
    // Slices only this window of the MP3 so the waveform bars represent the snippet itself
    previewStartSeconds: 0,
    previewLimitSeconds: 20,
  },

  tourDates: [
    {
      date: "Nov 30",
      year: "2026",
      city: "Chicago, IL",
      venue: "United Center",
      time: "8:00 PM CST",
      status: "On Sale",
      notes: "I Spent The Night With Brent Faiyaz Arena Run · Doors 6:30 PM",
      ticketUrl: "https://www.ticketmaster.com/brent-faiyaz-tickets/artist/2429666",
    },
    {
      date: "Dec 3",
      year: "2026",
      city: "Brooklyn, NY",
      venue: "Barclays Center",
      time: "8:00 PM EST",
      status: "On Sale",
      notes: "I Spent The Night With Brent Faiyaz Arena Run · Doors 6:30 PM",
      ticketUrl: "https://www.ticketmaster.com/brent-faiyaz-tickets/artist/2429666",
    },
    {
      date: "Dec 11",
      year: "2026",
      city: "Los Angeles, CA",
      venue: "Crypto.com Arena",
      time: "8:00 PM PST",
      status: "On Sale",
      notes: "Final 2026 Arena Stop · Doors 6:30 PM",
      ticketUrl: "https://www.ticketmaster.com/brent-faiyaz-tickets/artist/2429666",
    },
  ],

  upcomingDrop: {
    sectionTitle: "Upcoming Drop",
    navLabel: "Drop",
    title: "Next Single & Merch Capsule",
    date: "Coming Soon",
    notes: "Follow on Spotify or Apple Music to catch the next release first.",
    ctaLabel: "Pre-Save / Follow",
    ctaUrl: "", // Falls back to Spotify link if left blank
  },

  links: {
    spotify: "https://open.spotify.com/artist/3tlXnStJ1fFhdScmQeLpuG",
    appleMusic: "https://music.apple.com/artist/brent-faiyaz/960127446",
    youtubeMusic: "", // Optional third music platform
    officialSite: "https://brentfaiyaz.com",
    bookingEmail: "booking@isosupremacy.com",
    bookingDescription:
      "For live performance routing, festival holds, and press inquiries, reach management directly.",
    socials: [
      { platform: "Instagram", icon: "instagram", handle: "@brentfaiyaz", url: "https://instagram.com/brentfaiyaz" },
      { platform: "TikTok", icon: "tiktok", handle: "@brentfaiyaz", url: "https://www.tiktok.com/@brentfaiyaz" },
      { platform: "YouTube", icon: "youtube", handle: "@thebrentfaiyaz", url: "https://www.youtube.com/@thebrentfaiyaz" },
      { platform: "ISO Supremacy", icon: "globe", handle: "isosupremacy.com", url: "https://isosupremacy.com" },
    ],
  },
};

/* ============================================================================
 * APPLICATION LOGIC
 * ============================================================================ */

function applyTheme(theme) {
  if (!theme) return;
  const root = document.documentElement.style;
  const map = {
    bg: "--bg",
    surface: "--surface",
    ink: "--ink",
    muted: "--muted",
    accent: "--accent",
    accentInk: "--accent-ink",
    border: "--border",
  };
  Object.entries(map).forEach(([key, cssVar]) => {
    if (theme[key]) root.setProperty(cssVar, theme[key]);
  });
}

function renderProceduralCover(canvas, config) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const { bg, ink, accent, muted, border } = config.colorTheme;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.fillStyle = accent;
  ctx.fillRect(110, 140, w - 220, h - 320);

  ctx.fillStyle = bg;
  ctx.fillRect(170, 200, w - 340, h - 440);

  ctx.beginPath();
  ctx.arc(w / 2, h / 2 - 20, 155, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2 - 20, 42, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.textAlign = "right";
  ctx.fillStyle = muted;
  ctx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(config.origin, w - 64, 84);

  ctx.textAlign = "left";
  ctx.fillStyle = ink;
  ctx.font = '800 72px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(config.coverArt.title || config.name, 64, h - 104);

  ctx.font = '500 34px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = muted;
  ctx.fillText(config.name, 64, h - 60);
}

function hydrateContent(config) {
  document.title = `${config.name} — ${config.coverArt.title || "Artist Promo"}`;

  document.getElementById("header-artist-name").textContent = config.name;
  document.getElementById("artist-name").textContent = config.name;
  document.getElementById("hero-location").textContent = config.origin;
  document.getElementById("hero-release-tag").textContent = config.releaseTag;
  document.getElementById("release-subtitle").textContent = config.releaseSubtitle;
  document.getElementById("artist-bio").textContent = config.bio;
  document.getElementById("track-title").textContent = config.audioPreview.trackTitle;
  document.getElementById("track-album").textContent = config.audioPreview.albumTitle;

  // Platform SVG & Lucide Icons
  function getPlatformIcon(key, sizeClass = "icon-sm") {
    const k = (key || "").toLowerCase();
    const icons = {
      spotify: `<svg class="${sizeClass}" viewBox="0 0 24 24" aria-hidden="true"><mask id="spotify-cut"><rect width="24" height="24" fill="white"/><path d="M6.5 9.3c3.5-1.4 7.5-1.4 11 0" fill="none" stroke="black" stroke-width="1.9" stroke-linecap="round"/><path d="M7.6 12.5c2.8-1.1 6-1.1 8.8 0" fill="none" stroke="black" stroke-width="1.9" stroke-linecap="round"/><path d="M8.8 15.6c2-.8 4.4-.8 6.4 0" fill="none" stroke="black" stroke-width="1.9" stroke-linecap="round"/></mask><circle cx="12" cy="12" r="10.5" fill="currentColor" mask="url(#spotify-cut)"/></svg>`,
      apple: `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`,
      instagram: `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
      tiktok: `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>`,
      youtube: `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>`,
      globe: `<i data-lucide="globe" class="${sizeClass}" aria-hidden="true"></i>`,
    };
    return icons[k] || icons.globe;
  }

  // Primary Music Platform Rows
  const streamingGrid = document.getElementById("streaming-grid");
  streamingGrid.innerHTML = "";
  const platforms = [
    { label: "Stream on Spotify", sub: "Full track", icon: "spotify", url: config.links.spotify, primary: true },
    { label: "Apple Music", sub: "Full track", icon: "apple", url: config.links.appleMusic, primary: false },
  ];
  if (config.links.youtubeMusic) {
    platforms.push({ label: "Listen More", sub: "Stream", icon: "youtube", url: config.links.youtubeMusic, primary: false });
  }
  platforms.forEach((p) => {
    if (!p.url) return;
    const a = document.createElement("a");
    a.className = p.primary ? "stream-row stream-row-primary" : "stream-row";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `
      <span class="stream-row-left">${getPlatformIcon(p.icon, "icon-sm")}<span>${p.label}</span></span>
      <span class="stream-row-sub">${p.sub}</span>
    `;
    streamingGrid.appendChild(a);
  });

  // Socials Section (toggleable)
  const socialsSection = document.getElementById("socials");
  const navSocialsLink = document.getElementById("nav-socials-link");
  const showSocials = Boolean(config.sections.showSocials && config.links.socials?.length);
  socialsSection.hidden = !showSocials;
  navSocialsLink.hidden = !showSocials;

  const socialsGrid = document.getElementById("socials-grid");
  socialsGrid.innerHTML = "";
  if (showSocials) {
    config.links.socials.forEach((item) => {
      const a = document.createElement("a");
      a.className = "social-item";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `
        <span class="social-item-left">
          <span class="social-platform">${item.platform}</span>
          <span class="social-handle">${item.handle}</span>
        </span>
        ${getPlatformIcon(item.icon || item.platform, "icon-sm")}
      `;
      socialsGrid.appendChild(a);
    });
  }

  // Booking & Footer
  const siteBtn = document.getElementById("official-site-link");
  if (config.links.officialSite) {
    siteBtn.href = config.links.officialSite;
    siteBtn.hidden = false;
  } else {
    siteBtn.hidden = true;
  }
  const emailEl = document.getElementById("booking-email-link");
  emailEl.textContent = config.links.bookingEmail;
  emailEl.href = `mailto:${config.links.bookingEmail}`;
  document.getElementById("booking-description").textContent = config.links.bookingDescription;

  document.getElementById("footer-copy").textContent = config.footerCopy;
  const footerLinks = document.getElementById("footer-links");
  footerLinks.innerHTML = "";
  (config.links.socials || []).forEach((item) => {
    const a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = item.platform;
    footerLinks.appendChild(a);
  });

  const creditEl = document.getElementById("agency-credit-link");
  if (creditEl && config.agencyCredit?.url) {
    creditEl.textContent = config.agencyCredit.label || "Site by JAROCK DIGITAL";
    creditEl.href = config.agencyCredit.url;
    creditEl.hidden = false;
  } else if (creditEl) {
    creditEl.hidden = true;
  }

  // Cover Art & Ambient Backdrop
  const img = document.getElementById("cover-art-img");
  const backdropImg = document.getElementById("hero-backdrop-img");
  const canvas = document.getElementById("cover-art-canvas");
  if (config.coverArt.src) {
    img.src = config.coverArt.src;
    img.alt = config.coverArt.alt;
    backdropImg.src = config.coverArt.src;
    img.hidden = false;
    backdropImg.hidden = false;
    canvas.hidden = true;
    img.onerror = () => {
      img.hidden = true;
      backdropImg.hidden = true;
      canvas.hidden = false;
      renderProceduralCover(canvas, config);
    };
  } else {
    img.hidden = true;
    backdropImg.hidden = true;
    canvas.hidden = false;
    renderProceduralCover(canvas, config);
  }
}

function renderTourDates(config) {
  const tourSection = document.getElementById("tour");
  const navTourLink = document.getElementById("nav-tour-link");
  const tourHeading = document.getElementById("tour-heading");
  const listEl = document.getElementById("tour-list");
  const upcomingDropEl = document.getElementById("upcoming-drop");
  const expandAllBtn = document.getElementById("expand-all-btn");

  const showTour = Boolean(config.sections.showTourDates && config.tourDates?.length);
  const hasUpcomingDrop = Boolean(config.upcomingDrop && config.upcomingDrop.title);

  if (!showTour && !hasUpcomingDrop) {
    tourSection.hidden = true;
    navTourLink.hidden = true;
    return;
  }

  tourSection.hidden = false;
  navTourLink.hidden = false;

  if (!showTour && hasUpcomingDrop) {
    const drop = config.upcomingDrop;
    tourHeading.textContent = drop.sectionTitle || "Upcoming Drop";
    navTourLink.textContent = drop.navLabel || "Drop";
    expandAllBtn.hidden = true;
    listEl.hidden = true;
    listEl.innerHTML = "";
    upcomingDropEl.hidden = false;
    const dropCtaUrl = drop.ctaUrl || config.links.spotify || config.links.officialSite;
    upcomingDropEl.innerHTML = `
      <div>
        <h3 class="upcoming-drop-title">${drop.title}</h3>
        ${drop.date ? `<div class="upcoming-drop-meta">${drop.date}</div>` : ""}
        ${drop.notes ? `<p class="upcoming-drop-notes">${drop.notes}</p>` : ""}
      </div>
      ${
        dropCtaUrl
          ? `<a class="tour-ticket-link" href="${dropCtaUrl}" target="_blank" rel="noopener noreferrer">
              <span>${drop.ctaLabel || "Pre-Save"}</span>
              <i data-lucide="arrow-up-right" class="icon-xs" aria-hidden="true"></i>
            </a>`
          : ""
      }
    `;
    return;
  }

  tourHeading.textContent = "Tour Dates";
  navTourLink.textContent = "Tour";
  expandAllBtn.hidden = false;
  listEl.hidden = false;
  upcomingDropEl.hidden = true;
  upcomingDropEl.innerHTML = "";
  listEl.innerHTML = "";

  const panels = [];

  config.tourDates.forEach((stop, index) => {
    const item = document.createElement("div");
    item.className = "tour-item";
    item.setAttribute("role", "listitem");

    const panelId = `tour-panel-${index}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tour-trigger";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", panelId);

    btn.innerHTML = `
      <span class="tour-date-col">
        <span class="tour-date">${stop.date}</span>
        <span class="tour-year">${stop.year}</span>
      </span>
      <span class="tour-place-col">
        <span class="tour-city">${stop.city}</span>
        <span class="tour-venue">${stop.venue}</span>
      </span>
      <span class="tour-toggle-indicator" aria-hidden="true">+</span>
    `;

    const panel = document.createElement("div");
    panel.className = "tour-panel";
    panel.id = panelId;
    panel.hidden = true;

    panel.innerHTML = `
      <div class="tour-panel-meta">
        <span><strong>Showtime</strong> ${stop.time}</span>
        <span><strong>Status</strong> ${stop.status}</span>
        <span>${stop.notes}</span>
      </div>
      <a class="tour-ticket-link" href="${stop.ticketUrl}" target="_blank" rel="noopener noreferrer">
        <span>Get Tickets</span>
        <i data-lucide="ticket" class="icon-xs" aria-hidden="true"></i>
      </a>
    `;

    const ticketLink = panel.querySelector(".tour-ticket-link");
    if (ticketLink) {
      ticketLink.addEventListener("click", (e) => e.stopPropagation());
    }

    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
      btn.querySelector(".tour-toggle-indicator").textContent = isExpanded ? "+" : "−";
      syncExpandAllLabel();
    });

    panels.push({ btn, panel });
    item.appendChild(btn);
    item.appendChild(panel);
    listEl.appendChild(item);
  });

  function syncExpandAllLabel() {
    const allOpen = panels.every(({ btn }) => btn.getAttribute("aria-expanded") === "true");
    expandAllBtn.setAttribute("aria-expanded", String(allOpen));
    expandAllBtn.textContent = allOpen ? "Collapse all" : "Expand all";
  }

  expandAllBtn.onclick = () => {
    const shouldExpand = expandAllBtn.getAttribute("aria-expanded") !== "true";
    panels.forEach(({ btn, panel }) => {
      btn.setAttribute("aria-expanded", String(shouldExpand));
      panel.hidden = !shouldExpand;
      btn.querySelector(".tour-toggle-indicator").textContent = shouldExpand ? "−" : "+";
    });
    syncExpandAllLabel();
  };
}

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function encodeWavBlobFromAudioBuffer(audioBuffer, startSec, durationSec) {
  const sampleRate = audioBuffer.sampleRate;
  const startSample = Math.min(
    Math.floor(startSec * sampleRate),
    Math.max(0, audioBuffer.length - 1)
  );
  const lengthSamples = Math.min(
    Math.floor(durationSec * sampleRate),
    audioBuffer.length - startSample
  );
  const numChannels = Math.min(2, audioBuffer.numberOfChannels);
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = lengthSamples * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  const channels = [];
  for (let ch = 0; ch < numChannels; ch += 1) {
    channels.push(audioBuffer.getChannelData(ch));
  }

  let offset = 44;
  const fadeSamples = Math.min(Math.floor(sampleRate * 0.8), Math.floor(lengthSamples * 0.15));

  for (let i = 0; i < lengthSamples; i += 1) {
    let fade = 1;
    if (i > lengthSamples - fadeSamples) {
      fade = (lengthSamples - i) / fadeSamples;
    }
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = Math.max(-1, Math.min(1, channels[ch][startSample + i] * fade));
      view.setInt16(offset, sample * 0x7fff, true);
      offset += 2;
    }
  }

  return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
}

async function resolveSnippetAudioUrl(config) {
  const src = config.audioPreview.src;
  const startSec = Number(config.audioPreview.previewStartSeconds) || 0;
  const limitSec = Number(config.audioPreview.previewLimitSeconds) || 20;

  if (!src) return { url: "", isSliced: false };

  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error("Fetch failed");
    const arrayBuffer = await res.arrayBuffer();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const decoded = await ctx.decodeAudioData(arrayBuffer);
    await ctx.close();
    return {
      url: encodeWavBlobFromAudioBuffer(decoded, startSec, limitSec),
      isSliced: true,
    };
  } catch {
    return { url: src, isSliced: false };
  }
}

async function initWavesurferPlayer(config) {
  const playBtn = document.getElementById("play-toggle-btn");
  const playIconWrap = document.getElementById("play-icon-wrap");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const noteEl = document.getElementById("player-source-note");

  const limit = Number(config.audioPreview.previewLimitSeconds) || 20;
  totalTimeEl.textContent = formatTime(limit);
  playBtn.setAttribute("aria-label", `Play ${limit}s snippet`);
  noteEl.textContent = `${limit}s snippet · Tap bars to scrub.`;

  function updateButtonUI(isPlaying) {
    playBtn.setAttribute("aria-pressed", String(isPlaying));
    playBtn.setAttribute("aria-label", isPlaying ? "Pause snippet" : `Play ${limit}s snippet`);
    playIconWrap.innerHTML = `<i data-lucide="${isPlaying ? "pause" : "play"}" class="icon-sm"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }

  if (typeof window.WaveSurfer === "undefined") return;

  const { url: audioSource, isSliced } = await resolveSnippetAudioUrl(config);
  if (!audioSource) return;

  const fallbackPeaks = Array.from({ length: 72 }, (_, i) => {
    const wave = Math.sin(i * 0.42) * 0.35 + Math.cos(i * 0.19) * 0.25 + 0.42;
    return Number(Math.max(0.14, Math.min(0.95, wave)).toFixed(2));
  });

  const wsOptions = {
    container: "#waveform",
    waveColor: config.colorTheme.muted,
    progressColor: config.colorTheme.accent,
    cursorColor: config.colorTheme.ink,
    cursorWidth: 2,
    barWidth: 2,
    barGap: 2,
    barRadius: 0,
    height: 52,
    normalize: true,
  };

  if (isSliced) {
    wsOptions.url = audioSource;
  } else {
    const mediaEl = document.createElement("audio");
    mediaEl.src = audioSource;
    mediaEl.preload = "metadata";
    wsOptions.media = mediaEl;
    wsOptions.peaks = [fallbackPeaks];
    wsOptions.duration = limit;
  }

  const wavesurfer = window.WaveSurfer.create(wsOptions);

  wavesurfer.on("ready", (duration) => {
    totalTimeEl.textContent = formatTime(isSliced ? duration : Math.min(duration, limit));
  });

  wavesurfer.on("timeupdate", (currentTime) => {
    currentTimeEl.textContent = formatTime(currentTime);
    if (!isSliced && currentTime >= limit) {
      wavesurfer.pause();
      wavesurfer.setTime(0);
      updateButtonUI(false);
      currentTimeEl.textContent = formatTime(0);
      noteEl.textContent = "Snippet complete · Stream the full track on Spotify or Apple Music.";
    }
  });

  wavesurfer.on("interaction", (newTime) => {
    if (!isSliced && newTime >= limit) {
      wavesurfer.setTime(Math.max(0, limit - 2));
    }
  });

  wavesurfer.on("play", () => updateButtonUI(true));
  wavesurfer.on("pause", () => updateButtonUI(false));
  wavesurfer.on("finish", () => {
    updateButtonUI(false);
    currentTimeEl.textContent = formatTime(0);
    noteEl.textContent = "Snippet complete · Stream the full track on Spotify or Apple Music.";
  });

  playBtn.onclick = () => wavesurfer.playPause();
}

function initCopyEmail(config) {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");

  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(config.links.bookingEmail);
      copyLabel.textContent = "Copied";
      setTimeout(() => {
        copyLabel.textContent = "Copy email";
      }, 1800);
    } catch {
      copyLabel.textContent = config.links.bookingEmail;
    }
  };
}

function initShareButton(config) {
  const shareBtn = document.getElementById("share-link-btn");
  const shareLabel = document.getElementById("share-link-label");
  if (!shareBtn || !shareLabel) return;

  shareBtn.onclick = async () => {
    const shareUrl = window.location.href.startsWith("http")
      ? window.location.href
      : config.links.officialSite || config.links.spotify;
    const shareData = {
      title: `${config.name} — ${config.coverArt.title || "Listen"}`,
      text: `Listen to ${config.audioPreview.trackTitle} by ${config.name}`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      shareLabel.textContent = "Copied";
      setTimeout(() => {
        shareLabel.textContent = "Share";
      }, 1800);
    } catch {
      shareLabel.textContent = "Link ready";
      setTimeout(() => {
        shareLabel.textContent = "Share";
      }, 1800);
    }
  };
}

function initMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || typeof window.Lenis === "undefined") return;

  const lenis = new window.Lenis({
    duration: 1.05,
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl && !targetEl.hidden) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -54 });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(ARTIST_CONFIG.colorTheme);
  hydrateContent(ARTIST_CONFIG);
  renderTourDates(ARTIST_CONFIG);
  initWavesurferPlayer(ARTIST_CONFIG);
  initCopyEmail(ARTIST_CONFIG);
  initShareButton(ARTIST_CONFIG);
  if (window.lucide) window.lucide.createIcons();
  initMotion();
});
