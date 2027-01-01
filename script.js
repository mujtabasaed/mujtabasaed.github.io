/* ==========================================================================
   Mohamedalmujtaba Saed — Photo-First Bento Grid Controller
   Bilingual (EN / TR) · Light Default + Dark Toggle · Lightbox · Copy Toast
   ========================================================================== */

const translations = {
  en: {
    pageTitle: 'Mohamedalmujtaba Saed — Software Development & Autonomous UAV Systems',
    navOverview: 'Overview',
    navExperience: 'Experience',
    navProjects: 'Projects',
    navCredentials: 'Credentials',
    navContact: 'Contact',
    dockHome: 'Home',
    dockExp: 'UAV',
    dockProjects: 'SENARA',
    dockSkills: 'Skills',
    dockContact: 'Contact',
    statusBadge: 'Samsun, Turkey · Open to Internships & Collaborations',
    heroRole: 'Software Development Student · Autonomous UAV Systems',
    heroBio:
      'First-year Software Development student at Ondokuz Mayıs University building practical experience across autonomous UAVs, AI-powered guidance software (SENARA), FPV drones, and C/Python programming. Active software, avionics integration, and flight-test member of Avcı Drone Takımı (TEKNOFEST Savaşan İHA).',
    btnCvEn: 'CV (English PDF)',
    btnCvTr: 'CV (Türkçe PDF)',
    portraitTopTag: '41.36°N · 36.18°E',
    portraitTitle: 'Mohamedalmujtaba Saed',
    portraitSub: 'OMÜ · Software Development',
    uavTopTag: 'IN PROGRESS · TEKNOFEST',
    uavTitle: 'Autonomous Combat UAV Lab',
    uavSub: 'PX4 · ArduPilot · RC & Flight Testing',
    uavLabCaption: 'UAV Lab — RC Controller Setup & Fixed-Wing Airframe Testing',
    stackEyebrow: 'Core Stack',
    stackTitle: 'Software meets Flight Hardware',
    stackSub: 'Bridging C & Python software with avionics wiring, flight controllers, and real-world UAV testing.',
    statUniLabel: 'B.Sc. Software Development · 2026–2030',
    statC1Label: 'Certified Turkish (OMÜ TÜRKÇE)',
    statLangLabel: 'Arabic (Native) · Turkish (C1) · English',
    expEyebrow: 'Ongoing Experience · 2026 – Present',
    expTitle: 'UAV Software, Integration & Flight Test Member',
    expOrg: 'Avcı Drone Takımı — TEKNOFEST Autonomous Combat UAV (Savaşan İHA)',
    expMeta: 'Samsun, Turkey · Currently in Development (TEKNOFEST)',
    expB1:
      'Assemble UAV airframes and integrate avionics and electrical components, handling wiring, power connections, and hardware setup.',
    expB2:
      'Configure and contribute to autonomous flight control software using <strong>PX4</strong> and <strong>ArduPilot</strong>, supporting computer vision–based target tracking integration.',
    expB3:
      'Pilot the UAV during field trials, performing pre-flight checks, calibration, flight testing, and troubleshooting across software and electrical subsystems.',
    teamTopTag: 'TEKNOFEST · SAVAŞAN İHA',
    teamTitle: 'Avcı Drone Takımı',
    teamSub: 'Samsun, Turkey · Engineering Team',
    eduEyebrow: 'University · 2026 – Expected 2030',
    eduOmuTitle: 'Ondokuz Mayıs University (OMÜ)',
    eduOmuOrg: 'B.Sc. in Software Development (Yazılım Geliştirme)',
    eduOmuMeta: 'Samsun, Turkey · 1st Year Undergraduate',
    courseC: 'C Programming',
    courseCalc: 'Calculus (Analiz I)',
    courseLinAlg: 'Linear Algebra',
    coursePhys: 'Physics I',
    hsEyebrow: 'Secondary Education',
    hsTitle: 'Musab bin Umair Secondary School for Boys',
    hsOrg: 'High School Diploma',
    hsBadge: 'African Council',
    senaraEyebrow: 'Featured Project · In Development (2026 – Present)',
    senaraTitle: 'SENARA — Autonomous Interceptor UAV Guidance & Dual-Mode GCS',
    senaraDesc:
      'End-to-end AI-assisted pursuit, computer-vision lock-on, and dual-mode Ground Control Station (GCS / YKİ) built for TEKNOFEST Savaşan İHA, supporting live ArduPilot/PX4 MAVLink drones alongside a built-in Three.js 3D simulator, AirSim (UE4), and Gazebo SITL.',
    senaraKpi1: 'Custom YOLOv8n (5,507 imgs · 68–77 FPS)',
    senaraKpi2: '7-State Anti-Jamming CT-EKF (Lab)',
    senaraKpi3Val: '6-Gate Safety',
    senaraKpi3: 'GO/NO-GO · Offline Maps · 3D Geofence',
    senaraB1:
      'Building a dual-mode web GCS (<strong>LIVE DRONE vs 3D SIM</strong>) with Python, JavaScript, Three.js, Leaflet offline satellite tile caching, MJPEG video streaming, and MAVLink v2 FC parameter sync.',
    senaraB2:
      'Training and deploying a GPU-accelerated <strong>YOLOv8n / ONNX</strong> fixed-wing UAV detector fused with a 3D EKF bearing gate and 2D Kalman tracker for stable 5-second visual lock-on.',
    senaraB3:
      'Implementing 7-state CT-EKF GNSS anti-jamming filtering and a three-stage visual-inertial guidance pipeline (Stern Intercept → Anti-Wind IBVS → 3D Proportional Navigation with 110 ms lead compensation).',
    senaraTopTag: 'IN DEVELOPMENT · AI GCS',
    senaraPhotoTitle: 'SENARA 3D Studio & YKİ',
    senaraPhotoSub: 'YOLOv8 GPU · MAVLink · Offline Maps',
    senaraPhotoCaption: 'SENARA — Autonomous Interceptor UAV Guidance & Dual-Mode GCS running in the UAV lab',
    proj1Eyebrow: 'Software Project · 2026',
    proj1Title: 'Mini Market POS Console Automation',
    proj1Desc:
      'Built a console-based cashier automation system in C applying arithmetic operations, compound assignment operators, explicit type casting, short-circuit logical evaluation, and do-while input validation loops.',
    codingCaption: 'C & Python Development Workspace',
    proj2Eyebrow: 'Design · Sep 2025 – Sep 2026',
    proj2Title: 'Visual Identity & Technical UI Design',
    proj2BannerTitle: 'Brand & UI Graphics',
    proj2BannerSub: 'Sanqour (TEKNOFEST) · Aviation UI',
    proj2B1: 'Designed the team/project logo for <strong>"Sanqour"</strong> (TEKNOFEST, Sep 2026).',
    proj2B2: 'Created a desktop app icon & splash screen for a military aircraft fuel management system (Sep 2025) and a software-themed LinkedIn banner (Jul 2026).',
    certEyebrow: 'Certifications & Training',
    certTitle: 'Verified Credentials',
    cert1Name: 'Turkish Language Proficiency Certificate (CEFR C1)',
    cert1Issuer: 'Ondokuz Mayıs University (OMÜ TÜRKÇE)',
    cert1Date: 'Jul 2026 · Certified C1',
    cert2Name: 'Unmanned Marine Vehicle (USV) Training',
    cert2Issuer: 'T3 Foundation (Türkiye Teknoloji Takımı Vakfı)',
    cert2Date: 'Jun 2026 · 20 Hours / 5 Days',
    langEyebrow: 'Languages',
    langTitle: 'Multilingual Communication',
    langArName: 'Arabic',
    langArBadge: 'Native',
    langArNote: 'Mother tongue',
    langTrName: 'Turkish',
    langTrBadge: 'Advanced · C1',
    langTrNote: 'CEFR C1 Certified (OMÜ TÜRKÇE)',
    langEnName: 'English',
    langEnBadge: 'Intermediate',
    langEnNote: 'Technical terminology & documentation',
    skillsEyebrow: 'Technical Toolkit',
    skillsGroup1: 'Programming & AI / CV',
    skillsGroup2: 'UAV, GNC & FPV Systems',
    skillsGroup3: 'Web, Tools & Core Strengths',
    contactEyebrow: 'Get in Touch',
    contactTitle: "Let's connect on software, UAVs, or internship opportunities.",
    contactSub:
      'Available for engineering internships (Staj), student technical teams, scholarships, and hands-on software collaborations.',
    contactListEyebrow: 'Direct Channels',
    lblEmail: 'Email',
    lblPhone: 'Phone',
    lblLinkedin: 'LinkedIn',
    lblGithub: 'GitHub',
    copyBtn: 'Copy',
    openBtn: 'Open',
    closeBtn: 'Close',
    copiedToast: 'Copied to clipboard!',
    footerRight: 'Hosted on GitHub Pages · mujtabasaed.github.io'
  },
  tr: {
    pageTitle: 'Mohamedalmujtaba Saed — Yazılım Geliştirme & Otonom İHA Sistemleri',
    navOverview: 'Genel Bakış',
    navExperience: 'Deneyim',
    navProjects: 'Projeler',
    navCredentials: 'Sertifikalar',
    navContact: 'İletişim',
    dockHome: 'Ana Sayfa',
    dockExp: 'İHA',
    dockProjects: 'SENARA',
    dockSkills: 'Beceriler',
    dockContact: 'İletişim',
    statusBadge: 'Samsun, Türkiye · Staj ve İş Birliklerine Açık',
    heroRole: 'Yazılım Geliştirme Öğrencisi · Otonom İHA Sistemleri',
    heroBio:
      'Ondokuz Mayıs Üniversitesi Yazılım Geliştirme 1. sınıf öğrencisi; otonom İHA sistemleri, yapay zekâ destekli güdüm yazılımı (SENARA), FPV drone\'lar ile C ve Python programlama alanlarında uygulamalı deneyim geliştiriyor. Avcı Drone Takımı (TEKNOFEST Savaşan İHA) bünyesinde yazılım, aviyonik entegrasyon ve uçuş testi üyesi.',
    btnCvEn: 'CV (İngilizce PDF)',
    btnCvTr: 'CV (Türkçe PDF)',
    portraitTopTag: '41.36°K · 36.18°D',
    portraitTitle: 'Mohamedalmujtaba Saed',
    portraitSub: 'OMÜ · Yazılım Geliştirme',
    uavTopTag: 'DEVAM EDİYOR · TEKNOFEST',
    uavTitle: 'Otonom Savaşan İHA Atölyesi',
    uavSub: 'PX4 · ArduPilot · Kumanda & Uçuş Testi',
    uavLabCaption: 'İHA Atölyesi — Kumanda Ayarı ve Sabit Kanatlı İHA Çalışmaları',
    stackEyebrow: 'Odak Teknolojileri',
    stackTitle: 'Yazılım ve Uçuş Donanımı Bir Arada',
    stackSub: 'C ve Python programlamayı aviyonik kablolama, otopilot sistemleri ve saha uçuş testleriyle birleştiriyor.',
    statUniLabel: 'Yazılım Geliştirme (Lisans) · 2026–2030',
    statC1Label: 'Türkçe Yeterlilik (OMÜ TÜRKÇE)',
    statLangLabel: 'Arapça (Ana Dil) · Türkçe (C1) · İngilizce',
    expEyebrow: 'Devam Eden Deneyim · 2026 – Devam Ediyor',
    expTitle: 'İHA Yazılım, Sistem Entegrasyonu ve Uçuş Testi Üyesi',
    expOrg: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA Kategorisi',
    expMeta: 'Samsun, Türkiye · Geliştirme Aşamasında (TEKNOFEST)',
    expB1:
      'İHA gövde montajını gerçekleştiriyor; aviyonik ve elektrik bileşenlerinin bağlantılarını, kablolamasını ve donanım kurulumunu yapıyor.',
    expB2:
      '<strong>PX4</strong> ve <strong>ArduPilot</strong> tabanlı otonom uçuş kontrol yazılımlarının yapılandırılmasında ve bilgisayarlı görü (Computer Vision) tabanlı hedef takibi entegrasyonunda aktif görev alıyor.',
    expB3:
      'Saha testlerinde İHA uçuşlarını gerçekleştiriyor; uçuş öncesi kontroller, kalibrasyon, uçuş testleri ile yazılım ve elektrik alt sistemlerindeki arıza giderme süreçlerini yürütüyor.',
    teamTopTag: 'TEKNOFEST · SAVAŞAN İHA',
    teamTitle: 'Avcı Drone Takımı',
    teamSub: 'Samsun, Türkiye · Mühendislik Takımı',
    eduEyebrow: 'Üniversite · 2026 – 2030 (Beklenen)',
    eduOmuTitle: 'Ondokuz Mayıs Üniversitesi (OMÜ)',
    eduOmuOrg: 'Yazılım Geliştirme (Lisans)',
    eduOmuMeta: 'Samsun, Türkiye · 1. Sınıf Lisans Öğrencisi',
    courseC: 'C Programlama',
    courseCalc: 'Analiz I',
    courseLinAlg: 'Lineer Cebir',
    coursePhys: 'Fizik I',
    hsEyebrow: 'Lise Eğitimi',
    hsTitle: 'Musab bin Umair Erkek Lisesi',
    hsOrg: 'Lise Diploması',
    hsBadge: 'Afrika Konseyi',
    senaraEyebrow: 'Öne Çıkan Proje · Geliştirme Aşamasında (2026 – Devam Ediyor)',
    senaraTitle: 'SENARA — Otonom Avcı İHA Güdüm Sistemi ve Çift Modlu YKİ',
    senaraDesc:
      'TEKNOFEST Savaşan İHA kategorisi için geliştirilen uçtan uca yapay zekâ tabanlı görsel kilitlenme, otonom takip ve çift modlu Yer Kontrol İstasyonu (YKİ); gerçek ArduPilot/PX4 MAVLink İHA\'ları, dahili Three.js 3B simülatörünü, AirSim (UE4) ve Gazebo SITL\'i destekliyor.',
    senaraKpi1: 'Özel YOLOv8n (5.507 görüntü · 68–77 FPS)',
    senaraKpi2: '7 Durumlu GNSS Anti-Jamming CT-EKF',
    senaraKpi3Val: '6 Aşamalı Güvenlik',
    senaraKpi3: 'GO/NO-GO · Çevrimdışı Harita · 3B Çit',
    senaraB1:
      'Python, JavaScript, Three.js, Leaflet çevrimdışı uydu haritası, canlı MJPEG akışı ve MAVLink v2 FC parametre senkronizasyonu ile çift modlu (<strong>GERÇEK DRONE / 3B SİM</strong>) web YKİ geliştiriyor.',
    senaraB2:
      'Sabit kanatlı İHA tespiti için GPU hızlandırmalı <strong>YOLOv8n / ONNX</strong> modelini 3B EKF yönelim kapısı ve 2B Kalman takipçisi ile birleştirerek kararlı 5 saniyelik görsel kilitlenme sağlıyor.',
    senaraB3:
      'Karıştırılmış 1 Hz GNSS verileri için 7 durumlu CT-EKF filtresi ve 110 ms gecikme telafili üç aşamalı görsel-ataletsel güdüm (IBVS + 3B Oransal Seyrüsefer) mimarisini uyguluyor.',
    senaraTopTag: 'GELİŞTİRİLİYOR · AI YKİ',
    senaraPhotoTitle: 'SENARA 3B Stüdyo & YKİ',
    senaraPhotoSub: 'YOLOv8 GPU · MAVLink · Çevrimdışı Harita',
    senaraPhotoCaption: 'SENARA — Otonom Avcı İHA Güdüm Sistemi ve Çift Modlu Yer Kontrol İstasyonu (YKİ)',
    proj1Eyebrow: 'Yazılım Projesi · 2026',
    proj1Title: 'Mini Market Kasa Otomasyonu',
    proj1Desc:
      'Aritmetik işlemler, bileşik atama operatörleri, açık tür dönüşümü (explicit type casting), kısa devre mantıksal değerlendirme ve do-while girdi doğrulama döngüleriyle C dilinde konsol tabanlı kasa otomasyonu geliştirdi.',
    codingCaption: 'C ve Python Yazılım Geliştirme Ortamı',
    proj2Eyebrow: 'Tasarım · Eyl 2025 – Eyl 2026',
    proj2Title: 'Görsel Kimlik ve Teknik Arayüz Tasarımı',
    proj2BannerTitle: 'Marka & Arayüz Grafikleri',
    proj2BannerSub: 'Sanqour (TEKNOFEST) · Havacılık UI',
    proj2B1: 'TEKNOFEST kapsamındaki <strong>"Sanqour"</strong> takımı/projesi için logo tasarladı (Eyl 2026).',
    proj2B2: 'Askeri uçak yakıt yönetim masaüstü uygulaması için ikon & açılış ekranı (Eyl 2025) ve yazılım temalı LinkedIn kapağı (Tem 2026) oluşturdu.',
    certEyebrow: 'Sertifikalar ve Eğitimler',
    certTitle: 'Resmî Belgeler',
    cert1Name: 'Türkçe Yeterlilik Sertifikası (CEFR C1)',
    cert1Issuer: 'Ondokuz Mayıs Üniversitesi (OMÜ TÜRKÇE)',
    cert1Date: 'Tem 2026 · CEFR C1 Sertifikalı',
    cert2Name: 'İnsansız Deniz Aracı Eğitimi Katılım Sertifikası',
    cert2Issuer: 'Türkiye Teknoloji Takımı (T3) Vakfı',
    cert2Date: 'Haz 2026 · 5 Gün / 20 Saat',
    langEyebrow: 'Diller',
    langTitle: 'Çok Dilli İletişim',
    langArName: 'Arapça',
    langArBadge: 'Ana Dil',
    langArNote: 'Ana dil seviyesi',
    langTrName: 'Türkçe',
    langTrBadge: 'İleri · C1',
    langTrNote: 'CEFR C1 Sertifikalı (OMÜ TÜRKÇE)',
    langEnName: 'İngilizce',
    langEnBadge: 'Orta Düzey',
    langEnNote: 'Teknik terminoloji ve dokümantasyon',
    skillsEyebrow: 'Teknik Beceriler',
    skillsGroup1: 'Programlama ve Yapay Zekâ / CV',
    skillsGroup2: 'İHA, GNC ve FPV Sistemleri',
    skillsGroup3: 'Web, Araçlar ve Yetkinlikler',
    contactEyebrow: 'İletişim',
    contactTitle: 'Yazılım, İHA projeleri veya staj fırsatları için iletişime geçelim.',
    contactSub:
      'Mühendislik stajları, öğrenci yarışma takımları, burs başvuruları ve yazılım geliştirme iş birlikleri için doğrudan ulaşabilirsiniz.',
    contactListEyebrow: 'Doğrudan Kanallar',
    lblEmail: 'E-posta',
    lblPhone: 'Telefon',
    lblLinkedin: 'LinkedIn',
    lblGithub: 'GitHub',
    copyBtn: 'Kopyala',
    openBtn: 'Aç',
    closeBtn: 'Kapat',
    copiedToast: 'Panoya kopyalandı!',
    footerRight: 'GitHub Pages üzerinde yayında · mujtabasaed.github.io'
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem('bento-lang', lang);
  } catch (_) {}
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  if (sunIcon && moonIcon) {
    sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    moonIcon.style.display = theme === 'light' ? 'block' : 'none';
  }
  try {
    localStorage.setItem('bento-theme', theme);
  } catch (_) {}
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

if ('scrollRestoration' in history && !window.location.hash) {
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
}

window.addEventListener('load', () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Default to Light Mode + English unless user switched previously
  let savedLang = 'en';
  let savedTheme = 'light';
  try {
    savedLang = localStorage.getItem('bento-lang') || 'en';
    savedTheme = localStorage.getItem('bento-theme') || 'light';
  } catch (_) {}

  applyLanguage(savedLang);
  applyTheme(savedTheme);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      const currentLang = document.documentElement.lang || 'en';
      const msg = (translations[currentLang] || translations.en).copiedToast;
      try {
        await navigator.clipboard.writeText(val);
        showToast(msg);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = val;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        showToast(msg);
      }
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, captionKey) {
    if (!lightbox || !lightboxImg) return;
    const currentLang = document.documentElement.lang || 'en';
    const dict = translations[currentLang] || translations.en;
    lightboxImg.src = src;
    if (lightboxCaption) {
      lightboxCaption.textContent = (captionKey && dict[captionKey]) || '';
    }
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.getAttribute('data-lightbox-src'), el.getAttribute('data-lightbox-caption'));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Active nav highlight (desktop top bar + mobile bottom dock)
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"], .mobile-dock a[href^="#"]');
  window.addEventListener(
    'scroll',
    () => {
      let currentId = 'overview';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 150) {
          currentId = sec.id;
        }
      });
      navAnchors.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );
});
