// script.js
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// GSAP animations
gsap.registerPlugin(ScrollTrigger);

// Hero tooth floating + subtle rotate
gsap.to('#tooth svg', {
  y: -14,
  rotation: 6,
  duration: 4,
  ease: "sine.inOut",
  repeat: -1,
  yoyo: true
});

// Hero entrance timeline
const heroTl = gsap.timeline();
heroTl.from('.brand', {y:-20, opacity:0, duration:0.6});
heroTl.from('.hero-left h1', {y:20, opacity:0, duration:0.8}, "-=0.3");
heroTl.from('.hero-left p', {y:10, opacity:0, duration:0.6}, "-=0.5");
heroTl.from('.hero-actions .btn', {scale:0.9, opacity:0, stagger:0.12, duration:0.4}, "-=0.4");
heroTl.from('.trust li', {x:-10, opacity:0, stagger:0.08, duration:0.4}, "-=0.4");

// Section reveal on scroll
gsap.utils.toArray('.section').forEach(section=>{
  gsap.from(section.querySelectorAll('h2, p, img, .card, .split > div'), {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });
});

// Card hover micro-interaction
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('mouseenter', ()=>{
    gsap.to(card, {scale:1.02, boxShadow:'0 30px 60px rgba(11,107,155,0.12)', duration:0.35});
  });
  card.addEventListener('mouseleave', ()=>{
    gsap.to(card, {scale:1, boxShadow:'0 10px 30px rgba(10,20,30,0.04)', duration:0.35});
  });
});

// Contact form submission (example: using Formspree or Netlify Forms -> replace URL)
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  msg.textContent = "Envoi...";
  try{
    // >>> Replace endpoint below by your Formspree / Netlify functions endpoint
    const endpoint = "https://formspree.io/f/yourformid";
    const res = await fetch(endpoint, {method:'POST', body: data, headers:{'Accept':'application/json'}});
    if(res.ok){
      msg.textContent = "Message envoyé ✅ Nous vous recontacterons bientôt.";
      form.reset();
    } else {
      const err = await res.json();
      msg.textContent = "Erreur: " + (err?.error || 'Veuillez réessayer');
    }
  } catch(err){
    msg.textContent = "Erreur réseau. Vérifiez votre connexion.";
  }
});
