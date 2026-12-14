(() => {
    "use strict";

    // Generic, data-driven canvas art for the portfolio's optional project film.
    // Project-specific copy is supplied by the editable portfolio content.
    const DURATION_MS = 60_000;
    const WIDTH = 1280;
    const HEIGHT = 720;
    const TAU = Math.PI * 2;

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function colorFor(value) {
        let hash = 0;
        for (const character of String(value)) {
            hash = (hash * 31 + character.charCodeAt(0)) | 0;
        }
        return ((hash >>> 0) % 360 + 360) % 360;
    }

    function createEngine(canvas, { assetMap = {} } = {}) {
        if (!(canvas instanceof HTMLCanvasElement)) return null;

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return null;

        const scale = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
        canvas.width = WIDTH * scale;
        canvas.height = HEIGHT * scale;
        context.setTransform(scale, 0, 0, scale, 0, 0);

        const imageCache = new Map();
        let projectId = "";
        let currentImage = null;
        let hue = 195;

        function loadImage(id) {
            const source = assetMap[id];
            if (typeof source !== "string" || !source) return null;
            if (imageCache.has(id)) return imageCache.get(id);

            const image = new Image();
            image.decoding = "async";
            image.addEventListener("load", () => render(0), { once: true });
            image.src = source;
            imageCache.set(id, image);
            return image;
        }

        function drawBackground(time) {
            const gradient = context.createLinearGradient(0, 0, WIDTH, HEIGHT);
            gradient.addColorStop(0, "#07131f");
            gradient.addColorStop(0.52, "#102637");
            gradient.addColorStop(1, "#101421");
            context.fillStyle = gradient;
            context.fillRect(0, 0, WIDTH, HEIGHT);

            if (currentImage?.complete && currentImage.naturalWidth > 0) {
                const imageScale = Math.max(WIDTH / currentImage.width, HEIGHT / currentImage.height);
                const imageWidth = currentImage.width * imageScale;
                const imageHeight = currentImage.height * imageScale;
                context.save();
                context.globalAlpha = 0.18;
                context.drawImage(currentImage, (WIDTH - imageWidth) / 2, (HEIGHT - imageHeight) / 2, imageWidth, imageHeight);
                context.restore();
            }

            const glow = context.createRadialGradient(WIDTH * 0.68, HEIGHT * 0.42, 16, WIDTH * 0.68, HEIGHT * 0.42, 560);
            glow.addColorStop(0, `hsla(${hue}, 84%, 58%, 0.24)`);
            glow.addColorStop(1, `hsla(${hue}, 84%, 58%, 0)`);
            context.fillStyle = glow;
            context.fillRect(0, 0, WIDTH, HEIGHT);

            context.strokeStyle = "rgba(177, 218, 241, 0.09)";
            context.lineWidth = 1;
            const drift = (time * 5) % 80;
            for (let x = -80 + drift; x < WIDTH; x += 80) {
                context.beginPath();
                context.moveTo(x, 0);
                context.lineTo(x, HEIGHT);
                context.stroke();
            }
            for (let y = 40; y < HEIGHT; y += 80) {
                context.beginPath();
                context.moveTo(0, y);
                context.lineTo(WIDTH, y);
                context.stroke();
            }
        }

        function drawScene(time, sceneIndex, progress) {
            const centerX = 790;
            const centerY = 350;
            const accent = `hsl(${hue}, 88%, 66%)`;
            const softAccent = `hsla(${hue}, 88%, 66%, 0.18)`;

            context.save();
            context.lineWidth = 2;
            context.strokeStyle = accent;
            context.fillStyle = softAccent;

            if (sceneIndex === 0) {
                for (let ring = 0; ring < 4; ring += 1) {
                    context.beginPath();
                    context.ellipse(centerX, centerY, 95 + ring * 62, 42 + ring * 34, -0.3, 0, TAU);
                    context.stroke();
                }
                for (let node = 0; node < 9; node += 1) {
                    const angle = time * 0.42 + node * TAU / 9;
                    const radius = 110 + (node % 3) * 62;
                    context.beginPath();
                    context.arc(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius * 0.52, 5 + (node % 3), 0, TAU);
                    context.fill();
                    context.stroke();
                }
            } else if (sceneIndex === 1) {
                const heights = [120, 205, 155, 275, 190, 320, 235];
                heights.forEach((height, index) => {
                    const animated = height * (0.72 + 0.28 * Math.sin(time + index));
                    context.fillRect(500 + index * 78, centerY + 150 - animated, 34, animated);
                });
                context.beginPath();
                context.moveTo(470, centerY + 150);
                context.lineTo(1070, centerY + 150);
                context.stroke();
            } else if (sceneIndex === 2) {
                const nodes = Array.from({ length: 12 }, (_, index) => ({
                    x: centerX + Math.cos(index * TAU / 12 + time * 0.16) * (165 + index % 3 * 28),
                    y: centerY + Math.sin(index * TAU / 12 + time * 0.16) * (105 + index % 2 * 26),
                }));
                nodes.forEach((node, index) => {
                    [1, 2].forEach((offset) => {
                        const next = nodes[(index + offset) % nodes.length];
                        context.globalAlpha = offset === 1 ? 0.65 : 0.24;
                        context.beginPath();
                        context.moveTo(node.x, node.y);
                        context.lineTo(next.x, next.y);
                        context.stroke();
                    });
                    context.globalAlpha = 1;
                    context.beginPath();
                    context.arc(node.x, node.y, 7, 0, TAU);
                    context.fill();
                });
            } else if (sceneIndex === 3) {
                for (let row = 0; row < 4; row += 1) {
                    for (let column = 0; column < 5; column += 1) {
                        const x = 515 + column * 112;
                        const y = 150 + row * 104;
                        context.globalAlpha = 0.18 + 0.65 * Math.abs(Math.sin(time * 0.7 + row * 2 + column));
                        context.fillRect(x, y, 72, 58);
                        context.strokeRect(x, y, 72, 58);
                    }
                }
                context.globalAlpha = 1;
            } else {
                context.lineWidth = 8;
                context.beginPath();
                context.moveTo(480, 490);
                context.bezierCurveTo(610, 90, 900, 630, 1100, 180);
                context.stroke();
                for (let point = 0; point < 6; point += 1) {
                    const x = 500 + point * 112;
                    const y = 420 + Math.sin(point * 1.5 + time * 0.3) * 115;
                    context.beginPath();
                    context.arc(x, y, 9 + (point === 5 ? 7 : 0), 0, TAU);
                    context.fill();
                    context.stroke();
                }
            }

            context.restore();

            context.fillStyle = "rgba(235, 246, 255, 0.86)";
            context.font = "600 15px system-ui, sans-serif";
            context.textAlign = "left";
            context.fillText("PROJECT STORY", 72, 76);
            context.fillStyle = "rgba(235, 246, 255, 0.42)";
            context.font = "500 12px system-ui, sans-serif";
            context.fillText(`SCENE ${String(sceneIndex + 1).padStart(2, "0")} / 05`, 72, 101);

            context.fillStyle = "rgba(226, 242, 255, 0.14)";
            context.fillRect(72, HEIGHT - 44, WIDTH - 144, 3);
            context.fillStyle = accent;
            context.fillRect(72, HEIGHT - 44, (WIDTH - 144) * progress, 3);
        }

        function render(elapsedMilliseconds = 0) {
            const elapsed = clamp(Number(elapsedMilliseconds) || 0, 0, DURATION_MS);
            const time = elapsed / 1000;
            const sceneIndex = elapsed >= DURATION_MS ? 4 : Math.min(4, Math.floor(elapsed / 12_000));
            const sceneStart = sceneIndex * 12_000;
            const progress = elapsed >= DURATION_MS ? 1 : clamp((elapsed - sceneStart) / 12_000, 0, 1);
            drawBackground(time);
            drawScene(time, sceneIndex, progress);
        }

        function setProject(nextProjectId) {
            projectId = String(nextProjectId || "");
            hue = colorFor(projectId || "portfolio-template");
            currentImage = loadImage(projectId);
            render(0);
            return true;
        }

        function preloadAll() {
            Object.keys(assetMap).forEach(loadImage);
        }

        function destroy() {
            imageCache.clear();
            currentImage = null;
            context.clearRect(0, 0, WIDTH, HEIGHT);
        }

        return Object.freeze({ setProject, render, destroy, preloadAll });
    }

    // An empty result tells site.js to build the five scene captions from the
    // project content the template owner entered, rather than bundled examples.
    function scenesFor() {
        return [];
    }

    window.PortfolioCinema = Object.freeze({
        DURATION_MS,
        SCENE_DURATION_MS: 12_000,
        projectIds: Object.freeze([]),
        scenesFor,
        createEngine,
    });
})();
