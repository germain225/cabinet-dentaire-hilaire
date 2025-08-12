// Loader animé
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').style.opacity = 0;
    setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
  }, 1200);
});

// Menu hamburger
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('open');
  });
});

// Diaporama Accueil
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
function showSlides() {
  slides.forEach(s => s.style.display = 'none');
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex-1].style.display = 'block';
  setTimeout(showSlides, 4000);
}
if (slides.length) showSlides();

// Animation au scroll (fade-in)
function revealOnScroll() {
  const animElems = document.querySelectorAll('[data-anim], .section-title');
  animElems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);


// Envoi sécurisé du formulaire de contact moderne
document.querySelector('.contact-modern-form')?.addEventListener('submit', async function(e) {
  e.preventDefault();
  const form = e.target;
  const nom = form.nom.value.trim();
  const telephone = form.telephone.value.trim();
  const date = form.date.value;
  const heure = form.heure.value;
  const message = form.message.value.trim();
  if (!nom || !telephone || !date || !heure || !message) {
    alert('Merci de remplir tous les champs.');
    return;
  }
  if (/['"<>]/.test(nom+telephone+message)) {
    alert('Caractères non autorisés.');
    return;
  }
  try {
    const res = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom, telephone, date, heure, message })
    });
    const data = await res.json();
    if (data.success) {
      alert('Votre demande de rendez-vous a bien été envoyée !');
      form.reset();
    } else {
      alert(data.error || 'Erreur lors de l\'envoi.');
    }
  } catch (err) {
    alert('Erreur réseau ou serveur.');
  }
});
