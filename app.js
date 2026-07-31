/* ==========================================================================
   THE BUILDER — Scrollytelling Engine (User Cybertruck & Parallax)
   GSAP 3 + ScrollTrigger + Lenis Smooth Scroll Integration
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------------------------------------
    // 0. Client-Side Background Removal & Image Flipping Engine
    // ----------------------------------------------------------------------
    const cutoutTargets = document.querySelectorAll(".cutout-target");
    
    cutoutTargets.forEach(img => {
        if (img.complete) {
            processCutout(img);
        } else {
            img.addEventListener("load", () => processCutout(img));
        }
    });

    function processCutout(imgElement) {
        if (imgElement.dataset.processed) return;
        imgElement.dataset.processed = "true";

        try {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const w = canvas.width = imgElement.naturalWidth || imgElement.width;
            const h = canvas.height = imgElement.naturalHeight || imgElement.height;

            if (w === 0 || h === 0) return;

            const isFlipped = imgElement.dataset.flipHorizontal === "true";
            const cutoutType = imgElement.dataset.cutoutType || "dark";

            // Draw image (flip horizontally if requested so car faces RIGHT ->)
            if (isFlipped) {
                ctx.translate(w, 0);
                ctx.scale(-1, 1);
            }
            ctx.drawImage(imgElement, 0, 0, w, h);

            const imgData = ctx.getImageData(0, 0, w, h);
            const data = imgData.data;

            if (cutoutType === "checkerboard") {
                // Remove white, grey checkerboard pattern squares and cyan right bar
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];

                    // Cyan bar on edge: high G & B, low R
                    const isCyanBar = (b > 180 && g > 180 && r < 100);

                    // White and light grey grid squares
                    const isWhiteSquare = (r > 210 && g > 210 && b > 210);
                    const isGreySquare = (Math.abs(r - g) < 12 && Math.abs(g - b) < 12 && r > 140 && r < 210);

                    if (isCyanBar || isWhiteSquare || isGreySquare) {
                        data[i + 3] = 0; // 100% Transparent
                    }
                }
            } else {
                // Dark background threshold cutout
                const threshold = parseInt(imgElement.dataset.bgThreshold || "40", 10);
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

                    if (brightness < threshold) {
                        data[i + 3] = 0; // 100% Transparent alpha
                    } else if (brightness < threshold + 25) {
                        const factor = (brightness - threshold) / 25;
                        data[i + 3] = Math.floor(data[i + 3] * factor);
                    }
                }
            }

            ctx.putImageData(imgData, 0, 0);
            imgElement.src = canvas.toDataURL("image/png");
        } catch (e) {
            console.log("Cutout processing fallback:", e);
        }
    }

    // ----------------------------------------------------------------------
    // 1. Lenis Smooth Scroll Setup
    // ----------------------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Handle Navbar Scroll Progress & Links
    const progressBar = document.getElementById("scroll-progress");
    let isSoundMuted = true;
    const launchAudio = document.getElementById("launch-audio");

    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
    });

    // Sound toggle handler
    const soundBtn = document.getElementById("sound-toggle");
    if (soundBtn && launchAudio) {
        soundBtn.addEventListener("click", () => {
            isSoundMuted = !isSoundMuted;
            if (isSoundMuted) {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                launchAudio.pause();
            } else {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                soundBtn.style.color = "var(--primary-cyan)";
            }
        });
    }

    // Scroll to Top
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            lenis.scrollTo(0);
        });
    }

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                lenis.scrollTo(targetEl);
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. Hero Section Animations & Typewriter Effect
    // ----------------------------------------------------------------------
    const heroTextElement = document.getElementById("typed-text");
    const phrases = ["THE BUILDER", "ELON MUSK TRIBUTE", "INNOVATING THE FUTURE"];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!heroTextElement) return;
        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            heroTextElement.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            heroTextElement.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === currentPhrase.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // Hero Canvas Starfield
    initHeroStarfield();

    // ----------------------------------------------------------------------
    // 3. Scene 1 — Tesla (Car Chase with Flipped User Cybertruck)
    // ----------------------------------------------------------------------
    const teslaTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#tesla-scene",
            start: "top top",
            end: "+=150%",
            scrub: 1,
            pin: true
        }
    });

    // Background road moves, foreground flipped cutout vehicle travels across facing RIGHT (->)
    teslaTl
        .to(".road-lines", { backgroundPositionX: "-2200px", ease: "none" }, 0)
        .to(".tesla-car", { xPercent: 140, duration: 1, ease: "power1.inOut" }, 0)
        .to(".speed-lines", { opacity: 1, scaleX: 1.5 }, 0.6)
        .to(".tesla-car", { filter: "blur(10px)", opacity: 0, scale: 0.9 }, 0.85);

    // Stagger Tesla Milestones HUD Callouts along timeline
    teslaTl
        .to(".t-m1", { opacity: 1, y: 0, duration: 0.15 }, 0.1)
        .to(".t-m2", { opacity: 1, y: 0, duration: 0.15 }, 0.3)
        .to(".t-m3", { opacity: 1, y: 0, duration: 0.15 }, 0.5)
        .to(".t-m4", { opacity: 1, y: 0, duration: 0.15 }, 0.7)
        .to(".t-m5", { opacity: 1, y: 0, duration: 0.15 }, 0.85);

    // ----------------------------------------------------------------------
    // 4. Scene 2 — SpaceX (Rocket Launch with Parallax Transparent Starship Cutout)
    // ----------------------------------------------------------------------
    initSmokeCanvas();

    const spaceXTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#spacex-scene",
            start: "top top",
            end: "+=150%",
            scrub: 1,
            pin: true,
            onUpdate: (self) => {
                // Update Telemetry Gauge
                const altitude = (self.progress * 400).toFixed(1);
                const altVal = document.getElementById("altitude-val");
                const altFill = document.getElementById("altitude-fill");
                if (altVal) altVal.innerText = `${altitude.padStart(5, '0')} KM`;
                if (altFill) altFill.style.width = `${self.progress * 100}%`;

                // Play ignition audio once rocket moves
                if (!isSoundMuted && self.progress > 0.05 && launchAudio.paused) {
                    launchAudio.play().catch(() => {});
                }
            }
        }
    });

    // Screen Shake Effect on Ignition Beat & Vertical Rocket Ascent
    spaceXTl
        .to(".flame", { opacity: 1, scale: 1.2, duration: 0.3 }, 0)
        .to("#smoke-canvas", { opacity: 1 }, 0.1)
        .to(".spacex-stage", { x: "+=3px", y: "-=3px", repeat: 5, yoyo: true, duration: 0.05 }, 0.15)
        .to(".rocket", { y: "-130vh", duration: 1, ease: "power2.in" }, 0.2);

    // SpaceX Milestone Callouts on Ascent
    spaceXTl
        .to(".s-m1", { opacity: 1, x: 0, duration: 0.2 }, 0.2)
        .to(".s-m2", { opacity: 1, x: 0, duration: 0.2 }, 0.45)
        .to(".s-m3", { opacity: 1, x: 0, duration: 0.2 }, 0.7)
        .to(".s-m4", { opacity: 1, x: 0, duration: 0.2 }, 0.9);

    // ----------------------------------------------------------------------
    // 5. Scene 3 — PayPal / X.com Pinned Timeline
    // ----------------------------------------------------------------------
    let confettiFired = false;

    const paypalTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#paypal-scene",
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
            onUpdate: (self) => {
                if (self.progress > 0.88 && !confettiFired) {
                    confettiFired = true;
                    if (typeof confetti === 'function') {
                        confetti({
                            particleCount: 60,
                            spread: 70,
                            origin: { y: 0.5 },
                            colors: ['#00e5ff', '#0070ba', '#10b981']
                        });
                    }
                } else if (self.progress < 0.8) {
                    confettiFired = false;
                }
            }
        }
    });

    paypalTl
        .to(".payment-card", { x: 0, opacity: 1, duration: 0.4 }, 0)
        .to(".m-paypal-1", { opacity: 1, y: 0, duration: 0.2 }, 0.1)
        .to(".progress-bar-fill", { scaleX: 1, duration: 0.5 }, 0.3)
        .to(".m-paypal-2", { opacity: 1, y: 0, duration: 0.2 }, 0.45)
        .to(".checkmark-path", { strokeDashoffset: 0, duration: 0.3 }, 0.8)
        .to(".success-checkmark-wrapper", { opacity: 1, pointerEvents: "auto", duration: 0.2 }, 0.85)
        .to(".m-paypal-3", { opacity: 1, y: 0, duration: 0.2 }, 0.85);

    // ----------------------------------------------------------------------
    // 6. Scene 4 — Closing Section & Constellations
    // ----------------------------------------------------------------------
    initClosingConstellations();

    gsap.from(".founder-spotlight-card", {
        scrollTrigger: {
            trigger: ".closing-section",
            start: "top 70%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 40,
        duration: 1
    });

    gsap.from(".eco-card", {
        scrollTrigger: {
            trigger: ".ecosystem-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.8
    });

    // ----------------------------------------------------------------------
    // Helper Canvas Renderers
    // ----------------------------------------------------------------------

    function initHeroStarfield() {
        const canvas = document.getElementById("hero-starfield");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const stars = Array.from({ length: 140 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        }));

        function drawStars() {
            ctx.clearRect(0, 0, width, height);
            stars.forEach(star => {
                star.alpha += star.speed;
                if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 229, 255, ${Math.abs(star.alpha)})`;
                ctx.fill();
            });
            requestAnimationFrame(drawStars);
        }
        drawStars();

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }

    function initSmokeCanvas() {
        const canvas = document.getElementById("smoke-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles = Array.from({ length: 45 }, () => ({
            x: width / 2 + (Math.random() * 80 - 40),
            y: height - 40,
            r: Math.random() * 30 + 15,
            vx: Math.random() * 2 - 1,
            vy: -(Math.random() * 2.5 + 1),
            opacity: Math.random() * 0.7 + 0.3
        }));

        function drawSmoke() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.r += 0.45;
                p.opacity -= 0.006;

                if (p.opacity <= 0) {
                    p.x = width / 2 + (Math.random() * 80 - 40);
                    p.y = height - 40;
                    p.r = Math.random() * 20 + 10;
                    p.vy = -(Math.random() * 2.5 + 1);
                    p.opacity = Math.random() * 0.6 + 0.3;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(226, 232, 240, ${p.opacity})`;
                ctx.fill();
            });
            requestAnimationFrame(drawSmoke);
        }
        drawSmoke();

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }

    function initClosingConstellations() {
        const canvas = document.getElementById("closing-constellations");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const points = Array.from({ length: 45 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        }));

        function drawConstellations() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < points.length; i++) {
                const pt = points[i];
                pt.x += pt.vx;
                pt.y += pt.vy;

                if (pt.x < 0 || pt.x > width) pt.vx = -pt.vx;
                if (pt.y < 0 || pt.y > height) pt.vy = -pt.vy;

                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(0, 229, 255, 0.7)";
                ctx.fill();

                for (let j = i + 1; j < points.length; j++) {
                    const pt2 = points[j];
                    const dist = Math.hypot(pt.x - pt2.x, pt2.y - pt.y);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(pt.x, pt.y);
                        ctx.lineTo(pt2.x, pt2.y);
                        ctx.strokeStyle = `rgba(0, 229, 255, ${0.2 * (1 - dist / 140)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawConstellations);
        }
        drawConstellations();

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }
});
