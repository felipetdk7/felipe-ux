/**
 * Felipe UX - Iterated GSAP Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 1. Custom Cursor
    const cursor = document.querySelector('.custom-cursor');
    const updateCursor = (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: "power2.out"
        });
    };
    window.addEventListener('mousemove', updateCursor);

    document.querySelectorAll('.cursor-active').forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.classList.add('is-active');
            cursor.innerText = 'view';
        });
        item.addEventListener('mouseleave', () => {
            cursor.classList.remove('is-active');
            cursor.innerText = '';
        });
    });

    // 2. Hero Line-by-Line Reveal
    gsap.from('.line-content', {
        y: '100%',
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.section_hero',
            start: 'top 80%',
        }
    });

    // 3. Marquee Scroll Animation (Slower)
    const marqueeTexts = document.querySelectorAll('.marquee_text');
    if (marqueeTexts.length > 0) {
        const marqueeLoop = gsap.to(marqueeTexts, {
            xPercent: -100,
            repeat: -1,
            duration: 8,
            ease: "none"
        });

        ScrollTrigger.create({
            trigger: ".marquee_section",
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
                const scrollVelocity = Math.abs(self.getVelocity());
                const newTimeScale = 1 + (scrollVelocity / 1500);
                gsap.to(marqueeLoop, { timeScale: newTimeScale, duration: 0.5 });
            }
        });
    }


    // 5. Apple-style Zoom Animation (Video)
    const zoomTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.section_zoom',
            start: 'top top',
            end: '+=300%', // 300% scroll distance
            pin: true,
            scrub: 1,
            anticipatePin: 1,
        }
    });

    // Initial state for title
    gsap.set('.zoom_title', { opacity: 0 });

    zoomTl.to('.zoom_video', {
        width: '100vw',
        height: '100vh',
        borderRadius: '0px',
        ease: 'none'
    }, 0)
        .to('.zoom_title', {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out'
        }, 0.3);

    // 6. Reveal Section Titles (Consistent Style)
    document.querySelectorAll('.reveal-title').forEach(title => {
        gsap.from(title, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            skewY: 3,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 90%',
            }
        });
    });

    // 7. Theme Switching
    document.querySelectorAll('[data-theme]').forEach(section => {
        const theme = section.getAttribute('data-theme');
        ScrollTrigger.create({
            trigger: section,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => setTheme(theme),
            onEnterBack: () => setTheme(theme),
        });
    });

    function setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('is-dark');
            document.body.classList.remove('is-light');
        } else {
            document.body.classList.add('is-light');
            document.body.classList.remove('is-dark');
        }
    }

    // 8. Accordion Logic
    document.querySelectorAll('.accordion_header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion_content');
            const isOpen = item.classList.contains('active');

            document.querySelectorAll('.accordion_item').forEach(other => {
                other.classList.remove('active');
                other.querySelector('.accordion_content').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // 9. I18n Logic with HTML support
    const translations = {
        en: {
            "nav.logo": "Felipe.", "nav.home": "Home", "nav.work": "Work", "nav.about": "About", "nav.contact": "Contact",
            "hero.line1": "Hey, I'm <span class=\"italic-serif text-color-gray\">(Felipe)</span>,",
            "hero.line2": "a designer who enjoys",
            "hero.line3": "creating <span class=\"italic-serif text-color-gray\">minimalist UIs</span>",
            "hero.line4": "and <span class=\"bold-text\">memorable UX.</span>",
            "hero.cta": "Let's meet", "marquee.text": "DESIGN • STRATEGY • UX • UI • ",
            "process.label": "My Process",
            "process.title": "How We <span class=\"italic-serif text-color-gray\">Bring Ideas</span> <span class=\"bold-text\">To Life.</span>",
            "process.step1.title": "DEFINE", "process.step1.desc": "Strategy & Art Direction",
            "process.step2.title": "DESIGN", "process.step2.desc": "UI/UX & Systems",
            "process.step3.title": "DEVELOP", "process.step3.desc": "Webflow & GSAP",
            "zoom.title.top": "SITES THAT",
            "zoom.subtitle": "SEO / AOE / CRO",
            "zoom.title.main": "CONVERT",
            "work.title": "Selected <span class=\"italic-serif text-color-gray\">Case</span> <span class=\"bold-text\">Studies.</span>",
            "faq.title": "Questions & <span class=\"italic-serif text-color-gray\">Concise</span> <span class=\"bold-text\">Answers.</span>",
            "faq.q1": "Do you do Webflow development only?", "faq.a1": "While Webflow is my primary tool for development, I also offer design-only services or custom code implementations using GSAP, Three.js, and other modern web technologies to push the boundaries of what's possible.",
            "faq.q2": "What is your typical project timeline?", "faq.a2": "Timelines vary based on complexity. A standard landing page typically takes 2-3 weeks, while a full corporate website can take 6-10 weeks. I prioritize quality and animation polish over rushed delivery.",
            "faq.q3": "Can you work with my existing design?", "faq.a3": "Absolutely. I specialize in converting Figma/Adobe XD designs into pixel-perfect, interactive Webflow sites. I can also perform a \"motion audit\" to suggest animation opportunities for your existing design.",
            "footer.cta": "Let's bring your <br>vision to life <span class=\"italic-serif text-color-gray\">through thoughtful</span> design.", "footer.btn": "Get in touch", "work.meta.design": "Product Design • 2024", "work.meta.strategy": "UX Strategy • 2023", "work.meta.conversion": "Conversion Design • 2024",
            "about.hero1": "Designing with <span class=\"italic-serif text-color-gray\">Purpose</span>",
            "about.hero2": "and Digital <span class=\"italic-serif text-color-gray\">Elegance.</span>",
            "about.story.title": "My <span class=\"italic-serif text-color-gray\">Story.</span>",
            "about.story.p1": "I am a Senior Product Designer with over a decade of experience in crafting high-impact digital experiences. My approach blends analytical strategy with minimalist aesthetics to solve complex business problems through thoughtful design.",
            "about.story.p2": "Currently based in Medellin, I collaborate with global startups and tech agencies to build scalable design systems and conversion-focused products.",
            "about.exp.label": "TIMELINE", "about.exp.title": "Where I've <span class=\"italic-serif text-color-gray\">Contributed.</span>",
            "contact.hero1": "Let's start something <span class=\"italic-serif text-color-gray\">Meaningful</span>",
            "contact.hero2": "together.",
            "contact.email.label": "EMAIL ME", "contact.follow.label": "FOLLOW", "contact.loc.label": "LOCATION",
            "contact.cta.title": "Ready for your <span class=\"italic-serif text-color-gray\">Next</span> Move?", "contact.cta.btn": "Book a Strategy Call",
            "cs.label": "Product Design • 2024",
            "cs.title1": "Fintech Solution",
            "cs.title2": "for <span class=\"italic-serif text-color-gray\">Digital Nomads.</span>",
            "cs.brief.title": "The <span class=\"italic-serif text-color-gray\">Brief.</span>",
            "cs.challenge.label": "THE CHALLENGE",
            "cs.challenge.p": "Digital nomads face unique financial hurdles: fluctuating exchange rates, hidden ATM fees, and the need for seamless multi-currency management. NomadBank needed an interface that simplified these complexities without losing the security and trust users expect from a financial institution.",
            "cs.solution.label": "THE SOLUTION",
            "cs.solution.p": "We focused on a \"Mobile-First, Currency-Second\" approach. By prioritizing the user's primary currency wallet and creating a one-tap conversion flow, we reduced the time-to-transfer by 40%. The design system was built with high-contrast accessibility in mind, ensuring clarity even under direct sunlight.",
            "cs.stat1.label": "User Activation",
            "cs.stat2.label": "Transfer Friction",
            "cs.next.label": "NEXT PROJECT"
        },
        es: {
            "nav.logo": "Felipe.", "nav.home": "Inicio", "nav.work": "Proyectos", "nav.about": "Sobre mí", "nav.contact": "Contacto",
            "hero.line1": "Hola, soy <span class=\"italic-serif text-color-gray\">(Felipe)</span>,",
            "hero.line2": "un diseñador que disfruta",
            "hero.line3": "creando <span class=\"italic-serif text-color-gray\">UIs minimalistas</span>",
            "hero.line4": "y <span class=\"bold-text\">UX memorable.</span>",
            "hero.cta": "Hablemos", "marquee.text": "DISEÑO • ESTRATEGIA • UX • UI • ",
            "process.label": "Mi Proceso",
            "process.title": "Cómo <span class=\"italic-serif text-color-gray\">Damos Vida</span> <span class=\"bold-text\">a las Ideas.</span>",
            "process.step1.title": "DEFINIR", "process.step1.desc": "Estrategia y Dirección de Arte",
            "process.step2.title": "DISEÑAR", "process.step2.desc": "UI/UX y Sistemas",
            "process.step3.title": "DESARROLLAR", "process.step3.desc": "Webflow y GSAP",
            "zoom.title.top": "SITIOS QUE",
            "zoom.subtitle": "SEO / AOE / CRO",
            "zoom.title.main": "CONVIERTEN",
            "work.title": "Casos de <span class=\"italic-serif text-color-gray\">Estudio</span> <span class=\"bold-text\">Seleccionados.</span>",
            "faq.title": "Preguntas y <span class=\"italic-serif text-color-gray\">Respuestas</span> <span class=\"bold-text\">Concisas.</span>",
            "faq.q1": "¿Solo haces desarrollo en Webflow?", "faq.a1": "Aunque Webflow es mi herramienta principal para el desarrollo, también ofrezco servicios solo de diseño o implementaciones de código personalizado usando GSAP, Three.js y otras tecnologías web modernas para superar los límites de lo posible.",
            "faq.q2": "¿Cuál es el tiempo de entrega típico de un proyecto?", "faq.a2": "Los tiempos varían según la complejidad. Una landing page estándar suele tardar 2-3 semanas, mientras que un sitio corporativo completo puede llevar de 6 a 10 semanas. Priorizo la calidad y el pulido de las animaciones sobre la entrega apresurada.",
            "faq.q3": "¿Puedes trabajar con mi diseño existente?", "faq.a3": "Por supuesto. Me especializo en convertir diseños de Figma/Adobe XD en sitios de Webflow interactivos y pixel-perfect. También puedo realizar una \"auditoría de movimiento\" para sugerir oportunidades de animación en tu diseño existente.",
            "footer.cta": "Hagamos realidad <br>tu visión <span class=\"italic-serif text-color-gray\">a través de un diseño</span> reflexivo.", "footer.btn": "Hablemos", "work.meta.design": "Diseño de Producto • 2024", "work.meta.strategy": "Estrategia UX • 2023", "work.meta.conversion": "Diseño de Conversión • 2024",
            "about.hero1": "Diseñando con <span class=\"italic-serif text-color-gray\">Propósito</span>",
            "about.hero2": "y Elegancia <span class=\"italic-serif text-color-gray\">Digital.</span>",
            "about.story.title": "Mi <span class=\"italic-serif text-color-gray\">Historia.</span>",
            "about.story.p1": "Soy un Diseñador de Producto Senior con más de una década de experiencia en la creación de experiencias digitales de alto impacto. Mi enfoque combina la estrategia analítica con una estética minimalista para resolver problemas de negocio complejos a través del diseño.",
            "about.story.p2": "Actualmente basado en Medellín, colaboro con startups globales y agencias tecnológicas para construir sistemas de diseño escalables y productos enfocados en la conversión.",
            "about.exp.label": "TRAYECTORIA", "about.exp.title": "Donde he <span class=\"italic-serif text-color-gray\">Contribuido.</span>",
            "contact.hero1": "Empecemos algo",
            "contact.hero2": "<span class=\"italic-serif text-color-gray\">Significativo</span> juntos.",
            "contact.email.label": "ESCRÍBEME", "contact.follow.label": "SÍGUEME", "contact.loc.label": "UBICACIÓN",
            "contact.cta.title": "¿Listo para tu <span class=\"italic-serif text-color-gray\">Próximo</span> Paso?", "contact.cta.btn": "Reservar Llamada de Estrategia",
            "cs.label": "Diseño de Producto • 2024",
            "cs.title1": "Solución Fintech",
            "cs.title2": "para <span class=\"italic-serif text-color-gray\">Nómadas Digitales.</span>",
            "cs.brief.title": "El <span class=\"italic-serif text-color-gray\">Brief.</span>",
            "cs.challenge.label": "EL RETO",
            "cs.challenge.p": "Los nómadas digitales se enfrentan a obstáculos financieros únicos: tipos de cambio fluctuantes, comisiones de cajero ocultas y la necesidad de una gestión multi-divisa fluida. NomadBank necesitaba una interfaz que simplificara estas complejidades sin perder la seguridad y confianza.",
            "cs.solution.label": "LA SOLUCIÓN",
            "cs.solution.p": "Nos centramos en un enfoque \"Primero Móvil, Segundo Divisa\". Al priorizar la billetera de la moneda principal del usuario y crear un flujo de conversión de un solo toque, redujimos el tiempo de transferencia en un 40%.",
            "cs.stat1.label": "Activación de Usuarios",
            "cs.stat2.label": "Fricción de Transferencia",
            "cs.next.label": "SIGUIENTE PROYECTO"
        },
        ru: {
            "nav.logo": "Фелипе.", "nav.home": "Главная", "nav.work": "Работы", "nav.about": "Обо мне", "nav.contact": "Контакт",
            "hero.line1": "Привет, я <span class=\"italic-serif text-color-gray\">(Фелипе)</span>,",
            "hero.line2": "дизайнер, создающий",
            "hero.line3": "<span class=\"italic-serif text-color-gray\">минималистичные UI</span>",
            "hero.line4": "и <span class=\"bold-text\">запоминающийся UX.</span>",
            "hero.cta": "Начать", "marquee.text": "ДИЗАЙН • СТРАТЕГИЯ • UX • UI • ",
            "process.label": "Мой процесс",
            "process.title": "Как мы <span class=\"italic-serif text-color-gray\">воплощаем идеи</span> <span class=\"bold-text\">в жизнь.</span>",
            "process.step1.title": "ОПРЕДЕЛЕНИЕ", "process.step1.desc": "Стратегия и арт-дирекшн",
            "process.step2.title": "ДИЗАЙН", "process.step2.desc": "UI/UX и системы",
            "process.step3.title": "РАЗРАБОТКА", "process.step3.desc": "Webflow и GSAP",
            "zoom.title.top": "САЙТЫ, КОТОРЫЕ", "zoom.title.main": "КОНВЕРТИРУЮТ",
            "work.title": "Выбранные <span class=\"italic-serif text-color-gray\">Кейсы</span> <span class=\"bold-text\">Работ.</span>",
            "faq.title": "Вопросы и <span class=\"italic-serif text-color-gray\">Краткие</span> <span class=\"bold-text\">Ответы.</span>",
            "faq.q1": "Вы занимаетесь только разработкой на Webflow?", "faq.a1": "Хотя Webflow — мой основной инструмент, я также предлагаю услуги только по дизайну или реализацию кастомного кода с использованием GSAP, Three.js и других технологий.",
            "faq.q2": "Каковы типичные сроки реализации проекта?", "faq.a2": "Сроки зависят от сложности. Создание лендинга обычно занимает 2-3 недели, а корпоративного сайта — 6-10 недель. Я отдаю приоритет качеству и анимации.",
            "faq.q3": "Можете ли вы работать с моим существующим дизайном?", "faq.a3": "Безусловно. Я специализируюсь на переносе макетов из Figma/Adobe XD в интерактивные сайты на Webflow с пиксельной точностью.",
            "footer.cta": "Воплотим ваше <br>видение в жизнь <span class=\"italic-serif text-color-gray\">через продуманный</span> дизайн.", "footer.btn": "Связаться", "work.meta.design": "Дизайн продукта • 2024", "work.meta.strategy": "UX Стратегия • 2023", "work.meta.conversion": "Дизайн конверсии • 2024",
            "about.hero1": "Дизайн с <span class=\"italic-serif text-color-gray\">Целью</span>",
            "about.hero2": "и Цифровая <span class=\"italic-serif text-color-gray\">Элегантность.</span>",
            "about.story.title": "Моя <span class=\"italic-serif text-color-gray\">История.</span>",
            "about.story.p1": "Я — старший продуктовый дизайнер с более чем десятилетним опытом создания высокотехнологичных цифровых решений. Мой подход сочетает аналитическую стратегию с минималистичной эстетикой.",
            "about.story.p2": "В настоящее время я нахожусь в Медельине и сотрудничаю с глобальными стартапами и технологическими агентствами, создавая масштабируемые дизайн-системы.",
            "about.exp.label": "ТАЙМЛАЙН", "about.exp.title": "Где я <span class=\"italic-serif text-color-gray\">работал.</span>",
            "contact.hero1": "Давайте создадим что-то",
            "contact.hero2": "<span class=\"italic-serif text-color-gray\">Значимое</span> вместе.",
            "contact.email.label": "НАПИШИТЕ МНЕ", "contact.follow.label": "ПОДПИСЫВАЙТЕСЬ", "contact.loc.label": "ЛОКАЦИЯ",
            "contact.cta.title": "Готовы к <span class=\"italic-serif text-color-gray\">Следующему</span> шагу?", "contact.cta.btn": "Забронировать консультацию",
            "cs.label": "Продуктовый дизайн • 2024",
            "cs.title1": "Финтех-решение",
            "cs.title2": "для <span class=\"italic-serif text-color-gray\">цифровых кочевников.</span>",
            "cs.brief.title": "Проект в <span class=\"italic-serif text-color-gray\">деталях.</span>",
            "cs.challenge.label": "ВЫЗОВ",
            "cs.challenge.p": "Цифровые кочевники сталкиваются с уникальными финансовыми трудностями: колеблющиеся курсы валют, скрытые комиссии банкоматов и необходимость плавного управления несколькими валютами.",
            "cs.solution.label": "РЕШЕНИЕ",
            "cs.solution.p": "Мы сосредоточились на подходе «Mobile-First, Currency-Second». Приоритизировав основной кошелек пользователя и создав поток конвертации в одно касание, мы сократили время перевода на 40%.",
            "cs.stat1.label": "Активация пользователей",
            "cs.stat2.label": "Трение при переводе",
            "cs.next.label": "СЛЕДУЮЩИЙ ПРОЕКТ"
        }
    };

    function initLangSwitcher() {
        document.querySelectorAll('.lang_btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                localStorage.setItem('preferredLang', lang);
                updateI18n(lang);
            });
        });
    }

    function updateI18n(lang = null) {
        if (!lang) {
            lang = localStorage.getItem('preferredLang') || 'en';
        }

        // Update active button state
        document.querySelectorAll('.lang_btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('is-active');
            } else {
                btn.classList.remove('is-active');
            }
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    // 10. Mobile Menu Logic with GSAP
    const menuBtn = document.querySelector('.nav_menu_btn');
    const navMenu = document.querySelector('.nav_menu');
    const navLinks = document.querySelectorAll('.nav_menu .nav_link, .lang_switcher');

    let isMenuOpen = false;

    if (menuBtn && navMenu) {
        const toggleMenu = (open) => {
            isMenuOpen = open;
            menuBtn.classList.toggle('is-active', isMenuOpen);
            navMenu.classList.toggle('is-open', isMenuOpen);

            if (isMenuOpen) {
                document.body.style.overflow = 'hidden';
                gsap.fromTo(navLinks,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.1,
                        duration: 0.6,
                        ease: 'power3.out',
                        delay: 0.3
                    }
                );
            } else {
                document.body.style.overflow = '';
            }
        };

        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu(!isMenuOpen);
        });

        // Close on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });

        document.addEventListener('click', (e) => {
            if (isMenuOpen && !navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                toggleMenu(false);
            }
        });
    }

    // 11. Work Reveal Animation
    document.querySelectorAll('.work_item').forEach(item => {
        const image = item.querySelector('.work_image');

        gsap.fromTo(image,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 },
            {
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
                duration: 1.5,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    end: 'bottom 10%',
                    toggleActions: 'play reverse play reverse',
                }
            }
        );
    });

    // 12. Footer Animations
    const footerTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.section_footer',
            start: 'top 80%',
        }
    });

    footerTl.from('.footer_bg_text', {
        y: '50%',
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
    })
        .from('.footer_left, .footer_middle', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }, "-=1");

    // 13. Nav Scroll Effect
    const nav = document.querySelector('.nav_component');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('is-scrolled');
        } else {
            nav.classList.remove('is-scrolled');
        }
    });

    initLangSwitcher();
    updateI18n();
});
