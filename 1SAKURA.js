     /* =========================================================
           1. SAKURA CANVAS ANIMATION & SPARKLE BURST
        ========================================================= */
        const canvas = document.getElementById('sakuraCanvas');
        const ctx = canvas.getContext('2d');
        let width, height, petals = [], sparkles = [], mouseX = -1000, mouseY = -1000, windOffset = 0;

        const intensityModes = [
            { name: 'Normal', count: 55 },
            { name: 'Lebat', count: 110 },
            { name: 'Tenang', count: 25 }
        ];
        let currentIntensityIdx = 0;

        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Petal {
            constructor(isBurst = false, startX = null, startY = null) {
                this.reset(isBurst, startX, startY);
            }
            reset(isBurst = false, startX = null, startY = null) {
                this.x = startX !== null ? startX : Math.random() * width;
                this.y = startY !== null ? startY : (isBurst ? -20 : Math.random() * height - height);
                this.size = 7 + Math.random() * 10;
                this.speedY = 0.8 + Math.random() * 1.6;
                this.speedX = -0.6 + Math.random() * 1.2;
                this.angle = Math.random() * Math.PI * 2;
                this.spin = (Math.random() - 0.5) * 0.04;
                this.flip = Math.random() * Math.PI;
                this.flipSpeed = 0.015 + Math.random() * 0.025;
                this.opacity = 0.55 + Math.random() * 0.4;
                const colors = ['#ffb7c5', '#ff8fab', '#ffe5ec', '#ffc8d6'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX + Math.sin(this.angle) * 0.8 + windOffset;
                this.angle += this.spin;
                this.flip += this.flipSpeed;

                const dx = this.x - mouseX;
                const dy = this.y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100 && dist > 0) {
                    const force = (100 - dist) / 100;
                    this.x += (dx / dist) * force * 2.2;
                    this.y += (dy / dist) * force * 2.2;
                }
                if (this.y > height + 30 || this.x < -50 || this.x > width + 50) this.reset(true);
            }
            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                ctx.scale(1, Math.cos(this.flip));
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.bezierCurveTo(this.size * 0.8, -this.size * 0.6, this.size * 0.9, this.size * 0.5, 0, this.size);
                ctx.bezierCurveTo(-this.size * 0.9, this.size * 0.5, -this.size * 0.8, -this.size * 0.6, 0, -this.size);
                ctx.fill();
                ctx.restore();
            }
        }

        class Sparkle {
            constructor(x, y) {
                this.x = x; this.y = y;
                const angle = Math.random() * Math.PI * 2;
                const speed = 1.5 + Math.random() * 3.8;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - 0.8;
                this.size = 4 + Math.random() * 5;
                this.life = 1;
                this.decay = 0.02 + Math.random() * 0.02;
                this.isHeart = Math.random() > 0.45;
                this.color = this.isHeart ? '#ff6b8a' : '#ffe5ec';
            }
            update() {
                this.x += this.vx; this.y += this.vy; this.vy += 0.06; this.life -= this.decay;
            }
            draw() {
                if (this.life <= 0) return;
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.globalAlpha = Math.max(0, this.life);
                ctx.fillStyle = this.color;
                if (this.isHeart) {
                    const s = this.size * 0.6;
                    ctx.beginPath();
                    ctx.moveTo(0, s);
                    ctx.bezierCurveTo(-s * 1.5, -s * 0.2, -s * 0.8, -s * 1.6, 0, -s * 0.6);
                    ctx.bezierCurveTo(s * 0.8, -s * 1.6, s * 1.5, -s * 0.2, 0, s);
                    ctx.fill();
                } else {
                    ctx.beginPath(); ctx.arc(0, 0, this.size * 0.45, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }
        }

        function initPetals() {
            const target = intensityModes[currentIntensityIdx].count;
            while (petals.length < target) petals.push(new Petal());
            if (petals.length > target) petals.length = target;
        }
        initPetals();

        function cycleSakuraIntensity() {
            currentIntensityIdx = (currentIntensityIdx + 1) % intensityModes.length;
            const mode = intensityModes[currentIntensityIdx];
            document.getElementById('intensityLabel').textContent = mode.name;
            initPetals();
            showToast(`Intensitas angin sakura: ${mode.name}`);
        }

        function triggerSakuraStorm() {
            windOffset = 2.8;
            for (let i = 0; i < 45; i++) {
                petals.push(new Petal(true, Math.random() * width, -20 - Math.random() * 150));
            }
            showToast('Hujan Sakura dimulai! ✨');
            setTimeout(() => { windOffset = 0; initPetals(); }, 4500);
        }

        window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
        window.addEventListener('click', e => {
            for (let i = 0; i < 12; i++) sparkles.push(new Sparkle(e.clientX, e.clientY));
        });

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            for (let p of petals) { p.update(); p.draw(); }
            for (let i = sparkles.length - 1; i >= 0; i--) {
                sparkles[i].update(); sparkles[i].draw();
                if (sparkles[i].life <= 0) sparkles.splice(i, 1);
            }
            requestAnimationFrame(animateCanvas);
        }

        window.onload = function () {
            animateCanvas();
            initScrollReveal();
        };
