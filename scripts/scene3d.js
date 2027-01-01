/* =====================================================================
   THREE.JS PBR 3D STUDIO ENGINE
   Supports:
   1. Ambient studio floating porcelain & cobalt geometry (#studio-webgl)
   2. Interactive Lab Playground canvas (#lab-webgl) with live presets
   ===================================================================== */

(function () {
    'use strict';

    function safeRun(fn) {
        try { return fn(); } catch (e) { return null; }
    }

    // 1. Subtle Ambient Studio 3D Background (runs on Home / Work / About / Contact)
    window.initStudioBackground3D = function () {
        return safeRun(function () {
            var canvas = document.getElementById('studio-webgl');
            if (!canvas || !window.THREE) return null;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

            var isDesk = window.innerWidth >= 900;
            var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isDesk ? 2 : 1.5));
            renderer.setSize(window.innerWidth, window.innerHeight);

            var scene = new THREE.Scene();
            var camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
            camera.position.set(0, 0, isDesk ? 11 : 13);

            // Soft daylight studio lighting
            var hemi = new THREE.HemisphereLight(0xffffff, 0xe5ddd0, 1.35);
            scene.add(hemi);
            var key = new THREE.DirectionalLight(0xffffff, 1.55);
            key.position.set(7, 8, 9);
            scene.add(key);
            var fill = new THREE.DirectionalLight(0x1f45ff, 0.65);
            fill.position.set(-7, -4, 4);
            scene.add(fill);

            var matPorcelain = new THREE.MeshPhysicalMaterial({
                color: 0xffffff,
                roughness: 0.24,
                metalness: 0.05,
                clearcoat: 0.85,
                clearcoatRoughness: 0.15
            });
            var matCobalt = new THREE.MeshPhysicalMaterial({
                color: 0x1f45ff,
                roughness: 0.22,
                metalness: 0.18,
                clearcoat: 0.9,
                clearcoatRoughness: 0.12
            });
            var matVermilion = new THREE.MeshPhysicalMaterial({
                color: 0xe5482e,
                roughness: 0.28,
                metalness: 0.1,
                clearcoat: 0.7
            });
            var matGlass = new THREE.MeshPhysicalMaterial({
                color: 0xdce4ff,
                roughness: 0.1,
                metalness: 0.05,
                clearcoat: 1.0,
                clearcoatRoughness: 0.08,
                transparent: true,
                opacity: 0.48
            });

            var group = new THREE.Group();
            scene.add(group);

            // Minimalist floating studio accents framed neatly around the outer viewport margins (desktop only for clean mobile reading)
            if (!isDesk) {
                canvas.style.display = 'none';
                return null;
            }
            var objects = [
                { geo: new THREE.TorusKnotGeometry(0.42, 0.13, 72, 16), mat: matPorcelain, pos: [-8.5, 3.8, -3.2], speed: 0.22 },
                { geo: new THREE.IcosahedronGeometry(0.54, 0), mat: matCobalt, pos: [8.2, -3.0, -3.4], speed: -0.2 },
                { geo: new THREE.SphereGeometry(0.34, 28, 28), mat: matGlass, pos: [-8.0, -3.1, -2.4], speed: 0.18 },
                { geo: new THREE.OctahedronGeometry(0.3, 0), mat: matVermilion, pos: [7.6, 3.4, -2.8], speed: 0.3 },
                { geo: new THREE.TorusGeometry(0.42, 0.1, 16, 44), mat: matPorcelain, pos: [1.6, -4.5, -4.2], speed: -0.18 }
            ];

            var meshes = objects.map(function (o, idx) {
                var m = new THREE.Mesh(o.geo, o.mat);
                m.position.set(o.pos[0], o.pos[1], o.pos[2]);
                m.userData = { baseY: o.pos[1], speed: o.speed, phase: idx * 1.4 };
                if (!isDesk) m.scale.setScalar(0.68);
                group.add(m);
                return m;
            });

            var ptr = { x: 0, y: 0, sx: 0, sy: 0 };
            window.addEventListener('pointermove', function (e) {
                ptr.x = (e.clientX / window.innerWidth - 0.5) * 2;
                ptr.y = (e.clientY / window.innerHeight - 0.5) * 2;
            }, { passive: true });

            var clock = new THREE.Clock();
            function tick() {
                if (!document.hidden) {
                    var t = clock.getElapsedTime();
                    ptr.sx += (ptr.x - ptr.sx) * 0.04;
                    ptr.sy += (ptr.y - ptr.sy) * 0.04;

                    group.rotation.y = ptr.sx * 0.16;
                    group.rotation.x = ptr.sy * 0.09;

                    meshes.forEach(function (m) {
                        var u = m.userData;
                        m.rotation.x = t * u.speed;
                        m.rotation.y = t * u.speed * 1.2;
                        m.position.y = u.baseY + Math.sin(t * 0.9 + u.phase) * 0.28;
                    });

                    renderer.render(scene, camera);
                }
                requestAnimationFrame(tick);
            }
            tick();

            // Tie vertical drift gently to scroll
            if (window.gsap && window.ScrollTrigger) {
                gsap.to(group.position, {
                    y: 1.6,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: 'body',
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 1.2
                    }
                });
            }

            window.addEventListener('resize', function () {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });

            return { scene: scene, camera: camera, group: group };
        });
    };

    // 2. Interactive 3D Lab Playground (playground.html)
    window.initPlaygroundLab3D = function () {
        return safeRun(function () {
            var canvas = document.getElementById('lab-webgl');
            if (!canvas || !window.THREE) return null;

            var wrap = canvas.parentElement;
            var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(wrap.clientWidth, wrap.clientHeight);

            var scene = new THREE.Scene();
            var camera = new THREE.PerspectiveCamera(42, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
            camera.position.set(0, 0.6, 6.2);

            var hemi = new THREE.HemisphereLight(0xffffff, 0xe8e1d5, 1.25);
            scene.add(hemi);
            var key = new THREE.DirectionalLight(0xffffff, 2.0);
            key.position.set(5, 6, 7);
            scene.add(key);
            var rim = new THREE.DirectionalLight(0x1f45ff, 1.3);
            rim.position.set(-5, -2, 3);
            scene.add(rim);

            var mainMat = new THREE.MeshPhysicalMaterial({
                color: 0x1f45ff,
                roughness: 0.2,
                metalness: 0.15,
                clearcoat: 0.92,
                clearcoatRoughness: 0.12
            });
            var secMat = new THREE.MeshPhysicalMaterial({
                color: 0xffffff,
                roughness: 0.25,
                metalness: 0.08,
                clearcoat: 0.85
            });
            var dotMat = new THREE.MeshPhysicalMaterial({
                color: 0xe5482e,
                roughness: 0.25,
                clearcoat: 0.8
            });

            var holder = new THREE.Group();
            scene.add(holder);

            var presets = {
                gyro: function () {
                    var g = new THREE.Group();
                    var r1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.08, 24, 90), mainMat);
                    var r2 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.07, 24, 90), secMat);
                    r2.rotation.x = Math.PI * 0.45;
                    var core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 0), dotMat);
                    g.add(r1, r2, core);
                    return g;
                },
                knot: function () {
                    var g = new THREE.Group();
                    var k = new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.36, 128, 24), mainMat);
                    var orbit = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.03, 12, 80), secMat);
                    orbit.rotation.x = Math.PI * 0.35;
                    g.add(k, orbit);
                    return g;
                },
                neural: function () {
                    var g = new THREE.Group();
                    var ic = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 2), new THREE.MeshBasicMaterial({ color: 0x111216, wireframe: true, transparent: true, opacity: 0.22 }));
                    g.add(ic);
                    var nodeGeo = new THREE.SphereGeometry(0.14, 18, 18);
                    for (var i = 0; i < 18; i++) {
                        var phi = Math.acos(-1 + (2 * i) / 18);
                        var theta = Math.sqrt(18 * Math.PI) * phi;
                        var n = new THREE.Mesh(nodeGeo, i % 3 === 0 ? dotMat : mainMat);
                        n.position.set(1.45 * Math.cos(theta) * Math.sin(phi), 1.45 * Math.sin(theta) * Math.sin(phi), 1.45 * Math.cos(phi));
                        g.add(n);
                    }
                    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 32), secMat));
                    return g;
                },
                voxels: function () {
                    var g = new THREE.Group();
                    var geo = new THREE.BoxGeometry(0.56, 0.56, 0.56);
                    var idx = 0;
                    for (var x = -1; x <= 1; x++) {
                        for (var y = -1; y <= 1; y++) {
                            for (var z = -1; z <= 1; z++) {
                                if ((x + y + z) % 2 !== 0) continue;
                                var mat = idx % 4 === 0 ? mainMat : (idx % 5 === 0 ? dotMat : secMat);
                                var b = new THREE.Mesh(geo, mat);
                                b.position.set(x * 0.78, y * 0.78, z * 0.78);
                                g.add(b);
                                idx++;
                            }
                        }
                    }
                    return g;
                }
            };

            var activeGroup = presets.gyro();
            holder.add(activeGroup);

            var state = { speed: 1, dragging: false, lx: 0, ly: 0, rx: 0.25, ry: 0.4 };

            canvas.parentElement.addEventListener('pointerdown', function (e) {
                state.dragging = true;
                state.lx = e.clientX;
                state.ly = e.clientY;
            });
            window.addEventListener('pointerup', function () { state.dragging = false; });
            window.addEventListener('pointermove', function (e) {
                if (!state.dragging) return;
                state.ry += (e.clientX - state.lx) * 0.01;
                state.rx += (e.clientY - state.ly) * 0.01;
                state.lx = e.clientX;
                state.ly = e.clientY;
            });

            var clock = new THREE.Clock();
            function loop() {
                if (!document.hidden) {
                    var dt = clock.getDelta();
                    if (!state.dragging) state.ry += dt * 0.55 * state.speed;
                    holder.rotation.x += (state.rx - holder.rotation.x) * 0.12;
                    holder.rotation.y += (state.ry - holder.rotation.y) * 0.12;
                    renderer.render(scene, camera);
                }
                requestAnimationFrame(loop);
            }
            loop();

            window.addEventListener('resize', function () {
                camera.aspect = wrap.clientWidth / wrap.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(wrap.clientWidth, wrap.clientHeight);
            });

            return {
                setShape: function (name) {
                    if (!presets[name]) return;
                    holder.remove(activeGroup);
                    activeGroup = presets[name]();
                    holder.add(activeGroup);
                    if (window.gsap) {
                        gsap.fromTo(activeGroup.scale, { x: 0.5, y: 0.5, z: 0.5 }, { x: 1, y: 1, z: 1, duration: 0.65, ease: 'back.out(1.7)' });
                    }
                },
                setColor: function (hex) {
                    mainMat.color.set(hex);
                    rim.color.set(hex);
                },
                setSpeed: function (v) { state.speed = v; },
                setWire: function (flag) {
                    mainMat.wireframe = flag;
                    secMat.wireframe = flag;
                }
            };
        });
    };
})();
