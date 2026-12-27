/* =====================================================================
   RITIK KUMAR — SHARED GSAP 3.15.1 ANIMATION & MULTI-PAGE ENGINE
   Plugins: ScrollTrigger, SplitText, Flip, ScrambleTextPlugin, ScrollToPlugin
   ===================================================================== */

(function () {
    'use strict';

    /* -----------------------------------------------------------------
       1. PROJECT CASE STUDY DATA (ALL REAL VERIFIED LINKS)
       ----------------------------------------------------------------- */
    var PROJECTS = {
        'thali-store': {
            meta: 'CASE 01 · LIVE MARKETPLACE (TUFFIN)',
            title: 'Tuffin (thali.store) — Daily Mess & Tiffin Marketplace',
            previewType: 'tuffin',
            story: [
                'Tuffin (thali.store) is a live two-sided mess partner and daily tiffin marketplace helping students and office-goers discover verified local kitchens and order fresh homestyle thalis.',
                'Supports flexible single-meal slots and monthly meal passes, instant counter QR check-in attendance, digital weekly menus, and zero-friction partner onboarding for hostel, PG, and office zones.',
                'Built with a clean mobile-first flow covering kitchen verification, FSSAI/identity onboarding, UPI/bank settlement setup, and partner dashboards.'
            ],
            specs: [
                ['Brand / URL', 'Tuffin · thali.store'],
                ['Platform', 'Two-Sided Food-Tech Marketplace'],
                ['Core Flow', 'Single-Meal & Monthly Passes · Menus'],
                ['Verification', 'Instant Counter QR Check-In'],
                ['Onboarding', 'Verified Kitchen Partner Flow'],
                ['Status', 'Live in Production']
            ],
            links: [
                { label: 'Visit thali.store', url: 'https://www.thali.store/', primary: true, icon: 'fa-external-link-alt' }
            ]
        },
        'redo-trucks': {
            meta: 'CASE 02 · SMART LOGISTICS NETWORK',
            title: 'ReDo Smart Logistics — Fleet & Truck Owner Portal',
            previewType: 'iframe',
            previewSrc: 'https://redo-trucks.vercel.app/',
            story: [
                'Most freight journeys run with empty backhaul trips or underutilized truck capacity. ReDo Smart Logistics connects shippers with available truck capacity in real time across both backhaul and partially loaded front-haul journeys.',
                'As Team Leader for SIH 2026 and IIIT Delhi IndustrySolve Idea-Thon (Top 60 out of 132 teams), I led product architecture, location-based dispatch matching, time-bound Accept/Skip driver offers, and atomic booking confirmation.',
                'Built across Flutter, FastAPI microservices, Supabase/Firebase cloud storage, maps telemetry, and push notifications.'
            ],
            specs: [
                ['Front-End', 'Flutter · Cross-Platform App & Web'],
                ['Backend', 'FastAPI · RESTful Microservices'],
                ['Database', 'Supabase · Firebase Cloud'],
                ['Role', 'Team Leader & Lead Architect'],
                ['Recognition', 'SIH 2026 · IIIT Delhi Top 60 / 132']
            ],
            links: [
                { label: 'Owner Portal', url: 'https://redo-trucks.vercel.app/', primary: true, icon: 'fa-external-link-alt' },
                { label: 'Customer App', url: 'https://redo-customer.vercel.app/', primary: false, icon: 'fa-truck' },
                { label: 'GitHub Repo', url: 'https://github.com/re-etikk/redo-smart-logistics', primary: false, icon: 'fa-code-branch' }
            ]
        },
        'focus-ai': {
            meta: 'CASE 03 · COMPUTER VISION & PRODUCTIVITY',
            title: 'FocusAI — Study Focus & Focus Ninja Extension',
            previewType: 'art',
            icon: 'fa-eye',
            label: 'YOLO OBJECT DETECTION · REALTIME ALERTS',
            story: [
                'Staying focused during deep study sessions is constantly disrupted by habitual smartphone checks and browser distractions. FocusAI combines YOLO-based object detection with a browser productivity suite to catch distractions in real time.',
                'Monitors video streams for phone usage, triggers instant intervention alerts, and tracks focus timers, daily scores, and productivity visualizations.'
            ],
            specs: [
                ['Model', 'YOLO Object Detection Pipeline'],
                ['Stack', 'Python · OpenCV · Chrome Extension'],
                ['Latency', '< 25ms inference target per frame'],
                ['Features', 'Focus timer, alerts, daily analytics'],
                ['Year', '2026']
            ],
            links: [
                { label: 'Inspect GitHub Repo', url: 'https://github.com/re-etikk/focus-ninja-chrome-extension', primary: true, icon: 'fa-code-branch' }
            ]
        },
        'attendance-system': {
            meta: 'CASE 04 · FULL-STACK CLOUD PORTAL',
            title: 'Attendance Management System',
            previewType: 'art',
            icon: 'fa-clipboard-check',
            label: 'REACT · VITE · FIREBASE CLOUD SYNC',
            story: [
                'Institutional attendance tracking demands zero discrepancy, instant reporting, and clean mobile-first accessibility. Built with React and Vite paired with Firebase Authentication and Cloud Firestore.',
                'Includes role-based access rules, real-time session check-in logs, and automated exportable summaries.'
            ],
            specs: [
                ['Front-End', 'React · Vite · Responsive UI'],
                ['Backend', 'Firebase Auth & Cloud Firestore'],
                ['Sync', 'Real-time cloud listeners'],
                ['Security', 'Role-Based Access Rules'],
                ['Year', '2026']
            ],
            links: [
                { label: 'GitHub Profile', url: 'https://github.com/re-etikk', primary: true, icon: 'fa-github' }
            ]
        },
        'cnn-classifier': {
            meta: 'CASE 05 · DEEP LEARNING RESEARCH',
            title: 'CNN Image Classifier — 94% Benchmark',
            previewType: 'art',
            icon: 'fa-brain',
            label: 'TENSORFLOW · KERAS · 94% ACCURACY',
            story: [
                'Multi-class visual classification pipeline built with stacked Conv2D filters, Batch Normalization, MaxPooling, Dropout regularization, and aggressive data augmentation.',
                'Trained with Adam optimizer + learning-rate decay and saliency maps to visualize spatial features driving predictions at 94% validation accuracy.'
            ],
            specs: [
                ['Framework', 'TensorFlow · Keras · Python'],
                ['Architecture', 'Conv2D · BatchNorm · MaxPool'],
                ['Accuracy', '94% Validation Benchmark'],
                ['Optimizer', 'Adam + LR Decay'],
                ['Status', 'Verified Research Benchmark']
            ],
            links: [
                { label: 'GitHub Profile', url: 'https://github.com/re-etikk', primary: true, icon: 'fa-github' }
            ]
        }
    };

    /* -----------------------------------------------------------------
       2. GLOBAL MODAL HANDLERS
       ----------------------------------------------------------------- */
    function openProjectModal(id) {
        var item = PROJECTS[id];
        var overlay = document.getElementById('projectModal');
        if (!item || !overlay) return;

        document.getElementById('modalMeta').textContent = item.meta;
        document.getElementById('modalTitle').textContent = item.title;

        var media = document.getElementById('modalMedia');
        if (item.previewType === 'iframe') {
            media.innerHTML = '<iframe src="' + item.previewSrc + '" loading="lazy" title="' + escapeHtml(item.title) + '"></iframe>';
        } else if (item.previewType === 'tuffin') {
            media.innerHTML =
                '<div class="tuffin-preview">' +
                '<div class="tuffin-brand"><i class="fas fa-utensils"></i> tuffin</div>' +
                '<div class="tuffin-domain">https://www.thali.store</div>' +
                '<p style="color:#d4d4d4; font-size:14px; text-align:center; max-width:440px;">Mess Partner &amp; Daily Tiffin Marketplace — Single meals, flexible monthly passes &amp; instant counter QR check-in.</p>' +
                '<div class="tuffin-pills">' +
                '<span class="tuffin-pill"><i class="fas fa-qrcode"></i> Counter QR</span>' +
                '<span class="tuffin-pill"><i class="fas fa-check-circle"></i> Verified Kitchens</span>' +
                '<span class="tuffin-pill"><i class="fas fa-calendar-check"></i> Meal Passes</span>' +
                '</div>' +
                '</div>';
        } else {
            media.innerHTML =
                '<div class="art-scene">' +
                '<div class="art-icon-orb"><i class="fas ' + item.icon + '"></i></div>' +
                '<div class="art-label">' + item.label + '</div>' +
                '</div>';
        }

        document.getElementById('modalStory').innerHTML = item.story.map(function (p) {
            return '<p>' + p + '</p>';
        }).join('');

        document.getElementById('modalSpecs').innerHTML = item.specs.map(function (s) {
            return '<tr><td>' + s[0] + '</td><td>' + s[1] + '</td></tr>';
        }).join('');

        document.getElementById('modalActions').innerHTML = item.links.map(function (l) {
            var cls = l.primary ? 'btn btn-orange btn-sm' : 'btn btn-outline btn-sm';
            return '<a href="' + l.url + '" target="_blank" rel="noopener" class="' + cls + '"><i class="fas ' + l.icon + '"></i> ' + l.label + '</a>';
        }).join('');

        overlay.classList.add('open');
        overlay.scrollTop = 0;
        document.body.style.overflow = 'hidden';

        if (window.gsap) {
            gsap.fromTo('#modalBox',
                { y: 36, scale: 0.96, rotationX: -8, autoAlpha: 0 },
                { y: 0, scale: 1, rotationX: 0, autoAlpha: 1, duration: 0.45, ease: 'expo.out', transformPerspective: 1100 }
            );
        }
    }

    function closeProjectModal() {
        var overlay = document.getElementById('projectModal');
        if (!overlay) return;
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    window.openProjectModal = openProjectModal;
    window.closeProjectModal = closeProjectModal;

    /* -----------------------------------------------------------------
       3. LIVE CONTACT FORM (FORMSUBMIT.CO AJAX)
       ----------------------------------------------------------------- */
    function handleContactSubmit(e) {
        e.preventDefault();
        var name = document.getElementById('senderName').value.trim();
        var email = document.getElementById('senderEmail').value.trim();
        var service = document.getElementById('senderService') ? document.getElementById('senderService').value : '';
        var subject = document.getElementById('senderSubject').value.trim();
        var message = document.getElementById('senderMessage').value.trim();
        var status = document.getElementById('formStatus');
        var btn = document.getElementById('submitBtn');

        if (!name || !email || !message) return;

        btn.disabled = true;
        btn.innerHTML = 'Sending... <i class="fas fa-circle-notch fa-spin"></i>';
        status.className = 'form-status';
        status.textContent = '';

        fetch('https://formsubmit.co/ajax/ritik45chaurasia@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                service: service || 'General Inquiry',
                subject: subject || 'New Portfolio Message from ' + name,
                message: message,
                _subject: 'Portfolio Inquiry: ' + (subject || name),
                _template: 'table',
                _captcha: 'false'
            })
        })
        .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(function () {
            status.className = 'form-status success';
            status.innerHTML = '<strong>Message delivered.</strong> Thanks ' + escapeHtml(name) + ' — your message has been sent directly to Ritik. Expect a reply within 24 hours.';
            document.getElementById('contactForm').reset();
            btn.innerHTML = 'Sent <i class="fas fa-check"></i>';
            setTimeout(function () {
                btn.disabled = false;
                btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            }, 4000);
        })
        .catch(function () {
            status.className = 'form-status error';
            status.innerHTML = '<strong>Network dispatch paused.</strong> Opening your email app to send directly to ritik45chaurasia@gmail.com.';
            var mailto = 'mailto:ritik45chaurasia@gmail.com?subject=' + encodeURIComponent(subject || 'Inquiry from ' + name) + '&body=' + encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
            window.location.href = mailto;
            btn.disabled = false;
            btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        });
    }
    window.handleContactSubmit = handleContactSubmit;

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    /* -----------------------------------------------------------------
       4. AMBIENT FLOATING ORANGE EMBER PARTICLES (LIGHTWEIGHT CANVAS)
       ----------------------------------------------------------------- */
    function initAmbientCanvas() {
        var canvas = document.getElementById('ambient-canvas');
        if (!canvas) return;
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        var ctx = canvas.getContext('2d');
        var w = canvas.width = window.innerWidth;
        var h = canvas.height = window.innerHeight;
        var count = w >= 900 ? 42 : 18;
        var dots = [];

        for (var i = 0; i < count; i++) {
            dots.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.8 + 0.6,
                vx: (Math.random() - 0.5) * 0.28,
                vy: -Math.random() * 0.35 - 0.08,
                a: Math.random() * 0.45 + 0.1,
                orange: Math.random() > 0.35
            });
        }

        window.addEventListener('resize', function () {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        });

        function tick() {
            if (!document.hidden) {
                ctx.clearRect(0, 0, w, h);
                for (var i = 0; i < dots.length; i++) {
                    var d = dots[i];
                    d.x += d.vx;
                    d.y += d.vy;
                    if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
                    if (d.x < -10) d.x = w + 10;
                    if (d.x > w + 10) d.x = -10;
                    ctx.beginPath();
                    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                    ctx.fillStyle = d.orange
                        ? 'rgba(253, 111, 0, ' + d.a + ')'
                        : 'rgba(255, 255, 255, ' + (d.a * 0.55) + ')';
                    ctx.fill();
                }
            }
            requestAnimationFrame(tick);
        }
        tick();
    }

    /* -----------------------------------------------------------------
       5. INIT ALL INTERACTIONS & GSAP 3.15 CHOREOGRAPHY
       ----------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', function () {
        initAmbientCanvas();

        // Mobile Drawer
        var drawer = document.getElementById('mobileDrawer');
        var openBtn = document.getElementById('mobileToggle');
        var closeBtn = document.getElementById('drawerClose');
        function openDrawer() {
            if (!drawer) return;
            drawer.classList.add('open');
            drawer.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            if (window.gsap) {
                gsap.fromTo('#mobileDrawer .drawer-link',
                    { x: 28, autoAlpha: 0 },
                    { x: 0, autoAlpha: 1, duration: 0.4, stagger: 0.055, ease: 'power3.out' }
                );
            }
        }
        function closeDrawer() {
            if (!drawer) return;
            drawer.classList.remove('open');
            drawer.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
        if (openBtn) openBtn.addEventListener('click', openDrawer);
        if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
        document.querySelectorAll('#mobileDrawer a').forEach(function (a) {
            a.addEventListener('click', closeDrawer);
        });

        // Modal close on Escape or Backdrop click
        var modal = document.getElementById('projectModal');
        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) closeProjectModal();
            });
        }
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeProjectModal();
                closeDrawer();
            }
        });

        // FAQ Accordion
        document.querySelectorAll('.faq-q').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var item = btn.parentElement;
                var ans = item.querySelector('.faq-a');
                var isOpen = item.classList.contains('open');
                document.querySelectorAll('.faq-item.open').forEach(function (other) {
                    other.classList.remove('open');
                    other.querySelector('.faq-a').style.maxHeight = null;
                });
                if (!isOpen) {
                    item.classList.add('open');
                    ans.style.maxHeight = ans.scrollHeight + 'px';
                }
            });
        });

        // Reset curtain if coming back via browser bfcache
        window.addEventListener('pageshow', function () {
            if (window.gsap) {
                gsap.set('.curtain-panel', { scaleY: 0 });
                gsap.set('.curtain-label', { autoAlpha: 0 });
            }
        });

        // GSAP Initialization
        if (!window.gsap) return;

        var plugins = [];
        if (window.ScrollTrigger) plugins.push(ScrollTrigger);
        if (window.SplitText) plugins.push(SplitText);
        if (window.Flip) plugins.push(Flip);
        if (window.ScrambleTextPlugin) plugins.push(ScrambleTextPlugin);
        if (window.ScrollToPlugin) plugins.push(ScrollToPlugin);
        if (plugins.length) gsap.registerPlugin.apply(gsap, plugins);

        // Multi-Page Kinetic Curtain Transitions on internal .html links
        var pageTitles = {
            'index.html': 'HOME',
            'services.html': 'SERVICES',
            'about.html': 'ABOUT ME',
            'portfolio.html': 'PORTFOLIO',
            'contact.html': 'CONTACT ME'
        };
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced && document.querySelector('.page-curtain')) {
            document.querySelectorAll('a[href]').forEach(function (link) {
                var href = link.getAttribute('href');
                if (!href || link.target === '_blank' || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.indexOf('resume.html') !== -1 || href.endsWith('.pdf')) {
                    return;
                }
                if (href.endsWith('.html')) {
                    link.addEventListener('click', function (e) {
                        var current = window.location.pathname.split('/').pop() || 'index.html';
                        if (href === current) return;
                        e.preventDefault();
                        var lbl = document.getElementById('curtainLabel');
                        if (lbl) lbl.textContent = pageTitles[href] || 'LOADING';
                        var tl = gsap.timeline({
                            onComplete: function () {
                                window.location.href = href;
                            }
                        });
                        tl.set('.curtain-panel', { transformOrigin: 'bottom center' })
                          .to('.curtain-orange', { scaleY: 1, duration: 0.34, ease: 'power3.inOut' }, 0)
                          .to('.curtain-dark', { scaleY: 1, duration: 0.36, ease: 'power3.inOut' }, 0.08)
                          .to('.curtain-label', { autoAlpha: 1, duration: 0.18 }, 0.24);
                    });
                }
            });
        }

        // Sticky Navbar class & Scroll progress rail
        var navbar = document.getElementById('navbar');
        if (window.ScrollTrigger) {
            if (navbar) {
                ScrollTrigger.create({
                    start: 'top -32',
                    onUpdate: function (self) {
                        navbar.classList.toggle('scrolled', self.scroll() > 32);
                    }
                });
            }
            if (document.getElementById('scrollBar')) {
                gsap.to('#scrollBar', {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: 'body',
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 0.2
                    }
                });
            }
        }

        // Portfolio Category Flip Filtering
        var filterBtns = document.querySelectorAll('.filter-btn');
        var cards = Array.from(document.querySelectorAll('.filter-item'));
        if (filterBtns.length && cards.length) {
            filterBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var filter = btn.getAttribute('data-filter');
                    filterBtns.forEach(function (b) { b.classList.remove('active'); });
                    btn.classList.add('active');

                    var state = window.Flip ? Flip.getState(cards) : null;
                    cards.forEach(function (card) {
                        var cats = (card.getAttribute('data-cat') || '').split(' ');
                        var show = filter === 'all' || cats.indexOf(filter) !== -1;
                        card.style.display = show ? '' : 'none';
                    });
                    if (state && window.Flip) {
                        Flip.from(state, {
                            duration: 0.52,
                            ease: 'power3.inOut',
                            scale: true,
                            stagger: 0.035,
                            onEnter: function (els) {
                                return gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.38 });
                            },
                            onLeave: function (els) {
                                return gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.2 });
                            }
                        });
                    }
                    if (window.ScrollTrigger) ScrollTrigger.refresh();
                });
            });
        }

        // Responsive & Reduced-Motion Choreography
        var mm = gsap.matchMedia();
        mm.add({
            desktop: '(min-width: 900px)',
            mobile: '(max-width: 899px)',
            reduced: '(prefers-reduced-motion: reduce)'
        }, function (ctx) {
            var c = ctx.conditions;
            if (c.reduced) return;

            // Arrival animations (Hero)
            if (document.querySelector('[data-hero-role]') && window.SplitText) {
                var roleSplit = SplitText.create('[data-hero-role]', { type: 'words' });
                gsap.from(roleSplit.words, {
                    y: 34,
                    rotationX: -35,
                    transformOrigin: '50% 100% -26px',
                    autoAlpha: 0,
                    duration: 0.85,
                    ease: 'expo.out',
                    stagger: 0.055,
                    clearProps: 'transform,opacity,visibility'
                });
            }

            if (document.querySelector('.page-title') && window.SplitText) {
                var ptSplit = SplitText.create('.page-title', { type: 'words' });
                gsap.from(ptSplit.words, {
                    y: 30,
                    rotationX: -30,
                    transformOrigin: '50% 100% -22px',
                    autoAlpha: 0,
                    duration: 0.8,
                    ease: 'expo.out',
                    stagger: 0.05,
                    clearProps: 'transform,opacity,visibility'
                });
            }

            gsap.from('[data-hero-fade]', {
                y: 24,
                autoAlpha: 0,
                duration: 0.72,
                ease: 'power3.out',
                stagger: 0.075,
                clearProps: 'transform,opacity,visibility'
            });

            // Portrait circular entrance & continuous subtle rotation of outer rings
            if (document.querySelector('.portrait-orbit')) {
                gsap.from('.portrait-orbit', {
                    scale: 0.88,
                    autoAlpha: 0,
                    duration: 1.0,
                    ease: 'expo.out',
                    clearProps: 'transform,opacity,visibility'
                });
                gsap.to('.portrait-ring-dashed', {
                    rotation: 360,
                    duration: 42,
                    repeat: -1,
                    ease: 'none'
                });
                gsap.to('.portrait-ring-arc', {
                    rotation: -360,
                    duration: 18,
                    repeat: -1,
                    ease: 'none'
                });
                gsap.to('.portrait-badge.b-top', {
                    y: -7,
                    duration: 2.5,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
                gsap.to('.portrait-badge.b-bot', {
                    y: 7,
                    duration: 3.1,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            }

            // ScrambleText Role Cycler on subtle subtitle span (never breaks headline width)
            var roleCycler = document.getElementById('heroRoleCycle');
            if (roleCycler && window.ScrambleTextPlugin) {
                var roles = [
                    'Builder of Tuffin (thali.store)',
                    'ReDo Smart Logistics · Team Leader',
                    'YOLO & TensorFlow Developer',
                    'SIH 2026 & IIIT Delhi Top 60'
                ];
                var ri = 0;
                setInterval(function () {
                    ri = (ri + 1) % roles.length;
                    gsap.to(roleCycler, {
                        duration: 0.65,
                        scrambleText: {
                            text: roles[ri],
                            chars: 'abcdefghijklmnopqrstuvwxyz0123456789',
                            speed: 0.6
                        },
                        ease: 'power2.out'
                    });
                }, 3600);
            }

            // Infinite Marquee Ticker
            if (document.getElementById('tickerTrack')) {
                gsap.to('#tickerTrack', {
                    xPercent: -50,
                    duration: 24,
                    repeat: -1,
                    ease: 'none'
                });
            }

            // Animated Number Counters
            document.querySelectorAll('[data-count]').forEach(function (el) {
                var target = parseInt(el.getAttribute('data-count'), 10);
                var prefix = el.getAttribute('data-prefix') || '';
                var suffix = el.getAttribute('data-suffix') || '';
                var obj = { n: 0 };
                var tweenConfig = {
                    n: target,
                    duration: 1.5,
                    ease: 'power3.out',
                    onUpdate: function () {
                        el.textContent = prefix + Math.round(obj.n) + suffix;
                    }
                };
                if (window.ScrollTrigger && !el.closest('.hero-home')) {
                    tweenConfig.scrollTrigger = { trigger: el, start: 'top 90%', once: true };
                }
                gsap.to(obj, tweenConfig);
            });

            // ScrollTrigger Stagger Reveals
            if (window.ScrollTrigger) {
                gsap.utils.toArray('[data-reveal]').forEach(function (el) {
                    gsap.from(el, {
                        y: 34,
                        autoAlpha: 0,
                        duration: 0.75,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity,visibility',
                        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
                    });
                });

                document.querySelectorAll('[data-stagger-group]').forEach(function (group) {
                    var children = group.children;
                    gsap.from(children, {
                        y: 38,
                        rotationX: c.desktop ? -10 : 0,
                        autoAlpha: 0,
                        duration: 0.75,
                        stagger: 0.08,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity,visibility',
                        scrollTrigger: { trigger: group, start: 'top 86%', once: true }
                    });
                });

                // Circular Skill Rings (About page)
                document.querySelectorAll('.ring-fg').forEach(function (circle) {
                    var pct = parseFloat(circle.getAttribute('data-pct')) || 80;
                    var circ = 282.74;
                    var offset = circ - (pct / 100) * circ;
                    gsap.to(circle, {
                        strokeDashoffset: offset,
                        duration: 1.4,
                        ease: 'expo.out',
                        scrollTrigger: { trigger: circle, start: 'top 88%', once: true }
                    });
                });

                // Linear Skill Bars (About page)
                document.querySelectorAll('.skill-fill').forEach(function (bar) {
                    gsap.from(bar, {
                        scaleX: 0,
                        duration: 1.1,
                        ease: 'expo.out',
                        scrollTrigger: { trigger: bar, start: 'top 90%', once: true }
                    });
                });

                // Timeline spine scrub (About page)
                if (document.getElementById('timelineFill')) {
                    gsap.to('#timelineFill', {
                        scaleY: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '.timeline',
                            start: 'top 76%',
                            end: 'bottom 68%',
                            scrub: 0.5
                        }
                    });
                }
            }

            // Desktop Only: 3D Tilt, Magnetic Buttons & Custom Cursor
            if (c.desktop) {
                document.querySelectorAll('.tilt-3d').forEach(function (card) {
                    var rx = gsap.quickTo(card, 'rotationX', { duration: 0.42, ease: 'power3.out' });
                    var ry = gsap.quickTo(card, 'rotationY', { duration: 0.42, ease: 'power3.out' });
                    var glare = card.querySelector('.card-glare');
                    gsap.set(card, { transformPerspective: 1100, transformStyle: 'preserve-3d' });

                    card.addEventListener('pointermove', function (e) {
                        var r = card.getBoundingClientRect();
                        var px = (e.clientX - r.left) / r.width;
                        var py = (e.clientY - r.top) / r.height;
                        ry((px - 0.5) * 10);
                        rx((0.5 - py) * 9);
                        if (glare) {
                            glare.style.setProperty('--mx', (px * 100) + '%');
                            glare.style.setProperty('--my', (py * 100) + '%');
                        }
                    });
                    card.addEventListener('pointerleave', function () {
                        rx(0);
                        ry(0);
                    });
                });

                document.querySelectorAll('.magnetic').forEach(function (btn) {
                    var bx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
                    var by = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
                    btn.addEventListener('pointermove', function (e) {
                        var r = btn.getBoundingClientRect();
                        bx((e.clientX - (r.left + r.width / 2)) * 0.22);
                        by((e.clientY - (r.top + r.height / 2)) * 0.24);
                    });
                    btn.addEventListener('pointerleave', function () { bx(0); by(0); });
                });

                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    document.body.classList.add('has-cursor');
                    var dot = document.getElementById('cursorDot');
                    var ring = document.getElementById('cursorRing');
                    var cLbl = document.getElementById('cursorLabel');
                    if (dot && ring) {
                        var dx = gsap.quickTo(dot, 'left', { duration: 0.08, ease: 'power2.out' });
                        var dy = gsap.quickTo(dot, 'top', { duration: 0.08, ease: 'power2.out' });
                        var rxC = gsap.quickTo(ring, 'left', { duration: 0.22, ease: 'power3.out' });
                        var ryC = gsap.quickTo(ring, 'top', { duration: 0.22, ease: 'power3.out' });

                        window.addEventListener('pointermove', function (e) {
                            document.body.classList.add('cursor-visible');
                            dx(e.clientX);
                            dy(e.clientY);
                            rxC(e.clientX);
                            ryC(e.clientY);
                        });

                        document.querySelectorAll('[data-cursor]').forEach(function (el) {
                            el.addEventListener('mouseenter', function () {
                                if (cLbl) cLbl.textContent = el.getAttribute('data-cursor');
                                document.body.classList.add('cursor-label-active');
                            });
                            el.addEventListener('mouseleave', function () {
                                document.body.classList.remove('cursor-label-active');
                            });
                        });

                        document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor])').forEach(function (el) {
                            el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
                            el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
                        });
                    }
                }
            }
        });

        if (document.fonts && document.fonts.ready && window.ScrollTrigger) {
            document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
        }
    });
})();
