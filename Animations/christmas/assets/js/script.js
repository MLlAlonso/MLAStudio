
// ==========================================
// MLA STUDIO — THE MAGIC OF CHRISTMAS
// ADVANCED PARTICLE EXPERIENCE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    const canvas = document.getElementById('experienceCanvas');
    const ctx = canvas.getContext('2d');

    const body = document.body;

    const startButton = document.getElementById('startButton');

    const formationContent = document.getElementById('formationContent');
    const messageSection = document.getElementById('message');
    const message = document.querySelector('.message__inner');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


    // ======================================
    // GLOBAL STATE
    // ======================================

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;

    let started = false;
    let startTime = 0;
    let treeProgress = 0;

    let snowflakes = [];
    let treeParticles = [];
    let ornaments = [];
    let lights = [];
    let ambientParticles = [];

    let animationFrame = null;

    const TREE_DURATION = reducedMotion ? 0 : 7500;


    // ======================================
    // HELPERS
    // ======================================

    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };

    function clamp(value, min = 0, max = 1) {
        return Math.max(min, Math.min(max, value));
    }

    function easeOutCubic(value) {
        return 1 - Math.pow(1 - value, 3);
    }


    // ======================================
    // CANVAS RESIZE
    // ======================================

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createSnow();
        createTree();
        createAmbientParticles();

    }


    // ======================================
    // SNOW SYSTEM
    // ======================================

    function createSnow() {

        const amount = Math.min(
            Math.floor(width * height / 5500),
            230
        );

        snowflakes = [];

        for (let i = 0; i < amount; i++) {

            snowflakes.push({

                x: random(0, width),
                y: random(0, height),

                radius: random(.5, 2.5),

                speed: random(.35, 1.5),

                wind: random(-.35, .35),

                opacity: random(.15, .7),

                phase: random(0, Math.PI * 2),

                depth: random(.4, 1.4)

            });

        }

    }


    function drawSnow(time) {

        snowflakes.forEach(snow => {

            const sway = Math.sin(
                time * .0007 + snow.phase
            ) * .35;

            snow.x += (snow.wind + sway) * snow.depth;
            snow.y += snow.speed * snow.depth;

            if (snow.y > height + 5) {

                snow.y = -5;
                snow.x = random(0, width);

            }

            if (snow.x > width) snow.x = 0;
            if (snow.x < 0) snow.x = width;

            ctx.beginPath();

            ctx.arc(
                snow.x,
                snow.y,
                snow.radius * snow.depth,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(255,255,255,${snow.opacity})`;

            ctx.fill();

        });

    }


    // ======================================
    // AMBIENT GOLD PARTICLES
    // ======================================

    function createAmbientParticles() {

        ambientParticles = [];

        for (let i = 0; i < 40; i++) {

            ambientParticles.push({

                x: random(0, width),
                y: random(0, height),

                size: random(.8, 2.5),

                speed: random(.15, .5),

                phase: random(0, Math.PI * 2),

                opacity: random(.2, .65)

            });

        }

    }


    function drawAmbientParticles(time) {

        ambientParticles.forEach(particle => {

            const movement = Math.sin(
                time * .0005 + particle.phase
            );

            const x = particle.x + movement * 12;

            const y = particle.y +
                Math.sin(time * .0003 + particle.phase) * 15;

            const alpha = particle.opacity *
                (.6 + Math.sin(time * .002 + particle.phase) * .4);

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(217,189,124,${alpha})`;

            ctx.shadowColor = '#d9bd7c';
            ctx.shadowBlur = 12;

            ctx.fill();

            ctx.shadowBlur = 0;

        });

    }


    // ======================================
    // SHOOTING STARS
    // ======================================

    let shootingStar = null;
    let nextShootingStar = 0;

    function drawShootingStars(time) {

        if (!shootingStar && time > nextShootingStar) {

            shootingStar = {

                x: random(width * .1, width * .9),
                y: random(0, height * .3),

                length: random(70, 130),

                speed: random(7, 12),

                opacity: 1

            };

            nextShootingStar = time + random(7000, 14000);

        }

        if (!shootingStar) return;

        const star = shootingStar;

        star.x += star.speed;
        star.y += star.speed * .45;

        star.opacity -= .009;

        const gradient = ctx.createLinearGradient(
            star.x,
            star.y,
            star.x - star.length,
            star.y - star.length * .45
        );

        gradient.addColorStop(0, `rgba(244,223,170,${star.opacity})`);
        gradient.addColorStop(1, 'rgba(244,223,170,0)');

        ctx.beginPath();

        ctx.moveTo(star.x, star.y);

        ctx.lineTo(
            star.x - star.length,
            star.y - star.length * .45
        );

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;

        ctx.shadowColor = '#f4dfaa';
        ctx.shadowBlur = 10;

        ctx.stroke();

        ctx.shadowBlur = 0;

        if (star.opacity <= 0) {
            shootingStar = null;
        }

    }


    // ======================================
    // TREE GEOMETRY
    // ======================================

    function createTree() {

        treeParticles = [];
        ornaments = [];
        lights = [];

        const particleAmount = width < 600 ? 430 : 850;

        // TREE BODY

        for (let i = 0; i < particleAmount; i++) {

            const vertical = Math.random();

            const angle = random(0, Math.PI * 2);

            const radial = Math.sqrt(Math.random());

            // Narrow at the top, wide at the bottom.

            const treeRadius = vertical * 150;

            const x = Math.cos(angle) * treeRadius * radial;
            const z = Math.sin(angle) * treeRadius * radial;

            const y = -195 + vertical * 365;

            treeParticles.push({

                x,
                y,
                z,

                startX: random(-width * .5, width * .5),

                startY: random(height * .6, height * 1.5),

                startZ: random(-400, 400),

                size: random(.7, 2.1),

                color: Math.random() > .86
                    ? '#d9bd7c'
                    : Math.random() > .5
                        ? '#1c8f6a'
                        : '#42bd91',

                delay: random(0, .4)

            });

        }


        // GOLDEN ORNAMENTS

        const ornamentCount = 34;

        for (let i = 0; i < ornamentCount; i++) {

            const vertical = random(.12, .98);

            const angle = random(0, Math.PI * 2);

            const radius = vertical * 150 * 1.02;

            ornaments.push({

                x: Math.cos(angle) * radius,

                y: -195 + vertical * 365,

                z: Math.sin(angle) * radius,

                size: random(3.5, 6.5),

                delay: random(.35, .8),

                color: i % 3 === 0
                    ? '#f4dfaa'
                    : '#d9bd7c'

            });

        }


        // SPIRAL CHRISTMAS LIGHTS

        for (let i = 0; i < 100; i++) {

            const vertical = .06 + (i / 100) * .92;

            const angle = vertical * Math.PI * 10;

            const radius = vertical * 150 * 1.04;

            lights.push({

                x: Math.cos(angle) * radius,

                y: -195 + vertical * 365,

                z: Math.sin(angle) * radius,

                size: random(1.5, 2.8),

                delay: random(.5, .95),

                phase: random(0, Math.PI * 2)

            });

        }

    }


    // ======================================
    // TREE POSITION
    // ======================================

    function getTreePosition() {

        const desktop = width > 900;

        return {

            x: desktop ? width * .76 : width * .5,

            y: height * .50,

            scale: desktop
                ? Math.min(.88, height / 850)
                : width < 600
                    ? .57
                    : .72

        };

    }


    // ======================================
    // 3D PROJECTION
    // ======================================

    function project(x, y, z, rotation, center, scale) {

        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);

        const rotatedX = x * cos + z * sin;
        const rotatedZ = z * cos - x * sin;

        const perspective = 1 + rotatedZ / 1000;

        const depthScale = Math.max(.55, perspective);

        return {

            x: center.x + rotatedX * scale * depthScale,

            y: center.y + y * scale * depthScale,

            depth: rotatedZ

        };

    }


    // ======================================
    // TREE GLOW
    // ======================================

    function drawTreeGlow(center, time) {

        const pulse = 1 + Math.sin(time * .001) * .05;

        const radius = 260 * pulse;

        const glow = ctx.createRadialGradient(
            center.x,
            center.y,
            5,
            center.x,
            center.y,
            radius
        );

        glow.addColorStop(0, 'rgba(28,143,106,.17)');
        glow.addColorStop(.45, 'rgba(28,143,106,.07)');
        glow.addColorStop(1, 'rgba(28,143,106,0)');

        ctx.beginPath();

        ctx.arc(
            center.x,
            center.y,
            radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = glow;
        ctx.fill();

    }


    // ======================================
    // TREE PARTICLES
    // ======================================

    function drawTreeParticles(time, rotation, center, scale) {

        const sortedParticles = treeParticles.map(particle => {

            const localProgress = clamp(
                (treeProgress - particle.delay) /
                (1 - particle.delay)
            );

            const progress = easeOutCubic(localProgress);

            const x = particle.startX +
                (particle.x - particle.startX) * progress;

            const y = particle.startY +
                (particle.y - particle.startY) * progress;

            const z = particle.startZ +
                (particle.z - particle.startZ) * progress;

            const point = project(
                x,
                y,
                z,
                rotation,
                center,
                scale
            );

            return {

                ...point,

                particle,

                progress

            };

        }).sort((a, b) => a.depth - b.depth);


        sortedParticles.forEach(item => {

            const depthOpacity = clamp(
                1 + item.depth / 500,
                .35,
                1
            );

            ctx.globalAlpha = item.progress * depthOpacity;

            ctx.beginPath();

            ctx.arc(
                item.x,
                item.y,
                item.particle.size * scale,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = item.particle.color;

            ctx.fill();

        });

        ctx.globalAlpha = 1;

    }


    // ======================================
    // ORNAMENTS
    // ======================================

    function drawOrnaments(time, rotation, center, scale) {

        ornaments.forEach(ornament => {

            const progress = easeOutCubic(
                clamp(
                    (treeProgress - ornament.delay) /
                    (1 - ornament.delay)
                )
            );

            if (progress <= 0) return;

            const point = project(
                ornament.x,
                ornament.y,
                ornament.z,
                rotation,
                center,
                scale
            );

            const radius = ornament.size * scale * progress;

            // Outer glow

            ctx.beginPath();

            ctx.arc(
                point.x,
                point.y,
                radius * 3,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = 'rgba(217,189,124,.13)';
            ctx.fill();


            // Metallic gradient

            const gradient = ctx.createRadialGradient(
                point.x - radius * .35,
                point.y - radius * .35,
                .3,
                point.x,
                point.y,
                radius
            );

            gradient.addColorStop(0, '#fff8dc');
            gradient.addColorStop(.35, '#f4dfaa');
            gradient.addColorStop(.75, ornament.color);
            gradient.addColorStop(1, '#71552d');

            ctx.beginPath();

            ctx.arc(
                point.x,
                point.y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = gradient;

            ctx.fill();


            // Small highlight

            ctx.beginPath();

            ctx.arc(
                point.x - radius * .3,
                point.y - radius * .3,
                radius * .2,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = 'rgba(255,255,255,.8)';
            ctx.fill();

        });

    }


    // ======================================
    // SPIRAL LIGHTS
    // ======================================

    function drawLights(time, rotation, center, scale) {

        lights.forEach(light => {

            const progress = easeOutCubic(
                clamp(
                    (treeProgress - light.delay) /
                    (1 - light.delay)
                )
            );

            if (progress <= 0) return;

            const point = project(
                light.x,
                light.y,
                light.z,
                rotation,
                center,
                scale
            );

            const blink = .55 +
                Math.sin(time * .003 + light.phase) * .45;

            const radius = light.size * scale;

            ctx.globalAlpha = progress * blink;

            // Light aura

            ctx.beginPath();

            ctx.arc(
                point.x,
                point.y,
                radius * 4,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = 'rgba(244,223,170,.13)';
            ctx.fill();

            // Light point

            ctx.shadowBlur = 14;
            ctx.shadowColor = '#f4dfaa';

            ctx.beginPath();

            ctx.arc(
                point.x,
                point.y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = '#fff3cf';
            ctx.fill();

            ctx.shadowBlur = 0;

        });

        ctx.globalAlpha = 1;

    }


    // ======================================
    // TREE STAR
    // ======================================

    function drawStar(x, y, progress, time, scale) {

        const rotation = reducedMotion ? 0 : time * .0002;

        const pulse = reducedMotion
            ? 1
            : 1 + Math.sin(time * .003) * .08;

        const radius = 24 * progress * pulse * scale;

        ctx.save();

        ctx.translate(x, y);
        ctx.rotate(rotation);

        // Outer glow

        ctx.shadowColor = '#f4dfaa';
        ctx.shadowBlur = 35;

        ctx.beginPath();

        ctx.arc(
            0,
            0,
            radius * 1.8,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = 'rgba(244,223,170,.10)';
        ctx.fill();


        // Star shape

        ctx.beginPath();

        for (let i = 0; i < 10; i++) {

            const angle = Math.PI * 2 * i / 10 - Math.PI / 2;

            const currentRadius = i % 2 === 0
                ? radius
                : radius * .43;

            const pointX = Math.cos(angle) * currentRadius;
            const pointY = Math.sin(angle) * currentRadius;

            if (i === 0) {
                ctx.moveTo(pointX, pointY);
            } else {
                ctx.lineTo(pointX, pointY);
            }

        }

        ctx.closePath();

        ctx.fillStyle = '#fff1c2';
        ctx.fill();

        ctx.restore();

    }


    // ======================================
    // TREE TRUNK
    // ======================================

    function drawTrunk(center, scale) {

        const progress = clamp(
            (treeProgress - .6) / .4
        );

        if (progress <= 0) return;

        ctx.globalAlpha = progress;

        const trunkWidth = 24 * scale;
        const trunkHeight = 48 * scale;

        const gradient = ctx.createLinearGradient(
            center.x - trunkWidth / 2,
            0,
            center.x + trunkWidth / 2,
            0
        );

        gradient.addColorStop(0, '#382518');
        gradient.addColorStop(.5, '#805b3b');
        gradient.addColorStop(1, '#382518');

        ctx.fillStyle = gradient;

        ctx.fillRect(
            center.x - trunkWidth / 2,
            center.y + 168 * scale,
            trunkWidth,
            trunkHeight
        );

        ctx.globalAlpha = 1;

    }


    // ======================================
    // TREE ANIMATION
    // ======================================

    function drawTree(time) {

        const elapsed = time - startTime;

        const rawProgress = TREE_DURATION === 0
            ? 1
            : clamp(elapsed / TREE_DURATION);

        treeProgress = easeOutCubic(rawProgress);

        const center = getTreePosition();

        // Faster rotation while forming,
        // slower continuous rotation afterwards.

        const rotationSpeed = treeProgress < 1
            ? .00045
            : .00010;

        const rotation = reducedMotion
            ? 0
            : elapsed * rotationSpeed;

        drawTreeGlow(center, time);

        drawTreeParticles(time, rotation, center, center.scale);

        drawOrnaments(time, rotation, center, center.scale);

        drawLights(time, rotation, center, center.scale);

        drawTrunk(center, center.scale);


        // Star appears at the end.

        if (treeProgress > .92) {

            const starProgress = clamp(
                (treeProgress - .92) / .08
            );

            drawStar(
                center.x,
                center.y - 205 * center.scale,
                starProgress,
                time,
                center.scale
            );

        }


        // Formation completed.

        if (
            rawProgress >= 1 &&
            !body.classList.contains('tree-complete')
        ) {

            body.classList.add('tree-complete');

            formationContent.classList.add('is-visible');

        }

    }


    // ======================================
    // MAIN RENDER LOOP
    // ======================================

    function animate(time) {

        ctx.clearRect(0, 0, width, height);

        if (started) {

            // Continuous background effects.

            drawSnow(time);

            drawAmbientParticles(time);

            drawShootingStars(time);

            // The tree remains visible after formation.

            drawTree(time);

        }

        animationFrame = requestAnimationFrame(animate);

    }


    // ======================================
    // START EXPERIENCE
    // ======================================

    function startExperience() {

        if (started) return;

        started = true;

        startTime = performance.now();

        body.classList.add('is-started');

    }


    // ======================================
    // BUTTON INTERACTION
    // ======================================

    startButton.addEventListener('click', () => {

        startExperience();

        setTimeout(() => {

            document.getElementById('formation').scrollIntoView({

                behavior: reducedMotion ? 'auto' : 'smooth',

                block: 'start'

            });

        }, reducedMotion ? 0 : 350);

    });


    // ======================================
    // SCROLL INTERACTION
    // ======================================

    window.addEventListener('scroll', () => {

        if (!started && window.scrollY > 30) {

            startExperience();

        }

    }, { passive: true });


    // ======================================
    // TOUCH / WHEEL INTERACTION
    // ======================================

    window.addEventListener('wheel', () => {

        if (!started) {

            startExperience();

        }

    }, { passive: true });


    // ======================================
    // MESSAGE REVEAL
    // ======================================

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    message.classList.add('is-visible');

                }

            });

        }, {

            threshold: .15

        });

        observer.observe(messageSection);

    } else {

        message.classList.add('is-visible');

    }


    // ======================================
    // INITIALIZATION
    // ======================================

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas);

    animationFrame = requestAnimationFrame(animate);


    // ======================================
    // VISIBILITY MANAGEMENT
    // ======================================

    document.addEventListener('visibilitychange', () => {

        if (document.hidden) {

            cancelAnimationFrame(animationFrame);

        } else {

            animationFrame = requestAnimationFrame(animate);

        }

    });


    // ======================================
    // CLEANUP
    // ======================================

    window.addEventListener('pagehide', () => {

        cancelAnimationFrame(animationFrame);

    });

});
