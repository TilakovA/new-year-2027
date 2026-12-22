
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
            currentLanguage.toUpperCase();

        $("languageBtn").setAttribute(
            "aria-label",
            currentLanguage === "uz"
                ? "Til: O‘zbekcha"
                : "Language: English"
        );
    }

    document.documentElement.lang = currentLanguage;

    updateMusicLanguage();
    updateEffectsLanguage();
    updateGreetingActionsLanguage();
    updateStudioLanguage();
    updateStudioPreview();
    updateSecretLanguage();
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
let fireworksFrame = null;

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

    if (fireworksFrame === null) {
        fireworksFrame = requestAnimationFrame(animateFireworks);
    }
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

    if (particles.length > 0) {
        fireworksFrame = requestAnimationFrame(animateFireworks);
    } else {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        fireworksFrame = null;
    }
}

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

const studioMessages = {
    uz: [
        "Yangi yil Sizga cheksiz baxt, mustahkam sog‘lik, omad va ulkan muvaffaqiyatlar olib kelsin!\n\nBarcha orzularingiz amalga oshsin! ❤️",
        "Yangi yilda qalbing quvonchga, xonadoning fayz-u barakaga to‘lsin! Har bir kuning unutilmas bo‘lsin! ✨",
        "2027 yil Sizga yangi imkoniyatlar, katta zafarlar va go‘zal xotiralar olib kelsin! 🎄",
        "Yangi yil hayotingda yangi sahifa ochsin. Barcha ezgu niyatlaring ro‘yobga chiqsin! 💫",
        "Sizga tinchlik, mehr, sog‘lik va cheksiz omad tilayman! Yangi yilingiz muborak! ❤️"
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
        radial-gradient(ellipse at 50% 0%,rgba(255,225,155,.3),transparent 55%),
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

.studio-actions button:disabled {
    opacity: .6;
    cursor: wait;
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
        ? [
            "1. Baxt va omad",
            "2. Quvonch va mehr",
            "3. Yangi imkoniyatlar",
            "4. Orzular ro‘yobi",
            "5. Tinchlik va sog‘lik"
        ]
        : [
            "1. Happiness and success",
            "2. Joy and love",
            "3. New opportunities",
            "4. Dreams come true",
            "5. Peace and health"
        ];

    selectedWish = Math.max(
        0,
        Math.min(selectedWish, wishes.length - 1)
    );

    select.innerHTML = wishes.map((wish, index) => `
        <option value="${index}">${labels[index]}</option>
    `).join("");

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
            currentLanguage === "uz"
                ? "Ism shu yerda"
                : "Your name here"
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
// 15. TELEGRAM SHARING — FIXED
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
        const canvas = createGreetingCardCanvas();

        const dataURL = canvas.toDataURL("image/png");
        const base64 = dataURL.split(",")[1];

        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);

        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }

        const blob = new Blob([bytes], {
            type: "image/png"
        });

        const file = new File(
            [blob],
            `Magical-Winter-2027-${studioTheme}.png`,
            { type: "image/png" }
        );

        if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({ files: [file] })
        ) {
            const sharePromise = navigator.share({
                files: [file],
                title: "Magical Winter — 2027",
                text: shareText
            });

            await sharePromise;

            playEffect("sparkle");

        } else {
            const telegramURL =
                "https://t.me/share/url?url=" +
                encodeURIComponent(projectURL) +
                "&text=" +
                encodeURIComponent(generatedGreeting);

            alert(
                currentLanguage === "uz"
                    ? "Brauzeringiz rasmni ulashishni qo‘llab-quvvatlamaydi. Telegramga matn va havola yuboriladi. Rasmni PNG tugmasi orqali saqlashingiz mumkin."
                    : "Your browser does not support image sharing. Telegram will receive the text and link. You can save the image using the PNG button."
            );

            window.location.href = telegramURL;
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

function createGreetingCardCanvas() {
    updateStudioPreview();

    const name = recipientInput?.value.trim() ||
        (currentLanguage === "uz" ? "Do‘stim" : "My Friend");

    const theme = studioThemes[studioTheme];
    const message = studioMessages[currentLanguage][selectedWish];

    const canvas = document.createElement("canvas");

    canvas.width = 1080;
    canvas.height = 1350;

    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Canvas is not supported");
    }

    const gradient = context.createLinearGradient(0, 0, 1080, 1350);

    gradient.addColorStop(0, theme.colors[0]);
    gradient.addColorStop(0.55, theme.colors[1]);
    gradient.addColorStop(1, theme.colors[2]);

    context.fillStyle = gradient;
    context.fillRect(0, 0, 1080, 1350);

    const glow = context.createRadialGradient(
        540, 400, 20,
        540, 400, 700
    );

    glow.addColorStop(0, "rgba(255,255,255,0.18)");
    glow.addColorStop(1, "rgba(255,255,255,0)");

    context.fillStyle = glow;
    context.fillRect(0, 0, 1080, 1350);

    drawCardDecoration(context, theme);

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

    context.fillStyle = theme.accent;
    context.shadowColor = theme.accent;
    context.shadowBlur = 25;
    context.font = "bold 220px Georgia, serif";
    context.fillText("2027", 540, 570);
    context.shadowBlur = 0;

    context.fillStyle = "#ffffff";
    context.font = "bold 78px sans-serif";
    context.fillText(name, 540, 730, 900);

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

    context.fillStyle = theme.accent;
    context.font = "bold 30px sans-serif";

    context.fillText(
        currentLanguage === "uz"
            ? "MEHR BILAN • 2027"
            : "WITH LOVE • 2027",
        540,
        1190
    );

    return canvas;
}

function createGreetingCardBlob() {
    const canvas = createGreetingCardCanvas();

    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
            if (blob) {
                resolve(blob);
            } else {
                reject(new Error("PNG creation failed"));
            }
        }, "image/png");
    });
}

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

const music = new Audio("music/jingle-bells.mp3");

let repeatEnabled = false;
music.loop = repeatEnabled;
music.volume = 0.5;
music.preload = "auto";

let musicPlaying = false;

const musicPanel = document.createElement("div");
musicPanel.id = "musicPanel";

musicPanel.innerHTML = `
    <div class="music-panel-inner">
        <div class="music-header">
            <div class="music-info">
                <span class="music-icon">♫</span>
                <div>
                    <strong id="musicTitle">Magical Winter</strong>
                    <small id="musicSubtitle">Christmas Instrumental</small>
                </div>
            </div>
            <span class="music-live"><i></i> MUSIC</span>
        </div>

        <div class="music-section-label">YOUR PLAYLIST</div>

        <div class="music-track-wrap">
            <span class="track-note">♫</span>
            <select id="musicTrack" aria-label="Choose a song">
                <option value="0">Jingle Bells — Instrumental</option>
                <option value="1">Silent Night</option>
                <option value="2">We Wish You a Merry Christmas</option>
                <option value="3">Snowfall</option>
            </select>
            <span class="track-arrow">⌄</span>
        </div>

        <div class="music-controls">
            <button id="musicPlayPause" type="button"
                aria-label="Play music">▶</button>
            <button id="musicRepeat" type="button"
                aria-label="Repeat off" aria-pressed="false"
                title="Repeat">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17 2l4 4-4 4"/>
                    <path d="M3 11V9a3 3 0 0 1 3-3h15"/>
                    <path d="M7 22l-4-4 4-4"/>
                    <path d="M21 13v2a3 3 0 0 1-3 3H3"/>
                </svg>
            </button>
        </div>

        <div class="music-volume-heading">
            <label for="musicVolume" id="musicVolumeLabel">Music volume</label>
            <span id="musicVolumeValue">50%</span>
        </div>

        <div class="volume-control music-main-volume">
            <span>♩</span>
            <input id="musicVolume" type="range" min="0" max="100"
                value="50" aria-label="Music volume">
        </div>

        <div class="now-playing">
            <span class="now-playing-icon">♫</span>
            <div class="now-playing-text">
                <small>NOW PLAYING</small>
                <strong id="musicNowPlaying">Jingle Bells — Instrumental</strong>
            </div>
            <span class="now-playing-bars">▮ ▮ ▮</span>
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
`;;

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
    width: 320px;
    max-width: calc(100vw - 28px);
    z-index: 80;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-12px) scale(.98);
    transition: opacity .3s ease, transform .3s ease, visibility .3s;
}

#musicPanel.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0) scale(1);
}

.music-panel-inner {
    position: relative;
    overflow: hidden;
    padding: 16px;
    border: 1px solid rgba(112,194,255,.48);
    border-radius: 23px;
    background:
        radial-gradient(ellipse at 85% 0%,rgba(76,95,255,.2),transparent 48%),
        linear-gradient(145deg,rgba(8,24,58,.97),rgba(5,13,38,.98));
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    box-shadow: 0 18px 55px rgba(0,0,0,.48),
                0 0 28px rgba(49,139,255,.13),
                inset 0 1px rgba(255,255,255,.08);
}

.music-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.music-info {
    display: flex;
    align-items: center;
    gap: 12px;
    color: white;
    min-width: 0;
}

.music-icon {
    width: 45px;
    height: 45px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 14px;
    color: #071426;
    background: linear-gradient(135deg,#9deaff,#a18cff);
    font-size: 27px;
    box-shadow: 0 0 22px rgba(105,178,255,.3);
    animation: musicGlow 2s infinite alternate;
}

@keyframes musicGlow {
    from { box-shadow: 0 0 7px rgba(139,220,255,.2); }
    to { box-shadow: 0 0 23px rgba(139,220,255,.65); }
}

.music-info strong,
.music-info small {
    display: block;
}

.music-info strong {
    font-size: 16px;
    letter-spacing: .2px;
}

.music-info small {
    margin-top: 5px;
    color: #a9c6e8;
    font-size: 11px;
}

.music-live {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 9px;
    border: 1px solid rgba(83,219,163,.25);
    border-radius: 20px;
    color: #a6f5d1;
    font-size: 9px;
    letter-spacing: 1px;
    white-space: nowrap;
}

.music-live i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #47e6a2;
    box-shadow: 0 0 9px #47e6a2;
}

.music-section-label {
    margin-top: 25px;
    margin-bottom: 9px;
    color: #8eafd4;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1.8px;
}

.music-track-wrap {
    position: relative;
    display: flex;
    align-items: center;
    border: 1px solid rgba(107,192,255,.55);
    border-radius: 13px;
    background: linear-gradient(110deg,rgba(17,78,190,.65),rgba(25,39,104,.72));
    box-shadow: 0 0 17px rgba(44,132,255,.12);
}

.track-note {
    padding-left: 13px;
    color: #b9eaff;
    font-size: 20px;
    pointer-events: none;
}

#musicTrack {
    width: 100%;
    min-width: 0;
    padding: 14px 30px 14px 10px;
    border: 0;
    outline: none;
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    color: #f1f8ff;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
}

#musicTrack option {
    background: #101d3e;
    color: #eaf5ff;
}

.track-arrow {
    position: absolute;
    right: 13px;
    color: #d6ecff;
    font-size: 22px;
    pointer-events: none;
}

.music-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 22px;
    margin: 23px 0 22px;
}

#musicPlayPause,
#musicRepeat {
    display: grid;
    place-items: center;
    border: 1px solid rgba(119,179,255,.65);
    border-radius: 50%;
    background: rgba(18,39,91,.65);
    color: #eaf5ff;
    cursor: pointer;
    transition: .22s ease;
}

#musicPlayPause {
    display: grid;
    place-items: center;
    padding: 0;
    line-height: 1;
    text-align: center;

    width: 54px;
    height: 54px;
    flex-shrink: 0;
    border: 1px solid rgba(119,179,255,.65);
    background: rgba(18,39,91,.65);
    box-shadow: none;
    color: #a9c8ed;
    font-size: 21px;
}

#musicPlayPause:not(.active) {
    text-indent: 2px;
}

#musicPlayPause.active {
    border: 2px solid #8edcff;
    background: linear-gradient(145deg,#087be8,#3635a8);
    color: #ffffff;
    box-shadow: 0 0 23px rgba(55,142,255,.4),
                inset 0 0 15px rgba(255,255,255,.12);
}

#musicRepeat {
    width: 54px;
    height: 54px;
    flex-shrink: 0;
    color: #a9c8ed;
}

#musicRepeat svg {
    width: 23px;
    height: 23px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.9;
    stroke-linecap: round;
    stroke-linejoin: round;
}

#musicRepeat.active {
    border: 2px solid #8edcff;
    background: linear-gradient(145deg,#087be8,#3635a8);
    color: #ffffff;
    box-shadow: 0 0 23px rgba(55,142,255,.4),
                inset 0 0 15px rgba(255,255,255,.12);
}

#musicPlayPause:active,
#musicRepeat:active {
    transform: scale(.94);
}

.music-volume-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 9px;
    color: #b9d6f2;
    font-size: 11px;
}

#musicVolumeValue {
    color: #e5f4ff;
    font-size: 12px;
    font-weight: 800;
}

.volume-control {
    display: flex;
    align-items: center;
    gap: 11px;
    color: #c4e3ff;
}

.volume-control input {
    width: 100%;
    min-width: 0;
    accent-color: #51caff;
    cursor: pointer;
}

.music-main-volume input {
    height: 5px;
}

.now-playing {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 21px;
    padding: 13px;
    border: 1px solid rgba(105,157,255,.38);
    border-radius: 15px;
    background: linear-gradient(110deg,rgba(15,46,110,.7),rgba(28,26,83,.7));
}

.now-playing-icon {
    color: #42caff;
    font-size: 23px;
}

.now-playing-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    flex: 1;
}

.now-playing-text small {
    color: #8daed5;
    font-size: 8px;
    letter-spacing: 1.5px;
}

.now-playing-text strong {
    overflow: hidden;
    color: #f0f7ff;
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.now-playing-bars {
    color: #46caff;
    font-size: 15px;
    letter-spacing: 2px;
}

.effects-settings {
    margin-top: 17px;
    padding-top: 14px;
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

.player-label {
    display: block;
    margin-top: 12px;
    margin-bottom: 7px;
    color: #b8d6ec;
    font-size: 11px;
}

#musicStatus {
    margin: 12px 0 0;
    color: #9fc7e5;
    font-size: 10px;
    text-align: center;
}

@media(max-width:600px) {
    #musicPanel {
        top: 82px;
        right: 14px;
        width: 320px;
        max-width: calc(100vw - 28px);
    }

    .music-panel-inner {
        padding: 15px;
    }
}
`;;

document.head.appendChild(musicStyle);

// ==========================================
// 22. MUSIC PLAYER CONTROLS
// ==========================================

const musicPlayPause = $("musicPlayPause");
const musicVolume = $("musicVolume");
const musicStatus = $("musicStatus");
const musicTrack = $("musicTrack");
const musicNowPlaying = $("musicNowPlaying");
const musicVolumeValue = $("musicVolumeValue");

function updateNowPlaying() {
    if (musicNowPlaying && musicTrack) {
        musicNowPlaying.textContent =
            musicTrack.options[musicTrack.selectedIndex].text;
    }
}

updateNowPlaying();


const musicTracks = [
    "music/jingle-bells.mp3",
    "https://commons.wikimedia.org/wiki/Special:Redirect/file/Silent_Night_%28choral%29.ogg",
    "https://commons.wikimedia.org/wiki/Special:Redirect/file/Anonimo_-_We_Wish_You_a_Merry_Christmas.ogg",
    "https://commons.wikimedia.org/wiki/Special:Redirect/file/TRG_Banks_-_03_-_Snowfall.ogg"
];

if (musicTrack) {
    musicTrack.addEventListener("change", async () => {
        updateNowPlaying();
        const wasPlaying = musicPlaying;
        music.pause();
        music.src = musicTracks[Number(musicTrack.value)];
        music.load();
        musicStatus.textContent = "Loading selected song...";

        if (wasPlaying) {
            try {
                await music.play();
            } catch (error) {
                musicStatus.textContent =
                    translations[currentLanguage].unavailable;
                console.error("Track playback error:", error);
            }
        } else {
            musicStatus.textContent = translations[currentLanguage].ready;
        }
    });
}

music.addEventListener("ended", async () => {
    if (repeatEnabled || !musicTrack) return;

    musicTrack.value = String(
        (Number(musicTrack.value) + 1) % musicTracks.length
    );
    updateNowPlaying();
    music.src = musicTracks[Number(musicTrack.value)];
    music.load();

    try {
        await music.play();
    } catch (error) {
        console.error("Next track error:", error);
    }
});
const musicRepeat = $("musicRepeat");
const effectsVolumeInput = $("effectsVolume");
const effectsToggle = $("effectsToggle");

function updateRepeatButton() {
    if (!musicRepeat) return;

    musicRepeat.classList.toggle("active", repeatEnabled);
    musicRepeat.setAttribute("aria-pressed", String(repeatEnabled));
    musicRepeat.setAttribute(
        "aria-label",
        repeatEnabled ? "Repeat on" : "Repeat off"
    );
}

if (musicRepeat) {
    musicRepeat.addEventListener("click", () => {
        repeatEnabled = !repeatEnabled;
        music.loop = repeatEnabled;
        updateRepeatButton();
        playEffect("click");
    });
}

updateRepeatButton();

function updateMusicLanguage() {
    const t = translations[currentLanguage];

    setText("musicTitle", t.musicTitle);
    setText("musicSubtitle", t.musicSubtitle);
    setText("musicVolumeLabel", t.volume);
    setText("effectsVolumeLabel", t.effectVolume);
    setText("effectsTitle", t.effects);

    if (musicPlayPause) {
        musicPlayPause.textContent = musicPlaying ? "Ⅱ" : "▶";
        musicPlayPause.setAttribute(
            "aria-label", musicPlaying ? t.pause : t.play
        );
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
                musicPlayPause.textContent = "Ⅱ";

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

            musicPlayPause.textContent = "▶";

            musicStatus.textContent =
                translations[currentLanguage].paused;

            setText("musicBtn", "♪");
        }
    });
}

if (musicVolume) {
    musicVolume.addEventListener("input", () => {
        music.volume = Number(musicVolume.value) / 100;
        if (musicVolumeValue) {
            musicVolumeValue.textContent = musicVolume.value + "%";
        }
    });
}

music.addEventListener("waiting", () => {
    musicStatus.textContent = translations[currentLanguage].loading;
});

music.addEventListener("playing", () => {
    musicPlaying = true;
    musicPlayPause.classList.add("active");
    musicStatus.textContent = translations[currentLanguage].playing;
    musicPlayPause.textContent = "Ⅱ";
    setText("musicBtn", "♫");
});

music.addEventListener("pause", () => {
    musicPlaying = false;
    musicPlayPause.classList.remove("active");
    musicStatus.textContent = translations[currentLanguage].paused;
    musicPlayPause.textContent = "▶";
    setText("musicBtn", "♪");
});

music.addEventListener("error", () => {
    musicPlaying = false;
    musicPlayPause.classList.remove("active");
    musicStatus.textContent = translations[currentLanguage].unavailable;
    musicPlayPause.textContent = "▶";
    setText("musicBtn", "♪");
});

// ==========================================
// AUTOMATIC BACKGROUND MUSIC
// ==========================================

const musicWelcomeStyle = document.createElement("style");

musicWelcomeStyle.textContent = `
    #musicWelcome {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: rgba(3, 10, 27, 0.76);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        opacity: 1;
        visibility: visible;
        transition: opacity .45s ease, visibility .45s ease;
    }

    #musicWelcome.hidden {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
    }

    .music-welcome-card {
        width: min(100%, 340px);
        padding: 34px 25px;
        text-align: center;
        color: #fff;
        border: 1px solid rgba(157, 234, 255, .3);
        border-radius: 26px;
        background: linear-gradient(145deg,
            rgba(20, 43, 76, .96),
            rgba(10, 18, 42, .97));
        box-shadow: 0 20px 70px rgba(0, 0, 0, .4),
                    0 0 35px rgba(110, 190, 255, .12);
        animation: musicWelcomeIn .7s ease both;
    }

    .music-welcome-icon {
        font-size: 48px;
        margin-bottom: 14px;
        animation: musicWelcomePulse 2s ease-in-out infinite;
    }

    .music-welcome-card h2 {
        margin: 0 0 10px;
        font-size: 23px;
        color: #d9f5ff;
    }

    .music-welcome-card p {
        margin: 0 0 24px;
        color: #c4d4e9;
        font-size: 14px;
        line-height: 1.6;
    }

    #musicWelcomeStart {
        width: 100%;
        border: 0;
        border-radius: 15px;
        padding: 15px 20px;
        color: #071426;
        background: linear-gradient(135deg, #9deaff, #b7a2ff);
        font-size: 16px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 7px 25px rgba(120, 205, 255, .2);
        transition: transform .2s ease, filter .2s ease;
    }

    #musicWelcomeStart:active {
        transform: scale(.96);
    }

    #musicWelcomeStart:disabled {
        opacity: .65;
        cursor: wait;
    }

    @keyframes musicWelcomeIn {
        from { opacity: 0; transform: translateY(18px) scale(.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes musicWelcomePulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.12); }
    }
`;

document.head.appendChild(musicWelcomeStyle);

const musicWelcome = document.createElement("div");
musicWelcome.id = "musicWelcome";

musicWelcome.innerHTML = `
    <div class="music-welcome-card">
        <div class="music-welcome-icon">🎵</div>
        <h2>Mujizali qish olamiga xush kelibsiz!</h2>
        <p>Bayram kayfiyatini Jingle Bells musiqasi bilan boshlaymiz.</p>
        <button id="musicWelcomeStart" type="button">
            ♫ Musiqani boshlash
        </button>
    </div>
`;

document.body.appendChild(musicWelcome);

const musicWelcomeStart = document.getElementById("musicWelcomeStart");

musicWelcomeStart.addEventListener("click", async () => {
    musicWelcomeStart.disabled = true;
    musicWelcomeStart.textContent = "♫ Musiqa yuklanmoqda...";

    try {
        music.muted = false;
        music.volume = Number(musicVolume?.value ?? 50) / 100;
        await music.play();

        musicWelcome.classList.add("hidden");

        setTimeout(() => {
            musicWelcome.remove();
            musicWelcomeStyle.remove();
        }, 500);

    } catch (error) {
        musicWelcomeStart.disabled = false;
        musicWelcomeStart.textContent = "Qayta urinish";
        console.error("Welcome music error:", error);
    }
});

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

// ==========================================
// 25. SECRET SURPRISES — MAGICAL WINTER
// ==========================================

const SECRET_GIFTS_KEY = "magicalWinter2027_secretGifts";
const SECRET_GIFT_TOTAL = 5;

const secretTranslations = {
    uz: {
        collector: "🏆 Sirli kolleksiya",
        giftFound: "Sovg‘a topildi!",
        giftAlready: "Bu sovg‘ani allaqachon topgansan!",
        giftMessage: "Ajoyib! Yashirin sovg‘ani topding. Yana izlashda davom et!",
        allFound: "BARCHA SOVG‘ALAR TOPILDI!",
        allMessage: "Siz barcha 5 ta yashirin sovg‘ani topdingiz! Haqiqiy sehrli kolleksionersiz!",
        secret: "MAXFIY SEHR!",
        secretMessage: "Siz maxfiy tugmani topdingiz! Yangi yil mo‘jizalari Sizni kutmoqda!",
        easter: "EASTER EGG OCHILDI!",
        easterMessage: "Siz maxfiy kodni topdingiz! Ajoyib!",
        close: "Yopish",
        gifts: [
            "Sehrli sovg‘a",
            "Yulduzli sovg‘a",
            "Qorli sovg‘a",
            "Baxt sovg‘asi",
            "Yangi yil mo‘jizasi"
        ]
    },

    en: {
        collector: "🏆 Secret collection",
        giftFound: "Gift discovered!",
        giftAlready: "You have already found this gift!",
        giftMessage: "Amazing! You discovered a hidden gift. Keep searching!",
        allFound: "ALL GIFTS DISCOVERED!",
        allMessage: "You found all 5 hidden gifts! You are a true magical collector!",
        secret: "SECRET MAGIC!",
        secretMessage: "You found the secret button! New Year miracles await!",
        easter: "EASTER EGG UNLOCKED!",
        easterMessage: "You discovered the secret code! Amazing!",
        close: "Close",
        gifts: [
            "Magic Gift",
            "Star Gift",
            "Snow Gift",
            "Happiness Gift",
            "New Year Miracle"
        ]
    }
};

let secretFoundGifts = [];
let secretKeyboardSequence = [];
let secretRapidTaps = 0;
let secretRapidTapTimer = null;
let secretCompletionShown = false;

const secretKeyboardCode = [
    "arrowup",
    "arrowup",
    "arrowdown",
    "arrowdown",
    "arrowleft",
    "arrowright",
    "arrowleft",
    "arrowright",
    "b",
    "a"
];

function getSecretTranslation(key) {
    const language = secretTranslations[currentLanguage]
        ? currentLanguage
        : "uz";

    return secretTranslations[language][key];
}

// ------------------------------------------
// 25.1 LOAD AND SAVE COLLECTION
// ------------------------------------------

function loadSecretCollection() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(SECRET_GIFTS_KEY) || "[]"
        );

        if (Array.isArray(saved)) {
            secretFoundGifts = [
                ...new Set(
                    saved.filter(id =>
                        Number.isInteger(id) &&
                        id >= 0 &&
                        id < SECRET_GIFT_TOTAL
                    )
                )
            ];
        }
    } catch (error) {
        console.warn("Secret collection could not be loaded:", error);
        secretFoundGifts = [];
    }
}

function saveSecretCollection() {
    try {
        localStorage.setItem(
            SECRET_GIFTS_KEY,
            JSON.stringify(secretFoundGifts)
        );
    } catch (error) {
        console.warn("Secret collection could not be saved:", error);
    }
}

// ------------------------------------------
// 25.2 SECRET STYLES
// ------------------------------------------

function injectSecretStyles() {
    if ($("secretSurprisesStyles")) return;

    const style = document.createElement("style");
    style.id = "secretSurprisesStyles";

    style.textContent = `
        .secret-gift-layer {
            position: fixed;
            inset: 0;
            z-index: 91;
            pointer-events: none;
        }

        .secret-gift {
            position: absolute;
            display: grid;
            place-items: center;
            width: 43px;
            height: 43px;
            padding: 0;
            border: 1px solid rgba(255,255,255,.65);
            border-radius: 14px;
            background: linear-gradient(145deg,#fff1bd,#e5a43d);
            box-shadow:
                0 0 12px rgba(255,205,90,.55),
                0 0 28px rgba(255,205,90,.25);
            color: #38220b;
            font-size: 23px;
            cursor: pointer;
            pointer-events: auto;
            animation: secretGiftFloat 2.8s ease-in-out infinite;
            transition: transform .25s, opacity .3s, filter .3s;
            -webkit-tap-highlight-color: transparent;
        }

        .secret-gift:active {
            transform: scale(.82);
        }

        .secret-gift.is-found {
            opacity: .35;
            filter: grayscale(1);
            animation: none;
        }

        @keyframes secretGiftFloat {
            0%,100% {
                transform: translateY(0) rotate(-4deg);
            }
            50% {
                transform: translateY(-9px) rotate(5deg);
            }
        }

        .secret-collector {
            position: fixed;
            left: 12px;
            bottom: 13px;
            z-index: 93;
            padding: 9px 12px;
            border: 1px solid rgba(255,255,255,.22);
            border-radius: 13px;
            background: rgba(5,18,38,.91);
            color: #fff;
            font: 11px/1.5 system-ui,sans-serif;
            box-shadow: 0 5px 24px rgba(0,0,0,.35);
            backdrop-filter: blur(12px);
            pointer-events: none;
        }

        .secret-collector-count {
            display: block;
            margin-top: 2px;
            color: #ffdc85;
            font-size: 14px;
            font-weight: 900;
        }

        .secret-button {
            position: fixed;
            right: 14px;
            bottom: 13px;
            z-index: 94;
            width: 49px;
            height: 49px;
            display: grid;
            place-items: center;
            border: 1px solid rgba(255,255,255,.55);
            border-radius: 50%;
            background: linear-gradient(145deg,#7753d2,#c078ed);
            color: white;
            font-size: 26px;
            cursor: pointer;
            box-shadow: 0 0 18px rgba(167,107,255,.6);
            animation: secretButtonPulse 2.1s ease-in-out infinite;
            -webkit-tap-highlight-color: transparent;
        }

        @keyframes secretButtonPulse {
            0%,100% {
                transform: scale(1);
                box-shadow: 0 0 15px rgba(167,107,255,.45);
            }
            50% {
                transform: scale(1.08);
                box-shadow: 0 0 30px rgba(190,135,255,.85);
            }
        }

        .secret-modal {
            position: fixed;
            inset: 0;
            z-index: 110;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0,0,0,.76);
            backdrop-filter: blur(10px);
        }

        .secret-modal.active {
            display: flex;
            animation: secretModalFade .25s ease;
        }

        @keyframes secretModalFade {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .secret-modal-card {
            width: min(360px,100%);
            padding: 28px 22px 23px;
            border: 1px solid rgba(255,255,255,.35);
            border-radius: 23px;
            background:
                radial-gradient(circle at top,rgba(135,113,255,.22),transparent 60%),
                linear-gradient(145deg,#102b4b,#21143f);
            color: white;
            text-align: center;
            box-shadow: 0 0 55px rgba(150,110,255,.35);
            animation: secretModalPop .35s cubic-bezier(.2,.8,.2,1);
        }

        @keyframes secretModalPop {
            from {
                opacity: 0;
                transform: scale(.78) translateY(18px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        .secret-modal-icon {
            margin-bottom: 9px;
            font-size: 57px;
            filter: drop-shadow(0 0 15px rgba(255,220,130,.45));
        }

        .secret-modal-card h2 {
            margin: 8px 0 10px;
            color: #ffe29a;
            font-size: 20px;
        }

        .secret-modal-card p {
            margin: 0;
            color: rgba(255,255,255,.9);
            font-size: 13px;
            line-height: 1.7;
        }

        .secret-modal-close {
            margin-top: 20px;
            padding: 11px 27px;
            border: 0;
            border-radius: 30px;
            background: linear-gradient(110deg,#ffe6a0,#f5bd65);
            color: #21152c;
            font-weight: 800;
            cursor: pointer;
        }

        .secret-particle {
            position: fixed;
            z-index: 108;
            pointer-events: none;
            font-size: 20px;
            animation: secretParticleFly 1.35s ease-out forwards;
        }

        @keyframes secretParticleFly {
            to {
                opacity: 0;
                transform:
                    translate(var(--secret-x),var(--secret-y))
                    scale(.2)
                    rotate(180deg);
            }
        }

        @media(max-width:480px) {
            .secret-gift {
                width: 37px;
                height: 37px;
                font-size: 20px;
                border-radius: 12px;
            }

            .secret-collector {
                left: 8px;
                bottom: 9px;
                padding: 7px 9px;
                font-size: 10px;
            }

            .secret-button {
                right: 9px;
                bottom: 9px;
                width: 44px;
                height: 44px;
            }
        }

        @media(prefers-reduced-motion:reduce) {
            .secret-gift,
            .secret-button {
                animation: none;
            }
        }
    `;

    document.head.appendChild(style);
}

// ------------------------------------------
// 25.3 SECRET MODAL
// ------------------------------------------

function createSecretModal() {
    if ($("secretModal")) return;

    const modal = document.createElement("div");

    modal.id = "secretModal";
    modal.className = "secret-modal";

    modal.innerHTML = `
        <div class="secret-modal-card" role="dialog"
             aria-modal="true" aria-labelledby="secretModalTitle">

            <div class="secret-modal-icon" id="secretModalIcon">🎁</div>

            <h2 id="secretModalTitle"></h2>

            <p id="secretModalMessage"></p>

            <button type="button"
                class="secret-modal-close"
                id="secretModalClose">
                Yopish
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    $("secretModalClose").addEventListener("click", closeSecretModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeSecretModal();
        }
    });
}

function showSecretModal(icon, title, message) {
    createSecretModal();

    $("secretModalIcon").textContent = icon;
    $("secretModalTitle").textContent = title;
    $("secretModalMessage").textContent = message;
    $("secretModalClose").textContent = getSecretTranslation("close");

    $("secretModal").classList.add("active");

    playEffect("gift");
}

function closeSecretModal() {
    $("secretModal")?.classList.remove("active");
}

// ------------------------------------------
// 25.4 SECRET PARTICLES
// ------------------------------------------

function createSecretParticles(x, y, amount = 25) {
    const symbols = ["✨", "⭐", "❄️", "💫", "🎊", "🌟"];

    for (let i = 0; i < amount; i++) {
        const particle = document.createElement("span");

        particle.className = "secret-particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = x + "px";
        particle.style.top = y + "px";

        particle.style.setProperty(
            "--secret-x",
            (Math.random() * 240 - 120) + "px"
        );

        particle.style.setProperty(
            "--secret-y",
            (Math.random() * 240 - 120) + "px"
        );

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 1450);
    }
}

// ------------------------------------------
// 25.5 SECRET COLLECTOR
// ------------------------------------------

function updateSecretCollector() {
    const counter = $("secretCollectorCount");

    if (counter) {
        counter.textContent =
            `${secretFoundGifts.length}/${SECRET_GIFT_TOTAL}`;
    }

    document.querySelectorAll(".secret-gift").forEach(button => {
        const id = Number(button.dataset.secretGift);

        const found = secretFoundGifts.includes(id);

        button.classList.toggle("is-found", found);
        button.textContent = found ? "✓" : "🎁";

        button.setAttribute(
            "aria-label",
            found
                ? `Found gift ${id + 1}`
                : `Hidden gift ${id + 1}`
        );
    });
}

function createSecretCollector() {
    if ($("secretCollector")) return;

    const collector = document.createElement("div");

    collector.id = "secretCollector";
    collector.className = "secret-collector";

    collector.innerHTML = `
        <div id="secretCollectorTitle"></div>
        <strong class="secret-collector-count"
            id="secretCollectorCount">0/5</strong>
    `;

    document.body.appendChild(collector);

    updateSecretLanguage();
    updateSecretCollector();
}

// ------------------------------------------
// 25.6 LANGUAGE UPDATE FOR SECRET FEATURES
// ------------------------------------------

function updateSecretLanguage() {
    const title = $("secretCollectorTitle");
    const button = $("secretButton");

    if (title) {
        title.textContent = getSecretTranslation("collector");
    }

    if (button) {
        button.title = getSecretTranslation("secret");
        button.setAttribute(
            "aria-label",
            getSecretTranslation("secret")
        );
    }

    const closeButton = $("secretModalClose");

    if (closeButton) {
        closeButton.textContent = getSecretTranslation("close");
    }

    updateSecretCollector();
}

// ------------------------------------------
// 25.7 HIDDEN GIFTS
// ------------------------------------------

const secretGiftPositions = [
    { top: "21%", left: "7%" },
    { top: "38%", right: "8%" },
    { top: "59%", left: "8%" },
    { top: "75%", right: "11%" },
    { top: "46%", left: "48%" }
];

function openSecretGift(id, button) {
    if (secretFoundGifts.includes(id)) {
        showSecretModal(
            "✨",
            getSecretTranslation("giftFound"),
            getSecretTranslation("giftAlready")
        );

        return;
    }

    secretFoundGifts.push(id);
    saveSecretCollection();
    updateSecretCollector();

    const rect = button.getBoundingClientRect();

    createSecretParticles(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        38
    );

    launchFireworks(3);
    playEffect("celebrate");

    const giftName = getSecretTranslation("gifts")[id];

    showSecretModal(
        "🎁",
        giftName,
        getSecretTranslation("giftMessage")
    );

    if (
        secretFoundGifts.length === SECRET_GIFT_TOTAL &&
        !secretCompletionShown
    ) {
        secretCompletionShown = true;

        setTimeout(() => {
            launchFireworks(10);

            createSecretParticles(
                innerWidth / 2,
                innerHeight / 2,
                65
            );

            showSecretModal(
                "🏆",
                getSecretTranslation("allFound"),
                getSecretTranslation("allMessage")
            );

            playEffect("celebrate");
        }, 1100);
    }
}

function createSecretGifts() {
    if ($("secretGiftLayer")) return;

    const layer = document.createElement("div");

    layer.id = "secretGiftLayer";
    layer.className = "secret-gift-layer";

    secretGiftPositions.forEach((position, id) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "secret-gift";
        button.dataset.secretGift = String(id);
        button.textContent = secretFoundGifts.includes(id) ? "✓" : "🎁";

        button.setAttribute("aria-label", `Hidden gift ${id + 1}`);

        Object.assign(button.style, position);

        button.addEventListener("click", () => {
            openSecretGift(id, button);
        });

        layer.appendChild(button);
    });

    document.body.appendChild(layer);

    updateSecretCollector();
}

// ------------------------------------------
// 25.8 SECRET BUTTON
// ------------------------------------------

function triggerSecretCelebration() {
    launchFireworks(12);

    createSecretParticles(
        innerWidth / 2,
        innerHeight / 2,
        55
    );

    showSecretModal(
        "🌟",
        getSecretTranslation("secret"),
        getSecretTranslation("secretMessage")
    );

    playEffect("celebrate");
}

function createSecretButton() {
    if ($("secretButton")) return;

    const button = document.createElement("button");

    button.type = "button";
    button.id = "secretButton";
    button.className = "secret-button";
    button.textContent = "✦";

    document.body.appendChild(button);

    button.addEventListener("click", () => {
        triggerSecretCelebration();

        // Mobil qurilmada 7 marta tez bosish ham Easter Egg ochadi.
        secretRapidTaps++;

        clearTimeout(secretRapidTapTimer);

        secretRapidTapTimer = setTimeout(() => {
            secretRapidTaps = 0;
        }, 1800);

        if (secretRapidTaps >= 7) {
            secretRapidTaps = 0;

            showSecretModal(
                "🔓",
                getSecretTranslation("easter"),
                getSecretTranslation("easterMessage")
            );

            launchFireworks(15);

            createSecretParticles(
                innerWidth / 2,
                innerHeight / 2,
                70
            );
        }
    });

    updateSecretLanguage();
}

// ------------------------------------------
// 25.9 KEYBOARD EASTER EGG
// ------------------------------------------

function listenForSecretKeyboardCode() {
    document.addEventListener("keydown", event => {
        if (
            event.target instanceof HTMLInputElement ||
            event.target instanceof HTMLTextAreaElement ||
            event.target instanceof HTMLSelectElement ||
            event.isComposing
        ) {
            return;
        }

        secretKeyboardSequence.push(event.key.toLowerCase());

        if (secretKeyboardSequence.length > secretKeyboardCode.length) {
            secretKeyboardSequence.shift();
        }

        const matched = secretKeyboardCode.every(
            (key, index) => secretKeyboardSequence[index] === key
        );

        if (!matched) return;

        secretKeyboardSequence = [];

        showSecretModal(
            "🔐",
            getSecretTranslation("easter"),
            getSecretTranslation("easterMessage")
        );

        launchFireworks(15);

        createSecretParticles(
            innerWidth / 2,
            innerHeight / 2,
            70
        );

        playEffect("celebrate");
    });
}

// ------------------------------------------
// 25.10 INITIALIZE SECRET SURPRISES
// ------------------------------------------

function initializeSecretSurprises() {
    loadSecretCollection();

    injectSecretStyles();

    createSecretModal();
    createSecretGifts();
    createSecretCollector();
    createSecretButton();

    listenForSecretKeyboardCode();

    updateSecretLanguage();
    updateSecretCollector();

    console.log(
        "%c🎁 SECRET SURPRISES ACTIVATED",
        "color:#ffd76b;font-size:16px;font-weight:bold;"
    );

    console.log(
        "%c🏆 Secret Collector: " +
        secretFoundGifts.length +
        "/" +
        SECRET_GIFT_TOTAL,
        "color:#8bdcff;font-size:12px;"
    );

    console.log(
        "%c🔐 Easter Egg listener ready",
        "color:#b9a0ff;font-size:12px;"
    );
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeSecretSurprises,
        { once: true }
    );
} else {
    initializeSecretSurprises();
}

// ==========================================
// END — NEW YEAR 2027 MAGICAL WINTER
// ==========================================
