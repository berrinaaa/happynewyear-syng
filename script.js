// ===== ELEMENT REFERENCES =====
// Scene 1
const envelopeFloat = document.getElementById("envelopeFloat");
const envelopeContainer = document.getElementById("envelopeContainer");
const heartSealBtn = document.getElementById("heartSealBtn");
const letterPaper = document.getElementById("letterPaper");

// Scene 2: Scrapbook Polaroid
const sceneTwoOverlay = document.getElementById("sceneTwoOverlay");
const scrapbookScrollArea = document.getElementById("scrapbookScrollArea");
const polaroidTimeline = document.getElementById("polaroidTimeline");
const stringSvg = document.getElementById("stringSvg");
const stringPath = document.getElementById("stringPath");
const polaroidItems = document.querySelectorAll(".polaroid-item");

// Modal Polaroid
const polaroidModal = document.getElementById("polaroidModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalImg = document.getElementById("modalImg");
const modalNote = document.getElementById("modalNote");

// Transisi Scene 2 -> Scene 3
const turnPageBtn = document.getElementById("turnPageBtn");
const confettiLayer = document.getElementById("confettiLayer");

// Scene 3: One Last Letter for You
const sceneThreeOverlay = document.getElementById("sceneThreeOverlay");
const s3Salutation = document.getElementById("s3Salutation");
const s3Divider = document.getElementById("s3Divider");
const s3BodyText = document.getElementById("s3BodyText");
const readAgainBtn = document.getElementById("readAgainBtn");
const s3ConfettiLayer = document.getElementById("s3ConfettiLayer");

// Background Music (assets/lagu.mp3)
const bgMusic = document.getElementById("bgMusic");
let bgFadeInterval = null;

let isOpening = false;
let audioCtx = null;

// ===== ISI SURAT SCENE 3 =====
const FINAL_LETTER_CONTENT = {
  salutation: "DUARRRRRRR!!\nHAPPYY NEWW YEARR SAYANGGG🤍🎊",
  body: `haiii cintaaa pertamakkuu izininnn ipii bawaa sayangg kee 2027 yaaa ^.^
ipiii masihhh endaaa nyangkaaa kitaaa bisaaa bertahannn sampaiii saatt iniii.
ipii benarrr benarrr benarrr BAHAGIAAA bangettt karnaaaaa ipii masii barenggg sayangggg!!!💗🥺
cemogaaa dii taunnnn taunn berinkutnyaa kitaaa camaa camaa terussss yaaa sayanggkkuuu >.<
sebelumnyaa ipii mauu bilangg terimakasiii banyakkk yaa sayanggg udaaaa bertahannn sampaiiii sejauhhh iniii terimakasiii karnaaaa udaaa jadii bagiannn harii hariii ipii dann terimakasiii banyakkk udaaaa ngasihh banyakkk kebahagiaaann dannn terimakasiii udaaaa selaluuu mengusahakannn ipii dannn selaluu berusahaa bikinnn ipii bahagiaaaa!!!
ipii sayangggg bangett camaaa sayanggg yangg mungkinnn endaaaa bisaa dii deskripsikann!!💕🫂
terimakasiii karnaaa udaaaa jadii parttt terbaikkk dii taunnn inii yaa sayanggggg :D
terimakasiii banyakkk udaaa nerimaaaa ipii dannn segalaaa kekurangannnn ipii
maaaaffinnn ipii yaaa sayanggg selamaaa inii ipii ngeselinnnn
sukaaaa marahhh bahkannn bikinnnn sayanggg capekkkk sampaii downn :(
maaaaaff yaaa sayangg atasss semuaaa rasaaa kecewaaa dann rasaaa sayanggg yangg sayanggg rasainnnn karnaaa ipiii
maaffinnn ipii yaa sayangg kalooo ipii endaaa selembutt perempuannn lainnn dann ipii kerasss kepalaaa susahh dibilanginnn dann gampangg cemburuu bahkann banyakk mauuu
maaaff jugaaa yaaa sayanggg kalooo ipii dikitt dikitt nangisss mungkinnn sayanggg capeee ngadepinnn ipii yangg kayaaa ginii
ipii masiii belajarr buatt lebihh dewasaaa lagii yaaa sayanggg🙁
maaaaff nadaaa bicaraa ipii tinggiii dannn endaaaa selembutt wanitaaaa lainnn dann jugaaa susahhhh dii aturrrrrr
maaaffinnn ipii yaaa sayangggg
maaaff kaloo taunnn inii sayanggg ngerasaaa endaaa adill bahkannn jahattt yaaaa?tapii ipii selaluuu berushaaaa buattt jadii seseorangg yangg bisaa sayangggg adalkann :3
maaaaff yaaa sayangggg kaloo caraaa ipii memperlakukannn sayanggg belumm cukupp baikkk atauuu endaaa sesuaii harapannn sayanggggg🥺🙆🏻‍♀️
maaaaff yaaa sayangyg kalooo ipii gilaaa komunikasii dannn ipii terlaluu banyakk nuntutt sayanggg :(
sayanggg endaaa apaaaa apaaa kitaaaa segenderr jugaa yaa!!
endaaa boleeee ngerasaa hubungannn inii salahh atauu anehhh okkayyy?!
ipii tauuuu suatuuu saatt nantii sayanggg bakall ninggalinnn ipii dannn milihh orangg lainn tapii izininnn ipii nemeninn sayanggg sampaiii waktuuu ituu tibaaa yaa :c
dannn sayangg terimakasii karnaaaa udaaa jadii pacall ipii yaa
ipii bahagiaaa bangettttt dannn ipii benarrrr benarrr bersyukurrr pynyaaaa sayangggg smotimess ipii masihhh endaaa nyangkaaa punyaaa seseorangg yangg begituu berartii buattt ipiii💗🫶🏻
kalooo adaaaa apaa apaaa ceritaaa yaaa sayanggkkuu endaaa boleeee dii pendammm sendiriann!!ipii selaluuu adaa buatttt sayanggg
sayangggg tetappp jadii dirii sendirii yaa tetappp jadii sayangg yangg sukaaa manjaaa,mooodyannn,marahhh,ngambekkkdann segalaa hall yanggg bikinnn sayangg ngerasaa jadiii dirii sendirii okkayyy?!!
terimakasiii yaa sayanggg udaaaa sabarrrr ngadepinnn sifatt ipii yanggg kayaaa giniii dann terimakasiii udaaaa nemeninnn ipii sampaiii saattt iniii >.<
meskipunnn ipiii seringgg buatt salahhhh makasii banyakk karnaaa tetapp adaa nemeninnn ipiin diisniii
terimakasii sayanggg udaaa ngasihhh kebahagiaaann dannn kasihhh sayangg yangg begituu berartii buatttt ipiii 
terimakasii banyakk karnaaa udaaa jadii bagiannn ceritaaa dii idupp ipii
terimakasiii udaaa memperlakukannn ipii dengann baikkkkk
HAPPYYY NEWW YEARR MY FAVORITEE PERSONNN🤍🤍
ipii berharappp semogaa taunnn inii kitaaaa semakinn akurrr yaaa dannn banyakkk tenangg nyaaa cemogaaa taunnn beritkuttnyaa kitaaaa camaa camaa terussss!!
ipiii sayanggg bangettt camaaa sayanggg lebihh darii yangg bisaaa ipii ungkinnnn thankk uu forr beingg parttt off my lifeee sayangggg :D
endaaa boleee pernaaa raguuu camaa ipii yaaa sayanggg percayaaa laa ipii sayanggg bangettt samaaa sayangggg
camaaaa ipii terussss yaa cantikkuuu i loveeyouuu celamattt tahunn baruu my kekasihhhh💕🫂🌎`,
};

// ===== TAMPILKAN CAPTION POLAROID DI BAGIAN DEPAN =====
polaroidItems.forEach((item) => {
  const noteEl = item.querySelector(".polaroid-note");
  if (noteEl) {
    noteEl.textContent = item.dataset.note || "";
  }
});

// ===== BACKGROUND MUSIC: FADE IN & FADE OUT =====
function playBgMusicWithFadeIn(targetVolume = 0.45, durationMs = 4000) {
  if (!bgMusic) return;

  if (bgFadeInterval) {
    clearInterval(bgFadeInterval);
    bgFadeInterval = null;
  }

  bgMusic.currentTime = 0;
  bgMusic.volume = 0;

  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.catch((err) => {
      console.warn("Autoplay lagu diblokir browser atau file tidak ditemukan:", err);
    });
  }

  const stepMs = 50;
  const totalSteps = durationMs / stepMs;
  const volumeStep = targetVolume / totalSteps;

  bgFadeInterval = setInterval(() => {
    const nextVol = Math.min(targetVolume, bgMusic.volume + volumeStep);
    bgMusic.volume = nextVol;

    if (nextVol >= targetVolume) {
      clearInterval(bgFadeInterval);
      bgFadeInterval = null;
    }
  }, stepMs);
}

function stopBgMusicWithFadeOut(durationMs = 1500) {
  if (!bgMusic) return;

  if (bgFadeInterval) {
    clearInterval(bgFadeInterval);
    bgFadeInterval = null;
  }

  const startVol = bgMusic.volume;
  if (startVol <= 0 || bgMusic.paused) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    return;
  }

  const stepMs = 50;
  const totalSteps = durationMs / stepMs;
  const volumeStep = startVol / totalSteps;

  bgFadeInterval = setInterval(() => {
    const nextVol = Math.max(0, bgMusic.volume - volumeStep);
    bgMusic.volume = nextVol;

    if (nextVol <= 0) {
      clearInterval(bgFadeInterval);
      bgFadeInterval = null;
      bgMusic.pause();
      bgMusic.currentTime = 0;
    }
  }, stepMs);
}

// ===== WEB AUDIO API: Cute Aesthetic Soft Sounds =====
function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playSoftChime(freq, startTime, duration, volume = 0.045) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

function playSoftBreeze(duration, startFreq, endFreq, peakGain) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const bufferSize = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(startFreq, now);
  filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + duration * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start(now);
  noise.stop(now + duration);
}

// Scene 1 sounds
function playHeartSplitSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playSoftChime(783.99, now, 0.55, 0.05);
  playSoftChime(1046.5, now + 0.07, 0.7, 0.04);
}

function playFlapOpenSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playSoftBreeze(1.0, 420, 950, 0.032);
  playSoftChime(523.25, now + 0.12, 0.85, 0.03);
  playSoftChime(659.25, now + 0.28, 0.9, 0.028);
}

function playPaperSlideSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playSoftBreeze(1.1, 520, 1200, 0.024);
  const sparkleNotes = [587.33, 659.25, 783.99, 1046.5];
  sparkleNotes.forEach((freq, i) => {
    playSoftChime(freq, now + i * 0.11, 0.75, 0.026);
  });
}

function playZoomWhooshSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const duration = 0.95;
  const bufferSize = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.1, now);
  filter.frequency.setValueAtTime(220, now);
  filter.frequency.exponentialRampToValueAtTime(1600, now + duration * 0.42);
  filter.frequency.exponentialRampToValueAtTime(320, now + duration);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + duration * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start(now);
  noise.stop(now + duration + 0.05);
}

// Scene 2 sounds: Polaroid open & close
function playPolaroidOpenSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playSoftChime(659.25, now, 0.32, 0.035);
  playSoftChime(987.77, now + 0.055, 0.42, 0.03);
}

function playPolaroidCloseSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playSoftChime(659.25, now, 0.25, 0.025);
  playSoftChime(523.25, now + 0.045, 0.3, 0.022);
}

// Scene 3 confetti chime
function playConfettiChimeSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  chord.forEach((freq, idx) => {
    playSoftChime(freq, now + idx * 0.09, 0.95, 0.028);
  });
}

// ===== SCENE 1: SMOOTH FULL-SCREEN ZOOM =====
function triggerSmoothZoom() {
  const rect = letterPaper.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const scaleX = vw / rect.width;
  const scaleY = vh / rect.height;
  const targetScale = Math.max(scaleX, scaleY) * 2.0;

  document.body.appendChild(letterPaper);

  letterPaper.style.position = "fixed";
  letterPaper.style.left = `${rect.left}px`;
  letterPaper.style.top = `${rect.top}px`;
  letterPaper.style.right = "auto";
  letterPaper.style.bottom = "auto";
  letterPaper.style.width = `${rect.width}px`;
  letterPaper.style.height = `${rect.height}px`;
  letterPaper.style.margin = "0";
  letterPaper.style.transform = "translate(0px, 0px) scale(1)";

  const deltaX = vw / 2 - (rect.left + rect.width / 2);
  const deltaY = vh / 2 - (rect.top + rect.height / 2);

  requestAnimationFrame(() => {
    letterPaper.classList.add("zoom-active");
    playZoomWhooshSound();
    requestAnimationFrame(() => {
      letterPaper.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${targetScale})`;
    });
  });
}

heartSealBtn.addEventListener("click", () => {
  if (isOpening) return;
  isOpening = true;
  ensureAudio();

  envelopeFloat.classList.add("paused");
  document.body.classList.add("is-transitioning");

  envelopeContainer.classList.add("seal-broken");
  playHeartSplitSound();

  setTimeout(() => {
    envelopeContainer.classList.add("flap-open");
    playFlapOpenSound();
  }, 850);

  setTimeout(() => {
    envelopeContainer.classList.add("letter-out");
    playPaperSlideSound();
  }, 2250);

  setTimeout(() => {
    triggerSmoothZoom();
  }, 3750);

  setTimeout(() => {
    sceneTwoOverlay.classList.add("active");
    sceneTwoOverlay.setAttribute("aria-hidden", "false");
    drawPolaroidString();
    playBgMusicWithFadeIn(0.45, 4000);
  }, 4700);
});

// ===== SCENE 2: SCRAPBOOK POLAROID =====
function drawPolaroidString() {
  if (!polaroidTimeline || !stringPath || !stringSvg) return;
  const timelineRect = polaroidTimeline.getBoundingClientRect();
  if (timelineRect.width === 0 || timelineRect.height === 0) return;

  stringSvg.setAttribute("viewBox", `0 0 ${timelineRect.width} ${timelineRect.height}`);

  const points = [];
  polaroidItems.forEach((item) => {
    const pin = item.querySelector(".polaroid-pin");
    if (!pin) return;
    const pinRect = pin.getBoundingClientRect();
    points.push({
      x: pinRect.left - timelineRect.left + pinRect.width / 2,
      y: pinRect.top - timelineRect.top + pinRect.height / 2,
    });
  });

  if (points.length < 2) return;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2 + 24;
    d += ` Q ${midX} ${midY}, ${next.x} ${next.y}`;
  }
  stringPath.setAttribute("d", d);
}

window.addEventListener("resize", () => {
  if (sceneTwoOverlay.classList.contains("active")) {
    drawPolaroidString();
  }
});

function openPolaroidModal(item) {
  ensureAudio();
  playPolaroidOpenSound();

  const img = item.querySelector("img");
  modalImg.src = img ? img.src : "";
  modalImg.alt = "Memory";
  modalNote.textContent = item.dataset.note || "";

  polaroidModal.classList.add("open");
  polaroidModal.setAttribute("aria-hidden", "false");
}

function closePolaroidModal() {
  ensureAudio();
  playPolaroidCloseSound();

  polaroidModal.classList.remove("open");
  polaroidModal.setAttribute("aria-hidden", "true");
}

polaroidItems.forEach((item) => {
  item.addEventListener("click", () => openPolaroidModal(item));
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPolaroidModal(item);
    }
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePolaroidModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closePolaroidModal);

// Helper Confetti pastel
function spawnConfetti(targetLayer, colors, total = 48) {
  if (!targetLayer) return;
  targetLayer.innerHTML = "";

  for (let i = 0; i < total; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const isStar = i % 2 === 0;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 10 + 7;

    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDuration = `${Math.random() * 2 + 2.3}s`;
    piece.style.animationDelay = `${Math.random() * 0.55}s`;

    if (isStar) {
      piece.textContent = "✦";
      piece.style.color = color;
      piece.style.fontSize = `${size + 4}px`;
    } else {
      piece.style.width = `${size}px`;
      piece.style.height = `${size}px`;
      piece.style.borderRadius = "50%";
      piece.style.backgroundColor = color;
    }

    targetLayer.appendChild(piece);
  }
}

// ===== SCENE 3: LANGSUNG MUNCUL (TANPA TYPEWRITER) =====
function resetFinalLetterText() {
  s3Salutation.textContent = "";
  s3BodyText.textContent = "";
  s3Divider.classList.remove("show");
}

function showFinalLetterInstantly() {
  s3Salutation.textContent = FINAL_LETTER_CONTENT.salutation;
  s3Divider.classList.add("show");
  s3BodyText.textContent = FINAL_LETTER_CONTENT.body;
}

// ===== EFEK SUARA KERTAS UNTUK "READ AGAIN" =====
function playReadAgainPaperSound() {
  if (!audioCtx) return;
  playSoftBreeze(1.45, 900, 320, 0.045);
  playSoftBreeze(1.1, 650, 1100, 0.025);
}

// ===== TOMBOL "READ AGAIN" -> LANGSUNG KE SCENE 1 (AMPLOP) =====
if (readAgainBtn) {
  readAgainBtn.addEventListener("click", () => {
    ensureAudio();
    playReadAgainPaperSound();
    stopBgMusicWithFadeOut(1500);

    sceneTwoOverlay.style.transition = "none";
    sceneTwoOverlay.classList.remove("active", "turning-page");
    sceneTwoOverlay.setAttribute("aria-hidden", "true");
    if (scrapbookScrollArea) {
      scrapbookScrollArea.classList.remove("scroll-locked");
      scrapbookScrollArea.scrollTop = 0;
    }
    if (confettiLayer) confettiLayer.innerHTML = "";
    polaroidModal.classList.remove("open");
    polaroidModal.setAttribute("aria-hidden", "true");

    const envelopeFront = envelopeContainer.querySelector(".envelope-front");
    if (envelopeFront) {
      envelopeContainer.insertBefore(letterPaper, envelopeFront);
    }
    letterPaper.classList.remove("zoom-active");
    letterPaper.removeAttribute("style");
    envelopeContainer.classList.remove("letter-out", "flap-open", "seal-broken");
    document.body.classList.remove("is-transitioning");
    envelopeFloat.classList.remove("paused");

    sceneThreeOverlay.classList.remove("active");
    sceneThreeOverlay.setAttribute("aria-hidden", "true");
    s3ConfettiLayer.innerHTML = "";

    setTimeout(() => {
      sceneThreeOverlay.classList.remove("letter-popped", "letter-unfolded");
      resetFinalLetterText();
      sceneTwoOverlay.style.transition = "";
      isOpening = false;
    }, 1450);
  });
}

// Tombol "Turn the Page" di Scene 2 -> Transisi ke Scene 3
if (turnPageBtn) {
  turnPageBtn.addEventListener("click", () => {
    ensureAudio();
    scrapbookScrollArea.classList.add("scroll-locked");
    sceneTwoOverlay.classList.add("turning-page");
    playPaperSlideSound();
    spawnConfetti(confettiLayer, ["#F7DAD9", "#FFD0CD", "#FBF2C0", "#6F4E37"], 48);

    // Isi teks lebih awal agar saat lipatan terbuka, semua kalimat langsung terlihat
    showFinalLetterInstantly();

    setTimeout(() => {
      sceneThreeOverlay.classList.add("active");
      sceneThreeOverlay.setAttribute("aria-hidden", "false");
    }, 1050);

    setTimeout(() => {
      sceneThreeOverlay.classList.add("letter-popped");
      playPaperSlideSound();
    }, 1450);

    setTimeout(() => {
      sceneThreeOverlay.classList.add("letter-unfolded");
      playFlapOpenSound();
    }, 3050);

    setTimeout(() => {
      playConfettiChimeSound();
      spawnConfetti(s3ConfettiLayer, ["#F7DAD9", "#FBF2C0", "#FFF8E7", "#6F4E37"], 56);
    }, 3650);
  });
}