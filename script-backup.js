
/* ==========================================
   NEW YEAR 2027 — MAGICAL WINTER
   PREMIUM COMPLETE JAVASCRIPT
========================================== */

"use strict";

// ==========================================
// 1. COMMON HELPERS
// ==========================================

const $ = (id) => document.getElementById(id);

let currentLanguage = "uz";
let generatedGreeting = "";
let studioTheme = "winter";
let selectedWish = 0;

function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function telegramIcon() {
    return `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             width="20" height="20"
             fill="currentColor"
             style="vertical-align:middle;flex-shrink:0">
            <path d="M21.9 4.2 18.7 19c-.24 1.05-.87 1.31-1.76.82l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.02-8.15c.39-.35-.09-.55-.61-.2L6.35 12.8l-4.8-1.5c-1.04-.32-1.06-1.04.22-1.55L20.55 2.9c.86-.31 1.61.21 1.35 1.3Z"/>
        </svg>
    `;
}

// ==========================================
// 2. COUNTDOWN
// ==========================================

const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {
    const distance = targetDate - Date.now();

    if (distance <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => setText(id, "00"));

        setText(
            "countdownTitle",
            currentLanguage === "uz"
                ? "YANGI YIL MUBORAK!"
                : "HAPPY NEW YEAR!"
        );
        return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    setText("days", String(days).padStart(2, "0"));
    setText("hours", String(hours).padStart(2, "0"));
    setText("minutes", String(minutes).padStart(2, "0"));
    setText("seconds", String(seconds).padStart(2, "0"));
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 3. LANGUAGE SYSTEM
// ==========================================

const translations = {
    uz: {
        welcome: "Xush kelibsiz!",
        title: "Sehrli qish olamiga",
        description: "Yangi yil mo‘jizalariga oz qoldi. Eng go‘zal lahzalarni birga kutib olaylik!",
        countdown: "YANGI YILGACHA QOLDI",
        days: "KUN",
        hours: "SOAT",
        minutes: "DAQIQA",
        seconds: "SONIYA",
        celebrate: "Bayramni boshlash",
        greeting: "Tabrik yaratish",
        footer: "Sehrli Yangi yil — 2027",
        modalTitle: "Shaxsiy tabrik yarat",
        namePlaceholder: "Ismni kiriting",
        create: "Tabrik yaratish",
        close: "Yopish",
        copy: "Nusxalash",
        copied: "Nusxalandi!",
        share: "Telegram orqali ulashish",
        musicTitle: "Sehrli qish",
        musicSubtitle: "Yangi yil musiqasi",
        play: "▶ Ijro etish",
        pause: "Ⅱ Pauza",
        ready: "Musiqa ijroga tayyor",
        playing: "♫ Musiqa yangramoqda",
        paused: "Musiqa to‘xtatildi",
        loading: "Musiqa yuklanmoqda...",
        unavailable: "Musiqani yuklab bo‘lmadi",
        effects: "Ovoz effektlari",
        effectsOn: "Effektlar yoqilgan",
        effectsOff: "Effektlar o‘chirilgan",
        volume: "Musiqa ovozi",
        effectVolume: "Effekt ovozi"
    },

    en: {
        welcome: "WELCOME!",
        title: "To the magical winter world",
        description: "The magic of New Year is almost here. Let's welcome the most beautiful moments together!",
        countdown: "TIME UNTIL NEW YEAR",
        days: "DAYS",
        hours: "HOURS",
        minutes: "MINUTES",
        seconds: "SECONDS",
        celebrate: "Celebrate",
        greeting: "Create a greeting",
        footer: "Magical New Year — 2027",
        modalTitle: "Create a personal greeting",
        namePlaceholder: "Enter a name",
        create: "Create greeting",
        close: "Close",
        copy: "Copy",
        copied: "Copied!",
        share: "Share on Telegram",
        musicTitle: "Magical Winter",
        musicSubtitle: "New Year Music",
        play: "▶ Play",
        pause: "Ⅱ Pause",
        ready: "Ready to play",
        playing: "♫ Now playing",
        paused: "Music paused",
        loading: "Loading music...",
        unavailable: "Music unavailable",
        effects: "Sound effects",
        effectsOn: "Effects enabled",
        effectsOff: "Effects disabled",
        volume: "Music volume",
        effectVolume: "Effects volume"
    }
};

function applyLanguage() {
    const t = translations[currentLanguage];

    setText("welcomeLabel", t.welcome);
    setText("titleSmall", t.title);
    setText("heroDescription", t.description);
    setText("countdownTitle", t.countdown);

    setText("daysLabel", t.days);
    setText("hoursLabel", t.hours);
    setText("minutesLabel", t.minutes);
    setText("secondsLabel", t.seconds);

    setText("celebrateBtn", t.celebrate);
    setText("greetingBtn", t.greeting);
    setText("footerText", t.footer);

    setText("modalTitle", t.modalTitle);
    setText("createGreeting", t.create);
    setText("closeModal", t.close);

    if ($("recipientName")) {
        $("recipientName").placeholder = t.namePlaceholder;
    }

    if ($("languageBtn")) {
        $("languageBtn").textContent =
            currentLanguage === "uz" ? "EN" : "UZ";
    }

    document.documentElement.lang = currentLanguage;

    updateMusicLanguage();
    updateEffectsLanguage();
    updateGreetingActionsLanguage();
    updateStudioLanguage();
    updateStudioPreview();

    if (targetDate <= Date.now()) {
        setText(
            "countdownTitle",
            currentLanguage === "uz"
                ? "YANGI YIL MUBORAK!"
                : "HAPPY NEW YEAR!"
        );
    }
}

if ($("languageBtn")) {
    $("languageBtn").addEventListener("click", () => {
        currentLanguage = currentLanguage === "uz" ? "en" : "uz";
        applyLanguage();
        playEffect("click");
    });
}

// ==========================================
// 4. SNOW ANIMATION
// ==========================================

const snowContainer = $("snow");

if (snowContainer) {
    snowContainer.innerHTML = "";

    for (let i = 0; i < 65; i++) {
        const flake = document.createElement("span");

        flake.className = "snowflake";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "%";
        flake.style.animationDuration = (5 + Math.random() * 10) + "s";
        flake.style.animationDelay = (Math.random() * 10) + "s";
        flake.style.fontSize = (8 + Math.random() * 15) + "px";
        flake.style.opacity = 0.3 + Math.random() * 0.7;

        snowContainer.appendChild(flake);
    }
}

// ==========================================
// 5. PREMIUM SOUND ENGINE
// ==========================================

let audioContext = null;
let effectsEnabled = true;
let effectsVolume = 0.35;

function getAudioContext() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return null;

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {});
    }

    return audioContext;
}

function playTone(
    frequency,
    start,
    duration,
    type = "sine",
    volume = 0.12
) {
    const audio = getAudioContext();

    if (!audio || !effectsEnabled || effectsVolume <= 0) return;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume * effectsVolume),
        start + 0.025
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
}

function playNoise(duration = 0.5, volume = 0.2) {
    const audio = getAudioContext();

    if (!audio || !effectsEnabled || effectsVolume <= 0) return;

    const bufferSize = Math.floor(audio.sampleRate * duration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();

    source.buffer = buffer;
    filter.type = "lowpass";
    filter.frequency.value = 1800;

    gain.gain.setValueAtTime(volume * effectsVolume, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + duration
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);

    source.start();
}

function playEffect(type = "click") {
    if (!effectsEnabled || effectsVolume <= 0) return;

    const audio = getAudioContext();
    if (!audio) return;

    const now = audio.currentTime;

    const sounds = {
        click: [[620, 0, 0.09, "sine", 0.10]],

        celebrate: [
            [523, 0, 0.20, "sine", 0.15],
            [659, 0.10, 0.22, "sine", 0.15],
            [784, 0.20, 0.25, "sine", 0.15],
            [1046, 0.32, 0.40, "sine", 0.18]
        ],

        gift: [
            [659, 0, 0.18, "sine", 0.14],
            [784, 0.12, 0.20, "sine", 0.15],
            [988, 0.24, 0.25, "sine", 0.16],
            [1318, 0.38, 0.45, "sine", 0.18]
        ],

        sparkle: [
            [1174, 0, 0.12, "sine", 0.08],
            [1568, 0.09, 0.18, "sine", 0.08]
        ]
    };

    const sequence = sounds[type] || sounds.click;

    sequence.forEach(([frequency, delay, duration, wave, volume]) => {
        playTone(frequency, now + delay, duration, wave, volume);
    });

    if (type === "celebrate") {
        playNoise(0.55, 0.18);
    }
}

function updateEffectsLanguage() {
    const t = translations[currentLanguage];

    if ($("effectsToggle")) {
        $("effectsToggle").textContent = effectsEnabled
            ? t.effectsOn
            : t.effectsOff;
    }
}

function updateGreetingActionsLanguage() {
    const t = translations[currentLanguage];

    if ($("copyGreeting")) {
        $("copyGreeting").textContent = "📋 " + t.copy;
    }

    if ($("shareGreeting")) {
        $("shareGreeting").innerHTML = telegramIcon() + " " + t.share;
    }
}

// ==========================================
// 6. FIREWORKS SYSTEM
// ==========================================

const fireworkCanvas = document.createElement("canvas");
fireworkCanvas.id = "fireworksCanvas";

Object.assign(fireworkCanvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "60"
});

document.body.appendChild(fireworkCanvas);

const ctx = fireworkCanvas.getContext("2d");
let particles = [];

function resizeFireworks() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    fireworkCanvas.width = innerWidth * ratio;
    fireworkCanvas.height = innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeFireworks();
window.addEventListener("resize", resizeFireworks);

function createFirework(x, y) {
    const colors = [
        "#8bdcff", "#ffffff", "#b9a0ff",
        "#ffdc85", "#ff8fc7", "#9dffce"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 85; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 5;

        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: 1 + Math.random() * 2.5,
            color
        });
    }

    playNoise(0.35, 0.16);
}

function animateFireworks() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.alpha > 0);

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

function launchFireworks(amount = 5) {
    playEffect("celebrate");

    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            createFirework(
                innerWidth * (0.15 + Math.random() * 0.7),
                innerHeight * (0.15 + Math.random() * 0.45)
            );
        }, i * 350);
    }
}

if ($("celebrateBtn")) {
    $("celebrateBtn").addEventListener("click", () => {
        launchFireworks(7);
    });
}

// ==========================================
// 7. GREETING MODAL
// ==========================================

const greetingModal = $("greetingModal");

function openGreetingModal() {
    if (!greetingModal) return;

    greetingModal.classList.add("active");
    greetingModal.style.display = "flex";

    playEffect("click");
}

function closeGreetingModal() {
    if (!greetingModal) return;

    greetingModal.classList.remove("active");
    greetingModal.style.display = "none";
}

if ($("greetingBtn")) {
    $("greetingBtn").addEventListener("click", openGreetingModal);
}

if ($("closeModal")) {
    $("closeModal").addEventListener("click", closeGreetingModal);
}

if (greetingModal) {
    greetingModal.addEventListener("click", event => {
        if (event.target === greetingModal) {
            closeGreetingModal();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeGreetingModal();
});

// ==========================================
// 8. GREETING STUDIO — DESIGN SYSTEM
// ==========================================

const studioThemes = {
    winter: {
        colors: ["#071a36", "#174675", "#789bc7"],
        accent: "#c7edff",
        title: "MAGICAL WINTER",
        decoration: "❄",
        pattern: "snow"
    },

    gold: {
        colors: ["#24152e", "#72502c", "#d4a64e"],
        accent: "#ffe7a5",
        title: "GOLDEN MOMENTS",
        decoration: "✦",
        pattern: "gold"
    },

    aurora: {
        colors: ["#041b35", "#075a67", "#55418d"],
        accent: "#a9ffe9",
        title: "AURORA DREAM",
        decoration: "✧",
        pattern: "aurora"
    },

    rose: {
        colors: ["#351d42", "#9b426f", "#e49cae"],
        accent: "#ffd6e8",
        title: "ROSE MAGIC",
        decoration: "✿",
        pattern: "rose"
    },

    classic: {
        colors: ["#102b22", "#1f6043", "#b52c37"],
        accent: "#ffe4b5",
        title: "CLASSIC CHRISTMAS",
        decoration: "✶",
        pattern: "classic"
    },

    luxury: {
        colors: ["#101522", "#33384b", "#a78a52"],
        accent: "#f4e3b5",
        title: "NEW YEAR LUXURY",
        decoration: "◇",
        pattern: "luxury"
    }
};

// 5 ta tayyor tilak — Uzbek va English
const studioMessages = {
    uz: [
        "Yangi yil senga cheksiz baxt, mustahkam sog‘lik, omad va ulkan muvaffaqiyatlar olib kelsin!\n\nBarcha orzularing amalga oshsin! ❤️",
        "Yangi yilda qalbing quvonchga, xonadoning fayz-u barakaga to‘lsin! Har bir kuning unutilmas bo‘lsin! ✨",
        "2027 yil senga yangi imkoniyatlar, katta zafarlar va go‘zal xotiralar olib kelsin! 🎄",
        "Yangi yil hayotingda yangi sahifa ochsin. Barcha ezgu niyatlaring ro‘yobga chiqsin! 💫",
        "Senga tinchlik, mehr, sog‘lik va cheksiz omad tilayman! Yangi yiling muborak! ❤️"
    ],

    en: [
        "May the New Year bring you endless happiness, good health, success and wonderful opportunities!\n\nMay all your dreams come true! ❤️",
        "May your home be filled with joy, warmth and love. May every day bring beautiful moments! ✨",
        "May 2027 bring you new opportunities, great achievements and unforgettable memories! 🎄",
        "May the New Year open a wonderful new chapter in your life. May all your wishes come true! 💫",
        "Wishing you peace, love, good health and endless happiness. Happy New Year! ❤️"
    ]
};

const studioStyle = document.createElement("style");

studioStyle.textContent = `
#greetingStudio {
    margin-top: 22px;
    text-align: left;
}

.studio-heading {
    color: #d9f4ff;
    font-size: 14px;
    font-weight: 800;
    margin: 18px 0 12px;
}

.studio-templates {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 9px;
    margin-bottom: 16px;
}

.studio-template {
    min-height: 70px;
    padding: 10px 5px;
    border: 1px solid rgba(139,220,255,.2);
    border-radius: 13px;
    background: rgba(139,220,255,.07);
    color: white;
    font-size: 11px;
    cursor: pointer;
    transition: .25s ease;
}

.studio-template svg {
    width: 23px;
    height: 23px;
    display: block;
    margin: 0 auto 5px;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
    animation: studioIconGlow 3s ease-in-out infinite;
}

@keyframes studioIconGlow {
    0%,100% {
        filter: drop-shadow(0 0 1px currentColor);
        opacity: .75;
    }
    50% {
        filter: drop-shadow(0 0 7px currentColor);
        opacity: 1;
    }
}

.studio-template.active {
    border-color: #8bdcff;
    background: rgba(139,220,255,.2);
    box-shadow: 0 0 18px rgba(139,220,255,.18);
}

.studio-template:active {
    transform: scale(.96);
}

.studio-wish-select {
    width: 100%;
    margin-bottom: 16px;
    padding: 12px;
    border: 1px solid rgba(139,220,255,.3);
    border-radius: 11px;
    background: #102744;
    color: white;
    font-family: inherit;
    font-size: 12px;
    outline: none;
}

.studio-preview {
    --card-accent: #c7edff;
    position: relative;
    overflow: hidden;
    min-height: 270px;
    padding: 32px 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    border-radius: 19px;
    border: 1px solid rgba(255,255,255,.4);
    color: white;
    background:
        radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.2), transparent 55%),
        linear-gradient(145deg,#071a36,#174675,#789bc7);
    box-shadow: 0 12px 35px rgba(0,0,0,.25);
    isolation: isolate;
}

.studio-preview::before {
    content: "";
    position: absolute;
    inset: 10px;
    border: 1px solid rgba(255,255,255,.28);
    border-radius: 13px;
    pointer-events: none;
    z-index: -1;
}

.studio-preview::after {
    content: "✦  ✧  ❄  ✧  ✦";
    position: absolute;
    top: 18px;
    left: 0;
    width: 100%;
    color: rgba(255,255,255,.7);
    letter-spacing: 12px;
    font-size: 15px;
    pointer-events: none;
}

.studio-preview.gold {
    --card-accent: #ffe7a5;
    background:
        radial-gradient(ellipse at 50% 0%, rgba(255,225,155,.3), transparent 55%),
        linear-gradient(145deg,#24152e,#72502c,#d4a64e);
}

.studio-preview.aurora {
    --card-accent: #a9ffe9;
    background:
        radial-gradient(ellipse at 20% 20%,rgba(58,255,209,.35),transparent 50%),
        radial-gradient(ellipse at 80% 30%,rgba(174,107,255,.35),transparent 50%),
        linear-gradient(145deg,#041b35,#075a67,#55418d);
}

.studio-preview.rose {
    --card-accent: #ffd6e8;
    background:
        radial-gradient(ellipse at 50% 0%,rgba(255,195,225,.3),transparent 55%),
        linear-gradient(145deg,#351d42,#9b426f,#e49cae);
}

.studio-preview.classic {
    --card-accent: #ffe4b5;
    background:
        radial-gradient(ellipse at 50% 0%,rgba(255,226,165,.2),transparent 50%),
        linear-gradient(145deg,#102b22,#1f6043,#b52c37);
}

.studio-preview.luxury {
    --card-accent: #f4e3b5;
    background:
        radial-gradient(ellipse at 50% 0%,rgba(255,231,178,.2),transparent 50%),
        linear-gradient(145deg,#101522,#33384b,#a78a52);
}

.preview-title {
    margin-bottom: 9px;
    font-size: 12px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--card-accent);
    font-weight: 800;
}

.preview-year {
    font-size: 43px;
    font-weight: 900;
    letter-spacing: 6px;
    color: var(--card-accent);
    text-shadow: 0 3px 20px rgba(255,255,255,.35);
}

.preview-name {
    margin: 13px 0 8px;
    font-size: 25px;
    font-weight: 800;
    overflow-wrap: anywhere;
}

.preview-message {
    max-width: 280px;
    font-size: 12px;
    line-height: 1.7;
    color: rgba(255,255,255,.94);
    white-space: pre-line;
}

.preview-signature {
    margin-top: 17px;
    font-size: 11px;
    color: var(--card-accent);
    letter-spacing: 2px;
}

.studio-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    margin-top: 13px;
}

.studio-actions button {
    padding: 12px 8px;
    border: 1px solid rgba(139,220,255,.3);
    border-radius: 11px;
    background: rgba(139,220,255,.13);
    color: white;
    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
}

.studio-actions button:active {
    transform: scale(.97);
}

.studio-hint {
    margin-top: 10px;
    color: #a9c6e0;
    font-size: 10px;
    line-height: 1.5;
    text-align: center;
}

#greetingResult,
#greetingActions {
    display: none !important;
}

@media(max-width:600px) {
    .studio-preview {
        min-height: 245px;
    }

    .preview-year {
        font-size: 37px;
    }
}
`;

document.head.appendChild(studioStyle);

// ==========================================
// 9. SVG ICONS
// ==========================================

const studioIcons = {
    winter: `<svg viewBox="0 0 24 24"><path d="M12 2v20M4 7l16 10M20 7 4 17M8 3l4 3 4-3M8 21l4-3 4 3M2 10l4-3-1-4M22 10l-4-3 1-4"/></svg>`,

    gold: `<svg viewBox="0 0 24 24"><path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z"/><path d="m19 15 1.2 2.8L23 19l-2.8 1.2L19 23l-1.2-2.8L15 19l2.8-1.2L19 15Z"/></svg>`,

    aurora: `<svg viewBox="0 0 24 24"><path d="M2 18c4-5 6-5 10-1s6 4 10-1"/><path d="M2 12c4-5 6-5 10-1s6 4 10-1"/><path d="M5 5c2-2 4-2 6 0"/><path d="M16 4h.01"/></svg>`,

    rose: `<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 10-8 10Z"/><path d="M12 9c-2-2-4 1-2 3 1 1 2 2 2 2s1-1 2-2c2-2 0-5-2-3Z"/></svg>`,

    classic: `<svg viewBox="0 0 24 24"><path d="M12 2v20M4 7l16 10M20 7 4 17"/><path d="M8 3l4 3 4-3M8 21l4-3 4 3"/></svg>`,

    luxury: `<svg viewBox="0 0 24 24"><path d="m12 2 9 10-9 10L3 12 12 2Z"/><path d="M12 2v20M3 12h18"/></svg>`
};

// ==========================================
// 10. CREATE STUDIO INTERFACE
// ==========================================

const studio = document.createElement("section");
studio.id = "greetingStudio";

studio.innerHTML = `
    <div class="studio-heading" id="studioSelectTitle">
        Tabrik dizaynini tanlang
    </div>

    <div class="studio-templates">
        <button class="studio-template active" data-theme="winter">
            ${studioIcons.winter} Winter
        </button>

        <button class="studio-template" data-theme="gold">
            ${studioIcons.gold} Golden
        </button>

        <button class="studio-template" data-theme="aurora">
            ${studioIcons.aurora} Aurora
        </button>

        <button class="studio-template" data-theme="rose">
            ${studioIcons.rose} Rose
        </button>

        <button class="studio-template" data-theme="classic">
            ${studioIcons.classic} Classic
        </button>

        <button class="studio-template" data-theme="luxury">
            ${studioIcons.luxury} Luxury
        </button>
    </div>

    <div class="studio-heading" id="studioWishTitle">
        💌 Tabrik tilagini tanlang
    </div>

    <select id="studioWishSelect" class="studio-wish-select"
        aria-label="Tabrik tilagini tanlang">
    </select>

    <div class="studio-heading" id="studioPreviewTitle">
        Tabrik kartasi ko‘rinishi
    </div>

    <div class="studio-preview" id="studioPreview">
        <div class="preview-title" id="previewTitle">MAGICAL WINTER</div>
        <div class="preview-year">2027</div>
        <div class="preview-name" id="previewName">Ism shu yerda</div>
        <div class="preview-message" id="previewMessage">
            Yangi yil muborak!
        </div>
        <div class="preview-signature" id="previewSignature">
            WITH LOVE • 2027
        </div>
    </div>

    <div class="studio-actions">
        <button type="button" id="studioCopy">
            📋 Nusxalash
        </button>

        <button type="button" id="studioShare">
            ${telegramIcon()} Telegram
        </button>

        <button type="button" id="studioDownload"
            style="grid-column:1/-1">
            ⬇️ Kartani PNG saqlash
        </button>
    </div>

    <p class="studio-hint" id="studioHint">
        Ismni yuqoridagi maydonga kiriting.
        Tabrik kartasi avtomatik yangilanadi.
    </p>
`;

const createButton = $("createGreeting");
const recipientInput = $("recipientName");

if (createButton && recipientInput) {
    createButton.insertAdjacentElement("afterend", studio);
}

// ==========================================
// 11. GREETING GENERATOR
// ==========================================

function updateWishOptions() {
    const select = $("studioWishSelect");
    if (!select) return;

    const wishes = studioMessages[currentLanguage];
    const labels = currentLanguage === "uz"
        ? ["1. Baxt va omad", "2. Quvonch va mehr", "3. Yangi imkoniyatlar", "4. Orzular ro‘yobi", "5. Tinchlik va sog‘lik"]
        : ["1. Happiness and success", "2. Joy and love", "3. New opportunities", "4. Dreams come true", "5. Peace and health"];

    const previousValue = selectedWish;

    select.innerHTML = wishes.map((wish, index) => `
        <option value="${index}">${labels[index]}</option>
    `).join("");

    selectedWish = Math.min(previousValue, wishes.length - 1);
    select.value = String(selectedWish);
}

function updateStudioPreview() {
    const name = recipientInput?.value.trim() || "";
    const previewName = $("previewName");
    const previewMessage = $("previewMessage");
    const previewTitle = $("previewTitle");
    const previewSignature = $("previewSignature");

    const theme = studioThemes[studioTheme];
    const wish = studioMessages[currentLanguage][selectedWish];

    if (previewName) {
        previewName.textContent = name || (
            currentLanguage === "uz" ? "Ism shu yerda" : "Your name here"
        );
    }

    if (previewMessage) {
        previewMessage.textContent = wish;
    }

    if (previewTitle) {
        previewTitle.textContent = theme.title;
    }

    if (previewSignature) {
        previewSignature.textContent = currentLanguage === "uz"
            ? "MEHR BILAN • 2027"
            : "WITH LOVE • 2027";
    }

    generatedGreeting = currentLanguage === "uz"
        ? `${name || "Do‘stim"}, Yangi yiling muborak! 🎄✨\n\n${wish}`
        : `Happy New Year, ${name || "My friend"}! 🎄✨\n\n${wish}`;

    const result = $("greetingResult");

    if (result) {
        result.textContent = "";
        result.style.display = "none";
    }
}

function updateStudioLanguage() {
    if (!$("greetingStudio")) return;

    const uz = currentLanguage === "uz";

    setText(
        "studioSelectTitle",
        uz ? "🎨 Tabrik dizaynini tanlang" : "🎨 Choose greeting design"
    );

    setText(
        "studioWishTitle",
        uz ? "💌 Tabrik tilagini tanlang" : "💌 Choose a greeting message"
    );

    setText(
        "studioPreviewTitle",
        uz ? "👀 Tabrik kartasi ko‘rinishi" : "👀 Greeting card preview"
    );

    setText(
        "studioHint",
        uz
            ? "Ismni yuqoridagi maydonga kiriting. Tabrik kartasi avtomatik yangilanadi."
            : "Enter a name above. Your greeting card will update automatically."
    );

    setText("studioCopy", uz ? "📋 Nusxalash" : "📋 Copy");

    if ($("studioShare")) {
        $("studioShare").innerHTML = telegramIcon() + " Telegram";
    }

    setText(
        "studioDownload",
        uz ? "⬇️ Kartani PNG saqlash" : "⬇️ Download PNG card"
    );

    updateWishOptions();
}

if (recipientInput) {
    recipientInput.addEventListener("input", updateStudioPreview);
}

if ($("studioWishSelect")) {
    $("studioWishSelect").addEventListener("change", event => {
        selectedWish = Number(event.target.value) || 0;
        updateStudioPreview();
        playEffect("sparkle");
    });
}

// ==========================================
// 12. TEMPLATE SELECTION
// ==========================================

document.querySelectorAll(".studio-template").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".studio-template").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        studioTheme = button.dataset.theme;

        const preview = $("studioPreview");

        if (preview) {
            preview.className = "studio-preview";

            if (studioTheme !== "winter") {
                preview.classList.add(studioTheme);
            }
        }

        updateStudioPreview();
        playEffect("sparkle");
    });
});

// ==========================================
// 13. COPY HELPER
// ==========================================

async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
    }

    const area = document.createElement("textarea");

    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    area.style.left = "-9999px";

    document.body.appendChild(area);
    area.focus();
    area.select();

    const successful = document.execCommand("copy");
    area.remove();

    if (!successful) throw new Error("Copy failed");

    return true;
}

// ==========================================
// 14. COPY GREETING
// ==========================================

async function copyGreeting() {
    updateStudioPreview();

    if (!generatedGreeting) return;

    try {
        await copyText(generatedGreeting);

        setText(
            "copyGreeting",
            "✓ " + translations[currentLanguage].copied
        );

        playEffect("sparkle");
    } catch (error) {
        console.error("Copy error:", error);

        alert(
            currentLanguage === "uz"
                ? "Nusxalash amalga oshmadi."
                : "Could not copy the greeting."
        );
    }
}

// ==========================================
// 15. TELEGRAM SHARING
// ==========================================

async function shareGreeting() {
    updateStudioPreview();

    if (!generatedGreeting) return;

    const shareButton = $("studioShare");
    const originalHTML = shareButton ? shareButton.innerHTML : "";

    const projectURL = window.location.href.split("#")[0];

    const shareText =
        generatedGreeting + "\n\n🌐 Saytga kirish:\n" + projectURL;

    if (shareButton) {
        shareButton.disabled = true;
        shareButton.textContent =
            currentLanguage === "uz"
                ? "⏳ Tayyorlanmoqda..."
                : "⏳ Preparing...";
    }

    try {
        const blob = await createGreetingCardBlob();

        if (!blob) {
            throw new Error("Could not create greeting image");
        }

        const file = new File(
            [blob],
            `Magical-Winter-2027-${studioTheme}.png`,
            { type: "image/png" }
        );

        // Telefon rasm faylini ulashishni qo‘llab-quvvatlasa
        if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({ files: [file] })
        ) {
            await navigator.share({
                files: [file],
                title: "Magical Winter — 2027",
                text: shareText
            });

            playEffect("sparkle");
        } else {
            // Rasm ulashish mavjud bo‘lmasa, matn va sayt havolasi
            const telegramURL =
                "https://t.me/share/url?url=" +
                encodeURIComponent(projectURL) +
                "&text=" +
                encodeURIComponent(generatedGreeting);

            window.location.href = telegramURL;

            alert(
                currentLanguage === "uz"
                    ? "Brauzeringiz rasmni to‘g‘ridan-to‘g‘ri ulashishni qo‘llab-quvvatlamaydi. Telegramga matn va havola yuboriladi. Rasmni PNG tugmasi orqali saqlashingiz mumkin."
                    : "Your browser does not support direct image sharing. Telegram will receive the text and link. You can save the image using the PNG button."
            );
        }

    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("Telegram sharing error:", error);

            alert(
                currentLanguage === "uz"
                    ? "Ulashishda xatolik yuz berdi. PNG saqlash tugmasidan foydalanishingiz mumkin."
                    : "Sharing failed. You can use the PNG download button."
            );
        }
    } finally {
        if (shareButton) {
            shareButton.disabled = false;
            shareButton.innerHTML = originalHTML;
        }
    }
}

// ==========================================
// 16. GREETING CARD GENERATION
// ==========================================

if (createButton && recipientInput) {
    createButton.addEventListener("click", event => {
        event.preventDefault();

        const name = recipientInput.value.trim();

        if (!name) {
            recipientInput.focus();
            return;
        }

        updateStudioPreview();

        const result = $("greetingResult");

        if (result) {
            result.textContent = "";
            result.style.display = "none";
        }

        playEffect("gift");
        launchFireworks(3);
    });
}

// ==========================================
// 17. STUDIO COPY BUTTON
// ==========================================

if ($("studioCopy")) {
    $("studioCopy").addEventListener("click", async () => {
        updateStudioPreview();

        try {
            await copyText(generatedGreeting);

            setText(
                "studioCopy",
                currentLanguage === "uz"
                    ? "✓ Nusxalandi!"
                    : "✓ Copied!"
            );

            playEffect("sparkle");

            setTimeout(() => {
                setText(
                    "studioCopy",
                    currentLanguage === "uz"
                        ? "📋 Nusxalash"
                        : "📋 Copy"
                );
            }, 1800);

        } catch (error) {
            console.error("Copy error:", error);

            alert(
                currentLanguage === "uz"
                    ? "Nusxalash amalga oshmadi."
                    : "Could not copy the greeting."
            );
        }
    });
}

// ==========================================
// 18. STUDIO TELEGRAM BUTTON
// ==========================================

if ($("studioShare")) {
    $("studioShare").addEventListener("click", shareGreeting);
}

// ==========================================
// 19. PREMIUM PNG CARD GENERATOR
// ==========================================

function drawWrappedText(context, text, x, y, maxWidth, lineHeight) {
    const paragraphs = String(text).split("\n");
    let currentY = y;

    paragraphs.forEach(paragraph => {
        if (!paragraph.trim()) {
            currentY += lineHeight * 0.6;
            return;
        }

        const words = paragraph.split(/\s+/);
        let line = "";

        words.forEach(word => {
            const testLine = line ? line + " " + word : word;
            const width = context.measureText(testLine).width;

            if (width > maxWidth && line) {
                context.fillText(line, x, currentY);
                currentY += lineHeight;
                line = word;
            } else {
                line = testLine;
            }
        });

        if (line) {
            context.fillText(line, x, currentY);
            currentY += lineHeight;
        }
    });

    return currentY;
}

function drawCardDecoration(context, theme) {
    const accent = theme.accent;

    context.save();
    context.strokeStyle = accent;
    context.globalAlpha = 0.5;
    context.lineWidth = 3;
    context.strokeRect(45, 45, 990, 1260);

    context.globalAlpha = 0.25;
    context.lineWidth = 1;
    context.strokeRect(65, 65, 950, 1220);
    context.restore();

    context.save();

    for (let i = 0; i < 100; i++) {
        const x = Math.random() * 1080;
        const y = Math.random() * 1350;
        const size = Math.random() * 3 + 1;

        context.globalAlpha = 0.2 + Math.random() * 0.65;
        context.fillStyle = i % 3 === 0 ? accent : "#ffffff";

        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
    }

    context.globalAlpha = 1;
    context.restore();

    context.save();
    context.fillStyle = accent;
    context.globalAlpha = 0.75;
    context.textAlign = "center";
    context.font = "50px serif";

    context.fillText(
        theme.decoration + "     " + theme.decoration + "     " + theme.decoration,
        540,
        170
    );

    context.fillText(
        theme.decoration + "     " + theme.decoration + "     " + theme.decoration,
        540,
        1190
    );

    context.restore();
}

// Rasm yaratish — yuklab olish uchun ham, Telegram uchun ham ishlatiladi.
function createGreetingCardBlob() {
    updateStudioPreview();

    return new Promise((resolve, reject) => {
        const name = recipientInput?.value.trim() ||
            (currentLanguage === "uz" ? "Do‘stim" : "My Friend");

        const theme = studioThemes[studioTheme];
        const message = studioMessages[currentLanguage][selectedWish];

        const canvas = document.createElement("canvas");

        canvas.width = 1080;
        canvas.height = 1350;

        const context = canvas.getContext("2d");

        if (!context) {
            reject(new Error("Canvas is not supported"));
            return;
        }

        // Background
        const gradient = context.createLinearGradient(0, 0, 1080, 1350);

        gradient.addColorStop(0, theme.colors[0]);
        gradient.addColorStop(0.55, theme.colors[1]);
        gradient.addColorStop(1, theme.colors[2]);

        context.fillStyle = gradient;
        context.fillRect(0, 0, 1080, 1350);

        // Atmospheric light
        const glow = context.createRadialGradient(
            540, 400, 20,
            540, 400, 700
        );

        glow.addColorStop(0, "rgba(255,255,255,0.18)");
        glow.addColorStop(1, "rgba(255,255,255,0)");

        context.fillStyle = glow;
        context.fillRect(0, 0, 1080, 1350);

        drawCardDecoration(context, theme);

        // Heading
        context.textAlign = "center";
        context.fillStyle = theme.accent;
        context.font = "bold 43px sans-serif";

        context.fillText(
            currentLanguage === "uz"
                ? "YANGI YIL MUBORAK"
                : "HAPPY NEW YEAR",
            540,
            310,
            900
        );

        // Year
        context.fillStyle = theme.accent;
        context.shadowColor = theme.accent;
        context.shadowBlur = 25;
        context.font = "bold 220px Georgia, serif";
        context.fillText("2027", 540, 570);
        context.shadowBlur = 0;

        // Name
        context.fillStyle = "#ffffff";
        context.font = "bold 78px sans-serif";
        context.fillText(name, 540, 730, 900);

        // Selected greeting message
        context.fillStyle = "rgba(255,255,255,0.95)";
        context.font = "34px sans-serif";

        drawWrappedText(
            context,
            message,
            540,
            850,
            830,
            58
        );

        // Signature
        context.fillStyle = theme.accent;
        context.font = "bold 30px sans-serif";

        context.fillText(
            currentLanguage === "uz"
                ? "MEHR BILAN • 2027"
                : "WITH LOVE • 2027",
            540,
            1190
        );

        canvas.toBlob(blob => {
            if (blob) {
                resolve(blob);
            } else {
                reject(new Error("PNG creation failed"));
            }
        }, "image/png");
    });
}

// PNG saqlash funksiyasi — avvalgidek qoladi.
async function downloadGreetingCard() {
    try {
        const blob = await createGreetingCardBlob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.download = `Magical-Winter-2027-${studioTheme}.png`;
        link.href = url;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1500);

        playEffect("sparkle");

    } catch (error) {
        console.error("PNG download error:", error);

        alert(
            currentLanguage === "uz"
                ? "PNG saqlash amalga oshmadi."
                : "Could not download PNG."
        );
    }
}

if ($("studioDownload")) {
    $("studioDownload").addEventListener(
        "click",
        downloadGreetingCard
    );
}

// ==========================================
// 20. PREMIUM MUSIC PLAYER
// ==========================================

const music = new Audio(
    "https://commons.wikimedia.org/wiki/Special:Redirect/file/TRG_Banks_-_A_Christmas_ball.ogg"
);

music.loop = true;
music.volume = 0.5;
music.preload = "none";

let musicPlaying = false;

const musicPanel = document.createElement("div");
musicPanel.id = "musicPanel";

musicPanel.innerHTML = `
    <div class="music-panel-inner">
        <div class="music-info">
            <span class="music-icon">♫</span>
            <div>
                <strong id="musicTitle">Magical Winter</strong>
                <small id="musicSubtitle">Christmas Instrumental</small>
            </div>
        </div>

        <button id="musicPlayPause" type="button">▶ Play</button>

        <label class="player-label" id="musicVolumeLabel">
            Music volume
        </label>

        <div class="volume-control">
            <span>🔈</span>
            <input id="musicVolume" type="range" min="0" max="100"
                value="50" aria-label="Music volume">
            <span>🔊</span>
        </div>

        <div class="effects-settings">
            <div class="effects-heading">
                <strong id="effectsTitle">Sound effects</strong>
                <button id="effectsToggle" type="button">
                    Effects enabled
                </button>
            </div>

            <label class="player-label" id="effectsVolumeLabel">
                Effects volume
            </label>

            <div class="volume-control">
                <span>🔈</span>
                <input id="effectsVolume" type="range" min="0"
                    max="100" value="35" aria-label="Effects volume">
                <span>🔊</span>
            </div>
        </div>

        <p id="musicStatus">Ready to play</p>
    </div>
`;

document.body.appendChild(musicPanel);

// ==========================================
// 21. MUSIC PLAYER DESIGN
// ==========================================

const musicStyle = document.createElement("style");

musicStyle.textContent = `
#musicPanel {
    position: fixed;
    top: 95px;
    right: 7%;
    width: 300px;
    max-width: 90%;
    z-index: 80;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: .3s ease;
}

#musicPanel.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.music-panel-inner {
    padding: 20px;
    border: 1px solid rgba(139,220,255,.3);
    border-radius: 20px;
    background: rgba(9,24,48,.96);
    backdrop-filter: blur(20px);
    box-shadow: 0 15px 50px rgba(0,0,0,.4);
}

.music-info {
    display: flex;
    align-items: center;
    gap: 12px;
    color: white;
}

.music-icon {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    color: #071426;
    background: linear-gradient(135deg,#b7efff,#a18cff);
    font-size: 25px;
    animation: musicGlow 2s infinite alternate;
}

@keyframes musicGlow {
    from {
        box-shadow: 0 0 5px rgba(139,220,255,.2);
    }
    to {
        box-shadow: 0 0 22px rgba(139,220,255,.7);
    }
}

.music-info strong,
.music-info small {
    display: block;
}

.music-info small {
    margin-top: 4px;
    color: #a9c6e0;
    font-size: 11px;
}

#musicPlayPause {
    width: 100%;
    margin-top: 18px;
    padding: 12px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(110deg,#b7efff,#a18cff);
    color: #071426;
    font-family: inherit;
    font-weight: 800;
    cursor: pointer;
    transition: transform .2s ease;
}

#musicPlayPause:active {
    transform: scale(.97);
}

.player-label {
    display: block;
    margin-top: 16px;
    margin-bottom: 7px;
    color: #b8d6ec;
    font-size: 11px;
}

.volume-control {
    display: flex;
    align-items: center;
    gap: 9px;
    color: white;
}

.volume-control input {
    width: 100%;
    accent-color: #8bdcff;
    cursor: pointer;
}

.effects-settings {
    margin-top: 18px;
    padding-top: 15px;
    border-top: 1px solid rgba(139,220,255,.18);
}

.effects-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    color: white;
    font-size: 12px;
}

#effectsToggle {
    border: 1px solid rgba(139,220,255,.3);
    border-radius: 9px;
    padding: 7px 9px;
    background: rgba(139,220,255,.12);
    color: #b7efff;
    font-size: 10px;
    cursor: pointer;
}

#musicStatus {
    margin-top: 15px;
    color: #9fc7e5;
    font-size: 11px;
    text-align: center;
}

@media(max-width:600px) {
    #musicPanel {
        top: 82px;
        right: 5%;
        width: 300px;
    }
}
`;

document.head.appendChild(musicStyle);

// ==========================================
// 22. MUSIC PLAYER CONTROLS
// ==========================================

const musicPlayPause = $("musicPlayPause");
const musicVolume = $("musicVolume");
const musicStatus = $("musicStatus");
const effectsVolumeInput = $("effectsVolume");
const effectsToggle = $("effectsToggle");

function updateMusicLanguage() {
    const t = translations[currentLanguage];

    setText("musicTitle", t.musicTitle);
    setText("musicSubtitle", t.musicSubtitle);
    setText("musicVolumeLabel", t.volume);
    setText("effectsVolumeLabel", t.effectVolume);
    setText("effectsTitle", t.effects);

    if (musicPlayPause) {
        musicPlayPause.textContent = musicPlaying ? t.pause : t.play;
    }

    if (musicStatus) {
        musicStatus.textContent = musicPlaying ? t.playing : t.ready;
    }
}

if ($("musicBtn")) {
    $("musicBtn").addEventListener("click", () => {
        musicPanel.classList.toggle("active");
        playEffect("click");
    });
}

if (musicPlayPause) {
    musicPlayPause.addEventListener("click", async () => {
        if (!musicPlaying) {
            try {
                musicStatus.textContent =
                    translations[currentLanguage].loading;

                await music.play();

                musicPlaying = true;
                musicPlayPause.textContent =
                    translations[currentLanguage].pause;

                musicStatus.textContent =
                    translations[currentLanguage].playing;

                setText("musicBtn", "♫");

            } catch (error) {
                musicStatus.textContent =
                    translations[currentLanguage].unavailable;

                console.error("Music playback error:", error);
            }

        } else {
            music.pause();
            musicPlaying = false;

            musicPlayPause.textContent =
                translations[currentLanguage].play;

            musicStatus.textContent =
                translations[currentLanguage].paused;

            setText("musicBtn", "♪");
        }
    });
}

if (musicVolume) {
    musicVolume.addEventListener("input", () => {
        music.volume = Number(musicVolume.value) / 100;
    });
}

music.addEventListener("waiting", () => {
    musicStatus.textContent = translations[currentLanguage].loading;
});

music.addEventListener("playing", () => {
    musicPlaying = true;
    musicStatus.textContent = translations[currentLanguage].playing;
    musicPlayPause.textContent = translations[currentLanguage].pause;
    setText("musicBtn", "♫");
});

music.addEventListener("pause", () => {
    musicPlaying = false;
    musicStatus.textContent = translations[currentLanguage].paused;
    musicPlayPause.textContent = translations[currentLanguage].play;
    setText("musicBtn", "♪");
});

music.addEventListener("error", () => {
    musicPlaying = false;
    musicStatus.textContent = translations[currentLanguage].unavailable;
    musicPlayPause.textContent = translations[currentLanguage].play;
    setText("musicBtn", "♪");
});

// ==========================================
// 23. EFFECTS CONTROLS
// ==========================================

if (effectsToggle) {
    effectsToggle.addEventListener("click", () => {
        effectsEnabled = !effectsEnabled;
        updateEffectsLanguage();

        if (effectsEnabled) {
            playEffect("sparkle");
        }
    });
}

if (effectsVolumeInput) {
    effectsVolumeInput.addEventListener("input", () => {
        effectsVolume = Number(effectsVolumeInput.value) / 100;
    });
}

// ==========================================
// 24. INITIALIZE
// ==========================================

updateWishOptions();
updateStudioPreview();
applyLanguage();

console.log(
    "%c❄ NEW YEAR 2027 — MAGICAL WINTER ❄",
    "color:#8bdcff;font-size:18px;font-weight:bold;"
);

console.log(
    "%cMagical winter experience activated!",
    "color:#b9a0ff;font-size:12px;"
);

console.log(
    "%c🎁 GREETING STUDIO ACTIVATED",
    "color:#8bdcff;font-size:16px;font-weight:bold;"
);
