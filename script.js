/*
 * Calendrier de l'Avent — personnalise les 24 objets ci-dessous.
 * unlockDate utilise le mois JavaScript (11 = décembre). Les cases
 * précédentes restent accessibles après leur date d'ouverture.
 */
const calendarDays = [
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Quelle est ta boisson préférée ? 🥤", answer: "Fanta fruit du dragon", exact: true, success: "Maintenant trouve-le", miniGame: { kind: "sequence", sequence: ["🍊", "🥤", "✨", "❤️", "🍊", "🌟", "💖", "✨"] } },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", dotPuzzle: true, prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["💌", "🎄", "☕", "🌹", "🎁", "✨", "🕯️", "💖", "💌", "🎄", "☕", "🌹", "🎁", "✨", "🕯️", "💖"], dotPrompt: "Relie les points dans l’ordre pour découvrir la forme.", shapeQuestion: "Quelle forme as-tu reliée ?", shapeAnswer: "Blender", success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddleChoice", prompt: "Je peux être décorative ou d'allumage", answer: "Bougie", exact: true, choicePrompt: "Quelle est ma représentation de Noël préférée ?", options: ["Renne", "Bonhomme de neige", "Père Noël"], correct: 1, success: "Maintenant trouve-le", miniGame: { kind: "blowCandles" } },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je vais te faire du bien et te donner une peau magnifiquement douce mais à quel endroit ? 🎭", answer: "Visage", acceptedAnswers: ["Visage", "Le visage"], exact: true, scratchAfterAnswer: true, scratchTitle: "Une dernière surprise", scratchPrompt: "Gratte la carte pour découvrir ton message.", revealText: "Maintenant trouve-le", success: "Maintenant trouve-le" },
  { title: "Remets les mots en ordre", retryTitle: "Dommage... Réessaye ❤️", successTitle: "Bravo souuu ! ❤️", type: "wordOrderRiddle", prompt: "Remets les mots dans le bon ordre.", words: ["Olympe", "On", "Mont", "s'est", "la", "embrassés", "fois", "première", "au", "pour"], solution: ["On", "s'est", "embrassés", "pour", "la", "première", "fois", "au", "Mont", "Olympe"], riddlePrompt: "Quelle forme ont tes bonbons préférés ?", riddleAnswer: "Tubes", success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis une boisson avec des petits bouts dedans d'un de tes fruits préférés 🥤", answer: "Mogu mogu mangue", exact: true, success: "Maintenant trouve-le", miniGame: { kind: "heartTap", taps: 25, seconds: 3 } },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["🌹", "✨", "💖", "🍓", "🌷", "💌", "🌟", "🦋", "🌹", "✨", "💖", "🍓", "🌷", "💌", "🌟", "🦋"], riddlePrompt: "Je suis une boisson en édition spéciale de la même marque que la boisson de la case 1, trouve le goût 🥤", acceptedAnswers: ["Fanta cerise"], success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je tiens chaud et ton copain en a tout le temps sur lui", answer: "Chaussettes", acceptedAnswers: ["Chaussettes", "Des chaussettes"], success: "Maintenant trouve-le", miniGame: { kind: "swipe", sequence: ["right", "up", "left", "down", "right", "down", "left"] } },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Quand l’hiver arrive, je quitte souvent un tiroir pour m’enrouler autour de toi. Je ne ferme aucun manteau, mais je protège l’endroit qui relie ta tête à tes épaules. Qui suis-je ?", answer: "Une écharpe", acceptedAnswers: ["Une écharpe", "Une echarpe", "Echarpe", "Écharpe"], success: "Tu as gagné le droit de me faire faire ce que tu veux pendant 1h ❤️", scratchAfterAnswer: true, scratchTitle: "Une dernière surprise", scratchPrompt: "Gratte la carte pour découvrir ton message.", revealText: "Tu as gagné le droit de me faire faire ce que tu veux pendant 1h ❤️" },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪", "🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪"], cardsMobile: ["🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪", "🌹", "✨", "💖", "🍓", "🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪", "🌹", "✨", "💖", "🍓"], riddlePrompt: "Je mets en joie tous les enfants allemands. Qui suis-je ?", acceptedAnswers: ["Kinder Joy", "Kinder joy"], success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis une boisson avec des petits bouts dedans d'un fruit rose et exotique 🥤", answer: "Mogu mogu litchi", exact: true, success: "Maintenant trouve-le", miniGame: { kind: "sequence", sequence: ["🌸", "💗", "🥤", "🌸", "🍒", "✨", "💗", "🌙", "💐"] } },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis pratique au quotidien et extensible", answer: "Elastique", acceptedAnswers: ["Elastique", "Un élastique", "Un elastique", "Élastique"], success: "Maintenant trouve-le", miniGame: { kind: "stopMarker", target: 68, tolerance: 3 } },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Quelle est mon poids actuel ?", answer: "72", exact: true, answerType: "weightSlider", followupPrompt: "Je vais te faire du bien et te donner une peau magnifiquement douce mais à quel endroit ? 🎭", followupAnswers: ["Pieds", "Les pieds"], success: "Maintenant trouve-le" },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪", "🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪"], riddlePrompt: "Tu m'as dit que tu en avais grandement besoin, je suis une représentation de Noël, laquelle ?", acceptedAnswers: ["Sapin", "sapin", "Un sapin", "un sapin"], success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis un mélange de ce que tu n’aimes pas et de ce à quoi tu es allergique, pourtant je suis quelque chose que tu aimes. Qui suis-je ?", answer: "Sirop banane kiwi", acceptedAnswers: ["Sirop banane kiwi", "Sirop kiwi banane"], success: "Tu as gagné 10 min de massage de la tête ❤️", preMiniGameChoice: { prompt: "Quelle était le nom de mon chat ?", options: ["Clodibulle", "Claudibulle", "Clodibule", "Claudibule"], correct: 0 }, miniGame: { kind: "hold", durationMs: 1500 } },
  { title: "Remets les mots en ordre", retryTitle: "Dommage... Réessaye ❤️", answerRetryTitle: "Ah.. bah c'est pas ça donc réessaye.. 😅", successTitle: "Bravo souuu ! ❤️", type: "wordOrderRiddle", prompt: "Remets les mots dans le bon ordre.", words: ["Twix", "Nous", "chiens", "adore", "Nouille", "avons", "2", "et", "qu'on", ":", "adoptés"], solution: ["Nous", "avons", "adoptés", "2", "chiens", "qu'on", "adore", ":", "Twix", "et", "Nouille"], riddlePrompt: "Je suis une représentation de Noël, la même que celle de la case 3. Qui suis-je ?", riddleAnswer: "Bonhomme de neige", acceptedAnswers: ["Bonhomme de neige"], success: "Maintenant trouve-le" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis tout mignonne et souvent représentée par un ours", answer: "Une peluche", acceptedAnswers: ["Une peluche", "Peluche"], success: "Maintenant trouve-le", miniGame: { kind: "swipe", sequence: ["down", "right", "up", "left", "down", "left", "up", "right", "down", "left"] } },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", scratchAfterRiddle: true, riddlePrompt: "Je suis une boisson que tu as déjà eu avec un goût de pipi de chat. Qui suis-je ?", acceptedAnswers: ["Fanta cassis"], prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["💌", "🌙", "🎀", "🌸", "✨", "💗", "🧸", "⭐", "💌", "🌙", "🎀", "🌸", "✨", "💗", "🧸", "⭐"], scratchTitle: "Une surprise pour toi", scratchPrompt: "Gratte la carte pour découvrir ton cadeau.", revealText: "Tu as gagné le repas de ton choix ce soir ❤️", success: "Tu as gagné le repas de ton choix ce soir ❤️" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je sers à maintenir quelque chose et je suis commune aux crabes et au linge", answer: "Pince", acceptedAnswers: ["Pince", "Une pince"], success: "Maintenant trouve-le", miniGame: { kind: "stopMarker", target: 34, tolerance: 3 } },
  { title: "À ton avis ?", wordOrderTitle: "Remets les mots en ordre", retryTitle: "Dommage... Réessaye ❤️", successTitle: "Bravo souuu ! ❤️", type: "riddleWordOrder", prompt: "Je suis la suite de \"pé\" et le début de \"immo\" qui suis-je ?", answer: "Tasse", acceptedAnswers: ["Tasse"], exact: true, checkAtEnd: true, orderPrompt: "Remets les mots dans le bon ordre.", words: ["2025", "Nous", "23", "depuis", "fiancés", "le", "décembre", "sommes"], solution: ["Nous", "sommes", "fiancés", "depuis", "le", "23", "décembre", "2025"], success: "Tu dois maintenant trouver ton cadeau ❤️" },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Je suis une boisson avec des petits bouts dedans d'un gros fruit orange à l'intérieur 🥤", answer: "Mogu mogu melon", exact: true, success: "Maintenant trouve-le", miniGame: { kind: "sequence", sequence: ["🍈", "🥤", "⭐", "💚", "🍈", "✨", "🥤", "💚", "🌟", "🍈"] } },
  { title: "À ton avis ?", successTitle: "Bravo souuu ! ❤️", type: "riddle", prompt: "Quelle est la taille exacte de mon engin quand il est en marche ?", answer: "17", exact: true, answerType: "measureSlider", sliderMin: 0, sliderMax: 30, sliderUnit: "cm", followupPrompt: "Je vais te faire du bien et te donner une peau magnifiquement douce mais à quel endroit ? 🎭", followupAnswers: ["Visage", "Le visage"], success: "Maintenant trouve-le" },
  { title: "Retrouve les paires", successTitle: "Bravo souuu ! ❤️", type: "memory", prompt: "Retourne les cartes et retrouve les huit paires.", cards: ["🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪", "🎁", "❄️", "⭐", "☃️", "🧣", "🕯️", "🎄", "🍪"], riddlePrompt: "JE suis un sorcier à lunettes avec un éclair sur le front", acceptedAnswers: ["Harry Potter"], finalChallenge: true, success: "Maintenant trouve-le" },
  { title: "Joyeux Noël ❤️", type: "riddle", prompt: "Beaucoup de gens m'ont demandé beaucoup de choses, je suis à la fois un cul et une grosse boule. On peut être dans moi quand on est étourdi, et on peut aimer quelqu'un jusqu'à moi puis faire demi-tour.", acceptedAnswers: ["La lune", "Lune"], success: "24 petites cases pour te faire plaisir mon zamoureuse ❤️", miniGame: { kind: "hold", durationMs: 2000 } }
];

const STORAGE_KEY = "calendrier-avent-progression-v1";
const CASE_SWAP_MIGRATION_KEY = "calendrier-avent-cases-7-16-inversees-v1";
const CASE_SWAP_8_18_MIGRATION_KEY = "calendrier-avent-cases-8-18-inversees-v1";
const CASE_SWAP_8_9_MIGRATION_KEY = "calendrier-avent-cases-8-9-inversees-v1";
const CASE_SWAP_10_16_MIGRATION_KEY = "calendrier-avent-cases-10-16-inversees-v1";
const CASE_15_RIDDLE_MIGRATION_KEY = "calendrier-avent-case-15-enigme-kiwi-v1";
const CASE_20_TASSE_MIGRATION_KEY = "calendrier-avent-case-20-tasse-v1";
const CASE_23_HARRY_POTTER_MIGRATION_KEY = "calendrier-avent-case-23-harry-potter-v1";
const CASE_24_MOON_RIDDLE_MIGRATION_KEY = "calendrier-avent-case-24-lune-v1";
const OPENING_STORAGE_KEY = "calendrier-avent-premiere-ouverture-v1";
const CASE_2_COMPLETE_KEY = "calendrier-avent-case-2-beauty-blender-v1";
const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-content");
const dayLabel = document.getElementById("day-label");
const dateMessage = document.getElementById("date-message");
let openedDays = loadProgress();
let activeDay = null;
const previewAccess = new URLSearchParams(window.location.search).get("apercu") === "1";
let previewMode = previewAccess;
let activeGameTimer = null;
let activeSuccessTimeout = null;
const configuredDays = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]);
const previewCompletedDays = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]);
const previewAnswers = {
  1: "Fanta fruit du dragon",
  2: "Blender",
  3: "Bougie → Bonhomme de neige",
  4: "Visage / Le visage",
  5: "On s'est embrassés pour la première fois au Mont Olympe → Tubes",
  6: "Mogu mogu mangue",
  7: "Fanta cerise",
  8: "Chaussettes / Des chaussettes",
  9: "1h ce que tu veux",
  10: "Kinder Joy / Kinder joy",
  11: "Mogu mogu litchi",
  12: "Élastique",
  13: "72 kg → Pieds / Les pieds",
  14: "Kinder Joy / Kinder joy",
  15: "Massage tête",
  16: "Nous avons adoptés 2 chiens qu'on adore : Twix et Nouille → Un massage / Massage",
  17: "Une peluche / Peluche",
  18: "Repas",
  19: "Pince",
  20: "Tasse → Nous sommes fiancés depuis le 23 décembre 2025",
  21: "Mogu mogu melon",
  22: "17 cm → Visage / Le visage",
  23: "Harry Potter",
  24: "La lune / Lune"
};

function loadProgress() {
  try {
    const parsed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").filter(n => Number.isInteger(n) && n >= 1 && n <= 24));
    try {
      if (localStorage.getItem(CASE_SWAP_MIGRATION_KEY) !== "1") {
        parsed.delete(7);
        parsed.delete(16);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_SWAP_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_SWAP_8_18_MIGRATION_KEY) !== "1") {
        parsed.delete(8);
        parsed.delete(18);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_SWAP_8_18_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_SWAP_8_9_MIGRATION_KEY) !== "1") {
        parsed.delete(8);
        parsed.delete(9);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_SWAP_8_9_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_SWAP_10_16_MIGRATION_KEY) !== "1") {
        parsed.delete(10);
        parsed.delete(16);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_SWAP_10_16_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_15_RIDDLE_MIGRATION_KEY) !== "1") {
        parsed.delete(15);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_15_RIDDLE_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_20_TASSE_MIGRATION_KEY) !== "1") {
        parsed.delete(20);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_20_TASSE_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_23_HARRY_POTTER_MIGRATION_KEY) !== "1") {
        parsed.delete(23);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_23_HARRY_POTTER_MIGRATION_KEY, "1");
      }
      if (localStorage.getItem(CASE_24_MOON_RIDDLE_MIGRATION_KEY) !== "1") {
        parsed.delete(24);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...parsed]));
        localStorage.setItem(CASE_24_MOON_RIDDLE_MIGRATION_KEY, "1");
      }
    } catch { /* La progression locale reste utilisable même sans accès au stockage. */ }
    return parsed;
  } catch { return new Set(); }
}
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedDays])); }
  catch { /* Le calendrier reste utilisable si le stockage est désactivé. */ }
}
function todayNumber() {
  const now = new Date();
  return now.getMonth() === 11 ? Math.min(now.getDate(), 24) : (now.getMonth() > 11 ? 24 : 0);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function renderCalendar() {
  const available = previewMode ? 24 : todayNumber();
  calendar.innerHTML = "";
  calendarDays.forEach((day, index) => {
    const number = index + 1;
    const isOpen = openedDays.has(number);
    const isLocked = number > available && !isOpen;
    const previewAnswer = previewMode ? previewAnswers[number] : "";
    const button = document.createElement("button");
    button.type = "button";
    button.className = `day${isOpen ? " opened" : ""}${isLocked ? " locked" : " available"}${previewMode && configuredDays.has(number) ? " preview-configured" : ""}${previewMode && previewCompletedDays.has(number) ? " preview-completed" : ""}${previewAnswer ? " preview-answer" : ""}`;
    button.setAttribute("aria-label", `Jour ${number}${isLocked ? ", pas encore disponible" : ""}${previewAnswer ? `, réponse en aperçu : ${previewAnswer}` : ""}`);
    button.setAttribute("aria-disabled", String(isLocked));
    button.innerHTML = `<span class="day-number">${number}</span>${previewAnswer ? `<span class="day-answer">${escapeHTML(previewAnswer)}</span>` : ""}<span class="day-symbol">${isOpen ? "✦" : isLocked ? "♡" : "✧"}</span>`;
    button.addEventListener("click", () => { if (isLocked) showLockedDay(number); else openDay(number); });
    calendar.appendChild(button);
  });
  const previewButton = document.getElementById("preview-toggle");
  previewButton.classList.toggle("hidden", !previewAccess);
  previewButton.setAttribute("aria-pressed", String(previewMode));
  previewButton.textContent = previewMode ? "Quitter l’aperçu" : "Aperçu";
  document.getElementById("preview-opening-replay").classList.toggle("hidden", !previewMode);
  dateMessage.textContent = available ? `Rendez-vous le ${available}${available === 1 ? "er" : ""} décembre pour ta surprise du jour ❤️` : "Rendez-vous le 1er décembre pour la première surprise ❤️";
}
function showLockedDay(number) {
  if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
  const now = new Date();
  const unlockTime = new Date(now.getFullYear(), 11, number, 0, 0, 0, 0);
  dayLabel.textContent = number === 1 ? "Ouverture le 1er décembre" : `Ouverture le ${number} décembre`;
  modalTitle.textContent = "Encore un peu de patience ❤️";
  modal.classList.remove("hidden");
  modalBody.innerHTML = `<p>Cette surprise s’ouvrira à minuit le ${number} décembre.</p><div class="locked-countdown" role="timer"><div><strong id="countdown-days">00</strong><span>jours</span></div><div><strong id="countdown-hours">00</strong><span>heures</span></div><div><strong id="countdown-minutes">00</strong><span>minutes</span></div><div><strong id="countdown-seconds">00</strong><span>secondes</span></div></div>`;
  const updateCountdown = () => {
    const remaining = Math.max(0, unlockTime.getTime() - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const values = { "countdown-days": days, "countdown-hours": hours, "countdown-minutes": minutes, "countdown-seconds": seconds };
    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = String(value).padStart(2, "0");
    });
    if (remaining === 0) {
      if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
      renderCalendar();
      modalTitle.textContent = "C’est le grand jour ! ❤️";
      modalBody.innerHTML = `<p>La case du ${number} décembre est maintenant disponible.</p><button id="open-unlocked-day" class="game-button" type="button">Ouvrir la case</button>`;
      document.getElementById("open-unlocked-day").addEventListener("click", () => { closeModal(); openDay(number); });
    }
  };
  updateCountdown();
  if (unlockTime.getTime() > Date.now()) activeGameTimer = window.setInterval(updateCountdown, 1000);
  document.getElementById("close-modal").focus();
}
function openDay(number) {
  activeDay = number;
  const day = calendarDays[number - 1];
  dayLabel.textContent = number === 1 ? "1er décembre" : `${number} décembre`;
  modalTitle.textContent = day.title;
  modal.classList.remove("hidden");
  if (day.preMiniGameChoice) renderPreMiniGameChoice(day, number);
  else if (day.miniGame) renderMiniGame(day, number);
  else renderDayContent(day, number);
  document.getElementById("close-modal").focus();
}
function renderDayContent(day, number) {
  modalTitle.textContent = day.title;
  if (day.type === "riddle") renderRiddle(day, number);
  else if (day.type === "riddleWordOrder") renderRiddleWordOrder(day, number);
  else if (day.type === "riddleChoice") renderRiddleChoice(day, number);
  else if (day.type === "choice") renderChoice(day, number);
  else if (day.type === "memory") renderMemory(day, number);
  else if (day.type === "wordOrder" || day.type === "wordOrderRiddle") renderWordOrder(day, number);
  else if (day.type === "scratch") renderScratch(day, number);
  else showSuccess(day.text || "[Ajoute ton texte personnalisé ici.]", number);
}
function renderPreMiniGameChoice(day, number) {
  const choice = day.preMiniGameChoice;
  modalTitle.textContent = "À toi de répondre";
  const options = choice.options.map((option, index) => `<button class="choice-button" type="button" data-pre-choice="${index}">${escapeHTML(option)}</button>`).join("");
  modalBody.innerHTML = `<p>${escapeHTML(choice.prompt)}</p><div class="choice-list">${options}</div><p id="game-feedback" class="game-feedback" aria-live="polite"></p>`;
  modalBody.querySelectorAll("[data-pre-choice]").forEach(button => button.addEventListener("click", () => {
    if (Number(button.dataset.preChoice) === Number(choice.correct)) renderMiniGame(day, number);
    else document.getElementById("game-feedback").textContent = "Pas tout à fait… essaie encore ✨";
  }));
}
function showSuccess(message, number) {
  const day = calendarDays[number - 1];
  const finalMessage = message ?? day.success ?? day.text ?? "Bravo, tu as trouvé ! ❤️";
  if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
  if (activeSuccessTimeout) { window.clearTimeout(activeSuccessTimeout); activeSuccessTimeout = null; }
  if (!previewMode) {
    openedDays.add(number);
    saveProgress();
  }
  renderCalendar();
  modalTitle.textContent = "Un cadeau s’ouvre pour toi…";
  modalBody.innerHTML = `<div class="success-gift-scene" aria-hidden="true"><span class="success-gift-sparkle sparkle-left">✦</span><span class="success-gift-sparkle sparkle-right">✧</span><span class="success-gift-heart">❤️</span><div class="success-gift-box"><span class="success-gift-ribbon ribbon-vertical"></span><span class="success-gift-ribbon ribbon-horizontal"></span><span class="success-gift-lid"><i></i><b></b><em></em></span></div></div><p class="success-gift-caption">Une dernière surprise pour toi…</p>`;
  activeSuccessTimeout = window.setTimeout(() => {
    activeSuccessTimeout = null;
    modalTitle.textContent = day.successTitle || day.title;
    modalBody.innerHTML = `<p>${escapeHTML(finalMessage).replace(/\n/g, "<br>")}</p><p class="success-mark" aria-hidden="true">✦</p>`;
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1550);
}
function showWrongAnswer(day, retry, title = "T'es NUUUULLE 🤬") {
  modalTitle.textContent = title;
  modalBody.innerHTML = '<button id="retry-answer" class="game-button" type="button">Recommencer</button>';
  document.getElementById("retry-answer").addEventListener("click", () => {
    modalTitle.textContent = day.title;
    retry();
  });
}
function renderMiniGame(day, number) {
  if (openedDays.has(number) && !previewMode) return showSuccess(day.success, number);
  const kind = day.miniGame.kind;
  if (kind === "sequence") renderTapSequence(day, number);
  else if (kind === "heartTap") renderHeartTap(day, number);
  else if (kind === "slider") renderSliderMiniGame(day, number);
  else if (kind === "swipe") renderSwipeMiniGame(day, number);
  else if (kind === "stopMarker") renderStopMarkerGame(day, number);
  else if (kind === "hold") renderHoldGame(day, number);
  else if (kind === "blowCandles") renderBlowCandles(day, number);
}
function renderBlowCandles(day, number) {
  modalTitle.textContent = "Souffle les bougies";
  modalBody.innerHTML = `<p>Fais glisser ton doigt de gauche à droite pour souffler les cinq flammes ✨</p><div id="candle-sweep" class="candle-game-area" role="button" tabindex="0" aria-label="Glisse de gauche à droite sur les cinq bougies"><div class="candle-row">${Array.from({ length: 5 }, (_, index) => `<span class="candle-item" aria-hidden="true"><i class="candle-flame" style="--flame-index:${index}">🔥</i><b>🕯️</b></span>`).join("")}</div><span class="candle-sweep-hint">Glisse ici pour souffler</span></div><p id="candle-feedback" class="game-feedback" aria-live="polite">Prête ? À toi de souffler !</p>`;
  const area = document.getElementById("candle-sweep");
  let start = null;
  let finished = false;
  const blowOut = () => {
    if (finished) return;
    finished = true;
    area.classList.add("candles-blown");
    area.setAttribute("aria-label", "Les cinq flammes sont soufflées");
    document.getElementById("candle-feedback").textContent = "Les bougies sont soufflées ! ✨";
    window.setTimeout(() => continueToDayContent(day, number), 850);
  };
  area.addEventListener("pointerdown", event => {
    if (finished) return;
    start = { x: event.clientX, y: event.clientY };
    area.setPointerCapture(event.pointerId);
  });
  area.addEventListener("pointerup", event => {
    if (!start || finished) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (dx > Math.max(70, area.clientWidth * 0.42) && dx > Math.abs(dy) * 1.2) blowOut();
    else document.getElementById("candle-feedback").textContent = "Balaye bien les flammes de gauche à droite ✨";
  });
  area.addEventListener("pointercancel", () => { start = null; });
  area.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); blowOut(); }
  });
}
function continueToDayContent(day, number) {
  if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
  modalTitle.textContent = day.title;
  renderDayContent(day, number);
}
function renderSwipeMiniGame(day, number) {
  const arrows = { left: "←", right: "→", up: "↑", down: "↓" };
  let next = 0;
  let startPoint = null;
  modalTitle.textContent = "Suis les gestes";
  modalBody.innerHTML = `<p id="swipe-instructions">Mémorise les gestes, puis reproduis-les dans le même ordre.</p><div id="swipe-pattern" class="sequence-pattern">${day.miniGame.sequence.map(direction => `<span>${arrows[direction]}</span>`).join("")}</div><button id="swipe-start" class="game-button" type="button">J’ai mémorisé</button>`;
  document.getElementById("swipe-start").addEventListener("click", () => {
    modalBody.innerHTML = `<p>Reproduis la séquence sans aide.</p><p id="swipe-progress" class="game-feedback" aria-live="polite">0 / ${day.miniGame.sequence.length}</p><div id="swipe-area" class="gesture-area">Glisse ici</div>`;
    const area = document.getElementById("swipe-area");
  area.addEventListener("pointerdown", event => {
    startPoint = { x: event.clientX, y: event.clientY };
    area.setPointerCapture(event.pointerId);
  });
  area.addEventListener("pointerup", event => {
    if (!startPoint) return;
    const dx = event.clientX - startPoint.x;
    const dy = event.clientY - startPoint.y;
    startPoint = null;
    if (Math.hypot(dx, dy) < 35) return;
    const direction = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    if (direction !== day.miniGame.sequence[next]) return showWrongAnswer(day, () => renderSwipeMiniGame(day, number));
    next += 1;
    document.getElementById("swipe-progress").textContent = `${next} / ${day.miniGame.sequence.length}`;
    if (next === day.miniGame.sequence.length) continueToDayContent(day, number);
  });
  area.addEventListener("pointercancel", () => { startPoint = null; });
  });
}
function renderStopMarkerGame(day, number) {
  const { target, tolerance } = day.miniGame;
  let position = 0;
  const startedAt = Date.now();
  modalTitle.textContent = "Arrête le repère";
  modalBody.innerHTML = `<p>Tape sur le bouton quand le repère mobile entre dans la zone dorée.</p><div class="stop-track"><div class="stop-zone" style="left:${target - tolerance}%;width:${tolerance * 2}%"></div><div id="stop-marker" class="stop-marker"></div></div><button id="stop-marker-button" class="game-button" type="button">Arrêter</button>`;
  const marker = document.getElementById("stop-marker");
  activeGameTimer = window.setInterval(() => {
    const cycle = ((Date.now() - startedAt) / 7) % 200;
    position = cycle <= 100 ? cycle : 200 - cycle;
    marker.style.left = `${position}%`;
  }, 16);
  document.getElementById("stop-marker-button").addEventListener("click", () => {
    if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
    if (Math.abs(position - target) <= tolerance) continueToDayContent(day, number);
    else showWrongAnswer(day, () => renderStopMarkerGame(day, number));
  });
}
function renderHoldGame(day, number) {
  const duration = day.miniGame.durationMs;
  let startedAt = null;
  modalTitle.textContent = "Charge le cadeau";
  modalBody.innerHTML = `<p>Maintiens le bouton jusqu’à ce que la jauge soit remplie.</p><div class="charge-track"><div id="charge-progress" class="charge-progress"></div></div><button id="hold-button" class="heart-tap-button" type="button">🎁</button>`;
  const button = document.getElementById("hold-button");
  const fill = document.getElementById("charge-progress");
  const begin = event => {
    if (startedAt !== null) return;
    event.preventDefault();
    startedAt = Date.now();
    button.setPointerCapture(event.pointerId);
    activeGameTimer = window.setInterval(() => {
      const progress = Math.min(1, (Date.now() - startedAt) / duration);
      fill.style.width = `${progress * 100}%`;
      if (progress >= 1) continueToDayContent(day, number);
    }, 30);
  };
  const release = () => {
    if (startedAt === null || !activeGameTimer) return;
    const elapsed = Date.now() - startedAt;
    window.clearInterval(activeGameTimer);
    activeGameTimer = null;
    if (elapsed >= duration) continueToDayContent(day, number);
    else showWrongAnswer(day, () => renderHoldGame(day, number));
  };
  button.addEventListener("pointerdown", begin);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
}
function continueToRiddle(day, number) {
  if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
  modalTitle.textContent = day.title;
  renderRiddle(day, number);
}
function renderTapSequence(day, number) {
  const sequence = day.miniGame.sequence;
  const symbols = [...new Set(sequence)];
  modalTitle.textContent = "Mémorise la séquence";
  modalBody.innerHTML = `<p>Observe les symboles, puis reproduis leur ordre.</p><div class="sequence-pattern">${sequence.map(symbol => `<span>${symbol}</span>`).join("")}</div><button id="sequence-start" class="game-button" type="button">J’ai mémorisé</button>`;
  document.getElementById("sequence-start").addEventListener("click", () => {
    const selected = [];
    modalBody.innerHTML = `<p>Reproduis la séquence en touchant les symboles.</p><p id="sequence-progress" class="game-feedback" aria-live="polite">0 / ${sequence.length}</p><div class="mini-symbol-grid">${symbols.map(symbol => `<button class="mini-symbol-button" type="button" data-symbol="${escapeHTML(symbol)}">${symbol}</button>`).join("")}</div>`;
    modalBody.querySelectorAll("[data-symbol]").forEach(button => button.addEventListener("click", () => {
      const symbol = button.dataset.symbol;
      if (symbol !== sequence[selected.length]) return showWrongAnswer(day, () => renderTapSequence(day, number));
      selected.push(symbol);
      document.getElementById("sequence-progress").textContent = `${selected.length} / ${sequence.length}`;
      if (selected.length === sequence.length) continueToRiddle(day, number);
    }));
  });
}
function renderHeartTap(day, number) {
  const { taps, seconds } = day.miniGame;
  modalTitle.textContent = "Attrape les cœurs";
  modalBody.innerHTML = `<p>Tape ${taps} cœurs avant la fin du compte à rebours.</p><button id="heart-start" class="game-button" type="button">Commencer</button>`;
  document.getElementById("heart-start").addEventListener("click", () => {
    let count = 0;
    let remaining = seconds;
    modalBody.innerHTML = `<p id="heart-countdown" class="game-feedback" aria-live="polite">${remaining} secondes</p><p id="heart-score" class="game-feedback">0 / ${taps}</p><button id="heart-tap" class="heart-tap-button" type="button" aria-label="Taper sur le cœur">❤️</button>`;
    const finish = () => {
      if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
      continueToRiddle(day, number);
    };
    document.getElementById("heart-tap").addEventListener("click", () => {
      count += 1;
      document.getElementById("heart-score").textContent = `${count} / ${taps}`;
      if (count >= taps) finish();
    });
    activeGameTimer = window.setInterval(() => {
      remaining -= 1;
      const countdown = document.getElementById("heart-countdown");
      if (countdown) countdown.textContent = `${remaining} seconde${remaining > 1 ? "s" : ""}`;
      if (remaining <= 0) {
        window.clearInterval(activeGameTimer);
        activeGameTimer = null;
        showWrongAnswer(day, () => renderHeartTap(day, number));
      }
    }, 1000);
  });
}
function renderSliderMiniGame(day, number) {
  const target = day.miniGame.target;
  modalTitle.textContent = "À toi de viser";
  modalBody.innerHTML = `<p>Glisse le curseur jusqu’au repère doré.</p><div class="slider-game"><span class="slider-target" style="left:${target}%" aria-hidden="true">◆</span><input id="mini-slider" type="range" min="0" max="100" step="1" value="50" aria-label="Jauge à régler"></div><output id="slider-value" class="slider-value">50</output><button id="slider-submit" class="game-button" type="button">Valider</button>`;
  const slider = document.getElementById("mini-slider");
  slider.addEventListener("input", () => { document.getElementById("slider-value").textContent = slider.value; });
  document.getElementById("slider-submit").addEventListener("click", () => {
    if (Math.abs(Number(slider.value) - target) <= 2) continueToRiddle(day, number);
    else showWrongAnswer(day, () => renderSliderMiniGame(day, number));
  });
}
function renderRiddle(day, number) {
  const alreadySolved = openedDays.has(number) && !previewMode;
  if (alreadySolved) return showSuccess(day.success || "Bravo, tu as trouvé !", number);
  if (day.answerType === "weightSlider" || day.answerType === "measureSlider") return renderMeasureAnswer(day, number);
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt || "[Écris ton énigme ici.]")}</p><form id="answer-form" class="game-form"><label for="answer-input">Ta réponse</label><input id="answer-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form><p id="game-feedback" class="game-feedback" aria-live="polite"></p>${day.hint ? `<button id="hint-button" class="text-button" type="button">Voir un indice</button><p id="hint-text" class="hint-text hidden">${escapeHTML(day.hint)}</p>` : ""}`;
  document.getElementById("answer-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("answer-input").value.trim();
    const expected = String(day.answer || "").trim();
    const feedback = document.getElementById("game-feedback");
    if (!expected || expected.startsWith("[")) { feedback.textContent = "Ajoute d’abord la réponse dans script.js."; return; }
    const isCorrect = day.acceptedAnswers ? day.acceptedAnswers.includes(answer) : (day.exact ? answer === expected : normalize(answer) === normalize(expected));
    if (isCorrect) {
      if (day.scratchAfterAnswer) renderScratch(day, number);
      else showSuccess(day.success || "Bravo, tu as trouvé !", number);
    }
    else showWrongAnswer(day, () => renderRiddle(day, number));
  });
  const hintButton = document.getElementById("hint-button");
  if (hintButton) hintButton.addEventListener("click", () => document.getElementById("hint-text").classList.toggle("hidden"));
}
function renderMeasureAnswer(day, number) {
  const minimum = day.sliderMin ?? 0;
  const maximum = day.sliderMax ?? 100;
  const unit = day.sliderUnit || "kg";
  const initialValue = Math.round((minimum + maximum) / 2);
  const tickStep = (maximum - minimum) / 10;
  const ticks = Array.from({ length: 11 }, (_, index) => {
    const value = Math.round(minimum + tickStep * index);
    return `<span>${index === 0 || index === 10 ? `${value} ${unit}` : value}</span>`;
  }).join("");
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt)}</p><div class="weight-slider-wrap"><input id="weight-slider" type="range" min="${minimum}" max="${maximum}" step="1" value="${initialValue}" aria-label="Curseur de ${minimum} à ${maximum} ${unit}"><div class="weight-scale" aria-hidden="true">${ticks}</div></div><output id="weight-value" class="slider-value">${initialValue} ${unit}</output><button id="weight-submit" class="game-button" type="button">Valider</button>`;
  const slider = document.getElementById("weight-slider");
  slider.addEventListener("input", () => { document.getElementById("weight-value").textContent = `${slider.value} ${unit}`; });
  document.getElementById("weight-submit").addEventListener("click", () => {
    if (Number(slider.value) === Number(day.answer)) renderMeasurementFollowup(day, number);
    else showWrongAnswer(day, () => renderMeasureAnswer(day, number));
  });
}
function renderMeasurementFollowup(day, number) {
  modalTitle.textContent = "À ton avis ?";
  modalBody.innerHTML = `<p>${escapeHTML(day.followupPrompt)}</p><form id="weight-followup-form" class="game-form"><label for="weight-followup-input">Ta réponse</label><input id="weight-followup-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form>`;
  document.getElementById("weight-followup-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("weight-followup-input").value.trim();
    if (day.followupAnswers.includes(answer)) showSuccess(day.success, number);
    else showWrongAnswer(day, () => renderMeasurementFollowup(day, number));
  });
}
function renderRiddleChoice(day, number) {
  if (openedDays.has(number) && !(number === 3 && previewMode)) return showSuccess(day.success || "Bravo !", number);
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt)}</p><form id="answer-form" class="game-form"><label for="answer-input">Ta réponse</label><input id="answer-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form><p id="game-feedback" class="game-feedback" aria-live="polite"></p>`;
  document.getElementById("answer-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("answer-input").value.trim();
    if (answer === day.answer) renderSequenceChoice(day, number);
    else showWrongAnswer(day, () => renderRiddleChoice(day, number));
  });
}
function renderRiddleWordOrder(day, number) {
  if (openedDays.has(number)) return showSuccess(day.success, number);
  modalTitle.textContent = day.title;
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt)}</p><form id="riddle-order-form" class="game-form"><label for="riddle-order-input">Ta réponse</label><input id="riddle-order-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form>`;
  document.getElementById("riddle-order-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("riddle-order-input").value.trim();
    if ((day.acceptedAnswers || [day.answer]).includes(answer)) {
      modalTitle.textContent = day.wordOrderTitle;
      renderWordOrder(day, number);
    } else showWrongAnswer(day, () => renderRiddleWordOrder(day, number));
  });
}
function renderSequenceChoice(day, number) {
  const options = day.options.map((option, index) => `<button class="choice-button" type="button" data-choice="${index}">${escapeHTML(option)}</button>`).join("");
  modalBody.innerHTML = `<p>${escapeHTML(day.choicePrompt)}</p><div class="choice-list">${options}</div><p id="game-feedback" class="game-feedback" aria-live="polite"></p>`;
  modalBody.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
    if (Number(button.dataset.choice) === day.correct) {
      showSuccess(day.success, number);
    } else showWrongAnswer(day, () => renderSequenceChoice(day, number));
  }));
}
function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function renderMemory(day, number) {
  if (day.dotPuzzle) {
    try { if (localStorage.getItem(CASE_2_COMPLETE_KEY) === "1") return showSuccess(day.success, number); }
    catch { /* La partie reste jouable même si le stockage est désactivé. */ }
  } else if (openedDays.has(number) && !previewMode) return showSuccess(day.success, number);
  const mobileCards = window.matchMedia("(max-width: 640px)").matches && day.cardsMobile ? day.cardsMobile : day.cards;
  const cards = shuffled(mobileCards);
  let firstCard = null;
  let matched = 0;
  let waiting = false;
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt)}</p><div class="memory-grid${cards.length >= 16 ? " hard-memory" : ""}">${cards.map((symbol, index) => `<button class="memory-card" type="button" data-card="${index}" aria-label="Carte cachée">✧</button>`).join("")}</div><p id="memory-status" class="game-feedback" aria-live="polite">0 / ${cards.length / 2} paires trouvées</p><button id="memory-restart" class="text-button" type="button">Mélanger et recommencer</button>`;
  const buttons = [...modalBody.querySelectorAll("[data-card]")];
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    if (waiting || button.classList.contains("matched") || button.classList.contains("revealed")) return;
    button.textContent = cards[index];
    button.classList.add("revealed");
    button.setAttribute("aria-label", `Carte révélée : ${cards[index]}`);
    if (firstCard === null) { firstCard = index; return; }
    const first = firstCard;
    firstCard = null;
    if (cards[first] === cards[index]) {
      buttons[first].classList.add("matched");
      button.classList.add("matched");
      matched += 1;
      document.getElementById("memory-status").textContent = `${matched} / ${cards.length / 2} paires trouvées`;
      if (matched === cards.length / 2) {
        if (day.dotPuzzle) renderConnectDots(day, number);
        else if (day.scratchAfterPairs) renderScratch(day, number);
        else if (day.riddlePrompt) renderMemoryRiddle(day, number);
        else showSuccess(day.success, number);
      }
    } else {
      waiting = true;
      window.setTimeout(() => {
        [buttons[first], button].forEach(card => {
          card.classList.remove("revealed");
          card.textContent = "✧";
          card.setAttribute("aria-label", "Carte cachée");
        });
        waiting = false;
      }, 650);
    }
  }));
  document.getElementById("memory-restart").addEventListener("click", () => renderMemory(day, number));
}
function renderMemoryRiddle(day, number) {
  modalTitle.textContent = "À ton avis ?";
  modalBody.innerHTML = `<p>${escapeHTML(day.riddlePrompt)}</p><form id="memory-riddle-form" class="game-form"><label for="memory-riddle-input">Ta réponse</label><input id="memory-riddle-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form>`;
  document.getElementById("memory-riddle-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("memory-riddle-input").value.trim();
    if (day.acceptedAnswers.includes(answer)) {
      if (day.scratchAfterRiddle) renderScratch(day, number);
      else if (day.finalChallenge) renderCase23FinalChallenge(day, number);
      else showSuccess(day.success, number);
    }
    else showWrongAnswer(day, () => renderMemoryRiddle(day, number));
  });
}
function renderCase23FinalChallenge(day, number) {
  const rounds = [
    ["🎄", "🧣", "⭐", "💌", "❄️", "🎁", "🌙"],
    ["💌", "🎁", "🌙", "🧣", "⭐", "🎄", "❄️", "💌", "⭐", "🎁"],
    ["⭐", "❄️", "🎁", "💌", "🧣", "🌙", "🎄", "⭐", "💌", "🎁", "❄️", "🌙", "🧣"]
  ];
  const displayTimes = [6500, 8500, 11000];
  const symbols = [...new Set(rounds.flat())];
  let round = 0;
  const showRound = () => {
    const sequence = rounds[round];
    modalTitle.textContent = "Le défi final";
    modalBody.innerHTML = '<p>Manche ' + (round + 1) + ' sur 3 — retiens ces ' + sequence.length + ' symboles dans l’ordre.</p><div class="sequence-pattern">' + sequence.map(symbol => "<span>" + symbol + "</span>").join("") + '</div><p>La suite va disparaître. Prépare-toi à la reproduire sans erreur.</p>';
    activeGameTimer = window.setTimeout(() => {
      activeGameTimer = null;
      const selected = [];
      modalBody.innerHTML = '<p>Manche ' + (round + 1) + ' sur 3 — reproduis la suite dans l’ordre.</p><p id="case23-progress" class="game-feedback" aria-live="polite">0 / ' + sequence.length + '</p><div class="mini-symbol-grid">' + symbols.map(symbol => '<button class="mini-symbol-button" type="button" data-case23-symbol="' + escapeHTML(symbol) + '">' + symbol + '</button>').join("") + "</div>";
      modalBody.querySelectorAll("[data-case23-symbol]").forEach(button => button.addEventListener("click", () => {
        if (button.dataset.case23Symbol !== sequence[selected.length]) {
          showWrongAnswer(day, () => renderCase23FinalChallenge(day, number), "Dommage... Réessaye ❤️");
          return;
        }
        selected.push(button.dataset.case23Symbol);
        document.getElementById("case23-progress").textContent = selected.length + " / " + sequence.length;
        if (selected.length === sequence.length) {
          round += 1;
          if (round === rounds.length) showSuccess(day.success, number);
          else showRound();
        }
      }));
    }, displayTimes[round]);
  };
  showRound();
}
function renderConnectDots(day, number) {
  const points = [[160,28],[178,41],[194,58],[211,81],[225,109],[235,138],[241,167],[242,196],[237,220],[226,244],[210,262],[190,275],[168,283],[145,282],[123,273],[104,259],[88,239],[77,216],[70,191],[69,164],[74,136],[84,110],[98,87],[116,66],[135,46],[153,31]];
  modalTitle.textContent = "Relie les points";
  modalBody.innerHTML = `<p>${escapeHTML(day.dotPrompt)}</p><svg class="connect-dots" viewBox="0 0 320 310" role="img" aria-label="Relie les points dans l’ordre"><polyline id="connect-line" points=""></polyline>${points.map(([x,y],index) => `<g class="connect-dot" data-dot="${index}" role="button" tabindex="0" aria-label="Point ${index + 1}"><circle class="dot-hit" cx="${x}" cy="${y}" r="17"></circle><circle class="dot-mark" cx="${x}" cy="${y}" r="4"></circle><text x="${x + 8}" y="${y - 7}">${index + 1}</text></g>`).join("")}</svg><p id="dot-feedback" class="game-feedback" aria-live="polite">Commence au point 1.</p>`;
  let nextPoint = 0;
  const line = document.getElementById("connect-line");
  const groups = [...modalBody.querySelectorAll("[data-dot]")];
  const connect = group => {
    const index = Number(group.dataset.dot);
    if (index !== nextPoint) {
      document.getElementById("dot-feedback").textContent = `Relie le point ${nextPoint + 1} ensuite.`;
      return;
    }
    group.classList.add("connected");
    nextPoint += 1;
    const linePoints = points.slice(0, nextPoint);
    if (nextPoint === points.length) linePoints.push(points[0]);
    line.setAttribute("points", linePoints.map(point => point.join(",")).join(" "));
    if (nextPoint === points.length) {
      document.getElementById("dot-feedback").textContent = "Quelle forme as-tu reliée ?";
      window.setTimeout(() => renderShapeAnswer(day, number), 400);
    } else document.getElementById("dot-feedback").textContent = `Point ${nextPoint} relié — continue !`;
  };
  groups.forEach(group => {
    group.addEventListener("click", () => connect(group));
    group.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); connect(group); }
    });
  });
}
function renderShapeAnswer(day, number) {
  modalTitle.textContent = "À ton avis ?";
  modalBody.innerHTML = `<p>${escapeHTML(day.shapeQuestion)}</p><form id="shape-answer-form" class="game-form"><label for="shape-answer-input">Ta réponse</label><input id="shape-answer-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form>`;
  document.getElementById("shape-answer-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("shape-answer-input").value.trim();
    if (answer === day.shapeAnswer) {
      if (!previewMode) {
        try { localStorage.setItem(CASE_2_COMPLETE_KEY, "1"); }
        catch { /* Le jeu reste jouable si le stockage est désactivé. */ }
      }
      showSuccess(day.success, number);
    } else showWrongAnswer(day, () => renderShapeAnswer(day, number));
  });
}
function renderWordOrder(day, number) {
  if (openedDays.has(number)) return showSuccess(day.success, number);
  modalTitle.textContent = day.wordOrderTitle || day.title;
  const tiles = shuffled(day.words);
  const selected = [];
  modalBody.innerHTML = `<p>${escapeHTML(day.orderPrompt || day.prompt)}</p><p class="word-order-result" id="word-order-result" aria-live="polite">Ta phrase apparaîtra ici…</p><div class="word-order-list">${tiles.map((word, index) => `<button class="word-tile" type="button" data-word="${index}">${escapeHTML(word)}</button>`).join("")}</div><button id="word-order-reset" class="text-button" type="button">Recommencer</button>`;
  modalBody.querySelectorAll("[data-word]").forEach(button => button.addEventListener("click", () => {
    const word = tiles[Number(button.dataset.word)];
    const nextIndex = selected.length;
    if (!day.checkAtEnd && day.type !== "wordOrderRiddle" && word !== day.solution[nextIndex]) return showWrongAnswer(day, () => renderWordOrder(day, number), day.retryTitle);
    selected.push(word);
    button.disabled = true;
    document.getElementById("word-order-result").textContent = selected.join(" ");
    if (selected.length === day.solution.length) {
      const isCorrect = selected.every((selectedWord, index) => selectedWord === day.solution[index]);
      if (!isCorrect) return showWrongAnswer(day, () => renderWordOrder(day, number), day.retryTitle);
      if (day.riddlePrompt) renderWordOrderRiddleAnswer(day, number);
      else showSuccess(day.success, number);
    }
  }));
  document.getElementById("word-order-reset").addEventListener("click", () => renderWordOrder(day, number));
}
function renderWordOrderRiddleAnswer(day, number) {
  modalTitle.textContent = "À ton avis ?";
  modalBody.innerHTML = `<p>${escapeHTML(day.riddlePrompt)}</p><form id="word-riddle-form" class="game-form"><label for="word-riddle-input">Ta réponse</label><input id="word-riddle-input" name="answer" type="text" autocomplete="off" required><button class="game-button" type="submit">Valider</button></form>`;
  document.getElementById("word-riddle-form").addEventListener("submit", event => {
    event.preventDefault();
    const answer = document.getElementById("word-riddle-input").value.trim();
    if ((day.acceptedAnswers || [day.riddleAnswer]).includes(answer)) showSuccess(day.success, number);
    else showWrongAnswer(day, () => renderWordOrderRiddleAnswer(day, number), day.answerRetryTitle);
  });
}
function renderScratch(day, number) {
  if (openedDays.has(number)) return showSuccess(day.success, number);
  if (day.scratchTitle) modalTitle.textContent = day.scratchTitle;
  modalBody.innerHTML = `<p>${escapeHTML(day.scratchPrompt || day.prompt)}</p><div class="scratch-card"><div class="scratch-reveal">${escapeHTML(day.revealText)}</div><canvas id="scratch-canvas" aria-label="Gratte chaque lettre avec ton doigt pour découvrir le message"></canvas></div>`;
  const canvas = document.getElementById("scratch-canvas");
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(bounds.width * ratio));
  canvas.height = Math.max(1, Math.round(bounds.height * ratio));
  const context = canvas.getContext("2d");
  let drawing = false;
  let previousPoint = null;
  let finished = false;
  const reveal = () => { if (!finished) { finished = true; showSuccess(day.success, number); } };
  const revealText = modalBody.querySelector(".scratch-reveal");
  const textNode = revealText.firstChild;
  const letterSamples = [];
  if (textNode) {
    const range = document.createRange();
    let textOffset = 0;
    for (const character of Array.from(textNode.textContent)) {
      if (!/\s/.test(character)) {
        range.setStart(textNode, textOffset);
        range.setEnd(textNode, textOffset + character.length);
        const rect = range.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const samples = [];
          for (const xRatio of [0.25, 0.5, 0.75]) {
            for (const yRatio of [0.25, 0.5, 0.75]) {
              samples.push({ x: rect.left + rect.width * xRatio, y: rect.top + rect.height * yRatio });
            }
          }
          letterSamples.push(samples);
        }
      }
      textOffset += character.length;
    }
  }
  const everyLetterIsUncovered = () => {
    if (!letterSamples.length) return false;
    const canvasRect = canvas.getBoundingClientRect();
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    return letterSamples.every(samples => {
      const uncovered = samples.filter(point => {
        const x = Math.max(0, Math.min(canvas.width - 1, Math.floor((point.x - canvasRect.left) * ratio)));
        const y = Math.max(0, Math.min(canvas.height - 1, Math.floor((point.y - canvasRect.top) * ratio)));
        return pixels[(y * canvas.width + x) * 4 + 3] < 128;
      }).length;
      return uncovered >= 7;
    });
  };
  if (context) {
    context.fillStyle = "#b89562";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#fffdf9";
    context.font = `500 ${16 * ratio}px Montserrat, sans-serif`;
    context.textAlign = "center";
    context.fillText("Gratte ici ✨", canvas.width / 2, canvas.height / 2);
    const erase = event => {
      const rect = canvas.getBoundingClientRect();
      const point = { x: (event.clientX - rect.left) * ratio, y: (event.clientY - rect.top) * ratio };
      context.globalCompositeOperation = "destination-out";
      context.beginPath();
      context.arc(point.x, point.y, 24 * ratio, 0, Math.PI * 2);
      context.fill();
      previousPoint = point;
      if (everyLetterIsUncovered()) reveal();
    };
    canvas.addEventListener("pointerdown", event => { drawing = true; previousPoint = null; canvas.setPointerCapture(event.pointerId); erase(event); });
    canvas.addEventListener("pointermove", event => { if (drawing) erase(event); });
    canvas.addEventListener("pointerup", () => { drawing = false; previousPoint = null; });
    canvas.addEventListener("pointercancel", () => { drawing = false; previousPoint = null; });
  }
}
function normalize(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
}
function renderChoice(day, number) {
  if (openedDays.has(number)) return showSuccess(day.success || "Bravo !", number);
  const options = (day.options || []).map((option, index) => `<button class="choice-button" type="button" data-choice="${index}">${escapeHTML(option)}</button>`).join("");
  modalBody.innerHTML = `<p>${escapeHTML(day.prompt || "[Écris ta question ici.]")}</p><div class="choice-list">${options}</div><p id="game-feedback" class="game-feedback" aria-live="polite"></p>`;
  modalBody.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
    if (Number(button.dataset.choice) === Number(day.correct)) showSuccess(day.success || "Bravo !", number);
    else document.getElementById("game-feedback").textContent = "Pas tout à fait… essaie encore ✨";
  }));
}
function closeModal() {
  if (activeGameTimer) { window.clearInterval(activeGameTimer); activeGameTimer = null; }
  if (activeSuccessTimeout) { window.clearTimeout(activeSuccessTimeout); activeSuccessTimeout = null; }
  modal.classList.add("hidden");
  activeDay = null;
}
function resetOpeningFireworks(screen) {
  screen.querySelector(".opening-fireworks")?.remove();
  const layer = document.createElement("div");
  layer.className = "opening-fireworks";
  layer.setAttribute("aria-hidden", "true");
  const bursts = [
    { x: 15, y: 23, delay: ".35s", count: 22 },
    { x: 84, y: 30, delay: "2.45s", count: 24 },
    { x: 50, y: 17, delay: "4.55s", count: 26 },
    { x: 22, y: 65, delay: "6.65s", count: 22 },
    { x: 78, y: 70, delay: "8.75s", count: 24 },
    { x: 31, y: 20, delay: "10.85s", count: 26 },
    { x: 70, y: 24, delay: "12.8s", count: 30 }
  ];
  const colors = ["#fff1c8", "#f4c76d", "#f0a2b3", "#f8fbf2", "#9ee0bd"];
  bursts.forEach((burst, burstIndex) => {
    const firework = document.createElement("span");
    firework.className = "opening-firework";
    firework.style.left = burst.x + "%";
    firework.style.top = burst.y + "%";
    firework.style.setProperty("--burst-delay", burst.delay);
    firework.style.setProperty("--burst-size", (burstIndex === bursts.length - 1 ? 270 : 185 + burstIndex % 3 * 22) + "px");
    for (let i = 0; i < burst.count; i++) {
      const spark = document.createElement("i");
      spark.className = "firework-particle";
      spark.style.setProperty("--angle", (360 / burst.count * i + (burstIndex % 2 ? 7 : 0)) + "deg");
      spark.style.setProperty("--distance", -(76 + (i % 4) * 18 + (burstIndex === bursts.length - 1 ? 30 : 0)) + "px");
      spark.style.setProperty("--spark-color", colors[(i + burstIndex) % colors.length]);
      spark.style.setProperty("--spark-delay", ((i % 4) * 35) + "ms");
      firework.appendChild(spark);
    }
    layer.appendChild(firework);
  });
  screen.appendChild(layer);
  resetTeaserFireworks(screen);
}
function resetTeaserFireworks(screen) {
  const teaser = screen.querySelector(".teaser-fireworks");
  if (!teaser) return;
  teaser.replaceChildren();
  const bursts = [
    { x: 16, y: 22, delay: "0.9s", count: 44 },
    { x: 84, y: 27, delay: "4.0s", count: 48 },
    { x: 50, y: 17, delay: "7.2s", count: 52 },
    { x: 18, y: 70, delay: "10.4s", count: 48 },
    { x: 82, y: 69, delay: "13.5s", count: 52 },
    { x: 19, y: 25, delay: "16.2s", count: 50 },
    { x: 81, y: 23, delay: "18.4s", count: 56 },
    { x: 50, y: 44, delay: "20.1s", count: 60 }
  ];
  const colors = ["#fff4d8", "#f4c76d", "#f0a2b3", "#f8fbf2", "#9ee0bd", "#dfb6ff"];
  bursts.forEach((burst, burstIndex) => {
    const group = document.createElement("span");
    group.className = "teaser-burst";
    group.style.setProperty("--burst-x", burst.x + "%");
    group.style.setProperty("--burst-y", burst.y + "%");
    group.style.setProperty("--burst-delay", burst.delay);
    for (let i = 0; i < burst.count; i++) {
      const spark = document.createElement("i");
      const angle = Math.PI * 2 * i / burst.count + (burstIndex % 2 ? .11 : 0);
      const distance = 140 + (i % 5) * 34 + (burstIndex >= 6 ? 48 : 0);
      spark.className = "teaser-particle";
      spark.style.setProperty("--particle-x", Math.cos(angle) * distance + "px");
      spark.style.setProperty("--particle-y", Math.sin(angle) * distance + "px");
      spark.style.setProperty("--particle-z", ((i % 7) - 3) * 24 + "px");
      spark.style.setProperty("--spark-color", colors[(i + burstIndex) % colors.length]);
      spark.style.setProperty("--particle-delay", (i % 4) * 24 + "ms");
      group.appendChild(spark);
    }
    teaser.appendChild(group);
  });
}
function initializeOpeningGate() {
  const screen = document.getElementById("opening-screen");
  const page = document.getElementById("calendar-page");
  const form = document.getElementById("opening-answer-form");
  const input = document.getElementById("opening-answer");
  const feedback = document.getElementById("opening-feedback");
  const submit = document.getElementById("opening-submit");
  resetOpeningFireworks(screen);
  let alreadyOpened = false;
  try { alreadyOpened = localStorage.getItem(OPENING_STORAGE_KEY) === "true"; } catch { /* Le premier accueil reste disponible sans stockage. */ }
  if (alreadyOpened) {
    screen.classList.add("hidden");
    page.classList.remove("hidden");
  } else {
    document.body.classList.add("opening-active");
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const answer = input.value.trim();
    const validFormat = /^\d{2}\/\d{2}\/(?:\d{2}|\d{4})$/.test(answer);
    if (!validFormat) {
      feedback.textContent = "Saisis la date au format JJ/MM/AA ou JJ/MM/AAAA.";
      input.focus();
      return;
    }
    if (answer !== "09/01/25" && answer !== "09/01/2025") {
      feedback.textContent = "Ce n’est pas tout à fait ça… Réessaie ❤️";
      input.select();
      return;
    }
    feedback.textContent = "C’est bien cette date… le cadeau s’ouvre pour toi ❤️";
    submit.disabled = true;
    input.disabled = true;
    try { localStorage.setItem(OPENING_STORAGE_KEY, "true"); } catch { /* La scène s’ouvre même si le stockage est indisponible. */ }
    const giftScene = screen.querySelector(".gift-scene");
    const giftBounds = giftScene.getBoundingClientRect();
    const giftCenterX = giftBounds.left + giftBounds.width / 2;
    const giftCenterY = giftBounds.top + giftBounds.height / 2;
    giftScene.style.setProperty("--gift-shift-x", `${window.innerWidth / 2 - giftCenterX}px`);
    giftScene.style.setProperty("--gift-shift-y", `${window.innerHeight / 2 - giftCenterY}px`);
    resetOpeningFireworks(screen);
    screen.classList.add("is-opening");
    // Le teaser cinématographique dure environ 22 secondes, puis le calendrier apparaît.
    window.setTimeout(() => {
      page.classList.remove("hidden");
      page.classList.add("calendar-revealed");
      page.inert = false;
      document.body.classList.remove("opening-active");
    }, 22000);
    window.setTimeout(() => screen.classList.add("opening-fade"), 21200);
    window.setTimeout(() => screen.classList.add("hidden"), 22000);
  });
}
function replayOpeningWelcome() {
  const screen = document.getElementById("opening-screen");
  const page = document.getElementById("calendar-page");
  const card = screen.querySelector(".opening-card");
  const giftScene = screen.querySelector(".gift-scene");
  const input = document.getElementById("opening-answer");
  const submit = document.getElementById("opening-submit");
  resetOpeningFireworks(screen);
  screen.classList.remove("hidden", "is-opening", "opening-fade");
  page.classList.remove("calendar-revealed");
  giftScene.style.removeProperty("--gift-shift-x");
  giftScene.style.removeProperty("--gift-shift-y");
  input.disabled = false;
  input.value = "";
  submit.disabled = false;
  document.getElementById("opening-feedback").textContent = "";
  page.inert = true;
  document.body.classList.add("opening-active");
  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "";
  input.focus();
}
document.getElementById("preview-toggle").addEventListener("click", () => { previewMode = !previewMode; renderCalendar(); });
document.getElementById("preview-opening-replay").addEventListener("click", replayOpeningWelcome);
document.getElementById("close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal(); });
initializeOpeningGate();
renderCalendar();
