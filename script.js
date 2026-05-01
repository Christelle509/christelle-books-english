// =============================================================
// script.js — Christelle Fabie Joseph — English Author Website
// Handles theme toggle, mobile menu, smooth scrolling,
// and WhatsApp reader comments.
// =============================================================


// ---------------------------------------------------------------
// SECTION 1: DARK / LIGHT MODE TOGGLE
// ---------------------------------------------------------------

const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const themeIcon = document.getElementById('themeIcon');
const themeIconMobile = document.getElementById('themeIconMobile');

function getStoredTheme() {
  return localStorage.getItem('theme') || 'dark';
}

function applyTheme(theme) {
  const html = document.documentElement;

  if (theme === 'dark') {
    html.classList.add('dark');

    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-sun';
    }

    if (themeIconMobile) {
      themeIconMobile.className = 'fa-solid fa-sun';
    }
  } else {
    html.classList.remove('dark');

    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-moon';
    }

    if (themeIconMobile) {
      themeIconMobile.className = 'fa-solid fa-moon';
    }
  }
}

function toggleTheme() {
  const current = getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';

  localStorage.setItem('theme', next);
  applyTheme(next);
}

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

if (themeToggleMobile) {
  themeToggleMobile.addEventListener('click', toggleTheme);
}

applyTheme(getStoredTheme());


// ---------------------------------------------------------------
// SECTION 2: MOBILE MENU TOGGLE
// ---------------------------------------------------------------

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');

let menuOpen = false;

function openMenu() {
  if (!mobileMenu || !menuIcon || !menuToggle) return;

  menuOpen = true;
  mobileMenu.classList.add('open');
  menuIcon.className = 'fa-solid fa-xmark';
  menuToggle.setAttribute('aria-label', 'Close menu');
}

function closeMenu() {
  if (!mobileMenu || !menuIcon || !menuToggle) return;

  menuOpen = false;
  mobileMenu.classList.remove('open');
  menuIcon.className = 'fa-solid fa-bars';
  menuToggle.setAttribute('aria-label', 'Open menu');
}

if (menuToggle) {
  menuToggle.addEventListener('click', function () {
    if (menuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}


// ---------------------------------------------------------------
// SECTION 3: SMOOTH SCROLL
// ---------------------------------------------------------------

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);

  if (!element) return;

  closeMenu();

  const navbarHeight = 80;
  const top = element.getBoundingClientRect().top + window.scrollY - navbarHeight;

  window.scrollTo({
    top: top,
    behavior: 'smooth'
  });
}


// ---------------------------------------------------------------
// SECTION 4: READER COMMENT FORM TO WHATSAPP
// Opens WhatsApp with the reader's comment prepared.
// The reader must press Send in WhatsApp.
// ---------------------------------------------------------------

const commentForm = document.getElementById('commentForm');

if (commentForm) {
  commentForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.getElementById('commenterName');
    const bookSelect = document.getElementById('bookSelect');
    const commentInput = document.getElementById('commentText');

    const name = nameInput.value.trim();
    const book = bookSelect.value || 'General message';
    const comment = commentInput.value.trim();

    if (!name || !comment) {
      alert('Please enter your name and your comment.');
      return;
    }

    const plainMessage =
      `Hello Christelle, I want to leave a reader comment.\n\n` +
      `Name: ${name}\n` +
      `Book: ${book}\n` +
      `Comment: ${comment}`;

    const whatsappNumber = '50937956024';

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(plainMessage)}`;

    window.open(whatsappUrl, '_blank');

    nameInput.value = '';
    bookSelect.value = '';
    commentInput.value = '';
  });
}
