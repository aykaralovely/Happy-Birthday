function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function runTypingLetter() {
  const el = document.getElementById("typingText");
  if (!el) return;

  const letter = `Selamat bertambah umur sayangku cintaku kasepkuu. Semoga selalu diberikan kesehatan, diberikan umur yang panjang, dan diperlancar rezekinya. Adek berharap segala hal yang mas lakukan selalu di lindungi Tuhan. udah 23 tahun ya mas, mas hebat banget udah berada di titik ini, mas keren bisa bertanggung jawab atas diri mas. mas yang adek kenal itu sangat kuat, spiderman nya adek, mas itu mandiri, mas pekerja keras. adek selalu bangga sama mas, terimakasih banyak yaa mas untuk semua semua hal, terimakasih udah mengusahakan buat sama adek terus. dan mas ga sendiri, mas punya adek, mas punya rumah. kata kata ga akan pernah cukup untuk mengekspresikan perasaan adek untuk mas. adek sayang bangeet sama mas, sangat sangat sayangg. i love you to the moon and back, Mas❤️`;

  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += letter[i] || "";
    i++;
    if (i >= letter.length) clearInterval(timer);
  }, 16);
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function runCatchHeartsGame() {
  const area = document.getElementById("gameArea");
  const startBtn = document.getElementById("startGameBtn");
  const resetBtn = document.getElementById("resetGameBtn");

  const timeEl = document.getElementById("timeLeft");
  const scoreEl = document.getElementById("score");
  const bestEl = document.getElementById("bestScore");
  const comboEl = document.getElementById("combo");
  const hintEl = document.getElementById("gameHint");

  if (!area || !startBtn || !resetBtn) return;

  // persistent best score
  let bestScore = Number(localStorage.getItem("bestScoreCatchHearts") || 0);
  bestEl.textContent = bestScore;

  let timer = null;
  let spawnTimer = null;
  let playing = false;

  let timeLeft = 30;
  let score = 0;
  let combo = 0;

  const emojis = ["💙", "💖", "💗", "💘", "✨"];

  function clearAllSpawns() {
    area.querySelectorAll(".spawn").forEach(el => el.remove());
  }

  function setUI() {
    timeEl.textContent = timeLeft;
    scoreEl.textContent = score;
    comboEl.textContent = combo;
  }

  function endGame() {
    playing = false;
    clearInterval(timer);
    clearInterval(spawnTimer);
    timer = null;
    spawnTimer = null;

    clearAllSpawns();

    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem("bestScoreCatchHearts", String(bestScore));
      bestEl.textContent = bestScore;
      showToast("Skor terbaik baru. Kamu serius banget ya 😄");
    } else {
      showToast("Selesai. Terima kasih sudah bermain.");
    }

    // elegant message, not alay
    if (score >= 35) hintEl.textContent = "Kamu cepat sekali. Aku suka semangatmu.";
    else if (score >= 20) hintEl.textContent = "Bagus. Kamu teliti.";
    else hintEl.textContent = "Coba sekali lagi. Pelan tapi pasti.";
  }

  function spawnOne() {
    if (!playing) return;

    const el = document.createElement("div");
    el.className = "spawn";

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.appendChild(emoji);

    const rect = area.getBoundingClientRect();

    // Keep it inside the area boundaries
    const size = 56;
    const x = Math.random() * (rect.width - size);
    const y = Math.random() * (rect.height - size);

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    // Each heart disappears if not tapped
    const life = 900 + Math.random() * 600; // 0.9–1.5s
    const lifeTimeout = setTimeout(() => {
      // miss breaks combo a bit
      combo = clamp(combo - 1, 0, 999);
      comboEl.textContent = combo;
      el.remove();
    }, life);

    el.addEventListener("click", () => {
      clearTimeout(lifeTimeout);

      // scoring
      combo += 1;
      const bonus = combo >= 8 ? 2 : combo >= 4 ? 1 : 0; // small combo bonus
      score += 1 + bonus;

      // every 10 combo: +1 sec reward
      if (combo % 10 === 0) {
        timeLeft = clamp(timeLeft + 1, 0, 60);
        showToast("Bonus waktu +1");
      }

      setUI();

      // nice exit animation
      el.classList.add("fadeOut");
      setTimeout(() => el.remove(), 220);
    });

    area.appendChild(el);
  }

  function startGame() {
    if (playing) return;

    playing = true;
    timeLeft = 30;
    score = 0;
    combo = 0;

    hintEl.textContent = "Tangkap sebanyak mungkin dalam 30 detik.";
    clearAllSpawns();
    setUI();

    showToast("Mulai. Semoga beruntung.");

    timer = setInterval(() => {
      timeLeft -= 1;
      setUI();

      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);

    // spawn pace changes slightly while playing
    spawnTimer = setInterval(() => {
      spawnOne();
      // sometimes spawn extra
      if (Math.random() < 0.25) setTimeout(spawnOne, 160);
    }, 520);
  }

  function resetGame() {
    playing = false;
    clearInterval(timer);
    clearInterval(spawnTimer);
    timer = null;
    spawnTimer = null;

    timeLeft = 30;
    score = 0;
    combo = 0;

    clearAllSpawns();
    setUI();

    hintEl.textContent = "Tekan mulai kalau kamu sudah siap.";
    showToast("Diulang.");
  }

  startBtn.addEventListener("click", startGame);
  resetBtn.addEventListener("click", resetGame);

  // initial
  setUI();
  hintEl.textContent = "Tekan mulai kalau kamu sudah siap.";
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "letter") {
    runTypingLetter();
  }

  const retypeBtn = document.getElementById("retypeBtn");
  if (retypeBtn) {
    retypeBtn.addEventListener("click", () => {
      runTypingLetter();
      showToast("Aku tulis lagi, pelan-pelan.");
    });
  }

  const gentleBtn = document.getElementById("gentleBtn");
  if (gentleBtn) {
    gentleBtn.addEventListener("click", () => {
      showToast("Adek sayang Mas, selalu.");
    });
  }

  // ✅ NEW GAME
  runCatchHeartsGame();
});
