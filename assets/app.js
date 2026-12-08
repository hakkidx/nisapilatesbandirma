/* ==========================================================================
   Nisa Pilates Stüdyo — Shared Interactive Logic & Live Featurable API v2
   ========================================================================== */

const SITE_CONFIG = {
  studioName: "Nisa Pilates Stüdyo",
  whatsappNumber: "905444631874",
  phoneDisplay: "+90 544 463 18 74",
  featurableApiUrl: "https://featurable.com/api/v2/widgets/d76d46eb-f2da-4269-acf2-9be199d22d3f",
  googleMapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Nisa+Pilates+St%C3%BCdyo+%C4%B0hsaniye+722+Sokak+Band%C4%B1rma",
  googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Nisa+Pilates+St%C3%BCdyo+%C4%B0hsaniye+722+Sokak+No+50+Band%C4%B1rma",
  defaultRating: "5.0",
  defaultReviewCount: 143,
  // Çevrimdışı veya yerel file:// açılışlarında ağ engellenirse gösterilecek gerçek Google yorum önizlemeleri
  fallbackReviews: [
    {
      author: "Yeşim K.",
      rating: 5,
      date: "Google Yorumu",
      text: "Nisa Pilates Stüdyo hem fiziksel hem de zihinsel olarak kendinizi çok iyi hissedebileceğiniz harika bir ortam. Eğitmenler son derece ilgili, güler yüzlü ve profesyonel. Stüdyo tertemiz, ferah ve çok keyifli.",
      avatarUrl: ""
    },
    {
      author: "Serap C.",
      rating: 5,
      date: "Google Yorumu",
      text: "Başladığım için çok mutluyum, derslerden büyük keyif alıyorum. Güler yüzlü eğitmenimize çok teşekkür ederim. Herkese gönül rahatlığıyla tavsiye ederim.",
      avatarUrl: ""
    },
    {
      author: "Damla K.",
      rating: 5,
      date: "Google Yorumu",
      text: "Harika bir stüdyo, tertemiz bir atmosfer ve çok ilgili bir eğitim!",
      avatarUrl: ""
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileDrawer();
  highlightActiveNav();
  initLiveStatus();
  initBreathingVisualizer();
  initImpactLab();
  initProgramFinderQuiz();
  initMassageConfigurator();
  initContactWhatsAppForm();
  initHamileCalc();
  initDeskBreak();
  bootFeaturableReviews();
});

/* 1. Light/Dark Theme Toggle */
function initTheme() {
  const saved = localStorage.getItem('nisa-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (systemDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  localStorage.setItem('nisa-theme', theme);

  const navActions = document.querySelector('.nav-actions');
  const mobileToggle = document.getElementById('mobileToggle');
  if (!navActions) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  btn.setAttribute('aria-label', 'Tema değiştir');
  btn.innerHTML = theme === 'dark'
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79"/></svg>';

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next === 'dark' ? 'dark' : '');
    localStorage.setItem('nisa-theme', next);
    btn.innerHTML = next === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79"/></svg>';
  });

  if (mobileToggle) {
    navActions.insertBefore(btn, mobileToggle);
  } else {
    navActions.appendChild(btn);
  }
}

/* 2. Mobile Navigation Drawer */
function initMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const toggleBtn = document.getElementById("mobileToggle");
  const closeBtn = document.getElementById("mobileClose");
  if (!drawer || !toggleBtn) return;

  toggleBtn.setAttribute("aria-controls", "mobileDrawer");
  toggleBtn.setAttribute("aria-expanded", "false");

  const open = () => {
    drawer.classList.add("open");
    document.body.classList.add("drawer-open");
    toggleBtn.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    drawer.classList.remove("open");
    document.body.classList.remove("drawer-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  drawer.addEventListener("click", (e) => { if (e.target === drawer) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      close();
      toggleBtn.focus();
    }
  });
}

/* 3. Active Page Highlight in Header & Mobile Drawer */
function highlightActiveNav() {
  const clean = (v) => (v || "").split("#")[0].split("?")[0].replace(/\.html$/, "") || "index";
  const current = clean(window.location.pathname.split("/").pop());
  document.querySelectorAll(".nav-links a, .mobile-panel nav a").forEach((link) => {
    if (clean(link.getAttribute("href")) === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* 4. Live Istanbul Studio Hours Status (Pzt–Cmt 08:00–21:00) */
function initLiveStatus() {
  const dot = document.getElementById("liveStatusDot");
  const txt = document.getElementById("liveStatusText");
  const pill = dot ? dot.closest(".status-pill") : null;

  function paint() {
    const t = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Istanbul" }));
    const day = t.getDay(); // 0 = Pazar
    const hour = t.getHours();
    const isOpen = day >= 1 && day <= 6 && hour >= 8 && hour < 21;

    if (dot && txt) {
      dot.classList.toggle("closed", !isOpen);
      if (pill) pill.classList.toggle("open", isOpen);
      if (isOpen) {
        txt.textContent = "Şu An Açık · Bugün 21:00’e kadar · Bandırma İhsaniye";
      } else {
        let when;
        if (day === 0 || (day === 6 && hour >= 21)) when = "Pazartesi 08:00’de açılıyor";
        else if (hour < 8) when = "Bugün 08:00’de açılıyor";
        else when = "Yarın 08:00’de açılıyor";
        txt.textContent = (day === 0 ? "Bugün Kapalı (Pazar) · " : "Şu An Kapalı · ") + when;
      }
    }

    document.querySelectorAll("#hoursList li").forEach((li) => {
      li.classList.toggle("today", Number(li.dataset.day) === day);
    });
    document.querySelectorAll(".year-now").forEach((el) => { el.textContent = t.getFullYear(); });
  }

  paint();
  setInterval(paint, 60000);
}

/* 5. Interactive 4-2-6 Pilates Breath Rhythm */
function initBreathingVisualizer() {
  const breathCore = document.getElementById("breathCore");
  const breathLabel = document.getElementById("breathLabel");
  const breathSub = document.getElementById("breathSub");
  const breathBtn = document.getElementById("breathToggleBtn");
  const breathTrigger = document.getElementById("breathTrigger");
  if (!breathCore || !breathBtn || !breathTrigger) return;

  let breathActive = false;
  let breathTimers = [];

  function stopBreathing() {
    breathActive = false;
    breathTimers.forEach(clearTimeout);
    breathTimers = [];
    breathTrigger.classList.remove("is-breathing");
    breathCore.style.transition = "none";
    breathCore.style.transform = "scale(1)";
    const breathOuter = breathTrigger.querySelector(".breath-ring-outer");
    if (breathOuter) {
      breathOuter.style.transition = "none";
      breathOuter.style.transform = "scale(1)";
    }
    breathCore.className = "breath-ring-core";
    breathLabel.textContent = "Nefes";
    breathSub.textContent = "Denemek için tıkla";
    breathBtn.textContent = "4-2-6 Pilates Nefes Ritmini Başlat";
  }

  function runBreathCycle() {
    if (!breathActive) return;
    void breathCore.offsetWidth;
    breathCore.className = "breath-ring-core inhale";
    breathLabel.textContent = "Nefes Al";
    breathSub.textContent = "Kaburgaları aç · 4 sn";

    breathTimers.push(setTimeout(() => {
      if (!breathActive) return;
      breathCore.className = "breath-ring-core hold";
      breathLabel.textContent = "Hisset";
      breathSub.textContent = "Merkezi sabitle · 2 sn";
    }, 4000));

    breathTimers.push(setTimeout(() => {
      if (!breathActive) return;
      breathCore.className = "breath-ring-core exhale";
      breathLabel.textContent = "Nefes Ver";
      breathSub.textContent = "Omurgayı uzat · 6 sn";
    }, 6000));

    breathTimers.push(setTimeout(() => {
      if (breathActive) runBreathCycle();
    }, 12000));
  }

  function toggleBreathing() {
    if (breathActive) stopBreathing();
    else {
      breathActive = true;
      breathTrigger.classList.add("is-breathing");
      breathBtn.textContent = "Nefes Ritmini Durdur";
      runBreathCycle();
    }
  }

  breathBtn.addEventListener("click", toggleBreathing);
  breathTrigger.addEventListener("click", toggleBreathing);
}

/* 6. Interactive Impact Lab (programlar.html) */
function levelLabel(v) {
  return v >= 90 ? "Çok güçlü" : v >= 75 ? "Güçlü" : v >= 60 ? "Orta" : "Hafif";
}

function initImpactLab() {
  const tabsWrap = document.getElementById("focusTabs");
  if (!tabsWrap) return;

  const focusData = {
    reformer: {
      badge: "Aletli Pilates · TCF 2. Kademe",
      note: "Önerilen: Haftada 2–3 seans",
      title: "Reformer & Cadillac ile Kontrollü Güçlenme",
      desc: "Reformer ve Cadillac üzerindeki yay sistemleri, eklemlere binen yükü azaltırken karın, sırt ve kalça hattındaki derin kasları dengeli biçimde çalıştırır. Duruş farkındalığı ve sıkılaşma hedefleyenler için sık tercih edilen bir yöntemdir.",
      m1: 96, m2: 90, m3: 74, m4: 84,
      rec: "Birebir veya Grup Reformer seçeneğiyle",
      p1: "M10 62 Q 75 15, 145 52 T 275 52 T 410 42",
      p2: "M10 74 Q 95 92, 180 42 T 330 60 T 410 70",
      nx: 210, ny: 52
    },
    hamile: {
      badge: "Anne Adaylarına Özel · Doktor Onaylı",
      note: "Önerilen: Haftada 2 seans",
      title: "Hamilelikte Konforlu Hareket & Nefes",
      desc: "Gebelik sürecinde değişen ağırlık merkezine bağlı bel ve sırt gerginliklerini hafifletmeye yardımcı olur. Doğru nefes, pelvik taban farkındalığı ve güvenli mobiliteyle doğuma hazırlığı destekler.",
      m1: 86, m2: 94, m3: 52, m4: 95,
      rec: "Gebelik haftasına göre birebir planlama",
      p1: "M10 56 Q 110 34, 210 56 T 410 54",
      p2: "M10 66 Q 110 82, 210 60 T 410 62",
      nx: 155, ny: 48
    },
    cardio: {
      badge: "Dinamik Antrenman · Fonksiyonel",
      note: "Önerilen: Haftada 2–3 seans",
      title: "Fonksiyonel – Kardiyo ile Yüksek Enerji",
      desc: "Nabzı kontrollü yükselterek yağ yakımını ve kalp-damar dayanıklılığını artırır. Pilatesin esnekliğini günlük yaşam gücü, denge ve çeviklikle birleştirmek isteyenler için idealdir.",
      m1: 90, m2: 78, m3: 98, m4: 80,
      rec: "Pilates ile kombine edildiğinde maksimum sonuç",
      p1: "M10 82 Q 70 10, 140 62 T 280 28 T 410 52",
      p2: "M10 40 Q 100 92, 200 45 T 340 82 T 410 38",
      nx: 280, ny: 30
    },
    massage: {
      badge: "M.E.B. Onaylı · Sadece Kadınlara Özel",
      note: "Tek seans veya düzenli bakım",
      title: "Profesyonel Masaj ile Derin Rahatlama",
      desc: "Sırt, boyun, omuz ve tüm vücutta biriken kas sertliklerini ve günün stresini profesyonel tekniklerle hafifletir. Antrenman sonrası toparlanmayı hızlandırır, uyku ve yaşam kalitesini destekler.",
      m1: 58, m2: 92, m3: 45, m4: 99,
      rec: "Bandırma ve çevresinden kadın misafirlere özel",
      p1: "M10 58 Q 105 42, 210 58 T 410 58",
      p2: "M10 68 Q 105 80, 210 64 T 410 64",
      nx: 325, ny: 58
    }
  };

  tabsWrap.querySelectorAll(".focus-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabsWrap.querySelectorAll(".focus-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const d = focusData[btn.dataset.focus];
      if (!d) return;
      document.getElementById("labBadge").textContent = d.badge;
      document.getElementById("labSessionNote").textContent = d.note;
      document.getElementById("labTitle").textContent = d.title;
      document.getElementById("labDesc").textContent = d.desc;
      ["1", "2", "3", "4"].forEach((i) => {
        document.getElementById("m" + i + "Val").textContent = levelLabel(d["m" + i]);
        document.getElementById("m" + i + "Bar").style.width = d["m" + i] + "%";
      });
      document.getElementById("labRecommend").textContent = d.rec;
      document.getElementById("wavePath1").setAttribute("d", d.p1);
      document.getElementById("wavePath2").setAttribute("d", d.p2);
      document.getElementById("waveNode").setAttribute("cx", d.nx);
      document.getElementById("waveNode").setAttribute("cy", d.ny);
    });
  });
}

/* 7. 3-Step Personal Program & Massage Matcher Quiz */
function initProgramFinderQuiz() {
  const body = document.getElementById("quizBody");
  if (!body) return;

  const quizSteps = [
    {
      q: "1/3 · Bugün en çok neye ihtiyacın var?",
      key: "goal",
      options: [
        { label: "Sıkılaşma, postür ve aletli pilates (Reformer – Cadillac)", val: "Reformer-Cadillac & Sıkılaşma" },
        { label: "Küçük grupla motivasyonlu Grup Reformer Pilates", val: "Grup Reformer Pilates" },
        { label: "Gebelik sürecine uygun güvenli Hamile Pilatesi", val: "Hamile Pilatesi" },
        { label: "Yağ yakımı ve yüksek enerjili Fonksiyonel – Kardiyo", val: "Fonksiyonel-Kardiyo" },
        { label: "Kas gevşetme & stres atma (Kadınlara Özel Profesyonel Masaj)", val: "Kadınlara Özel Profesyonel Masaj" }
      ]
    },
    {
      q: "2/3 · Mevcut hareket alışkanlığın nasıl?",
      key: "level",
      options: [
        { label: "İlk kez başlayacağım / uzun zamandır ara verdim", val: "Yeni Başlangıç" },
        { label: "Haftada birkaç gün aktifim, düzenli sisteme geçmek istiyorum", val: "Orta Seviye" },
        { label: "Düzenli spor yapıyorum veya sadece masaj/bakım arıyorum", val: "Aktif / Bakım Odaklı" }
      ]
    },
    {
      q: "3/3 · Bandırma’da sana en uygun zaman aralığı hangisi?",
      key: "time",
      options: [
        { label: "Sabah (08:00 – 12:00)", val: "Sabah (08:00–12:00)" },
        { label: "Öğle / İkindi (12:00 – 17:00)", val: "Öğle (12:00–17:00)" },
        { label: "İş Çıkışı Akşam (17:00 – 21:00) veya Cumartesi", val: "Akşam (17:00–21:00) / Cumartesi" }
      ]
    }
  ];

  let currentStep = 0;
  const quizAnswers = {};

  function renderQuiz() {
    [0, 1, 2].forEach((i) => {
      const pip = document.getElementById("pip" + i);
      if (pip) pip.classList.toggle("done", i <= currentStep);
    });

    if (currentStep < quizSteps.length) {
      const step = quizSteps[currentStep];
      body.innerHTML = `
        <h3 style="font-size:1.65rem; margin-bottom:6px;">${step.q}</h3>
        <div class="quiz-options">
          ${step.options.map((opt) => `
            <button type="button" class="quiz-opt" data-val="${opt.val}">
              <span>${opt.label}</span>
              <span>→</span>
            </button>
          `).join("")}
        </div>
        ${currentStep > 0 ? `<button type="button" class="btn btn-ghost-light" id="quizBack" style="margin-top:14px; padding:9px 16px;">← Geri</button>` : ""}
      `;
      const backBtn = document.getElementById("quizBack");
      if (backBtn) backBtn.addEventListener("click", () => { currentStep--; renderQuiz(); });
      body.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          quizAnswers[step.key] = btn.dataset.val;
          currentStep++;
          renderQuiz();
        });
      });
    } else {
      let recTitle = "Reformer – Cadillac (Kişiye Özel Aletli Pilates)";
      let recExtra = "TCF 2. Kademe antrenör eşliğinde postür ve core odaklı başlangıç.";
      let pageLink = `<a href="programlar.html" class="btn btn-ghost-light">Program Detayları</a>`;

      if (quizAnswers.goal.includes("Masaj")) {
        recTitle = "M.E.B. Onaylı Sadece Kadınlara Özel Profesyonel Masaj";
        recExtra = "Bandırma ve çevresinden kadın misafirlerimiz için randevulu, tamamen sakin ve profesyonel seans.";
        pageLink = `<a href="masaj.html" class="btn btn-ghost-light">Masaj Sayfasını İncele</a>`;
      } else if (quizAnswers.goal.includes("Hamile")) {
        recTitle = "Hamile Pilatesi (Kişiye Özel Güvenli Akış)";
        recExtra = "Doktor onayı ve gebelik haftanıza özel nefes, pelvik taban ve omurga rahatlatma seansları.";
      } else if (quizAnswers.goal.includes("Grup")) {
        recTitle = "Grup Reformer Pilates";
        recExtra = "Küçük gruplarda birebir form takibi ve yüksek motivasyonla düzenli çalışma.";
      } else if (quizAnswers.goal.includes("Kardiyo")) {
        recTitle = "Fonksiyonel – Kardiyo + Reformer Kombinasyonu";
        recExtra = "Kondisyon, yağ yakımı ve esnekliği birleştiren yüksek enerjili plan.";
      }

      const waMsg = encodeURIComponent(
        `Merhaba Nisa Pilates Stüdyo, web sitenizdeki program eşleştiriciyi doldurdum:
` +
        `• İlgilendiğim Alan: ${quizAnswers.goal}
` +
        `• Seviyem / Durumum: ${quizAnswers.level}
` +
        `• Uygun Saatim: ${quizAnswers.time}
` +
        `• Önerilen Hizmet: ${recTitle}
` +
        `Uygun saatler ve detaylar hakkında bilgi alabilir miyim?`
      );

      body.innerHTML = `
        <div class="quiz-result-box">
          <span style="font-size:0.72rem; font-weight:600; color:#F6F3EE;">Sana özel eşleştirme hazır</span>
          <h3 style="font-size:1.82rem; margin:8px 0 10px; color:#F6F3EE;">${recTitle}</h3>
          <p style="font-size:0.89rem; color:rgba(246,243,238,0.82); margin-bottom:14px;">${recExtra}</p>
          <p style="font-size:0.82rem; color:rgba(246,243,238,0.65); margin-bottom:20px;">
            <strong>Seçimlerin:</strong> ${quizAnswers.goal} · ${quizAnswers.level} · ${quizAnswers.time}
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-spa">
              WhatsApp'tan Randevu Al →
            </a>
            ${pageLink}
            <button type="button" class="btn btn-ghost-light" id="quizRestart">Yeniden Seç</button>
          </div>
        </div>
      `;
      document.getElementById("quizRestart").addEventListener("click", () => {
        currentStep = 0;
        renderQuiz();
      });
    }
  }

  renderQuiz();
}

/* 8. Dedicated Massage Page Appointment Builder (masaj.html) */
function initMassageConfigurator() {
  const form = document.getElementById("massageBookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("mType").value;
    const area = document.getElementById("mArea").value;
    const dayPref = document.getElementById("mDay").value;
    const note = document.getElementById("mNote").value.trim();

    const msg = encodeURIComponent(
      `Merhaba Nisa Pilates Stüdyo, web sitenizdeki Kadınlara Özel Masaj sayfasından randevu talebi oluşturuyorum:
` +
      `• Tercih Edilen Seans: ${type}
` +
      `• Odak Bölge: ${area}
` +
      `• Uygun Gün / Saat: ${dayPref}
` +
      (note ? `• Notum: ${note}
` : ``) +
      `Müsait randevu saatleri hakkında bilgi alabilir miyim?`
    );

    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, "_blank", "noopener");
  });
}

/* 9. Contact Page Quick WhatsApp Form (iletisim.html) */
function initContactWhatsAppForm() {
  const form = document.getElementById("contactWaForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const service = document.getElementById("cService").value;
    const slot = document.getElementById("cSlot").value;
    const note = document.getElementById("cNote").value.trim();

    const msg = encodeURIComponent(
      `Merhaba Nisa Pilates Stüdyo,
` +
      (name ? `• Adım Soyadım: ${name}
` : ``) +
      `• İlgilendiğim Hizmet: ${service}
` +
      `• Tercih Ettiğim Zaman: ${slot}
` +
      (note ? `• Mesajım: ${note}
` : ``) +
      `Bilgi ve randevu oluşturmak istiyorum.`
    );

    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, "_blank", "noopener");
  });
}

/* 10. Live Google Reviews via Featurable API v2 */
function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function normalizeFeaturableResponse(payload) {
  const root = payload?.widget || payload?.data || payload || {};
  const rawReviews = Array.isArray(root.reviews)
    ? root.reviews
    : Array.isArray(payload?.reviews)
      ? payload.reviews
      : Array.isArray(payload)
        ? payload
        : [];

  const totalCount =
    root.totalReviews ||
    root.reviewCount ||
    root.reviewsCount ||
    root.ratingCount ||
    payload?.totalReviews ||
    (rawReviews.length > 0 ? Math.max(rawReviews.length, SITE_CONFIG.defaultReviewCount) : SITE_CONFIG.defaultReviewCount);

  const avgRating =
    root.averageRating ||
    root.rating ||
    payload?.averageRating ||
    SITE_CONFIG.defaultRating;

  const reviews = rawReviews
    .map((item) => {
      const authorObj = item.reviewer || item.author || {};
      const author =
        authorObj.displayName ||
        authorObj.name ||
        item.authorName ||
        item.author_name ||
        (typeof item.author === "string" ? item.author : "Google Kullanıcısı");

      const avatarUrl =
        authorObj.profilePhotoUrl ||
        authorObj.avatarUrl ||
        item.profilePhotoUrl ||
        item.avatarUrl ||
        "";

      const ratingRaw =
        typeof item.rating === "object"
          ? item.rating?.value
          : item.starRating || item.rating || 5;
      const rating = Math.max(1, Math.min(5, Number(ratingRaw) || 5));

      const text =
        item.originalText ||
        item.text ||
        item.comment ||
        item.reviewText ||
        "";

      let date =
        item.relativePublishTimeDescription ||
        item.relativeDate ||
        item.date ||
        "";
      if (!date && (item.publishedAt || item.createTime)) {
        const parsed = new Date(item.publishedAt || item.createTime);
        if (!Number.isNaN(parsed.getTime())) {
          date = parsed.toLocaleDateString("tr-TR", {
            year: "numeric",
            month: "long",
            day: "numeric"
          });
        }
      }

      return {
        author,
        avatarUrl,
        rating,
        text: String(text).trim(),
        date: date || "Google Yorumu"
      };
    })
    .filter((r) => r.text.length > 0);

  return {
    totalCount,
    avgRating: (Number.isFinite(Number(avgRating)) ? Number(avgRating) : Number(SITE_CONFIG.defaultRating)).toFixed(1),
    reviews
  };
}

async function bootFeaturableReviews() {
  const mount = document.getElementById("googleReviewsMount");
  const hasCounters = document.querySelector(".live-review-count, .live-rating-score, #reviewsLiveBadge");
  if (!mount && !hasCounters) return; // bu sayfada yoruma ihtiyaç yok, ağ isteği yapma

  let dataset = {
    totalCount: SITE_CONFIG.defaultReviewCount,
    avgRating: SITE_CONFIG.defaultRating,
    reviews: SITE_CONFIG.fallbackReviews
  };
  let isLive = false;
  const limit = Number((mount && mount.dataset.limit) || 0);
  let activeFilter = "all";
  const CACHE_KEY = "nisa-reviews-v1";

  function paintCounters() {
    document.querySelectorAll(".live-review-count").forEach((el) => { el.textContent = dataset.totalCount; });
    document.querySelectorAll(".live-rating-score").forEach((el) => { el.textContent = dataset.avgRating; });
    const badge = document.getElementById("reviewsLiveBadge");
    if (badge) {
      badge.textContent = isLive
        ? `● Canlı Google Akışı · ${dataset.totalCount} Yorum`
        : `Google İşletme Profili · ${dataset.totalCount} Yorum`;
    }
  }

  function renderCards() {
    if (!mount) return;
    let list = [...dataset.reviews];
    if (activeFilter === "detailed") list = list.filter((r) => r.text.length >= 60);
    else if (activeFilter === "five") list = list.filter((r) => r.rating === 5);
    if (limit > 0) list = list.slice(0, limit);

    if (!list.length) {
      mount.innerHTML = `<p style="color:var(--ink-muted); font-size:0.9rem;">Bu filtreye uygun yorum bulunamadı.</p>`;
      return;
    }

    mount.innerHTML = list.map((r) => {
      const initials = (r.author || "Ü").split(" ").map((s) => s[0]).join("").slice(0, 2).toLocaleUpperCase("tr-TR");
      const stars = "★".repeat(r.rating);
      const avatarHtml = r.avatarUrl
        ? `<img src="${escapeHtml(r.avatarUrl)}" alt="${escapeHtml(r.author)}" loading="lazy" />`
        : initials;
      return `
        <article class="review-card">
          <div>
            <div class="review-head" style="margin-bottom:14px;">
              <div class="reviewer-id">
                <div class="avatar">${avatarHtml}</div>
                <div>
                  <strong style="display:block; font-size:0.93rem;">${escapeHtml(r.author)}</strong>
                  <small style="font-size:0.74rem; color:var(--ink-muted);">${escapeHtml(r.date)}</small>
                </div>
              </div>
              <span role="img" aria-label="${r.rating} yıldız" style="color:var(--accent); font-size:0.96rem; letter-spacing:0;">${stars}</span>
            </div>
            <p class="review-text">“${escapeHtml(r.text)}”</p>
          </div>
          <div class="review-footer">
            <span>Google İşletme Profilinden</span>
            <span style="font-weight:600; color:var(--sage);">Google</span>
          </div>
        </article>
      `;
    }).join("");
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter || "all";
      renderCards();
    });
  });

  // 1) Önce yedek yorumları hemen göster: boş alan kalmasın
  paintCounters();
  renderCards();

  // 2) 30 dk içinde bu oturumda çekildiyse önbellekten kullan (5 sayfada tekrar istek yok)
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.t < 30 * 60 * 1000 && cached.data && cached.data.reviews.length) {
      dataset = cached.data;
      isLive = true;
      paintCounters();
      renderCards();
      return;
    }
  } catch (err) { /* önbellek yoksa sorun değil */ }

  // 3) Canlı akış: en fazla 6 sn bekle, olmazsa yedekle devam et
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(SITE_CONFIG.featurableApiUrl, {
      headers: { Accept: "application/json" },
      signal: ctrl.signal
    });
    if (res.ok) {
      const parsed = normalizeFeaturableResponse(await res.json());
      if (parsed.reviews.length > 0) {
        dataset = parsed;
        isLive = true;
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data: parsed })); } catch (err) {}
      }
    }
  } catch (err) {
    // yedek yorumlar kalır
  } finally {
    clearTimeout(timer);
  }

  if (isLive) {
    paintCounters();
    renderCards();
  }
}

/* 11. Hamile Pilatesi: yaklaşık gebelik haftası hesaplayıcı (programlar.html) */
function initHamileCalc() {
  const form = document.getElementById("weekCalcForm");
  const input = document.getElementById("lmpDate");
  const out = document.getElementById("weekResult");
  if (!form || !input || !out) return;

  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  input.max = iso(today);
  const earliest = new Date(today);
  earliest.setDate(earliest.getDate() - 294);
  input.min = iso(earliest);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lmp = new Date(input.value + "T00:00:00");
    const days = Math.floor((today - lmp) / 86400000);
    out.hidden = false;

    if (Number.isNaN(days) || days < 0 || days > 294) {
      out.innerHTML = "<strong>Tarihi bir kez daha kontrol eder misin?</strong> Girdiğin tarih 0–42. hafta aralığının dışında kalıyor.";
      return;
    }

    const week = Math.floor(days / 7);
    const extra = days % 7;
    const due = new Date(lmp);
    due.setDate(due.getDate() + 280);
    const dueText = due.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

    let note;
    if (week < 12) note = "Hamile pilatesine genellikle 12. haftadan sonra, doktorunun onayıyla başlanır. O zamana kadar kontrollerini aksatma.";
    else if (week <= 38) note = "Doktorunun onayı varsa haftana uygun bir seans planlayabiliriz.";
    else note = "Doğuma çok yakınsın; seans için önce doktoruna danışman en doğrusu.";

    const msg = encodeURIComponent(`Merhaba Nisa Pilates Stüdyo, yaklaşık ${week}. haftadayım. Hamile Pilatesi hakkında bilgi almak istiyorum.`);
    out.innerHTML =
      `<strong>${week} hafta ${extra} gün</strong>` +
      `${note}<br />Tahmini doğum tarihi (yaklaşık): ${dueText}.` +
      `<div style="margin-top:14px;"><a class="btn btn-sage" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}">Bu Hafta İçin Bilgi Al</a></div>`;
  });
}

/* 12. 60 saniyelik masa başı omuz-boyun molası (masaj.html) */
function initDeskBreak() {
  const btn = document.getElementById("breakBtn");
  const stepEl = document.getElementById("breakStep");
  const hintEl = document.getElementById("breakHint");
  const bar = document.getElementById("breakBar");
  const cta = document.getElementById("breakCta");
  if (!btn || !stepEl || !hintEl || !bar) return;

  const steps = [
    { t: "Omuzları kaldır, bırak", h: "Omuzlarını kulaklarına doğru kaldır, nefes verirken yavaşça bırak." },
    { t: "Boynu yana uzat", h: "Sağ kulağını sağ omzuna yaklaştır; yaklaşık 7 saniye sonra sola geç. Omzunu kaldırma." },
    { t: "Göğsünü aç", h: "Ellerini sırtının arkasında birleştir ve göğsünü hafifçe öne aç. Belini yay yapma." },
    { t: "Gövdeni çevir", h: "Oturduğun yerde gövdeni önce sağa, sonra sola çevir; kalçan sabit kalsın." }
  ];
  const STEP_SECONDS = 15;
  const TOTAL = steps.length * STEP_SECONDS;
  let timer = null;
  let elapsed = 0;

  function reset(text) {
    clearInterval(timer);
    timer = null;
    elapsed = 0;
    bar.style.width = "0%";
    stepEl.textContent = text || "Hazırsan başlayalım.";
    hintEl.textContent = "Sırtını dikleştir, omuzlarını bırak ve rahat nefes al.";
    btn.textContent = "Molayı Başlat";
  }

  function show() {
    const s = steps[Math.min(Math.floor(elapsed / STEP_SECONDS), steps.length - 1)];
    stepEl.textContent = s.t;
    hintEl.textContent = s.h;
    bar.style.width = (elapsed / TOTAL) * 100 + "%";
  }

  btn.addEventListener("click", () => {
    if (timer) { reset(); return; }
    if (cta) cta.hidden = true;
    btn.textContent = "Durdur";
    show();
    timer = setInterval(() => {
      elapsed++;
      if (elapsed >= TOTAL) {
        reset("Mola bitti.");
        hintEl.textContent = "Omuzların biraz hafiflemiş olmalı. Tutulma geçmiyorsa uzmana danışmak iyi olur.";
        bar.style.width = "100%";
        if (cta) cta.hidden = false;
        return;
      }
      show();
    }, 1000);
  });
}
