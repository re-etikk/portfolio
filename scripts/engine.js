/* =====================================================================
   RITIK KUMAR — GSAP 3.15.1 + LENIS CHOREOGRAPHY & APP ENGINE
   Uses: ScrollTrigger, SplitText, Flip, ScrambleText, DrawSVG,
         MorphSVG, Draggable, ScrollToPlugin
   ===================================================================== */

(function () {
    'use strict';

    function toast(msg) {
        var el = document.getElementById('studioToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'studioToast';
            el.className = 'studio-toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(el._t);
        el._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
    }
    window.studioToast = toast;

    function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                toast('Copied ' + (label || text));
            }).catch(function () { toast(text); });
        } else {
            toast(text);
        }
    }
    window.copyText = copyText;

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    /* -----------------------------------------------------------------
       CASE STUDY MODAL
       ----------------------------------------------------------------- */
    function openCaseStudy(id) {
        var data = window.STUDIO_DATA && window.STUDIO_DATA.projects[id];
        var modal = document.getElementById('caseModal');
        if (!data || !modal) return;

        document.getElementById('caseMeta').textContent = data.meta;
        document.getElementById('caseTitle').textContent = data.title;

        var stage = document.getElementById('caseStage');
        if (data.visualType === 'image' || data.fallbackImage) {
            var src = data.visualType === 'image' ? data.visualSrc : data.fallbackImage;
            stage.innerHTML = '<img src="' + src + '" alt="' + escapeHtml(data.alt || data.title) + '">';
        } else {
            stage.innerHTML = '<iframe src="' + data.visualSrc + '" loading="lazy"></iframe>';
        }

        document.getElementById('caseProse').innerHTML = data.summary.map(function (p) {
            return '<p>' + p + '</p>';
        }).join('');

        document.getElementById('caseSpecs').innerHTML = data.specs.map(function (row) {
            return '<tr><td>' + row[0] + '</td><td>' + row[1] + '</td></tr>';
        }).join('');

        document.getElementById('caseLinks').innerHTML = data.links.map(function (l) {
            return '<a href="' + l.url + '" target="_blank" rel="noopener" class="btn ' + l.style + ' btn-sm"><i class="fas ' + l.icon + '"></i> ' + l.label + '</a>';
        }).join('');

        modal.classList.add('open');
        modal.scrollTop = 0;
        document.body.style.overflow = 'hidden';

        if (window.gsap) {
            gsap.fromTo('#caseSheet',
                { y: 36, scale: 0.96, autoAlpha: 0 },
                { y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'expo.out' }
            );
        }
    }
    function closeCaseStudy() {
        var modal = document.getElementById('caseModal');
        if (!modal) return;
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
    window.openCaseStudy = openCaseStudy;
    window.closeCaseStudy = closeCaseStudy;

    /* -----------------------------------------------------------------
       LIVE CONTACT FORM (FORMSUBMIT.CO AJAX)
       ----------------------------------------------------------------- */
    function submitStudioForm(e) {
        e.preventDefault();
        var name = document.getElementById('cName').value.trim();
        var email = document.getElementById('cEmail').value.trim();
        var topic = document.getElementById('cTopic') ? document.getElementById('cTopic').value : 'General Inquiry';
        var msg = document.getElementById('cMessage').value.trim();
        var status = document.getElementById('cStatus');
        var btn = document.getElementById('cSubmit');

        if (!name || !email || !msg) return;

        btn.disabled = true;
        btn.innerHTML = 'Sending... <i class="fas fa-circle-notch fa-spin"></i>';
        status.className = 'status-banner';
        status.textContent = '';

        fetch('https://formsubmit.co/ajax/ritik45chaurasia@gmail.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                name: name,
                email: email,
                topic: topic,
                message: msg,
                _subject: 'Portfolio Inquiry [' + topic + '] from ' + name,
                _template: 'table',
                _captcha: 'false'
            })
        })
        .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        })
        .then(function () {
            status.className = 'status-banner ok';
            status.innerHTML = '<strong>Message delivered.</strong> Thanks ' + escapeHtml(name) + ' — your message has been sent directly to Ritik. Expect a reply within 24 hours.';
            document.getElementById('studioForm').reset();
            toast('Message sent successfully');
            btn.innerHTML = 'Sent <i class="fas fa-check"></i>';
            setTimeout(function () {
                btn.disabled = false;
                btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            }, 3500);
        })
        .catch(function () {
            status.className = 'status-banner err';
            status.innerHTML = '<strong>Network dispatch paused.</strong> Opening your email client to send directly.';
            window.location.href = 'mailto:ritik45chaurasia@gmail.com?subject=' + encodeURIComponent(topic + ' — ' + name) + '&body=' + encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + msg);
            btn.disabled = false;
            btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        });
    }
    window.submitStudioForm = submitStudioForm;

    /* -----------------------------------------------------------------
       DOM READY BOOT
       ----------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', function () {
        // 1. Live IST Clock in Header
        var clockEl = document.getElementById('istClock');
        function updateClock() {
            if (!clockEl) return;
            try {
                var now = new Intl.DateTimeFormat('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                }).format(new Date());
                clockEl.textContent = now.toUpperCase() + ' IST';
            } catch (err) {
                clockEl.textContent = 'NOIDA · IST';
            }
        }
        updateClock();
        setInterval(updateClock, 30000);

        // 2. Mobile Drawer
        var mobSheet = document.getElementById('mobSheet');
        var mobBtn = document.getElementById('mobOpen');
        var mobClose = document.getElementById('mobClose');
        function openMob() {
            if (!mobSheet) return;
            mobSheet.classList.add('open');
            mobSheet.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            if (window.gsap) {
                gsap.fromTo('#mobSheet .mob-link', { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.05, ease: 'expo.out' });
            }
        }
        function closeMob() {
            if (!mobSheet) return;
            mobSheet.classList.remove('open');
            mobSheet.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
        if (mobBtn) mobBtn.addEventListener('click', openMob);
        if (mobClose) mobClose.addEventListener('click', closeMob);
        document.querySelectorAll('#mobSheet a').forEach(function (a) { a.addEventListener('click', closeMob); });

        // Modal dismissal
        var caseModal = document.getElementById('caseModal');
        if (caseModal) {
            caseModal.addEventListener('click', function (e) { if (e.target === caseModal) closeCaseStudy(); });
        }
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { closeCaseStudy(); closeMob(); }
        });

        // FAQ Accordion
        document.querySelectorAll('.faq-trigger').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var row = btn.parentElement;
                var panel = row.querySelector('.faq-panel');
                var open = row.classList.contains('open');
                document.querySelectorAll('.faq-row.open').forEach(function (r) {
                    r.classList.remove('open');
                    r.querySelector('.faq-panel').style.maxHeight = null;
                });
                if (!open) {
                    row.classList.add('open');
                    panel.style.maxHeight = panel.scrollHeight + 'px';
                }
            });
        });

        // About Page Avatar Mood Switcher
        var avatarTabs = document.querySelectorAll('.avatar-tab');
        var avatarImg = document.getElementById('aboutAvatarImg');
        if (avatarTabs.length && avatarImg) {
            var avatarMap = {
                wave: 'assets/ritik-3d-avatar.jpg',
                coding: 'assets/ritik-3d-coding.jpg',
                real: 'assets/ritik-portrait.jpg'
            };
            avatarTabs.forEach(function (tab) {
                tab.addEventListener('click', function () {
                    var mode = tab.getAttribute('data-avatar');
                    if (!avatarMap[mode]) return;
                    avatarTabs.forEach(function (t) { t.classList.remove('active'); });
                    tab.classList.add('active');
                    if (window.gsap) {
                        gsap.to(avatarImg, {
                            scale: 0.94,
                            autoAlpha: 0,
                            duration: 0.2,
                            onComplete: function () {
                                avatarImg.src = avatarMap[mode];
                                gsap.fromTo(avatarImg, { scale: 1.04, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.42, ease: 'expo.out' });
                            }
                        });
                    } else {
                        avatarImg.src = avatarMap[mode];
                    }
                });
            });
        }

        // Clear route curtain on bfcache restore
        window.addEventListener('pageshow', function () {
            if (window.gsap) {
                gsap.set('.route-layer', { scaleY: 0 });
                gsap.set('.route-word', { autoAlpha: 0 });
            }
        });

        // 3. Init Three.js 3D Studio Background
        if (window.initStudioBackground3D) window.initStudioBackground3D();

        // 4. GSAP 3.15.1 Plugin Registration
        if (!window.gsap) return;
        var plugins = [
            window.ScrollTrigger,
            window.SplitText,
            window.Flip,
            window.ScrambleTextPlugin,
            window.ScrollToPlugin,
            window.MorphSVGPlugin,
            window.DrawSVGPlugin,
            window.Draggable,
            window.Observer
        ].filter(Boolean);
        if (plugins.length) gsap.registerPlugin.apply(gsap, plugins);

        // 5. Lenis Smooth Scroll
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (window.Lenis && !prefersReduced) {
            var lenis = new Lenis({ duration: 1.05, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
            if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
            gsap.ticker.lagSmoothing(0);
        }

        // 6. Multi-Page Kinetic Route Transitions
        var labels = {
            'index.html': 'Studio Home',
            'work.html': 'Selected Work',
            'about.html': 'About Ritik',
            'playground.html': '3D Lab',
            'contact.html': 'Get in Touch'
        };
        if (!prefersReduced && document.querySelector('.route-curtain')) {
            document.querySelectorAll('a[href]').forEach(function (a) {
                var href = a.getAttribute('href');
                if (!href || a.target === '_blank' || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href === 'resume.html' || href.endsWith('.pdf')) return;
                if (href.endsWith('.html')) {
                    a.addEventListener('click', function (e) {
                        var curr = window.location.pathname.split('/').pop() || 'index.html';
                        if (href === curr) return;
                        e.preventDefault();
                        var rw = document.getElementById('routeWord');
                        if (rw) rw.textContent = labels[href] || 'Studio';
                        gsap.timeline({ onComplete: function () { window.location.href = href; } })
                            .set('.route-layer', { transformOrigin: 'bottom center' })
                            .to('.route-layer-cobalt', { scaleY: 1, duration: 0.34, ease: 'power3.inOut' }, 0)
                            .to('.route-layer-ink', { scaleY: 1, duration: 0.36, ease: 'power3.inOut' }, 0.07)
                            .to('.route-word', { autoAlpha: 1, duration: 0.18 }, 0.24);
                    });
                }
            });
        }

        // 7. Scroll Progress Rail
        if (window.ScrollTrigger && document.getElementById('progressFill')) {
            gsap.to('#progressFill', {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.2 }
            });
        }

        // 8. Work Page GSAP Flip Filtering
        var filterBtns = document.querySelectorAll('[data-work-filter]');
        var filterCards = Array.from(document.querySelectorAll('[data-work-cat]'));
        if (filterBtns.length && filterCards.length) {
            filterBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var target = btn.getAttribute('data-work-filter');
                    filterBtns.forEach(function (b) { b.classList.remove('active'); });
                    btn.classList.add('active');
                    var st = window.Flip ? Flip.getState(filterCards) : null;
                    filterCards.forEach(function (card) {
                        var cats = (card.getAttribute('data-work-cat') || '').split(' ');
                        card.style.display = (target === 'all' || cats.indexOf(target) !== -1) ? '' : 'none';
                    });
                    if (st && window.Flip) {
                        Flip.from(st, {
                            duration: 0.55,
                            ease: 'power3.inOut',
                            scale: true,
                            stagger: 0.04,
                            onEnter: function (els) { return gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.38 }); },
                            onLeave: function (els) { return gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.2 }); }
                        });
                    }
                    if (window.ScrollTrigger) ScrollTrigger.refresh();
                });
            });
        }

        // 9. GSAP Draggable Studio Stickers
        if (window.Draggable && !prefersReduced && document.querySelector('.studio-sticker')) {
            Draggable.create('.studio-sticker', {
                bounds: '.sticker-board',
                inertia: false,
                onPress: function () {
                    gsap.to(this.target, { scale: 1.08, duration: 0.18, ease: 'power2.out' });
                },
                onRelease: function () {
                    gsap.to(this.target, { scale: 1, duration: 0.25, ease: 'back.out(2)' });
                }
            });
        }

        // 10. MorphSVG Playground Button
        var morphBtn = document.getElementById('morphTrigger');
        var morphPath = document.getElementById('morphShape');
        if (morphBtn && morphPath && window.MorphSVGPlugin) {
            var shapes = [
                'M50,8 C72,8 92,26 92,50 C92,74 72,92 50,92 C28,92 8,74 8,50 C8,26 28,8 50,8 Z',
                'M50,6 L89,28 L89,72 L50,94 L11,72 L11,28 Z',
                'M50,6 L63,36 L95,39 L70,60 L78,92 L50,74 L22,92 L30,60 L5,39 L37,36 Z',
                'M22,18 L78,18 C86,18 90,26 86,34 L58,84 C54,90 46,90 42,84 L14,34 C10,26 14,18 22,18 Z'
            ];
            var si = 0;
            morphBtn.addEventListener('click', function () {
                si = (si + 1) % shapes.length;
                gsap.to(morphPath, { duration: 0.65, morphSVG: shapes[si], ease: 'elastic.out(1, 0.55)' });
                gsap.to(morphPath, { fill: si % 2 === 0 ? '#1f45ff' : '#e5482e', duration: 0.35 });
            });
        }

        // 11. DrawSVG Decorative Signature Path
        if (window.DrawSVGPlugin && document.querySelector('[data-draw]')) {
            gsap.from('[data-draw]', {
                drawSVG: '0%',
                duration: 1.5,
                ease: 'power3.inOut',
                scrollTrigger: window.ScrollTrigger ? { trigger: '[data-draw]', start: 'top 88%', once: true } : undefined
            });
        }

        // 12. Responsive + Reduced-Motion Choreography
        var mm = gsap.matchMedia();
        mm.add({
            desktop: '(min-width: 900px)',
            mobile: '(max-width: 899px)',
            reduced: '(prefers-reduced-motion: reduce)'
        }, function (ctx) {
            var c = ctx.conditions;
            if (c.reduced) return;

            // Hero SplitText Editorial Entrance
            if (window.SplitText && document.querySelector('[data-split]')) {
                document.querySelectorAll('[data-split]').forEach(function (el) {
                    var sp = SplitText.create(el, { type: 'words' });
                    gsap.from(sp.words, {
                        y: 36,
                        rotationX: -28,
                        transformOrigin: '50% 100% -26px',
                        autoAlpha: 0,
                        duration: 0.85,
                        stagger: 0.045,
                        ease: 'expo.out',
                        clearProps: 'transform,opacity,visibility'
                    });
                });
            }

            gsap.from('[data-enter]', {
                y: 22,
                autoAlpha: 0,
                duration: 0.72,
                stagger: 0.07,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility'
            });

            // Avatar 3D float & breathing chips
            if (document.querySelector('.avatar-card-3d')) {
                gsap.from('.avatar-card-3d', {
                    scale: 0.9,
                    y: 30,
                    autoAlpha: 0,
                    duration: 0.95,
                    ease: 'expo.out',
                    clearProps: 'transform,opacity,visibility'
                });
                gsap.to('.clay-chip.pos-tl', { y: -7, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
                gsap.to('.clay-chip.pos-br', { y: 8, duration: 3.3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
                gsap.to('.clay-chip.pos-bl', { y: -5, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            }

            // ScrambleText subtle status phrase
            var dec = document.getElementById('statusDecoder');
            if (dec && window.ScrambleTextPlugin) {
                var phrases = [
                    'Building Tuffin (thali.store)',
                    'Leading ReDo Smart Logistics',
                    'Shipping YOLO & CNN Models',
                    'B.Tech IT @ JSSATE Noida'
                ];
                var pi = 0;
                setInterval(function () {
                    pi = (pi + 1) % phrases.length;
                    gsap.to(dec, {
                        duration: 0.65,
                        scrambleText: { text: phrases[pi], chars: 'abcdefghijklmnopqrstuvwxyz0123456789', speed: 0.58 }
                    });
                }, 3600);
            }

            // Infinite editorial marquee
            if (document.getElementById('marqueeTrack')) {
                gsap.to('#marqueeTrack', { xPercent: -50, duration: 28, repeat: -1, ease: 'none' });
            }

            // Number counters
            document.querySelectorAll('[data-count]').forEach(function (el) {
                var target = parseInt(el.getAttribute('data-count'), 10);
                var pre = el.getAttribute('data-prefix') || '';
                var suf = el.getAttribute('data-suffix') || '';
                var obj = { n: 0 };
                gsap.to(obj, {
                    n: target,
                    duration: 1.4,
                    ease: 'power3.out',
                    onUpdate: function () { el.textContent = pre + Math.round(obj.n) + suf; },
                    scrollTrigger: window.ScrollTrigger ? { trigger: el, start: 'top 92%', once: true } : undefined
                });
            });

            // ScrollTrigger reveals
            if (window.ScrollTrigger) {
                gsap.utils.toArray('[data-reveal]').forEach(function (el) {
                    gsap.from(el, {
                        y: 34,
                        autoAlpha: 0,
                        duration: 0.78,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity,visibility',
                        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
                    });
                });

                document.querySelectorAll('[data-stagger]').forEach(function (grp) {
                    gsap.from(grp.children, {
                        y: 36,
                        autoAlpha: 0,
                        duration: 0.75,
                        stagger: 0.08,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity,visibility',
                        scrollTrigger: { trigger: grp, start: 'top 86%', once: true }
                    });
                });

                document.querySelectorAll('.skill-bar-fill').forEach(function (bar) {
                    gsap.from(bar, {
                        scaleX: 0,
                        duration: 1.05,
                        ease: 'expo.out',
                        scrollTrigger: { trigger: bar, start: 'top 90%', once: true }
                    });
                });

                if (document.getElementById('journeyFill')) {
                    gsap.to('#journeyFill', {
                        scaleY: 1,
                        ease: 'none',
                        scrollTrigger: { trigger: '.journey-list', start: 'top 76%', end: 'bottom 70%', scrub: 0.5 }
                    });
                }
            }

            // Desktop Only: 3D Tilt + Magnetic + Contextual Cursor
            if (c.desktop) {
                document.querySelectorAll('.tilt-card').forEach(function (card) {
                    var rx = gsap.quickTo(card, 'rotationX', { duration: 0.42, ease: 'power3.out' });
                    var ry = gsap.quickTo(card, 'rotationY', { duration: 0.42, ease: 'power3.out' });
                    var sheen = card.querySelector('.card-sheen');
                    gsap.set(card, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
                    card.addEventListener('pointermove', function (e) {
                        var r = card.getBoundingClientRect();
                        var px = (e.clientX - r.left) / r.width;
                        var py = (e.clientY - r.top) / r.height;
                        ry((px - 0.5) * 9);
                        rx((0.5 - py) * 8);
                        if (sheen) {
                            sheen.style.setProperty('--mx', (px * 100) + '%');
                            sheen.style.setProperty('--my', (py * 100) + '%');
                        }
                    });
                    card.addEventListener('pointerleave', function () { rx(0); ry(0); });
                });

                document.querySelectorAll('.mag').forEach(function (btn) {
                    var bx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
                    var by = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
                    btn.addEventListener('pointermove', function (e) {
                        var r = btn.getBoundingClientRect();
                        bx((e.clientX - (r.left + r.width / 2)) * 0.2);
                        by((e.clientY - (r.top + r.height / 2)) * 0.22);
                    });
                    btn.addEventListener('pointerleave', function () { bx(0); by(0); });
                });

                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    var cur = document.getElementById('studioCursor');
                    var lbl = document.getElementById('cursorText');
                    if (cur) {
                        document.body.classList.add('use-cursor');
                        var cx = gsap.quickTo(cur, 'left', { duration: 0.14, ease: 'power3.out' });
                        var cy = gsap.quickTo(cur, 'top', { duration: 0.14, ease: 'power3.out' });
                        window.addEventListener('pointermove', function (e) {
                            document.body.classList.add('cursor-on');
                            cx(e.clientX);
                            cy(e.clientY);
                        });
                        document.querySelectorAll('[data-cursor]').forEach(function (el) {
                            el.addEventListener('mouseenter', function () {
                                if (lbl) lbl.textContent = el.getAttribute('data-cursor');
                                document.body.classList.add('cursor-badge');
                            });
                            el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-badge'); });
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
