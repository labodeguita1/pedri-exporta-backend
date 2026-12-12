/**
 * Snow Theme - Add beautiful snowfall effect to any website
 * Original: https://github.com/ddosnotification/snow-theme
 * Copyright (c) 2024 ZeX — MIT License
 *
 * Copia local con ajustes para Pedri Exporta: menos copos, sin sombras pesadas
 * (celulares viejos) y desactivada si el usuario pidió "reducir movimiento".
 */
(function() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        .snowflake {
            position: fixed;
            top: -10px;
            color: white;
            font-size: 1em;
            font-family: Arial, sans-serif;
            text-shadow: 0 0 3px rgba(0,0,0,0.35);
            user-select: none;
            pointer-events: none;
            animation-timing-function: linear;
        }

        @keyframes snowfall {
            0% {
                transform: translateY(0vh) translateX(0) rotate(0deg);
            }
            100% {
                transform: translateY(100vh) translateX(20px) rotate(360deg);
            }
        }

        #snow-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 900;
        }
    `;
    document.head.appendChild(styleSheet);

    const config = {
        snowflakes: ['❄', '❅', '❆'],
        density: 25,
        interval: 300,
        minSize: 0.8,
        maxSize: 1.5,
        minDuration: 6,
        maxDuration: 15,
        wind: 20
    };

    const container = document.createElement('div');
    container.id = 'snow-container';
    document.body.appendChild(container);

    function createSnowflake() {
        if (document.hidden || container.children.length >= config.density) return;

        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = config.snowflakes[Math.floor(Math.random() * config.snowflakes.length)];

        const size = Math.random() * (config.maxSize - config.minSize) + config.minSize;
        const duration = Math.random() * (config.maxDuration - config.minDuration) + config.minDuration;

        Object.assign(snowflake.style, {
            left: Math.random() * window.innerWidth + 'px',
            fontSize: size + 'em',
            opacity: Math.random() * 0.6 + 0.4,
            animation: `snowfall ${duration}s linear 1`
        });

        container.appendChild(snowflake);
        setTimeout(() => snowflake.remove(), duration * 1000);
    }

    for (let i = 0; i < 8; i++) createSnowflake();
    setInterval(createSnowflake, config.interval);

    window.SnowTheme = { config, container, createSnowflake };
})();
