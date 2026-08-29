(function () {
  'use strict';

  /* ==========================================================================
     CONFIGURAÇÃO — troque pelo link real do WhatsApp da Henvixy
     Formato: https://wa.me/55DDDNUMERO?text=MENSAGEM_CODIFICADA
     ========================================================================== */
  var WHATSAPP_NUMBER = '+5516994455576'; // <-- SUBSTITUA pelo número real (com DDI+DDD)
  var WHATSAPP_MESSAGE = 'Olá! Conheci a Henvixy pelo site e gostaria de saber mais sobre os sites de vocês.';
  var WHATSAPP_LINK = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);

  document.querySelectorAll('[data-wa]').forEach(function (el) {
    // Permite uma mensagem personalizada por botão via data-wa-msg,
    // mantendo a mensagem padrão para todos os demais botões (data-wa).
    var customMsg = el.getAttribute('data-wa-msg');
    var link = customMsg
      ? 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(customMsg)
      : WHATSAPP_LINK;
    el.setAttribute('href', link);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.open(link, '_blank');
    });
  });

  /* ==========================================================================
     Fundo: partículas brancas com paralaxe no scroll
     ========================================================================== */
  var particleField = document.getElementById('bgParticles');
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (particleField && !prefersReducedMotion) {
    var particles = [];
    var TOTAL = 46;

    for (var i = 0; i < TOTAL; i++) {
      var wrap = document.createElement('div');
      wrap.className = 'particle-wrap';

      var x = Math.random() * 100;
      var size = (Math.random() * 3 + 1.5).toFixed(1);
      var opacity = (Math.random() * 0.5 + 0.25).toFixed(2);
      var dur = (Math.random() * 14 + 14).toFixed(1);
      var delay = (Math.random() * -dur).toFixed(1);
      var drift = (Math.random() * 60 - 30).toFixed(0);
      // velocidade da camada de paralaxe: algumas sobem, outras descem em relação ao scroll
      var speed = (Math.random() * 0.5 - 0.25);

      wrap.style.setProperty('--x', x + '%');
      wrap.dataset.speed = speed;

      var dot = document.createElement('div');
      dot.className = 'particle';
      dot.style.setProperty('--size', size + 'px');
      dot.style.setProperty('--opacity', opacity);
      dot.style.setProperty('--dur', dur + 's');
      dot.style.setProperty('--delay', delay + 's');
      dot.style.setProperty('--drift', drift + 'px');

      wrap.appendChild(dot);
      particleField.appendChild(wrap);
      particles.push({ el: wrap, speed: speed });
    }

    var ticking = false;
    function updateParticleParallax() {
      var y = window.scrollY || window.pageYOffset;
      particles.forEach(function (p) {
        p.el.style.transform = 'translateY(' + (-y * p.speed).toFixed(1) + 'px)';
      });
      ticking = false;
    }
    document.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParticleParallax);
      }
    }, { passive: true });
    updateParticleParallax();
  }

  /* ==========================================================================
     Navbar: blur/borda no scroll
     ========================================================================== */
  var navbar = document.getElementById('navbar');
  var lastScroll = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    navbar.classList.toggle('is-scrolled', y > 12);
    lastScroll = y;
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==========================================================================
     Menu mobile
     ========================================================================== */
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', function () {
    var isOpen = navbar.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navbar.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ==========================================================================
     Reveal on scroll (IntersectionObserver)
     ========================================================================== */
  var revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ==========================================================================
     Hero: sequência de entrada (stagger via data-delay)
     ========================================================================== */
  document.querySelectorAll('.hero [data-delay]').forEach(function (el) {
    el.style.setProperty('--d', el.getAttribute('data-delay'));
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add('is-visible');
      });
    });
  });

  /* ==========================================================================
     Elemento orbital do Hero: desenha ao carregar
     ========================================================================== */
  var orbitSvg = document.getElementById('orbitSvg');
  window.addEventListener('load', function () {
    setTimeout(function () {
      orbitSvg.classList.add('is-drawn');
    }, 250);
  });

  /* ==========================================================================
     Processo: barra de progresso acompanha o scroll da seção
     ========================================================================== */
  var processSection = document.querySelector('.process');
  var processProgress = document.getElementById('processProgress');
  if (processSection && processProgress) {
    var progressIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            processProgress.style.width = '100%';
          }
        });
      },
      { threshold: 0.35 }
    );
    progressIO.observe(processSection);
  }

  /* ==========================================================================
     Ano no rodapé
     ========================================================================== */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();