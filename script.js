document.addEventListener('DOMContentLoaded', () => {

    /* =============================================
       SMOOTH SCROLL com offset da navbar
       ============================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = progressNav.offsetHeight || 60;
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* =============================================
       PROGRESS NAV — aparece ao sair do Hero
       ============================================= */
    const progressNav = document.getElementById('progressNav');
    const hero = document.querySelector('.hero');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                progressNav.classList.add('visible');
            } else {
                progressNav.classList.remove('visible');
            }
        });
    }, { threshold: 0.05 });

    if (hero) navObserver.observe(hero);

    /* =============================================
       INDICADOR DE PASSOS ATIVO
       ============================================= */
    const stepSections = document.querySelectorAll('[id^="passo"]');
    const stepDots     = document.querySelectorAll('.step-dot');
    const stepLines    = document.querySelectorAll('.step-line');

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id      = entry.target.getAttribute('id');
                const current = parseInt(id.replace('passo', ''));

                stepDots.forEach(dot => {
                    const n = parseInt(dot.getAttribute('data-step'));
                    dot.classList.remove('active', 'done');
                    if (n === current) dot.classList.add('active');
                    else if (n < current) dot.classList.add('done');
                });

                // Pinta as linhas entre os passos completados
                stepLines.forEach((line, idx) => {
                    if (idx < current - 1) line.classList.add('done');
                    else line.classList.remove('done');
                });
            }
        });
    }, { threshold: 0.45 });

    stepSections.forEach(s => stepObserver.observe(s));

    /* =============================================
       FADE-IN AO ROLAR (Intersection Observer)
       ============================================= */
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // pequeno delay cascata por seção
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, 80);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    /* =============================================
       MICRO-INTERAÇÕES nas categorias
       ============================================= */
    document.querySelectorAll('.cat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.025)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* =============================================
       MICRO-INTERAÇÕES nos cards SLA
       ============================================= */
    document.querySelectorAll('.sla-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-6px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* =============================================
       HIGHLIGHT de itens da lista ao hover
       ============================================= */
    document.querySelectorAll('.step-list li').forEach(li => {
        li.addEventListener('mouseenter', () => {
            li.style.paddingLeft = '22px';
        });
        li.addEventListener('mouseleave', () => {
            li.style.paddingLeft = '';
        });
    });

    /* =============================================
       BOTÃO GLPI — abre link real (configure aqui)
       ============================================= */
    const glpiBtn = document.getElementById('glpiBtn');
    if (glpiBtn) {
        glpiBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.open('https://atendimento.premierlog.com.br', '_blank');
        });
    }

});
