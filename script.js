/* ===== PORTFOLIO INTERACTIONS ===== */

// ===== PROJECT FILTERS =====
document.querySelectorAll('.pf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('#projects-grid .project-card').forEach(card => {
      const cats = (card.dataset.category || '').split(' ');
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden', 'filter-enter');
        void card.offsetWidth;
        card.classList.add('filter-enter');
      } else {
        card.classList.add('hidden');
        card.classList.remove('filter-enter');
      }
    });
  });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), Math.min(i * 60, 240));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== SCROLL HANDLER (NAVBAR, ACTIVE LINK, PROGRESS, PARALLAX, BACK-TO-TOP) =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const progressBar = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');
const heroContent = document.querySelector('.hero-content');
const heroImage = document.querySelector('.hero-image');

function handleScroll() {
  const scrollY = window.scrollY || document.documentElement.scrollTop;

  if (navbar) {
    navbar.classList.toggle('scrolled', scrollY > 40);
  }

  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', scrollY > 450);
  }

  let current = '';
  sections.forEach(s => {
    if (scrollY >= s.offsetTop - 140) current = s.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active-nav', a.getAttribute('href') === `#${current}`);
  });

  if (progressBar) {
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (scrollY / height) * 100 : 0;
    progressBar.style.width = `${scrolled}%`;
  }

  if (heroContent && heroImage && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    heroContent.style.opacity = Math.max(0, 1 - scrollY / (window.innerHeight * 0.95));
    heroImage.style.transform = `translateY(${scrollY * 0.08}px)`;
  } else if (heroContent && heroImage && scrollY === 0) {
    heroContent.style.transform = '';
    heroContent.style.opacity = '';
    heroImage.style.transform = '';
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CERTIFICATION TABS =====
const tabs = document.querySelectorAll('.cert-tab');
const panels = document.querySelectorAll('.cert-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('panel-' + tab.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});

// ===== YEAR IN FOOTER =====
const yr = document.querySelector('.footer-bottom p');
if (yr) yr.textContent = yr.textContent.replace(/202\d/, new Date().getFullYear());

// ===== STAT COUNT-UP ANIMATION =====
function animateCount(el, target, duration = 1200) {
  const start = performance.now();
  const isPlus = el.textContent.includes('+');
  const update = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.floor(eased * target);
    el.textContent = val + (isPlus ? '+' : '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const raw = el.textContent.replace('+', '').trim();
      const parsed = parseInt(raw, 10);
      if (!Number.isNaN(parsed)) animateCount(el, parsed);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statObserver.observe(el));

// ===== DYNAMIC CURSOR GLOW =====
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}

// ===== TYPEWRITER EFFECT =====
const roles = [
  "IT & MIS Specialist",
  "Cybersecurity MS Candidate",
  "Full Stack Developer",
  "Data Infrastructure Architect",
  "Cloud & DevOps Engineer",
  "Digital Forensics & Zero-Trust Advocate"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeWriterElement = document.getElementById('typewriter');

function typeWriter() {
  if (!typeWriterElement) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex = Math.max(0, charIndex - 1);
    typeWriterElement.textContent = currentRole.substring(0, charIndex);
  } else {
    charIndex = Math.min(currentRole.length, charIndex + 1);
    typeWriterElement.textContent = currentRole.substring(0, charIndex);
  }

  let typeSpeed = isDeleting ? 36 : 70;

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 420;
  }

  setTimeout(typeWriter, typeSpeed);
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', typeWriter);
} else {
  typeWriter();
}

// ===== GUIDED AUDIO TOUR =====
const tourBtn = document.getElementById('start-tour-btn');
const profilePhoto = document.getElementById('profile-photo');
const tourHud = document.getElementById('tour-hud');
const tourHudStep = document.getElementById('tour-hud-step');
const tourHudTitle = document.getElementById('tour-hud-title');
const tourNextBtn = document.getElementById('tour-next-btn');
const tourStopBtn = document.getElementById('tour-stop-btn');

let isTourRunning = false;
let currentTourAudio = null;
let currentTourIndex = 0;
let activeTargetEl = null;

const tourIconStart = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>Audio Tour';
const tourIconStop = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>Stop Tour';

const tourSegments = [
  { id: 'home', label: 'Home & Intro', audio: 'assets/audio/tour_home.mp3', text: "Hello, and welcome to my professional portfolio. I am Shadman Ahsan, an Enterprise Systems, DevOps, and Full-Stack Software Engineer." },
  { id: 'about', label: 'About Me', audio: 'assets/audio/tour_about.mp3', text: "I have over five years of experience architecting secure IT infrastructures and driving digital transformation at leading organizations like Southwest Minnesota State University, Helen Keller International, and Sajida Foundation." },
  { id: 'experience', label: 'Work Experience', audio: 'assets/audio/tour_experience.mp3', text: "Throughout my career, I've designed enterprise systems, managed server administration, and implemented robust security frameworks. Security by design is my core philosophy." },
  { id: 'skills', label: 'Skills & Stack', audio: 'assets/audio/tour_skills.mp3', text: "My technical stack is comprehensive, ranging from Python, TypeScript, and FastAPI to Cloud platforms like Kubernetes, Docker, and Google Cloud, along with deep expertise in network security architecture." },
  { id: 'projects', label: 'Projects & Builds', audio: 'assets/audio/tour_projects.mp3', text: "My featured projects demonstrate my capability to build complex systems. This includes enterprise platforms, full-stack applications, and automated cybersecurity tools." },
  { id: 'education', label: 'Academic Background', audio: 'assets/audio/tour_education.mp3', text: "My academic background includes a Master of Science in Cybersecurity from Southwest Minnesota State University, and a Bachelor's degree in Computer Science and Engineering from Independent University, Bangladesh." },
  { id: 'contact', label: 'Let\'s Connect', audio: 'assets/audio/tour_contact.mp3', text: "Thank you for joining this tour. If you are looking for a dedicated and innovative tech professional, feel free to reach out through my contact section below. Have a great day!" }
];

function stopCurrentTourAudio() {
  if (currentTourAudio) {
    try {
      currentTourAudio.onended = null;
      currentTourAudio.onerror = null;
      currentTourAudio.pause();
      currentTourAudio.currentTime = 0;
    } catch (e) {}
    currentTourAudio = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  if (activeTargetEl) {
    activeTargetEl.style.boxShadow = '';
    activeTargetEl = null;
  }
}

function stopTour() {
  isTourRunning = false;
  stopCurrentTourAudio();
  if (tourBtn) {
    tourBtn.innerHTML = tourIconStart;
    tourBtn.classList.remove('active');
  }
  if (tourHud) tourHud.hidden = true;
  const wrapper = profilePhoto ? profilePhoto.closest('.image-wrapper') : null;
  if (wrapper) wrapper.style.boxShadow = '';
}

function playTourSegment(index) {
  if (index >= tourSegments.length || !isTourRunning) {
    stopTour();
    return;
  }

  currentTourIndex = index;
  const segment = tourSegments[index];
  if (tourHud) tourHud.hidden = false;
  if (tourHudStep) tourHudStep.textContent = `Segment ${index + 1} / ${tourSegments.length}`;
  if (tourHudTitle) tourHudTitle.textContent = segment.label;

  const targetEl = document.getElementById(segment.id);

  if (targetEl) {
    stopCurrentTourAudio();
    activeTargetEl = targetEl;
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    targetEl.style.boxShadow = 'inset 0 0 60px rgba(37, 99, 235, 0.2)';
    targetEl.style.transition = 'box-shadow 0.8s ease';

    const onSegmentFinished = () => {
      if (activeTargetEl === targetEl) {
        targetEl.style.boxShadow = '';
        activeTargetEl = null;
      }
      if (isTourRunning) {
        setTimeout(() => playTourSegment(index + 1), 600);
      }
    };

    const audio = new Audio(segment.audio);
    currentTourAudio = audio;

    audio.onended = () => {
      currentTourAudio = null;
      onSegmentFinished();
    };

    const fallbackToSpeechSynthesis = () => {
      currentTourAudio = null;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(segment.text);

        const setMaleVoice = () => {
          const voices = window.speechSynthesis.getVoices();
          const maleVoice = voices.find(v =>
            (v.name.includes('Natural') || v.name.includes('Neural')) &&
            (v.name.includes('Guy') || v.name.includes('Christopher') || v.name.includes('Eric') || v.name.includes('Brian') || v.name.includes('David') || v.name.includes('Mark'))
          ) || voices.find(v =>
            v.name.includes('Google UK English Male') ||
            v.name.includes('Microsoft David') ||
            v.name.includes('Microsoft Mark') ||
            v.name.includes('Daniel') ||
            v.name.includes('Oliver') ||
            (v.name.toLowerCase().includes('male') && !v.name.toLowerCase().includes('female'))
          );

          if (maleVoice) msg.voice = maleVoice;
          msg.rate = 0.94;
          msg.pitch = 0.92;
        };

        if (window.speechSynthesis.getVoices().length > 0) {
          setMaleVoice();
        } else {
          window.speechSynthesis.onvoiceschanged = setMaleVoice;
        }

        msg.onend = onSegmentFinished;
        msg.onerror = onSegmentFinished;
        window.speechSynthesis.speak(msg);
      } else {
        setTimeout(onSegmentFinished, 4000);
      }
    };

    audio.onerror = fallbackToSpeechSynthesis;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        fallbackToSpeechSynthesis();
      });
    }
  } else {
    playTourSegment(index + 1);
  }
}

function startAudioTour() {
  if (isTourRunning) {
    stopTour();
    return;
  }

  isTourRunning = true;
  if (tourBtn) {
    tourBtn.innerHTML = tourIconStop;
    tourBtn.classList.add('active');
  }
  const wrapper = profilePhoto ? profilePhoto.closest('.image-wrapper') : null;
  if (wrapper) wrapper.style.boxShadow = '0 0 0 8px rgba(37, 99, 235, 0.2), 0 0 60px rgba(37, 99, 235, 0.45)';

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => playTourSegment(0), 500);
}

if (tourBtn) tourBtn.addEventListener('click', startAudioTour);
if (tourNextBtn) tourNextBtn.addEventListener('click', () => {
  if (isTourRunning) playTourSegment(currentTourIndex + 1);
});
if (tourStopBtn) tourStopBtn.addEventListener('click', stopTour);
if (profilePhoto) {
  profilePhoto.style.cursor = 'pointer';
  profilePhoto.addEventListener('click', startAudioTour);
}

// ===== THEME MANAGER =====
const themeToggle = document.getElementById('theme-toggle');

function setTheme(isLight) {
  if (isLight) {
    document.documentElement.classList.add('light-mode');
    document.documentElement.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.classList.remove('light-mode');
    document.documentElement.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentlyLight = document.documentElement.classList.contains('light-mode');
    setTheme(!currentlyLight);
  });

  const isPreloadedDark = document.documentElement.classList.contains('dark-mode');
  setTheme(!isPreloadedDark);
}
