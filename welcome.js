// Welcome animation - shows once per visitor
(function() {
    if (sessionStorage.getItem('welcomed')) return;
    sessionStorage.setItem('welcomed', 'true');

    const CONFETTI_COUNT = 100;
    const SPECIAL_EMOJIS = ['🍷', '🇫🇷', '🏃‍♀️', '🥖']

    let snowInterval;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'welcome-overlay';
    overlay.innerHTML = `
        <div class="welcome-box">
            <button class="welcome-close" aria-label="Close">&times;</button>
            <h2>Merry Christmas!</h2>
            <p>🎄</p>
        </div>
    `;
    document.body.appendChild(overlay);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        #welcome-overlay {
            position: fixed;
            inset: 0;
            background: rgba(15, 22, 41, 0.95);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            animation: fadeIn 0.5s ease forwards;
            overflow: hidden;
        }
        #welcome-overlay.fade-out {
            animation: fadeOut 0.8s ease forwards;
        }
        .welcome-box {
            position: relative;
            z-index: 10001;
            background: rgba(26, 34, 53, 0.9);
            border: 1px solid rgba(151, 156, 255, 0.3);
            border-radius: 20px;
            padding: 48px 64px;
            text-align: center;
            backdrop-filter: blur(10px);
            transform: scale(0.8);
            opacity: 0;
            animation: popIn 0.6s ease 0.3s forwards;
        }
        .welcome-close {
            position: absolute;
            top: 12px;
            right: 16px;
            background: none;
            border: none;
            color: rgba(255, 255, 255, 0.5);
            font-size: 1.8rem;
            cursor: pointer;
            line-height: 1;
            padding: 4px 8px;
            transition: color 0.2s;
        }
        .welcome-close:hover {
            color: #fff;
        }
        .welcome-box h2 {
            font-family: 'Inter', sans-serif;
            font-size: 2.5rem;
            font-weight: 600;
            background: linear-gradient(135deg, #4c5df7 0%, #a855f7 50%, #ec4899 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin: 0 0 12px 0;
        }
        .welcome-box p {
            font-size: 2rem;
            margin: 0;
        }
        .confetti {
            position: fixed;
            width: 10px;
            height: 10px;
            border-radius: 2px;
            z-index: 9998;
            pointer-events: none;
        }
        .snow {
            position: fixed;
            z-index: 10000;
            pointer-events: none;
            font-size: 16px;
        }
        @keyframes fadeIn {
            to { opacity: 1; }
        }
        @keyframes fadeOut {
            to { opacity: 0; visibility: hidden; }
        }
        @keyframes popIn {
            to { transform: scale(1); opacity: 1; }
        }
        @keyframes snowFall {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(110vh) rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // Confetti explosion from center
    const colors = ['#4c5df7', '#a855f7', '#ec4899', '#4df4dc', '#fff'];
    setTimeout(() => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        for (let i = 0; i < CONFETTI_COUNT; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = centerX + 'px';
            confetti.style.top = centerY + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            // Random direction and distance
            const angle = Math.random() * Math.PI * 2;
            const velocity = 200 + Math.random() * 400;
            const endX = Math.cos(angle) * velocity;
            const endY = Math.sin(angle) * velocity;
            const rotation = Math.random() * 1080 - 540;
            const duration = 1.5 + Math.random() * 1;

            confetti.animate([
                { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
                { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) rotate(${rotation}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fill: 'forwards'
            });

            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), duration * 1000);
        }
    }, 800);

    // Continuous snow
    function createSnowflake() {
        const snow = document.createElement('div');
        snow.className = 'snow';
        snow.style.left = Math.random() * 100 + 'vw';
        snow.style.top = '-30px';

        // 20% chance for special emoji
        if (Math.random() < 0.2) {
            snow.textContent = SPECIAL_EMOJIS[Math.floor(Math.random() * SPECIAL_EMOJIS.length)];
            snow.style.opacity = '0.9';
        } else {
            snow.textContent = '✹';
            snow.style.opacity = (0.4 + Math.random() * 0.4).toString();
        }

        const size = 12 + Math.random() * 14;
        snow.style.fontSize = size + 'px';

        const duration = 5 + Math.random() * 5;
        snow.style.animation = `snowFall ${duration}s linear forwards`;

        document.body.appendChild(snow);
        setTimeout(() => snow.remove(), duration * 1000);
    }

    // Start snow after a short delay
    setTimeout(() => {
        // Initial batch
        for (let i = 0; i < 20; i++) {
            setTimeout(createSnowflake, i * 100);
        }
        // Continuous snow
        snowInterval = setInterval(createSnowflake, 150);
    }, 1000);

    // Close handlers
    overlay.querySelector('.welcome-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    function close() {
        if (overlay.classList.contains('fade-out')) return;
        overlay.classList.add('fade-out');
        clearInterval(snowInterval);
        setTimeout(() => {
            overlay.remove();
            document.querySelectorAll('.confetti, .snow').forEach(el => el.remove());
        }, 800);
    }
})();
