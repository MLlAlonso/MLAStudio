document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('experienceCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
        alpha: true
    });

    if (!ctx) return;
    const body = document.body;
    const startButton = document.getElementById('startButton');
    const backgroundMusic = new Audio('assets/audio/Snowman.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.55;
    backgroundMusic.preload = 'auto';
    let musicRequested = false;

    function playBackgroundMusic() {
        if (musicRequested) return;
        musicRequested = true;
        const playPromise = backgroundMusic.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                musicRequested = false;
                console.warn('No se pudo reproducir la música:', error);
            });
        }
    }

    const formationContent = document.getElementById('formationContent');
    const messageSection = document.getElementById('message');
    const message = document.querySelector('.message__inner');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const TREE_DURATION = reducedMotion ? 0 : 7500;
    const TREE_HEIGHT = 410;
    const TREE_RADIUS = 178;
    const isMobile = () => width <= 700;
    const isSmallMobile = () => width <= 380;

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
    let isPageVisible = !document.hidden;
    let shootingStar = null;
    let nextShootingStar = 0;
    let lastFrameTime = 0;
    const FRAME_INTERVAL = 1000 / 60;

    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };

    function clamp(value, min = 0, max = 1) {
        return Math.max(min, Math.min(max, value));
    }

    function easeOutCubic(value) {
        return 1 - Math.pow(1 - value, 3);
    }

    function easeOutBack(value) {
        const c1 = 1.35;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(value - 1, 3) + c1 * Math.pow(value - 1, 2);
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        const pixelRatioLimit = width <= 700 ? 1.5 : 1.75;
        dpr = Math.min(window.devicePixelRatio || 1, pixelRatioLimit);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createSnow();
        createTree();
        createAmbientParticles();
    }

    function createSnow() {
        const area = width * height;
        const amount = Math.min(Math.floor(area / 6500), width <= 700 ? 95 : 190);
        snowflakes = [];

        for (let i = 0; i < amount; i++) {
            snowflakes.push({
                x: random(0, width),
                y: random(0, height),
                radius: random(.5, 2.3),
                speed: random(.35, 1.4),
                wind: random(-.3, .3),
                opacity: random(.18, .65),
                phase: random(0, Math.PI * 2),
                depth: random(.4, 1.4)
            });
        }
    }

    function drawSnow(time) {
        ctx.fillStyle = '#ffffff';

        snowflakes.forEach(snow => {
            const sway = Math.sin(time * .0007 + snow.phase) * .35;
            snow.x += (snow.wind + sway) * snow.depth;
            snow.y += snow.speed * snow.depth;

            if (snow.y > height + 5) {
                snow.y = -5;
                snow.x = random(0, width);
            }

            if (snow.x > width) snow.x = 0;
            if (snow.x < 0) snow.x = width;
            ctx.globalAlpha = snow.opacity;
            ctx.beginPath();
            ctx.arc(snow.x, snow.y, snow.radius * snow.depth, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }

    function createAmbientParticles() {
        ambientParticles = [];
        const amount = width <= 700 ? 20 : 38;

        for (let i = 0; i < amount; i++) {
            ambientParticles.push({
                x: random(0, width),
                y: random(0, height),
                size: random(.8, 2.2),
                phase: random(0, Math.PI * 2),
                opacity: random(.2, .6)
            });
        }
    }

    function drawAmbientParticles(time) {
        ambientParticles.forEach(particle => {
            const movement = Math.sin(time * .0005 + particle.phase);
            const x = particle.x + movement * 12;
            const y = particle.y + Math.sin(time * .0003 + particle.phase) * 15;
            const alpha = particle.opacity * (.6 + Math.sin(time * .002 + particle.phase) * .4);
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(x, y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = '#d9bd7c';
            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }

    function drawShootingStars(time) {
        if (!shootingStar && time > nextShootingStar) {
            shootingStar = {
                x: random(width * .1, width * .9),
                y: random(0, height * .3),
                length: random(70, 130),
                speed: random(7, 12),
                opacity: 1
            };

            nextShootingStar = time + random(8000, 15000);
        }

        if (!shootingStar) return;
        const star = shootingStar;
        star.x += star.speed;
        star.y += star.speed * .45;
        star.opacity -= .009;

        const gradient = ctx.createLinearGradient(star.x, star.y, star.x - star.length, star.y - star.length * .45);
        gradient.addColorStop(0, `rgba(244,223,170,${Math.max(0, star.opacity)})`);
        gradient.addColorStop(1, 'rgba(244,223,170,0)');
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y - star.length * .45);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (star.opacity <= 0 || star.x > width + 150 || star.y > height + 100) {
            shootingStar = null;
        }
    }

    function createTree() {
        treeParticles = [];
        ornaments = [];
        lights = [];

        const particleAmount = width <= 700 ? 380 : 780;

        for (let i = 0; i < particleAmount; i++) {
            const vertical = Math.random();
            const angle = random(0, Math.PI * 2);
            const radial = Math.sqrt(Math.random());
            const treeRadius = vertical * TREE_RADIUS;
            const x = Math.cos(angle) * treeRadius * radial;
            const z = Math.sin(angle) * treeRadius * radial;
            const y = -TREE_HEIGHT / 2 + vertical * TREE_HEIGHT;

            treeParticles.push({
                x, y, z,
                startX: random(-width * .5, width * .5),
                startY: random(height * .6, height * 1.5),
                startZ: random(-400, 400),
                size: random(.7, 2.1),
                color: Math.random() > .86 ? '#d9bd7c' : Math.random() > .5 ? '#1c8f6a' : '#42bd91',
                delay: random(0, .4)
            });
        }

        const ornamentCount = 38;

        for (let i = 0; i < ornamentCount; i++) {
            const vertical = random(.12, .98);
            const angle = random(0, Math.PI * 2);
            const radius = vertical * TREE_RADIUS * 1.02;

            ornaments.push({
                x: Math.cos(angle) * radius,
                y: -TREE_HEIGHT / 2 + vertical * TREE_HEIGHT,
                z: Math.sin(angle) * radius,
                size: random(3.5, 6.5),
                delay: random(.35, .8),
                color: i % 3 === 0 ? '#f4dfaa' : '#d9bd7c'
            });
        }

        for (let i = 0; i < 110; i++) {
            const vertical = .06 + (i / 110) * .92;
            const angle = vertical * Math.PI * 10;
            const radius = vertical * TREE_RADIUS * 1.04;

            lights.push({
                x: Math.cos(angle) * radius,
                y: -TREE_HEIGHT / 2 + vertical * TREE_HEIGHT,
                z: Math.sin(angle) * radius,
                size: random(1.5, 2.8),
                delay: random(.5, .95),
                phase: random(0, Math.PI * 2)
            });
        }
    }

    function getTreePosition() {
        const desktop = width > 900;
        const tablet = width > 700 && width <= 900;
        let scale;

        if (desktop) {
            scale = Math.min(1.12, height / 690);
        } else if (tablet) {
            scale = Math.min(.88, height / 760);
        } else {
            scale = Math.min(isSmallMobile() ? .59 : .68, height / 760);
        }

        const x = desktop ? width * .76 : width * .5;
        const y = desktop ? height * .47 : height * .45;
        return { x, y, scale };
    }

    function project(x, y, z, rotation, center, scale) {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);
        const rotatedX = x * cos + z * sin;
        const rotatedZ = z * cos - x * sin;
        const perspective = 1 + rotatedZ / 1200;
        const depthScale = Math.max(.55, perspective);

        return {
            x: center.x + rotatedX * scale * depthScale,
            y: center.y + y * scale * depthScale,
            depth: rotatedZ
        };
    }

    function drawTreeGlow(center, time, scale) {
        const pulse = 1 + Math.sin(time * .001) * .05;
        const radius = 310 * scale * pulse;
        const glow = ctx.createRadialGradient(center.x, center.y, 5, center.x, center.y, radius);
        glow.addColorStop(0, 'rgba(28,143,106,.18)');
        glow.addColorStop(.45, 'rgba(28,143,106,.07)');
        glow.addColorStop(1, 'rgba(28,143,106,0)');
        ctx.beginPath();
        ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
    }

    function drawTreeParticles(time, rotation, center, scale) {
        const sortedParticles = [];

        for (let i = 0; i < treeParticles.length; i++) {
            const particle = treeParticles[i];
            const localProgress = clamp((treeProgress - particle.delay) / (1 - particle.delay));

            if (localProgress <= 0) continue;

            const progress = easeOutCubic(localProgress);
            const x = particle.startX + (particle.x - particle.startX) * progress;
            const y = particle.startY + (particle.y - particle.startY) * progress;
            const z = particle.startZ + (particle.z - particle.startZ) * progress;
            const point = project(x, y, z, rotation, center, scale);

            sortedParticles.push({
                x: point.x,
                y: point.y,
                depth: point.depth,
                particle,
                progress
            });

        }

        sortedParticles.sort((a, b) => a.depth - b.depth);

        for (let i = 0; i < sortedParticles.length; i++) {
            const item = sortedParticles[i];
            const depthOpacity = clamp(1 + item.depth / 500, .35, 1);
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
        }

        ctx.globalAlpha = 1;
    }

    function drawOrnaments(time, rotation, center, scale) {
        ornaments.forEach(ornament => {
            const progress = easeOutCubic(
                clamp((treeProgress - ornament.delay) / (1 - ornament.delay))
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

    function drawLights(time, rotation, center, scale) {
        lights.forEach(light => {
            const progress = easeOutCubic(clamp((treeProgress - light.delay) / (1 - light.delay)));

            if (progress <= 0) return;

            const point = project(
                light.x,
                light.y,
                light.z,
                rotation,
                center,
                scale
            );

            const blink = .55 + Math.sin(time * .003 + light.phase) * .45;
            const radius = light.size * scale;
            ctx.globalAlpha = progress * blink;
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
            ctx.shadowBlur = 12;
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

    function drawStar(x, y, progress, time, scale) {
        const rotation = reducedMotion ? 0 : time * .0002;
        const pulse = reducedMotion ? 1 : 1 + Math.sin(time * .003) * .08;
        const radius = 25 * progress * pulse * scale;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.shadowColor = '#f4dfaa';
        ctx.shadowBlur = 35 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,223,170,.10)';
        ctx.fill();
        ctx.beginPath();

        for (let i = 0; i < 10; i++) {
            const angle = Math.PI * 2 * i / 10 - Math.PI / 2;
            const currentRadius = i % 2 === 0 ? radius : radius * .43;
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

    function drawTrunk(center, scale) {
        const progress = clamp((treeProgress - .6) / .4);

        if (progress <= 0) return;

        ctx.globalAlpha = progress;
        const trunkWidth = 28 * scale;
        const trunkHeight = 52 * scale;
        const trunkY = center.y + (TREE_HEIGHT / 2 - 28) * scale;
        const gradient = ctx.createLinearGradient(center.x - trunkWidth / 2, 0, center.x + trunkWidth / 2, 0);

        gradient.addColorStop(0, '#382518');
        gradient.addColorStop(.5, '#805b3b');
        gradient.addColorStop(1, '#382518');
        ctx.fillStyle = gradient;
        ctx.fillRect(
            center.x - trunkWidth / 2,
            trunkY,
            trunkWidth,
            trunkHeight
        );

        ctx.globalAlpha = 1;
    }

    function drawGiftBox(x, y, boxWidth, boxHeight, color, ribbon, progress, time) {
        if (progress <= 0) return;

        const bounce = reducedMotion ? 0 : Math.sin(time * .002 + x * .01) * 1.5;
        const entrance = easeOutBack(progress);
        const currentWidth = boxWidth * entrance;
        const currentHeight = boxHeight * entrance;
        const drawX = x - currentWidth / 2;
        const drawY = y - currentHeight + bounce;
        ctx.save();
        ctx.globalAlpha = progress;
        ctx.beginPath();

        ctx.ellipse(
            x,
            y + 3,
            currentWidth * .65,
            currentHeight * .12,
            0,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = 'rgba(0,0,0,.35)';
        ctx.fill();

        const boxGradient = ctx.createLinearGradient(drawX, drawY, drawX + currentWidth, drawY + currentHeight);
        boxGradient.addColorStop(0, color.light);
        boxGradient.addColorStop(.5, color.main);
        boxGradient.addColorStop(1, color.dark);
        ctx.fillStyle = boxGradient;
        ctx.fillRect(drawX, drawY, currentWidth, currentHeight);
        ctx.strokeStyle = 'rgba(255,255,255,.25)';
        ctx.lineWidth = 1;
        ctx.strokeRect(drawX, drawY, currentWidth, currentHeight);

        const ribbonWidth = Math.max(5, currentWidth * .16);
        ctx.fillStyle = ribbon;
        ctx.fillRect(x - ribbonWidth / 2, drawY, ribbonWidth, currentHeight);

        ctx.fillRect(
            drawX,
            drawY + currentHeight * .38,
            currentWidth,
            Math.max(4, currentHeight * .13)
        );

        const lidHeight = Math.max(7, currentHeight * .17);
        ctx.fillStyle = color.lid;

        ctx.fillRect(
            drawX - currentWidth * .04,
            drawY - lidHeight * .45,
            currentWidth * 1.08,
            lidHeight
        );

        ctx.fillStyle = 'rgba(255,255,255,.20)';
        ctx.fillRect(drawX, drawY - lidHeight * .45, currentWidth, 2);

        const bowY = drawY - lidHeight * .45;

        ctx.strokeStyle = ribbon;
        ctx.lineWidth = Math.max(2, currentWidth * .045);
        ctx.lineCap = 'round';
        ctx.beginPath();

        ctx.ellipse(
            x - currentWidth * .12,
            bowY - currentHeight * .12,
            currentWidth * .13,
            currentHeight * .09,
            -.35,
            0,
            Math.PI * 2
        );

        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(
            x + currentWidth * .12,
            bowY - currentHeight * .12,
            currentWidth * .13,
            currentHeight * .09,
            .35,
            0,
            Math.PI * 2
        );

        ctx.stroke();
        ctx.beginPath();
        ctx.arc(
            x,
            bowY - currentHeight * .12,
            Math.max(2, currentWidth * .045),
            0,
            Math.PI * 2
        );

        ctx.fillStyle = ribbon;
        ctx.fill();
        ctx.globalAlpha = progress * (.5 + Math.sin(time * .004 + x) * .5);
        ctx.fillStyle = '#fff1c2';
        ctx.beginPath();
        ctx.arc(
            drawX + currentWidth * .18,
            drawY + currentHeight * .28,
            1.5,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
    }

    function drawGifts(center, scale, time) {
        const giftProgress = easeOutCubic(clamp((treeProgress - .72) / .28));
        if (giftProgress <= 0) return;

        const mobile = width <= 700;
        const baseY = center.y + (TREE_HEIGHT / 2 + 43) * scale;
        const spacing = (mobile ? 29 : 42) * scale;
        const smallWidth = (mobile ? 48 : 65) * scale;
        const smallHeight = (mobile ? 39 : 52) * scale;
        const largeWidth = (mobile ? 61 : 82) * scale;
        const largeHeight = (mobile ? 48 : 63) * scale;

        drawGiftBox(
            center.x - spacing,
            baseY,
            smallWidth,
            smallHeight,
            {
                light: '#42bd91',
                main: '#1c8f6a',
                dark: '#104b38',
                lid: '#2ca77c'
            },
            '#f4dfaa',
            giftProgress,
            time
        );

        drawGiftBox(
            center.x + spacing,
            baseY,
            largeWidth,
            largeHeight,
            {
                light: '#f4dfaa',
                main: '#c69c55',
                dark: '#805b32',
                lid: '#e4c783'
            },
            '#1c513c',
            clamp((giftProgress - .12) / .88),
            time
        );

    }

    function drawTree(time) {
        const elapsed = time - startTime;
        const rawProgress = TREE_DURATION === 0 ? 1 : clamp(elapsed / TREE_DURATION);
        treeProgress = easeOutCubic(rawProgress);
        const center = getTreePosition();
        const rotationSpeed = treeProgress < 1 ? .00045 : .00010;
        const rotation = reducedMotion ? 0 : elapsed * rotationSpeed;

        drawTreeGlow(center, time, center.scale);
        drawTreeParticles(time, rotation, center, center.scale);
        drawOrnaments(time, rotation, center, center.scale);
        drawLights(time, rotation, center, center.scale);
        drawTrunk(center, center.scale);
        drawGifts(center, center.scale, time);

        if (treeProgress > .92) {
            const starProgress = clamp((treeProgress - .92) / .08);

            drawStar(
                center.x,
                center.y - (TREE_HEIGHT / 2 + 10) * center.scale,
                starProgress,
                time,
                center.scale
            );
        }

        if (rawProgress >= 1 && !body.classList.contains('tree-complete')) {
            body.classList.add('tree-complete');
            formationContent.classList.add('is-visible');
        }
    }

    function animate(time) {
        if (!isPageVisible) return;

        if (!reducedMotion && time - lastFrameTime < FRAME_INTERVAL - 1) {
            animationFrame = requestAnimationFrame(animate);
            return;
        }

        lastFrameTime = time;
        ctx.clearRect(0, 0, width, height);

        if (started) {
            drawSnow(time);
            drawAmbientParticles(time);
            drawShootingStars(time);
            drawTree(time);
        }

        animationFrame = requestAnimationFrame(animate);
    }

    function startExperience() {
        playBackgroundMusic();
        if (started) return;
        started = true;
        startTime = performance.now();
        body.classList.add('is-started');
    }

    if (startButton) {
        startButton.addEventListener('click', () => {
            startExperience();

            window.setTimeout(() => {
                document.getElementById('formation').scrollIntoView({
                    behavior: reducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
            }, reducedMotion ? 0 : 350);
        });
    }

    let scrollStarted = false;
    window.addEventListener('scroll', () => {
        if (!scrollStarted && window.scrollY > 30) {
            scrollStarted = true;
            startExperience();
        }
    }, {
        passive: true
    });

    window.addEventListener('wheel', (event) => {
        if (event.deltaY > 0) {
            startExperience();
        }
    }, {
        passive: true
    });

    if ('IntersectionObserver' in window && messageSection && message) {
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
    } else if (message) {
        message.classList.add('is-visible');
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    animationFrame = requestAnimationFrame(animate);

    document.addEventListener('visibilitychange', () => {
        isPageVisible = !document.hidden;

        if (!isPageVisible) {
            cancelAnimationFrame(animationFrame);
        } else {
            lastFrameTime = 0;
            animationFrame = requestAnimationFrame(animate);
        }
    });

    window.addEventListener('pagehide', () => {
        cancelAnimationFrame(animationFrame);
    });
});