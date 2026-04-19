document.addEventListener('DOMContentLoaded', () => {
    
    // --- Translations ---
    const translations = {
        en: {
            nav_about: "About",
            nav_skills: "Skills",
            nav_projects: "Projects",
            nav_experience: "Experience",
            nav_contact: "Contact",
            hero_subtitle: "Hello, I'm",
            hero_name: "Fatma Rabie",
            hero_role: "WordPress Developer | AI Tools User",
            hero_desc: "I help businesses build stunning, functional WordPress websites and unique digital experiences using modern tools.",
            btn_view_work: "View My Work",
            btn_contact: "Contact Me",
            about_title: "About Me",
            about_p1: "I am passionate about WordPress design and development, focusing on delivering practical digital solutions and building stunning web experiences.",
            about_p2: "I have hands-on experience in UI/UX principles, modern web design, and using WordPress and AI tools to build efficient websites.",
            about_p3: "I combine technical skills with strong communication abilities to deliver complete user-centered solutions.",
            about_p4: "My goal is to work remotely or as a freelancer in WordPress design and web development.",
            skills_title: "My Skills",
            tech_skills: "Technical Skills",
            soft_skills: "Soft Skills",
            skill_wp: "WordPress (Int - Adv)",
            skill_odoo: "Odoo (Basic/Admin)",
            skill_excel: "Microsoft Excel (Int)",
            skill_ai: "AI Tools (Adv)",
            skill_html: "HTML & CSS Basics",
            skill_comm: "Creative Web Design",
            skill_prob: "Problem Solving",
            skill_time: "Time Management",
            skill_pressure: "Work Under Pressure",
            skill_adapt: "Fast Learning & Adaptability",
            projects_title: "Featured Projects",
            proj1_title: "Online Courses Website",
            proj1_desc: "A comprehensive platform for delivering educational content with e-learning functionality and user management.",
            proj2_title: "E-Commerce Website Design",
            proj2_desc: "A fully functional e-commerce design with a focus on user experience and seamless checkout.",
            proj3_title: "Landing Pages Design",
            proj3_desc: "Optimized, conversion-focused landing pages designed for marketing campaigns using structured layouts.",
            upload_title: "Upload Your Work",
            upload_desc: "Add a new project to the portfolio grid instantly.",
            form_proj_title: "Project Title",
            form_proj_title_ph: "e.g. New E-commerce Site",
            form_proj_desc: "Short Description",
            form_proj_desc_ph: "Describe the project briefly...",
            form_proj_tools: "Tools Used (comma separated)",
            form_proj_tools_ph: "e.g. WordPress, Elementor",
            form_proj_link: "Project Link (optional)",
            form_proj_choose_img: "Choose Project Image",
            form_proj_no_file: "No file chosen",
            btn_add_project: "Add Project",
            exp_title: "Experience",
            exp1_title: "UI/UX & Web Design",
            exp1_desc: "Designing and conceptualizing user interfaces, creating wireframes, and ensuring highly responsive architectures for web applications.",
            exp2_title: "WordPress Demo Websites",
            exp2_desc: "Created multiple fully functional demo websites to showcase themes, plugins, and custom layouts tailored for various business needs.",
            exp3_title: "AI Tools for Content & UX",
            exp3_desc: "Utilized ChatGPT and Canva AI to generate engaging content, prototype designs, and streamline the development workflow for better UX.",
            edu_title: "Education",
            edu1_title: "Bachelor's Degree in Information Technology",
            edu1_date: "In Progress",
            edu1_desc: "Foundational studies focusing on IT systems, networking, and software applications.",
            edu2_title: "Training Courses",
            edu2_li1: "WordPress Development",
            edu2_li2: "Modern Web Design Principles",
            edu2_li3: "AI Tools for Productivity",
            contact_title: "Get In Touch",
            contact_sub: "Let's talk about everything!",
            contact_p: "Don't like forms? Send me an email instead.",
            contact_linkedin: "LinkedIn Profile",
            form_name: "Your Name",
            form_email: "Email Address",
            form_subject: "Subject",
            form_msg: "Message",
            btn_send: "Send Message",
            footer_copy: "© 2024 Fatma Rabie. All rights reserved."
        },
        ar: {
            nav_about: "عني",
            nav_skills: "المهارات",
            nav_projects: "المشاريع",
            nav_experience: "الخبرات",
            nav_contact: "اتصل بي",
            hero_subtitle: "مرحباً، أنا",
            hero_name: "فاطمة ربيع",
            hero_role: "مطورة ووردبريس | مستخدمة لأدوات الذكاء الاصطناعي",
            hero_desc: "أساعد الشركات على بناء مواقع ووردبريس مذهلة وعملية وتجارب رقمية فريدة باستخدام أدوات حديثة.",
            btn_view_work: "شاهد أعمالي",
            btn_contact: "تواصل معي",
            about_title: "نبذة عني",
            about_p1: "أنا شغوفة بتصميم وتطوير الووردبريس، مع التركيز على تقديم حلول رقمية عملية وبناء تجارب ويب مذهلة.",
            about_p2: "لدي خبرة عملية في مبادئ واجهة وتجربة المستخدم، والتصميم الحديث، واستخدام ووردبريس وأدوات الذكاء الاصطناعي لبناء مواقع فعالة.",
            about_p3: "أجمع بين المهارات التقنية وقدرات التواصل القوية لتقديم حلول متكاملة تتمحور حول المستخدم.",
            about_p4: "هدفي هو العمل عن بُعد أو كعمل حر في مجال تصميم الووردبريس وتطوير مواقع الويب.",
            skills_title: "مهاراتي",
            tech_skills: "المهارات التقنية",
            soft_skills: "المهارات الشخصية",
            skill_wp: "ووردبريس (متوسط - متقدم)",
            skill_odoo: "أودو (أساسيات/مدير)",
            skill_excel: "مايكروسوفت إكسيل (متوسط)",
            skill_ai: "أدوات الذكاء الاصطناعي (متقدم)",
            skill_html: "أساسيات HTML و CSS",
            skill_comm: "تصميم الويب الإبداعي",
            skill_prob: "حل المشكلات",
            skill_time: "إدارة الوقت",
            skill_pressure: "العمل تحت الضغط",
            skill_adapt: "سرعة التعلم والتكيف",
            projects_title: "المشاريع المميزة",
            proj1_title: "موقع دورات تدريبية",
            proj1_desc: "منصة شاملة لتقديم المحتوى التعليمي مع نظام إدارة التعلم وإدارة المستخدمين.",
            proj2_title: "تصميم موقع تجارة إلكترونية",
            proj2_desc: "تصميم متجر إلكتروني متكامل يعمل بسلاسة مع التركيز على تجربة مستخدم ممتازة لعملية الشراء.",
            proj3_title: "تصميم صفحات الهبوط",
            proj3_desc: "صفحات هبوط مُحسنة ومُصممة لحملات التسويق باستخدام تخطيطات هيكلية منظمة لزيادة المبيعات.",
            upload_title: "ارفع أعمالك",
            upload_desc: "أضف مشروعاً جديداً إلى معرض الأعمال فوراً.",
            form_proj_title: "عنوان المشروع",
            form_proj_title_ph: "مثال: موقع تجارة إلكترونية جديد",
            form_proj_desc: "وصف قصير",
            form_proj_desc_ph: "صِف المشروع باختصار...",
            form_proj_tools: "الأدوات المستخدمة (افصل بينها بفاصلة)",
            form_proj_tools_ph: "مثال: WordPress, Elementor",
            form_proj_link: "رابط المشروع (اختياري)",
            form_proj_choose_img: "اختر صورة المشروع",
            form_proj_no_file: "لم يتم اختيار ملف",
            btn_add_project: "إضافة المشروع",
            exp_title: "الخبرات",
            exp1_title: "تصميم واجهة وتجربة المستخدم",
            exp1_desc: "تصميم واجهات المستخدم، وإنشاء النماذج الأولية، وضمان تجاوب الهيكلية لتطبيقات الويب.",
            exp2_title: "مواقع ووردبريس تجريبية",
            exp2_desc: "إنشاء مواقع تجريبية متعددة تعمل بالكامل لعرض القوالب والإضافات المخصصة لاحتياجات الأعمال المختلفة.",
            exp3_title: "تطبيقات الذكاء الاصطناعي للمحتوى وتجربة المستخدم",
            exp3_desc: "استخدام ChatGPT و Canva AI لإنشاء محتوى تفاعلي وتصميم نماذج أولية وتبسيط سير عمل التطوير لتحسين تجربة المستخدم.",
            edu_title: "التعليم",
            edu1_title: "درجة البكالوريوس في تقنية المعلومات",
            edu1_date: "قيد الدراسة",
            edu1_desc: "دراسات تأسيسية تركز على أنظمة تكنولوجيا المعلومات والشبكات والتطبيقات البرمجية.",
            edu2_title: "الدورات التدريبية",
            edu2_li1: "تطوير مواقع ووردبريس",
            edu2_li2: "مبادئ تصميم الويب الحديث",
            edu2_li3: "أدوات الذكاء الاصطناعي للإنتاجية",
            contact_title: "تواصل معي",
            contact_sub: "لنناقش كل شيء!",
            contact_p: "لا تحب النماذج؟ أرسل لي بريداً إلكترونياً بدلاً من ذلك.",
            contact_linkedin: "حسابي على لينكد إن",
            form_name: "اسمك",
            form_email: "البريد الإلكتروني",
            form_subject: "الموضوع",
            form_msg: "الرسالة",
            btn_send: "إرسال الرسالة",
            footer_copy: "© 2024 فاطمة ربيع. جميع الحقوق محفوظة."
        }
    };

    // --- Language Management ---
    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    const htmlElement = document.documentElement;
    
    let currentLang = localStorage.getItem('language') || 'en';
    applyLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('language', currentLang);
        applyLanguage(currentLang);
    });

    function applyLanguage(lang) {
        // Change toggle text
        langText.textContent = lang === 'en' ? 'AR' : 'EN';
        
        // Change HTML attributes for RTL/LTR
        htmlElement.setAttribute('lang', lang);
        htmlElement.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
        
        // Update all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key]; // innerHTML allows formatting if needed
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });
    }

    // --- Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-moon';
        } else {
            themeIcon.className = 'fa-solid fa-sun';
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    // --- Mobile Menu Toggle ---
    const menuToggleBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    menuToggleBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggleBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggleBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Animations ---
    const animatedElements = document.querySelectorAll('.fade-up, .fade-in');

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => scrollObserver.observe(el));


    // --- Contact Form Simulation ---
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = currentLang === 'ar' ? 'تم استلام رسالتك بنجاح! هذا محاكاة فقط.' : 'Thank you for your message! This is a simulation.';
        alert(msg);
        contactForm.reset();
    });

    // --- Website Protection / Anti-Scraping ---
    // Prevent Right Click
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    // Prevent Key Shortcuts for DevTools, Save, PrintScreen
    document.addEventListener('keydown', (e) => {
        // Prevent F12
        if (e.key === 'F12') {
            e.preventDefault();
        }
        // Prevent Ctrl+Shift+I / Cmd+Option+I (DevTools)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
            e.preventDefault();
        }
        // Prevent Ctrl+Shift+J / Cmd+Option+J (DevTools)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
            e.preventDefault();
        }
        // Prevent Ctrl+U / Cmd+U (View Source)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u')) {
            e.preventDefault();
        }
        // Prevent Ctrl+S / Cmd+S (Save Page)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'S' || e.key === 's')) {
            e.preventDefault();
        }
        // Prevent Ctrl+P / Cmd+P (Print)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'P' || e.key === 'p')) {
            e.preventDefault();
        }
    });

    // Attempt to clear clipboard if PrintScreen is pressed
    document.addEventListener('keyup', (e) => {
        if (e.key === 'PrintScreen') {
            navigator.clipboard.writeText('Screenshots are disabled for privacy.').catch(err => {});
        }
    });


});
