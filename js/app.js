/**
 * DailyDictation — Multi-Page Application Logic
 * Pages: login.html | index.html (home) | lessons.html | practice.html | result.html
 * Supports Native MP3 Audio, Web Speech TTS Fallback & Synced YouTube Video Segments
 */

const $ = (id) => document.getElementById(id);
const PAGE = document.body.dataset.page || "home";
const urlParams = new URLSearchParams(window.location.search);

// Persist optional ?api=... parameter across pages
if (urlParams.get("api")) {
  try {
    localStorage.setItem("lt_api_url", urlParams.get("api"));
  } catch (e) {}
}

const PORTAL_API_URL =
  urlParams.get("api") ||
  localStorage.getItem("lt_api_url") ||
  (window.location.protocol.startsWith("http") ? "/api" : "");

// Load saved student identity or auto-login from URL params
let currentStudent = null;
try {
  const qName = urlParams.get("student");
  const qClass = urlParams.get("class");
  const qNis = urlParams.get("nis") || "";
  if (qName && qClass) {
    currentStudent = { name: qName.trim(), className: qClass.trim(), nis: qNis.trim() };
    localStorage.setItem("lt_student", JSON.stringify(currentStudent));
  } else {
    currentStudent = JSON.parse(localStorage.getItem("lt_student") || "null");
  }
} catch (e) {
  currentStudent = null;
}

// Redirect to login.html if student is not logged in
if (PAGE !== "login" && (!currentStudent || !currentStudent.name)) {
  window.location.replace("login.html");
}

// Progress storage
let savedProgress = {};
try {
  savedProgress = JSON.parse(localStorage.getItem("lt_topic_prog") || "{}");
} catch (e) {
  savedProgress = {};
}

const saveProgress = () => {
  try {
    localStorage.setItem("lt_topic_prog", JSON.stringify(savedProgress));
  } catch (e) {}
};

// Update Student Pill in Navbar
function updateStudentUI() {
  const pill = $("studentPill");
  if (!pill) return;
  if (currentStudent && currentStudent.name) {
    pill.innerHTML = `<i class="bi bi-person-circle"></i> ${currentStudent.name} (${currentStudent.className})`;
    pill.classList.add("logged");
  } else {
    pill.innerHTML = `<i class="bi bi-person-circle"></i> Login Siswa`;
    pill.classList.remove("logged");
  }
}

updateStudentUI();

// Profile Modal or Redirect to Login
if ($("studentPill")) {
  $("studentPill").onclick = () => {
    const modal = $("studentModal");
    if (!modal) {
      window.location.href = "login.html";
      return;
    }
    $("studentNameInput").value = currentStudent?.name || "";
    $("studentClassSelect").value = currentStudent?.className || "";
    $("studentNisInput").value = currentStudent?.nis || "";
    modal.classList.remove("hide");
  };
}

if ($("closeStudentModal")) {
  $("closeStudentModal").onclick = () => $("studentModal").classList.add("hide");
}

if ($("logoutStudentBtn")) {
  $("logoutStudentBtn").onclick = () => {
    try { localStorage.removeItem("lt_student"); } catch (e) {}
    window.location.href = "login.html";
  };
}

if ($("studentForm")) {
  $("studentForm").onsubmit = (e) => {
    e.preventDefault();
    const name = $("studentNameInput").value.trim();
    const className = $("studentClassSelect").value.trim();
    const nis = $("studentNisInput").value.trim();
    if (!name || !className) return;
    currentStudent = { name, className, nis };
    try { localStorage.setItem("lt_student", JSON.stringify(currentStudent)); } catch (err) {}
    updateStudentUI();
    $("studentModal").classList.add("hide");
  };
}

/* ==========================================================================
   PAGE: LOGIN (login.html)
   ========================================================================== */
if (PAGE === "login") {
  if ($("loginNameInput")) {
    $("loginNameInput").value = currentStudent?.name || "";
    $("loginClassSelect").value = currentStudent?.className || "";
    $("loginNisInput").value = currentStudent?.nis || "";
    setTimeout(() => $("loginNameInput").focus(), 50);
  }
  if ($("loginGateForm")) {
    $("loginGateForm").onsubmit = (e) => {
      e.preventDefault();
      const name = $("loginNameInput").value.trim();
      const className = $("loginClassSelect").value.trim();
      const nis = $("loginNisInput").value.trim();
      if (!name || !className) return;
      try {
        localStorage.setItem("lt_student", JSON.stringify({ name, className, nis }));
      } catch (err) {}
      window.location.href = "index.html";
    };
  }
}

/* ==========================================================================
   PAGE: HOME (index.html)
   ========================================================================== */
if (PAGE === "home") {
  let totalLessons = 0;
  let completedLessons = 0;
  let scoreSum = 0;
  let videoLessons = 0;
  let audioLessons = 0;
  let nextTarget = { tIdx: 0, lIdx: 0, lesson: TOPICS[0]?.lessons[0] };
  let foundUnfinished = false;

  TOPICS.forEach((topic, tIdx) => {
    (topic.lessons || []).forEach((lesson, lIdx) => {
      totalLessons++;
      if (topic.isVideo || lesson.youtubeVideoId) videoLessons++;
      else audioLessons++;

      const key = `${tIdx}_${lIdx}`;
      if (savedProgress[key] != null) {
        completedLessons++;
        scoreSum += savedProgress[key];
      } else if (!foundUnfinished) {
        nextTarget = { tIdx, lIdx, lesson };
        foundUnfinished = true;
      }
    });
  });

  const avgScore = completedLessons > 0 ? `${Math.round(scoreSum / completedLessons)}%` : "—";
  if ($("heroLessonCount")) $("heroLessonCount").textContent = `${totalLessons} Lessons`;
  if ($("heroFormatSplit")) $("heroFormatSplit").textContent = `${videoLessons} video · ${audioLessons} audio`;
  if ($("statCompleted")) $("statCompleted").textContent = `${completedLessons} / ${totalLessons} Done`;
  if ($("statAvgScore")) $("statAvgScore").textContent = avgScore;

  const ctaBtn = $("btnContinueLearning");
  if (ctaBtn && nextTarget.lesson) {
    ctaBtn.innerHTML = completedLessons > 0 && foundUnfinished
      ? `Continue: ${nextTarget.lesson.t} <i class="bi bi-arrow-right ms-1"></i>`
      : `Start Learning <i class="bi bi-arrow-right ms-1"></i>`;
    ctaBtn.onclick = () => {
      window.location.href = `practice.html?topic=${nextTarget.tIdx}&lesson=${nextTarget.lIdx}`;
    };
  }

  const grid = $("topicsGrid");
  if (grid) {
    grid.innerHTML = "";
    TOPICS.forEach((topic, tIdx) => {
      const col = document.createElement("div");
      col.className = "col-md-6";

      const card = document.createElement("div");
      card.className = "topic-card";

      const lessons = topic.lessons || [];
      const doneCount = lessons.filter((_, lIdx) => savedProgress[`${tIdx}_${lIdx}`] != null).length;
      const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;

      const formatBadge = topic.isVideo
        ? `<span class="badge-video">🎬 Video</span>`
        : `<span class="badge-audio">🎙️ Audio</span>`;

      card.innerHTML = `
        <div class="topic-card-main">
          <div class="topic-thumb-wrap">
            <img class="topic-thumb" src="${topic.image}" alt="${topic.title}"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <span class="topic-thumb-fallback" style="display:none">${topic.fallbackIcon || "🎧"}</span>
          </div>
          <div class="topic-info">
            <div class="topic-title-row">
              <span class="topic-title">${topic.title}</span>
              ${formatBadge}
            </div>
            <div class="topic-levels">${topic.levels} · ${lessons.length} lessons</div>
            <p class="topic-desc-inline">${topic.desc}</p>
          </div>
        </div>
        <div class="topic-card-foot">
          <div class="topic-prog-wrap">
            <span class="topic-prog-label">${doneCount} / ${lessons.length} completed</span>
            <div class="topic-prog-track">
              <div class="topic-prog-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <button class="btn btn-brand-primary btn-sm-pill" type="button">Open →</button>
        </div>
      `;

      card.onclick = () => {
        window.location.href = `lessons.html?topic=${tIdx}`;
      };
      col.appendChild(card);
      grid.appendChild(col);
    });
  }
}

/* ==========================================================================
   PAGE: LESSONS (lessons.html?topic=N)
   ========================================================================== */
if (PAGE === "lessons") {
  const tIdx = Math.max(0, Math.min(TOPICS.length - 1, parseInt(urlParams.get("topic") || "0", 10) || 0));
  const topic = TOPICS[tIdx];

  if ($("breadcrumbs")) {
    $("breadcrumbs").innerHTML = `
      <a href="index.html">Home</a>
      <span class="sep">/</span>
      <span class="current">${topic.title}</span>
    `;
  }

  if ($("topicBanner")) {
    $("topicBanner").innerHTML = `
      <img src="${topic.image}" alt="${topic.title}" onerror="this.src='https://dailydictation.com/images/dd-stories.jpg'">
      <div class="topic-banner-info">
        <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.2rem">
          <h2 style="margin:0">${topic.title}</h2>
          ${topic.isVideo ? '<span class="badge-video">🎬 Video</span>' : '<span class="badge-audio">🎙️ Audio</span>'}
        </div>
        <p style="margin-bottom:.3rem"><b>${topic.levels}</b> · ${topic.lessons.length} lessons</p>
        <p style="font-size:.85rem;color:var(--muted)">${topic.desc}</p>
      </div>
    `;
  }

  const listEl = $("lessonsGrid");
  if (listEl) {
    listEl.innerHTML = "";
    topic.lessons.forEach((lesson, lIdx) => {
      const card = document.createElement("div");
      const bestScore = savedProgress[`${tIdx}_${lIdx}`];

      if (lesson.youtubeVideoId) {
        card.className = "lesson-card has-thumb";
        const thumbUrl = `https://i.ytimg.com/vi/${lesson.youtubeVideoId}/mqdefault.jpg`;
        card.innerHTML = `
          <div class="lesson-thumb-wrap">
            <img class="lesson-thumb-img" src="${thumbUrl}" alt="${lesson.t}" loading="lazy">
            <div class="lesson-thumb-play"><span><i class="bi bi-play-fill"></i></span></div>
            <span class="lesson-thumb-badge">🎬 Video</span>
          </div>
          <div class="lesson-card-body">
            <div>
              <b>${lesson.t}</b>
              <small>${lesson.s.length} sentences · <span style="color:var(--primary);font-weight:600">${lesson.lv}</span></small>
              ${bestScore != null ? `<div style="font-size:.8rem;color:var(--success);margin-top:.2rem;font-weight:600">✓ Best: ${bestScore}%</div>` : ""}
            </div>
            <button class="btn btn-brand-primary btn-sm-pill" style="flex-shrink:0" type="button">Practice →</button>
          </div>
        `;
      } else {
        card.className = "lesson-card";
        card.innerHTML = `
          <div>
            <div style="display:flex;align-items:center;gap:.45rem">
              <b>${lesson.t}</b>
            </div>
            <small>${lesson.s.length} sentences · <span style="color:var(--primary);font-weight:600">${lesson.lv}</span></small>
            ${bestScore != null ? `<div style="font-size:.8rem;color:var(--success);margin-top:.2rem;font-weight:600">✓ Best: ${bestScore}%</div>` : ""}
          </div>
          <button class="btn btn-brand-primary btn-sm-pill" style="flex-shrink:0" type="button">Practice →</button>
        `;
      }

      card.onclick = () => {
        window.location.href = `practice.html?topic=${tIdx}&lesson=${lIdx}`;
      };
      listEl.appendChild(card);
    });
  }
}

/* ==========================================================================
   PAGE: PRACTICE (practice.html?topic=N&lesson=M)
   ========================================================================== */
if (PAGE === "practice") {
  const tIdx = Math.max(0, Math.min(TOPICS.length - 1, parseInt(urlParams.get("topic") || "0", 10) || 0));
  const topic = TOPICS[tIdx];
  const lIdx = Math.max(0, Math.min(topic.lessons.length - 1, parseInt(urlParams.get("lesson") || "0", 10) || 0));
  const lesson = topic.lessons[lIdx];

  let sentenceIdx = 0;
  let rate = 1.0;
  let correctCount = 0;
  let isAnswerChecked = false;
  let activeAudio = null;
  let ytPlayer = null;
  let ytStopTimer = null;
  let ytHasError = false;

  if ($("backToLessons")) $("backToLessons").href = `lessons.html?topic=${tIdx}`;
  if ($("breadcrumbs")) {
    $("breadcrumbs").innerHTML = `
      <a href="index.html">Home</a>
      <span class="sep">/</span>
      <a href="lessons.html?topic=${tIdx}">${topic.title}</a>
      <span class="sep">/</span>
      <span class="current">${lesson.t}</span>
    `;
  }

  const playSound = (id) => {
    try {
      const a = $(id);
      if (a) {
        a.currentTime = 0;
        a.play().catch(() => {});
      }
    } catch (e) {}
  };

  function setSpeakingUI(active) {
    const listenBtn = $("listen");
    const wf = $("audioWaveform");
    const st = $("audioStatusTitle");
    if (listenBtn) listenBtn.classList.toggle("speaking", active);
    if (wf) wf.classList.toggle("speaking", active);
    if (st) st.textContent = active ? "🔊 Playing audio..." : "Listen & Type";
  }

  function stopAudio() {
    if (ytStopTimer) {
      clearTimeout(ytStopTimer);
      ytStopTimer = null;
    }
    if (ytPlayer && ytPlayer.pauseVideo) {
      try { ytPlayer.pauseVideo(); } catch (e) {}
    }
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    setSpeakingUI(false);
  }

  function setupYouTubePlayer(videoId, onReadyCallback) {
    ytHasError = false;
    const fb = $("ytFallbackOverlay");
    if (fb) fb.classList.add("hide");

    if (window.location.protocol === "file:") {
      ytHasError = true;
      if (fb) fb.classList.remove("hide");
      if (onReadyCallback) onReadyCallback();
      return;
    }

    if (!window.YT || !window.YT.Player) {
      setTimeout(() => setupYouTubePlayer(videoId, onReadyCallback), 200);
      return;
    }

    if (ytPlayer && ytPlayer.loadVideoById) {
      ytPlayer.loadVideoById(videoId);
      ytPlayer.pauseVideo();
      if (onReadyCallback) onReadyCallback();
    } else {
      ytPlayer = new YT.Player("ytPlayer", {
        height: "100%",
        width: "100%",
        videoId: videoId,
        playerVars: {
          controls: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin
        },
        events: {
          onReady: () => {
            if (onReadyCallback) onReadyCallback();
          },
          onError: () => {
            ytHasError = true;
            const ft = $("ytFallbackText");
            if (fb) fb.classList.remove("hide");
            if (ft) ft.innerHTML = "Video YouTube gagal dimuat. Klik <b>Replay Clip</b> di bawah untuk mendengarkan audio TTS.";
          }
        }
      });
    }
  }

  function speakTTS(text) {
    if (!("speechSynthesis" in window)) {
      setSpeakingUI(false);
      $("msg").textContent = "Browser does not support TTS audio. Works best on Chrome, Edge, or Safari.";
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voices = speechSynthesis.getVoices();
    const voice = voices.find((v) => /en[-_]US/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (voice) u.voice = voice;
    u.onstart = () => setSpeakingUI(true);
    u.onend = u.onerror = () => setSpeakingUI(false);
    speechSynthesis.speak(u);
  }

  function speakSentence() {
    stopAudio();
    const item = lesson.s[sentenceIdx];

    if (lesson.youtubeVideoId && !ytHasError && item.timeStart != null && item.timeEnd != null) {
      if (ytPlayer && ytPlayer.seekTo) {
        try {
          if (ytPlayer.setPlaybackRate) ytPlayer.setPlaybackRate(rate);
          ytPlayer.seekTo(item.timeStart, true);
          ytPlayer.playVideo();
          const durationMs = ((item.timeEnd - item.timeStart) / rate) * 1000;
          ytStopTimer = setTimeout(() => {
            if (ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
          }, durationMs);
          return;
        } catch (e) {}
      }
    }

    const audioUrl = typeof item === "object" ? item.audio : null;
    const text = typeof item === "object" ? item.text : item;
    setSpeakingUI(true);

    if (audioUrl) {
      try {
        const a = new Audio(audioUrl);
        activeAudio = a;
        a.playbackRate = rate;
        a.onended = () => {
          setSpeakingUI(false);
          activeAudio = null;
        };
        a.onerror = () => {
          activeAudio = null;
          speakTTS(text);
        };
        a.play().catch(() => {
          activeAudio = null;
          speakTTS(text);
        });
        return;
      } catch (e) {
        activeAudio = null;
        speakTTS(text);
        return;
      }
    }
    speakTTS(text);
  }

  function loadSentence() {
    stopAudio();
    const total = lesson.s.length;
    const item = lesson.s[sentenceIdx];

    $("ttl").textContent = `${lesson.t} — Question #${sentenceIdx + 1}`;
    $("cnt").textContent = `${sentenceIdx + 1} / ${total}`;
    $("pg").style.width = `${((sentenceIdx + 1) / total) * 100}%`;
    if ($("liveScorePill")) $("liveScorePill").textContent = `✓ ${correctCount} Correct`;

    const tag = $("audioTag");
    if (lesson.youtubeVideoId) {
      tag.textContent = "🎬 Video Clip Segment";
      tag.style.background = "#FEF3C7";
      tag.style.color = "#D97706";
    } else if (typeof item === "object" && item.audio) {
      tag.textContent = "🎙️ Native Audio (DailyDictation)";
      tag.style.background = "var(--success-light)";
      tag.style.color = "var(--success)";
    } else {
      tag.textContent = "🔊 Speech Audio";
      tag.style.background = "var(--color-primary-light)";
      tag.style.color = "var(--primary)";
    }

    $("ans").value = "";
    $("ans").disabled = false;
    $("ans").focus();
    $("res").innerHTML = "";
    $("res").className = "res hide";
    $("msg").textContent = "";
    $("msg").className = "msg";
    $("hintTx").textContent = "";
    $("hintTx").classList.add("hide");
    $("check").classList.remove("hide");
    $("next").classList.add("hide");
    isAnswerChecked = false;

    setTimeout(speakSentence, 450);
  }

  function cleanText(s) {
    let res = (s || "")
      .toLowerCase()
      .replace(/[.,/#!$%^&*;:{}=\-_`~()?"]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    Object.keys(CONTRACTIONS).forEach((k) => {
      const pattern = new RegExp(`\\b${k}\\b`, "gi");
      res = res.replace(pattern, CONTRACTIONS[k]);
    });
    return res;
  }

  function compareSentences(user, actual) {
    const uWords = cleanText(user).split(" ").filter(Boolean);
    const rawWords = actual.trim().split(/\s+/);
    let correct = true;
    let html = "";

    rawWords.forEach((word, i) => {
      const cleanWord = cleanText(word);
      const userClean = uWords[i] || "";
      if (userClean === cleanWord) {
        html += `<span class="ok">${word}</span> `;
      } else {
        correct = false;
        html += `<span class="bad">${word}</span> `;
      }
    });

    if (uWords.length > rawWords.length) correct = false;
    return { correct, html: html.trim() };
  }

  function finishEvaluation() {
    isAnswerChecked = true;
    $("ans").disabled = true;
    $("check").classList.add("hide");
    $("next").classList.remove("hide");
    $("next").focus();
  }

  $("listen").onclick = speakSentence;
  if ($("videoReplayBtn")) $("videoReplayBtn").onclick = speakSentence;

  $("rs").onclick = () => {
    rate = 0.75;
    $("rs").classList.add("on");
    $("rn").classList.remove("on");
  };

  $("rn").onclick = () => {
    rate = 1.0;
    $("rn").classList.add("on");
    $("rs").classList.remove("on");
  };

  $("check").onclick = () => {
    if (isAnswerChecked) return;
    const user = $("ans").value.trim();
    if (!user) {
      $("msg").textContent = "Please type what you hear first!";
      return;
    }

    const item = lesson.s[sentenceIdx];
    const target = typeof item === "object" ? item.text : item;
    const result = compareSentences(user, target);

    $("res").innerHTML = result.html;
    $("res").classList.remove("hide");

    if (result.correct) {
      correctCount++;
      if ($("liveScorePill")) $("liveScorePill").textContent = `✓ ${correctCount} Correct`;
      playSound("sOk");
      $("msg").textContent = "🎉 Excellent! Exact match!";
      $("msg").className = "msg win";
    } else {
      playSound("sBad");
      $("msg").textContent = "Almost! Review the highlighted words above:";
      $("msg").className = "msg try";
    }
    finishEvaluation();
  };

  $("hint").onclick = () => {
    const item = lesson.s[sentenceIdx];
    const text = typeof item === "object" ? item.text : item;
    $("hintTx").textContent = text
      .split(" ")
      .map((x) => x[0] + "_".repeat(Math.max(x.length - 1, 0)))
      .join("  ");
    $("hintTx").classList.remove("hide");
  };

  $("next").onclick = async () => {
    const total = lesson.s.length;
    if (sentenceIdx < total - 1) {
      sentenceIdx++;
      loadSentence();
      return;
    }

    const scorePct = Math.round((correctCount / total) * 100);
    const progKey = `${tIdx}_${lIdx}`;
    if (savedProgress[progKey] == null || scorePct > savedProgress[progKey]) {
      savedProgress[progKey] = scorePct;
      saveProgress();
    }

    const payload = {
      student_name: currentStudent?.name || "Guest",
      student_class: currentStudent?.className || "-",
      student_nis: currentStudent?.nis || "",
      topic_id: topic.id,
      topic_title: topic.title,
      lesson_title: lesson.t,
      score: scorePct,
      correct_count: correctCount,
      total_count: total,
      submitted_at: new Date().toISOString()
    };

    try {
      const subs = JSON.parse(localStorage.getItem("lt_submissions") || "[]");
      subs.unshift(payload);
      localStorage.setItem("lt_submissions", JSON.stringify(subs.slice(0, 200)));
    } catch (e) {}

    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "LISTENING_SCORE", payload }, "*");
      }
    } catch (e) {}

    let sentToPortal = false;
    if (PORTAL_API_URL) {
      try {
        const res = await fetch(PORTAL_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "submitListening", ...payload })
        });
        if (res.ok) sentToPortal = true;
      } catch (e) {}
    }

    try {
      sessionStorage.setItem("lt_last_result", JSON.stringify({ ...payload, sentToPortal }));
    } catch (e) {}

    window.location.href = `result.html?topic=${tIdx}&lesson=${lIdx}&score=${scorePct}&correct=${correctCount}&total=${total}`;
  };

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey && e.code === "Space") || (e.altKey && e.key.toLowerCase() === "r")) {
      e.preventDefault();
      speakSentence();
      return;
    }
    if (e.target === $("ans") && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      isAnswerChecked ? $("next").click() : $("check").click();
    }
  });

  // Start lesson on practice page load
  const vCont = $("videoContainer");
  const audioWrap = $("audioControlsWrap");
  const vidReplay = $("videoReplayBtn");

  if (lesson.youtubeVideoId) {
    vCont.classList.remove("hide");
    if (audioWrap) audioWrap.classList.add("hide");
    if (vidReplay) vidReplay.classList.remove("hide");
    setupYouTubePlayer(lesson.youtubeVideoId, loadSentence);
  } else {
    vCont.classList.add("hide");
    if (audioWrap) audioWrap.classList.remove("hide");
    if (vidReplay) vidReplay.classList.add("hide");
    loadSentence();
  }
}

/* ==========================================================================
   PAGE: RESULT (result.html)
   ========================================================================== */
if (PAGE === "result") {
  const tIdx = Math.max(0, Math.min(TOPICS.length - 1, parseInt(urlParams.get("topic") || "0", 10) || 0));
  const topic = TOPICS[tIdx];
  const lIdx = Math.max(0, Math.min(topic.lessons.length - 1, parseInt(urlParams.get("lesson") || "0", 10) || 0));

  let lastResult = null;
  try {
    lastResult = JSON.parse(sessionStorage.getItem("lt_last_result") || "null");
  } catch (e) {}

  const scorePct = parseInt(urlParams.get("score") ?? lastResult?.score ?? "0", 10) || 0;
  const correct = parseInt(urlParams.get("correct") ?? lastResult?.correct_count ?? "0", 10) || 0;
  const total = parseInt(urlParams.get("total") ?? lastResult?.total_count ?? "0", 10) || 0;

  if ($("breadcrumbs")) {
    $("breadcrumbs").innerHTML = `
      <a href="index.html">Home</a>
      <span class="sep">/</span>
      <a href="lessons.html?topic=${tIdx}">${topic.title}</a>
      <span class="sep">/</span>
      <span class="current">Result</span>
    `;
  }

  if ($("again")) $("again").href = `practice.html?topic=${tIdx}&lesson=${lIdx}`;
  if ($("backToTopicFromEnd")) $("backToTopicFromEnd").href = `lessons.html?topic=${tIdx}`;

  if ($("pct")) $("pct").textContent = scorePct + "%";
  if ($("frac")) $("frac").textContent = `${correct} of ${total} correct`;
  if ($("comment")) {
    $("comment").textContent =
      scorePct === 100
        ? "Perfect! Your listening is excellent. 🌟"
        : scorePct >= 60
        ? "Good work! Practice once more to get a perfect score."
        : "Keep practicing, you'll improve every time. 💪";
  }

  const statusEl = $("submitStatus");
  if (statusEl && currentStudent) {
    statusEl.textContent = lastResult?.sentToPortal
      ? `✓ Nilai terkirim ke Portal Guru (${currentStudent.name} · ${currentStudent.className})`
      : `✓ Nilai tersimpan untuk ${currentStudent.name} (${currentStudent.className})`;
    statusEl.classList.remove("hide");
  }

  if ($("rfg")) {
    $("rfg").style.strokeDashoffset = 402.1;
    setTimeout(() => ($("rfg").style.strokeDashoffset = 402.1 * (1 - scorePct / 100)), 80);
  }
}
