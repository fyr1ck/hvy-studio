(function() {
    'use strict';

    /* ==========================================================================
       CONFIGURAÇÃO — troque pelo link real do WhatsApp da Henvixy
       Formato: https://wa.me/55DDDNUMERO?text=MENSAGEM_CODIFICADA
       ========================================================================== */
    var WHATSAPP_NUMBER = '+5516994455576'; // <-- SUBSTITUA pelo número real (com DDI+DDD)
    var WHATSAPP_MESSAGE = 'Olá! Conheci a Henvixy pelo site e gostaria de saber mais sobre os sites de vocês.';
    var WHATSAPP_LINK = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);

    document.querySelectorAll('[data-wa]').forEach(function(el) {
        // Permite uma mensagem personalizada por botão via data-wa-msg,
        // mantendo a mensagem padrão para todos os demais botões (data-wa).
        var customMsg = el.getAttribute('data-wa-msg');
        var link = customMsg ?
            'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(customMsg) :
            WHATSAPP_LINK;
        el.setAttribute('href', link);
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
        el.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(link, '_blank');
        });
    });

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
    document.addEventListener('scroll', onScroll, {
        passive: true
    });
    onScroll();

    /* ==========================================================================
       Menu mobile
       ========================================================================== */
    var menuToggle = document.getElementById('menuToggle');
    var navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', function() {
        var isOpen = navbar.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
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
            function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -60px 0px'
            }
        );
        revealEls.forEach(function(el) {
            io.observe(el);
        });
    } else {
        revealEls.forEach(function(el) {
            el.classList.add('is-visible');
        });
    }

    /* ==========================================================================
       Hero: sequência de entrada (stagger via data-delay)
       ========================================================================== */
    document.querySelectorAll('.hero [data-delay]').forEach(function(el) {
        el.style.setProperty('--d', el.getAttribute('data-delay'));
        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                el.classList.add('is-visible');
            });
        });
    });

    /* ==========================================================================
       Elemento orbital do Hero: desenha ao carregar
       ========================================================================== */
    var orbitSvg = document.getElementById('orbitSvg');
    window.addEventListener('load', function() {
        setTimeout(function() {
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
            function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        processProgress.style.width = '100%';
                    }
                });
            }, {
                threshold: 0.35
            }
        );
        progressIO.observe(processSection);
    }

    /* ==========================================================================
       FAQ: accordion (uma pergunta aberta por vez)
       ========================================================================== */
    var faqItems = document.querySelectorAll('.faq__item');
    faqItems.forEach(function(item) {
        var question = item.querySelector('.faq__question');
        question.addEventListener('click', function() {
            var isOpen = item.classList.contains('is-open');
            faqItems.forEach(function(other) {
                other.classList.remove('is-open');
                other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('is-open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ==========================================================================
       Ano no rodapé
       ========================================================================== */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();