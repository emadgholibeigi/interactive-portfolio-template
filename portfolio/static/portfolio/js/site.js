(() => {
    "use strict";

    const body = document.body;
    const gameShell = document.querySelector("#game-shell");
    const resumePanel = document.querySelector("#classic-resume");
    const resumeSurface = resumePanel?.querySelector(".resume-panel__surface");
    const resumeDocument = resumePanel?.querySelector(".resume-document");
    const fallback = document.querySelector("#webgl-fallback");
    const bootScreen = document.querySelector("#boot-screen");
    const toast = document.querySelector("#toast");
    const worldCanvas = document.querySelector("#world-canvas");
    const worldPoster = document.querySelector(".world-poster");
    const onboarding = document.querySelector("#onboarding-overlay");
    const onboardingSteps = [...document.querySelectorAll("[data-onboarding-step]")];
    const onboardingDots = [...document.querySelectorAll("#onboarding-progress i")];
    const onboardingPrevious = document.querySelector("#onboarding-prev");
    const onboardingNext = document.querySelector("#onboarding-next");
    const onboardingSkip = document.querySelector("#onboarding-skip");
    const onboardingNextLabel = onboardingNext?.querySelector("[data-next-label]");
    const onboardingFinishLabel = onboardingNext?.querySelector("[data-finish-label]");
    const projectCinema = document.querySelector("#project-cinema");
    const projectCinemaScreen = projectCinema?.querySelector(".project-cinema__screen");
    const projectCinemaStage = document.querySelector("#project-cinema-stage");
    const projectCinemaCanvas = document.querySelector("#project-cinema-canvas");
    const projectCinemaShot = document.querySelector("#project-cinema-shot");
    const projectCinemaEnvironment = document.querySelector("#project-cinema-environment");
    const projectCinemaTitle = document.querySelector("#project-cinema-title");
    const projectCinemaSceneKicker = document.querySelector("#project-cinema-scene-kicker");
    const projectCinemaSceneTitle = document.querySelector("#project-cinema-scene-title");
    const projectCinemaSceneBody = document.querySelector("#project-cinema-scene-body");
    const projectCinemaTags = document.querySelector("#project-cinema-tags");
    const projectCinemaSceneCount = document.querySelector("#project-cinema-scene-count");
    const projectCinemaScrubber = document.querySelector("#project-cinema-scrubber");
    const projectCinemaCurrentTime = document.querySelector("#project-cinema-current-time");
    const projectCinemaPlay = document.querySelector("#project-cinema-play");
    const projectCinemaRestart = document.querySelector("#project-cinema-restart");
    const projectCinemaLink = document.querySelector("#project-cinema-link");
    const guidanceToggle = document.querySelector("#guidance-toggle");
    const guidanceToggleState = document.querySelector("#guidance-toggle-state");
    let resumeTrigger = null;
    let toastTimer = null;
    let onboardingTrigger = null;
    let onboardingStep = 0;
    let cinemaTrigger = null;

    const CINEMA_DURATION_MS = 60000;
    const CINEMA_SCENE_DURATION_MS = 12000;
    let cinemaAssetMap = {};
    try {
        cinemaAssetMap = JSON.parse(document.querySelector("#cinema-asset-data")?.textContent || "{}");
    } catch (_error) {
        cinemaAssetMap = {};
    }
    const cinemaEngine = window.PortfolioCinema?.createEngine(projectCinemaCanvas, {
        assetMap: cinemaAssetMap,
        language: body.dataset.lang === "fa" ? "fa" : "en",
    }) || null;
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
    const cinemaState = {
        project: null,
        scenes: [],
        elapsed: 0,
        sceneIndex: -1,
        playing: false,
        lastTimestamp: null,
        frame: null,
        previousGameInert: false,
        previousResumeInert: false,
    };

    worldPoster?.addEventListener("error", () => {
        const fallbackPoster = worldPoster.dataset.fallbackPoster;
        if (fallbackPoster && worldPoster.getAttribute("src") !== fallbackPoster) {
            worldPoster.setAttribute("src", fallbackPoster);
        }
    });

    // HTML defaults to an accessible, visible-in-noscript region. Once the
    // enhancement layer is active, turn it into a hidden modal until opened.
    if (resumePanel) {
        resumePanel.setAttribute("role", "dialog");
        resumePanel.setAttribute("aria-modal", "true");
        resumePanel.setAttribute("aria-hidden", "true");
    }

    function readResumeData() {
        const node = document.querySelector("#resume-data");
        if (!node) return {};
        try {
            return JSON.parse(node.textContent);
        } catch (_error) {
            return {};
        }
    }

    const resumeData = readResumeData();
    const labels = resumeData.ui || {};

    const progressCurrent = document.querySelector("#progress-current");
    const progressTotal = document.querySelector("#progress-total");
    const progressBar = document.querySelector("#mission-progress-bar");
    const xpCounter = document.querySelector("#xp-counter");
    const scoreValue = document.querySelector("#score-value");
    const shardCount = document.querySelector("#shard-count");
    const comboValue = document.querySelector("#combo-value");
    const missionTimer = document.querySelector("#mission-timer");
    const missionStageCurrent = document.querySelector("#mission-stage-current");
    const missionStageTotal = document.querySelector("#mission-stage-total");
    const missionStageTitle = document.querySelector("#mission-stage-title");
    const missionStageState = document.querySelector("#mission-stage-state");
    const missionStageMarkers = [...document.querySelectorAll("[data-stage-marker]")];
    const mapStageCurrent = document.querySelector("#map-stage-current");
    const mapStageTotal = document.querySelector("#map-stage-total");
    const mapStageProgress = document.querySelector("#map-stage-progress");
    const mapActiveDestination = document.querySelector("#map-active-destination");
    const mapActiveStatus = document.querySelector("#map-active-status");
    const vehicleHud = document.querySelector("#vehicle-dashboard");
    const vehicleBridgeHud = document.querySelector("#vehicle-hud");
    const mobileVehicleControls = document.querySelector("#mobile-vehicle-controls");
    const vehiclePrompt = document.querySelector("#vehicle-prompt");
    const vehiclePromptText = document.querySelector("#vehicle-prompt-text");
    const vehicleSpeed = document.querySelector("#vehicle-speed");
    const vehicleSpeedNeedle = document.querySelector("#vehicle-speed-needle");
    const vehicleSignsCurrent = document.querySelector("#vehicle-signs-current");
    const vehicleSignsTotal = document.querySelector("#vehicle-signs-total");
    const vehicleRouteProgress = document.querySelector("#vehicle-route-progress");
    const vehicleRoutePercent = document.querySelector("#vehicle-route-percent");
    const ONBOARDING_STORAGE_KEY = "-portfolio-smart-city-onboarding-v3";
    const cityMissionOrder = ["ai-tower", "road-drive", "stadium", "hospital", "satellite", "metro-finale"];
    const cityMissionTitles = body.dataset.lang === "fa" ? {
        stadium: "چالش نمونهٔ مدیریت تیم",
        "road-drive": "چالش رانندگی شهری",
        hospital: "گردش‌کار مرکز خدمات",
        satellite: "پازل مقایسه تصویری",
        "ai-tower": "خط هوش مصنوعی و داده",
        "metro-finale": "مترو، مسیر حرفه‌ای و پایان پشت‌بام",
    } : {
        stadium: "Sample Team Challenge",
        "road-drive": "City Driving Challenge",
        hospital: "Service Center Workflow",
        satellite: "Visual Comparison Puzzle",
        "ai-tower": "AI & Data Pipeline",
        "metro-finale": "Career Metro & Rooftop Finale",
    };
    let missionStartedAt = null;
    let missionTimerFrame = null;

    function syncMissionProgress() {
        const current = Math.max(0, Number.parseInt(progressCurrent?.textContent || "0", 10) || 0);
        const total = Math.max(1, Number.parseInt(progressTotal?.textContent || "6", 10) || 6);
        const ratio = Math.min(1, current / total);

        if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
        if (mapStageCurrent) mapStageCurrent.textContent = String(current);
        if (mapStageTotal) mapStageTotal.textContent = String(total);
        if (mapStageProgress) mapStageProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
        if (xpCounter) xpCounter.textContent = `${String(current * 250).padStart(3, "0")} XP`;
        if (scoreValue && scoreValue.textContent === "000000") {
            scoreValue.textContent = String(current * 1500).padStart(6, "0");
        }
        if (shardCount && Number.parseInt(shardCount.textContent || "0", 10) <= current) {
            shardCount.textContent = String(current);
        }
        if (comboValue && current > 0) {
            comboValue.textContent = `×${Math.min(current, 6)}`;
            comboValue.classList.remove("is-hot");
            requestAnimationFrame(() => comboValue.classList.add("is-hot"));
        }

        if (current >= total) {
            body.classList.add("mission-complete");
        }
    }

    function updateMissionTimer(timestamp) {
        if (!missionStartedAt) missionStartedAt = timestamp;
        const elapsedSeconds = Math.max(0, Math.floor((timestamp - missionStartedAt) / 1000));
        const minutes = Math.floor(elapsedSeconds / 60);
        const seconds = elapsedSeconds % 60;
        if (missionTimer) {
            missionTimer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
        }
        if (!body.classList.contains("mission-complete")) {
            missionTimerFrame = requestAnimationFrame(updateMissionTimer);
        }
    }

    function syncMissionClock() {
        if (!body.classList.contains("world-started") || missionTimerFrame) return;
        missionTimerFrame = requestAnimationFrame(updateMissionTimer);
    }

    if (progressCurrent) {
        new MutationObserver(syncMissionProgress).observe(progressCurrent, { childList: true, characterData: true, subtree: true });
        syncMissionProgress();
    }

    new MutationObserver(syncMissionClock).observe(body, { attributes: true, attributeFilter: ["class"] });
    syncMissionClock();

    function setResumeState(isOpen, targetId = null) {
        if (!resumePanel) return;

        if (isOpen) {
            resumeTrigger = document.activeElement;
            resumePanel.setAttribute("aria-hidden", "false");
            body.classList.add("resume-open");
            if (gameShell) gameShell.inert = true;
            window.dispatchEvent(new CustomEvent("portfolio:resume-open"));

            requestAnimationFrame(() => {
                if (targetId) {
                    const target = document.getElementById(targetId.replace(/^#/, ""));
                    target?.scrollIntoView({ block: "start" });
                }
                const closeButton = resumePanel.querySelector("[data-action='close-resume']");
                closeButton?.focus({ preventScroll: true });
            });
            return;
        }

        resumePanel.setAttribute("aria-hidden", "true");
        body.classList.remove("resume-open");
        if (gameShell) gameShell.inert = false;
        window.dispatchEvent(new CustomEvent("portfolio:resume-close"));
        if (resumeTrigger instanceof HTMLElement) resumeTrigger.focus({ preventScroll: true });
    }

    function showToast(message, duration = 2600) {
        if (!toast || !message) return;
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.hidden = false;
        toastTimer = window.setTimeout(() => {
            toast.hidden = true;
        }, duration);
    }

    function cinemaText(fa, en) {
        return body.dataset.lang === "fa" ? fa : en;
    }

    function toPersianDigits(value) {
        return String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
    }

    function cinemaProjectById(projectId) {
        const normalized = String(projectId || "").trim();
        return Array.isArray(resumeData.projects)
            ? resumeData.projects.find((project) => String(project.id) === normalized) || null
            : null;
    }

    function buildCinemaScenes(project) {
        const directedScenes = window.PortfolioCinema?.scenesFor(
            project.id,
            project,
            body.dataset.lang === "fa" ? "fa" : "en",
        );
        if (Array.isArray(directedScenes) && directedScenes.length === 5) return directedScenes;

        const tags = Array.isArray(project.tags) ? project.tags.map(String) : [];
        const tagLine = tags.join(" · ");
        return [
            {
                kicker: cinemaText("صحنه ۱ · معرفی", "Scene 1 · Introduction"),
                title: project.title,
                body: cinemaText(
                    `یک معرفی کوتاه از «${project.title}»؛ ${project.type}.`,
                    `A concise introduction to “${project.title}” — ${project.type}.`,
                ),
                tags: tags.slice(0, 2),
            },
            {
                kicker: cinemaText("صحنه ۲ · مسئله و هدف", "Scene 2 · Focus & purpose"),
                title: cinemaText("پروژه در یک نگاه", "The project at a glance"),
                body: project.summary,
                tags: [],
            },
            {
                kicker: cinemaText("صحنه ۳ · حوزه‌های فنی", "Scene 3 · Technical areas"),
                title: cinemaText("فناوری‌ها و مفاهیم مرتبط", "Relevant technologies and concepts"),
                body: tagLine || cinemaText("جزئیات فنی را در محتوای نمونه‌کار وارد کنید.", "Add technical details to your portfolio content."),
                tags,
            },
            {
                kicker: cinemaText("صحنه ۴ · جایگاه در رزومه", "Scene 4 · Portfolio context"),
                title: project.type,
                body: cinemaText(
                    "این تصویرسازی از محتوایی استفاده می‌کند که برای پروژه وارد کرده‌اید و نتیجه یا معماری تازه‌ای ادعا نمی‌کند.",
                    "This visualization uses the content you provide and does not invent additional architecture, metrics, or outcomes.",
                ),
                tags: tags.slice(0, 3),
            },
            {
                kicker: cinemaText("صحنه ۵ · جمع‌بندی", "Scene 5 · Recap"),
                title: project.title,
                body: project.summary,
                tags,
            },
        ];
    }

    function formatCinemaTime(milliseconds) {
        const totalSeconds = Math.max(0, Math.min(60, Math.floor(milliseconds / 1000)));
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function syncCinemaPlayControl() {
        if (!projectCinemaPlay) return;
        const icon = projectCinemaPlay.querySelector("span");
        const label = projectCinemaPlay.querySelector("strong");
        if (icon) icon.textContent = cinemaState.playing ? "Ⅱ" : "▶";
        if (label) {
            label.textContent = cinemaState.playing
                ? label.dataset.pauseLabel
                : label.dataset.playLabel;
        }
        projectCinemaPlay.setAttribute("aria-pressed", cinemaState.playing ? "true" : "false");
    }

    function renderCinemaFrame(forceScene = false) {
        if (!cinemaState.project || !projectCinemaStage) return;
        const clamped = Math.max(0, Math.min(CINEMA_DURATION_MS, cinemaState.elapsed));
        cinemaState.elapsed = clamped;
        const sceneIndex = Math.min(
            cinemaState.scenes.length - 1,
            Math.floor(Math.min(clamped, CINEMA_DURATION_MS - 1) / CINEMA_SCENE_DURATION_MS),
        );
        const sceneProgress = (clamped % CINEMA_SCENE_DURATION_MS) / CINEMA_SCENE_DURATION_MS;
        const totalProgress = clamped / CINEMA_DURATION_MS;

        if (forceScene || sceneIndex !== cinemaState.sceneIndex) {
            cinemaState.sceneIndex = sceneIndex;
            const scene = cinemaState.scenes[sceneIndex];
            projectCinemaStage.classList.remove("is-scene-changing");
            void projectCinemaStage.offsetWidth;
            projectCinemaStage.classList.add("is-scene-changing");
            if (projectCinemaSceneKicker) projectCinemaSceneKicker.textContent = scene.kicker;
            if (projectCinemaSceneTitle) projectCinemaSceneTitle.textContent = scene.title;
            if (projectCinemaSceneBody) projectCinemaSceneBody.textContent = scene.body;
            if (projectCinemaSceneCount) {
                projectCinemaSceneCount.textContent = `${String(sceneIndex + 1).padStart(2, "0")} / ${String(cinemaState.scenes.length).padStart(2, "0")}`;
            }
            if (projectCinemaShot) {
                projectCinemaShot.textContent = body.dataset.lang === "fa"
                    ? `برداشت ${toPersianDigits(String(sceneIndex + 1).padStart(2, "0"))} · ${scene.shot || ""}`
                    : `SHOT ${String(sceneIndex + 1).padStart(2, "0")} · ${(scene.shot || "").toUpperCase()}`;
            }
            if (projectCinemaEnvironment) {
                projectCinemaEnvironment.textContent = scene.environment || cinemaText("شبیه‌سازی زنده", "LIVE SIMULATION");
            }
            if (projectCinemaTags) {
                projectCinemaTags.replaceChildren();
                scene.tags.forEach((tag) => {
                    const item = document.createElement("span");
                    item.textContent = tag;
                    projectCinemaTags.append(item);
                });
            }
        }

        projectCinemaStage.style.setProperty("--cinema-progress", totalProgress.toFixed(4));
        projectCinemaStage.style.setProperty("--scene-progress", sceneProgress.toFixed(4));
        cinemaEngine?.render(clamped);
        if (projectCinemaScrubber) projectCinemaScrubber.value = String(Math.round(clamped));
        if (projectCinemaCurrentTime) projectCinemaCurrentTime.textContent = formatCinemaTime(clamped);
    }

    function stopCinemaFrame() {
        if (cinemaState.frame) cancelAnimationFrame(cinemaState.frame);
        cinemaState.frame = null;
        cinemaState.lastTimestamp = null;
    }

    function cinemaTick(timestamp) {
        if (!cinemaState.playing || !cinemaState.project) {
            stopCinemaFrame();
            return;
        }
        if (cinemaState.lastTimestamp === null) cinemaState.lastTimestamp = timestamp;
        const delta = Math.min(250, Math.max(0, timestamp - cinemaState.lastTimestamp));
        cinemaState.lastTimestamp = timestamp;
        cinemaState.elapsed += delta;
        if (cinemaState.elapsed >= CINEMA_DURATION_MS) {
            cinemaState.elapsed = CINEMA_DURATION_MS;
            cinemaState.playing = false;
            renderCinemaFrame();
            syncCinemaPlayControl();
            stopCinemaFrame();
            return;
        }
        renderCinemaFrame();
        cinemaState.frame = requestAnimationFrame(cinemaTick);
    }

    function playCinema() {
        if (!cinemaState.project) return;
        if (cinemaState.elapsed >= CINEMA_DURATION_MS) cinemaState.elapsed = 0;
        cinemaState.playing = true;
        cinemaState.lastTimestamp = null;
        stopCinemaFrame();
        syncCinemaPlayControl();
        cinemaState.frame = requestAnimationFrame(cinemaTick);
    }

    function pauseCinema() {
        cinemaState.playing = false;
        stopCinemaFrame();
        syncCinemaPlayControl();
    }

    function openProjectCinema(projectId, trigger = null) {
        const project = cinemaProjectById(projectId);
        if (!project || !projectCinema || !projectCinemaStage) return false;
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        cinemaTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
        cinemaState.project = project;
        cinemaState.scenes = buildCinemaScenes(project);
        cinemaState.elapsed = 0;
        cinemaState.sceneIndex = -1;
        cinemaState.previousGameInert = Boolean(gameShell?.inert);
        cinemaState.previousResumeInert = Boolean(resumePanel?.inert);
        if (gameShell) gameShell.inert = true;
        if (resumePanel) resumePanel.inert = true;
        projectCinemaStage.dataset.cinemaProject = project.id;
        cinemaEngine?.setProject(project.id);
        if (projectCinemaTitle) projectCinemaTitle.textContent = project.title;
        if (projectCinemaLink) {
            const hasUrl = typeof project.url === "string" && /^https:\/\//i.test(project.url);
            projectCinemaLink.hidden = !hasUrl;
            if (hasUrl) projectCinemaLink.href = project.url;
        }
        projectCinema.hidden = false;
        projectCinema.setAttribute("aria-hidden", "false");
        body.classList.add("cinema-open");
        renderCinemaFrame(true);
        if (prefersReducedMotion) {
            cinemaState.playing = false;
            syncCinemaPlayControl();
        } else {
            playCinema();
        }
        window.dispatchEvent(new CustomEvent("portfolio:cinema-open", {
            detail: { projectId: project.id, duration: CINEMA_DURATION_MS },
        }));
        requestAnimationFrame(() => projectCinema.querySelector("[data-action='close-project-cinema']")?.focus({ preventScroll: true }));
        return true;
    }

    function closeProjectCinema() {
        if (!projectCinema || projectCinema.hidden) return;
        const projectId = cinemaState.project?.id || "";
        pauseCinema();
        projectCinema.setAttribute("aria-hidden", "true");
        projectCinema.hidden = true;
        body.classList.remove("cinema-open");
        if (gameShell) gameShell.inert = cinemaState.previousGameInert;
        if (resumePanel) resumePanel.inert = cinemaState.previousResumeInert;
        cinemaState.project = null;
        cinemaState.scenes = [];
        cinemaState.sceneIndex = -1;
        window.dispatchEvent(new CustomEvent("portfolio:cinema-close", {
            detail: { projectId },
        }));
        if (cinemaTrigger instanceof HTMLElement) cinemaTrigger.focus({ preventScroll: true });
        cinemaTrigger = null;
    }

    function hasSeenOnboarding() {
        try {
            return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === "complete";
        } catch (_error) {
            return false;
        }
    }

    function rememberOnboarding() {
        try {
            window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "complete");
        } catch (_error) {
            // The guide still works when storage is blocked.
        }
    }

    function setOnboardingStep(nextStep) {
        if (!onboardingSteps.length) return;
        onboardingStep = Math.max(0, Math.min(onboardingSteps.length - 1, Number(nextStep) || 0));

        onboardingSteps.forEach((step, index) => {
            const active = index === onboardingStep;
            step.hidden = !active;
            step.classList.toggle("is-active", active);
            step.setAttribute("aria-hidden", active ? "false" : "true");
        });
        onboardingDots.forEach((dot, index) => {
            dot.classList.toggle("is-active", index === onboardingStep);
            dot.classList.toggle("is-complete", index < onboardingStep);
        });

        if (onboardingPrevious) onboardingPrevious.disabled = onboardingStep === 0;
        const isFinalStep = onboardingStep === onboardingSteps.length - 1;
        if (onboardingNextLabel) onboardingNextLabel.hidden = isFinalStep;
        if (onboardingFinishLabel) onboardingFinishLabel.hidden = !isFinalStep;
    }

    function requestGameFocus() {
        worldCanvas?.focus({ preventScroll: true });
        const finePointer = window.matchMedia?.("(pointer: fine)").matches;
        const gameStarted = body.classList.contains("world-started");
        const pauseOpen = document.querySelector("#pause-menu")?.getAttribute("aria-hidden") === "false";
        if (!finePointer || !gameStarted || pauseOpen || !worldCanvas?.requestPointerLock) return;
        try {
            const request = worldCanvas.requestPointerLock();
            if (request && typeof request.catch === "function") request.catch(() => {});
        } catch (_error) {
            // Browsers can require another click on the canvas; the game still works.
        }
    }

    function setOnboardingState(isOpen, options = {}) {
        if (!onboarding) return;

        if (isOpen) {
            onboardingTrigger = document.activeElement;
            if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
            onboarding.hidden = false;
            onboarding.setAttribute("aria-hidden", "false");
            body.classList.add("onboarding-open");
            setOnboardingStep(options.step ?? 0);
            window.dispatchEvent(new CustomEvent("portfolio:onboarding-open", {
                detail: { step: onboardingStep, reason: options.reason || "manual" },
            }));
            requestAnimationFrame(() => onboardingNext?.focus({ preventScroll: true }));
            return;
        }

        onboarding.setAttribute("aria-hidden", "true");
        onboarding.hidden = true;
        body.classList.remove("onboarding-open");
        if (options.remember !== false) rememberOnboarding();
        window.dispatchEvent(new CustomEvent("portfolio:onboarding-close", {
            detail: { completed: Boolean(options.completed), skipped: Boolean(options.skipped) },
        }));
        if (onboardingTrigger instanceof HTMLElement && !body.classList.contains("world-started")) {
            onboardingTrigger.focus({ preventScroll: true });
        } else {
            requestGameFocus();
        }
    }

    function updateStageState(detail = {}) {
        const fallbackTotal = Number.parseInt(progressTotal?.textContent || "6", 10) || 6;
        const total = Math.max(1, Number(detail.total) || fallbackTotal);
        const index = Math.max(1, Math.min(total, Number(detail.index) || 1));

        if (missionStageCurrent) missionStageCurrent.textContent = String(index).padStart(2, "0");
        if (missionStageTotal) missionStageTotal.textContent = String(total).padStart(2, "0");
        if (detail.title && missionStageTitle) missionStageTitle.textContent = String(detail.title);
        if (detail.status && missionStageState) missionStageState.textContent = String(detail.status);
        if (detail.title && mapActiveDestination) mapActiveDestination.textContent = String(detail.title);
        if (detail.status && mapActiveStatus) mapActiveStatus.textContent = String(detail.status);

        missionStageMarkers.forEach((marker, markerIndex) => {
            marker.classList.toggle("is-complete", markerIndex + 1 < index);
            marker.classList.toggle("is-active", markerIndex + 1 === index);
        });
        body.dataset.missionStage = String(detail.id || index);
    }

    function updateGuidanceState(detail = {}) {
        const enabled = detail.enabled !== false;
        if (guidanceToggle) {
            guidanceToggle.setAttribute("aria-pressed", enabled ? "true" : "false");
            guidanceToggle.classList.toggle("is-off", !enabled);
        }
        if (guidanceToggleState) {
            guidanceToggleState.textContent = enabled
                ? (labels.light_corridor_on || (body.dataset.lang === "fa" ? "روشن · اختیاری" : "ON · OPTIONAL"))
                : (labels.light_corridor_off || (body.dataset.lang === "fa" ? "خاموش" : "OFF"));
        }
        body.classList.toggle("guidance-enabled", enabled);
        body.dataset.guidanceTarget = String(detail.id || "complete");
        if (detail.id === "profile-intro") {
            if (missionStageCurrent) missionStageCurrent.textContent = "00";
            if (missionStageTotal) missionStageTotal.textContent = String(detail.total || 6).padStart(2, "0");
            if (missionStageTitle && detail.title) missionStageTitle.textContent = String(detail.title);
            if (missionStageState && detail.status) missionStageState.textContent = String(detail.status);
            if (mapActiveDestination && detail.title) mapActiveDestination.textContent = String(detail.title);
            if (mapActiveStatus && detail.status) mapActiveStatus.textContent = String(detail.status);
            missionStageMarkers.forEach((marker) => marker.classList.remove("is-active", "is-complete"));
            return;
        }
        if (detail.id && detail.title) updateStageState(detail);
        if (!detail.id) {
            const completed = body.dataset.lang === "fa" ? "مسیر اصلی رزومه کامل شد" : "Core resume route complete";
            if (missionStageTitle) missionStageTitle.textContent = completed;
            if (mapActiveDestination) mapActiveDestination.textContent = completed;
        }
    }

    function setVehiclePrompt(detail = {}) {
        if (!vehiclePrompt) return;
        const visible = Boolean(detail.visible);
        vehiclePrompt.hidden = !visible;
        vehiclePrompt.setAttribute("aria-hidden", visible ? "false" : "true");
        vehiclePrompt.dataset.mode = detail.mode === "exit" ? "exit" : "enter";
        if (detail.text && vehiclePromptText) vehiclePromptText.textContent = String(detail.text);
    }

    function updateVehicleState(detail = {}) {
        if (Object.prototype.hasOwnProperty.call(detail, "active")) {
            const active = Boolean(detail.active);
            body.classList.toggle("vehicle-active", active);
            if (vehicleHud) {
                vehicleHud.hidden = !active;
                vehicleHud.setAttribute("aria-hidden", active ? "false" : "true");
            }
            if (mobileVehicleControls) mobileVehicleControls.setAttribute("aria-hidden", active ? "false" : "true");
            if (active) setVehiclePrompt({ visible: false });
        }

        if (detail.speed !== undefined) {
            const speed = Math.max(0, Math.min(260, Number(detail.speed) || 0));
            if (vehicleSpeed) vehicleSpeed.textContent = String(Math.round(speed)).padStart(3, "0");
            if (vehicleSpeedNeedle) {
                const angle = -75 + (Math.min(220, speed) / 220) * 150;
                vehicleSpeedNeedle.style.transform = `translateX(-50%) rotate(${angle.toFixed(1)}deg)`;
            }
        }
        if (detail.signsCurrent !== undefined && vehicleSignsCurrent) vehicleSignsCurrent.textContent = String(Math.max(0, Number(detail.signsCurrent) || 0));
        if (detail.signsTotal !== undefined && vehicleSignsTotal) vehicleSignsTotal.textContent = String(Math.max(0, Number(detail.signsTotal) || 0));
        if (detail.routeProgress !== undefined) {
            const rawProgress = Number(detail.routeProgress) || 0;
            const percentage = Math.max(0, Math.min(100, rawProgress <= 1 ? rawProgress * 100 : rawProgress));
            if (vehicleRouteProgress) vehicleRouteProgress.style.width = `${percentage.toFixed(1)}%`;
            if (vehicleRoutePercent) vehicleRoutePercent.textContent = `${Math.round(percentage)}%`;
        }
        if (detail.camera) body.dataset.vehicleCamera = String(detail.camera);
    }

    function updateCityMissionState(detail = {}, phase = "active") {
        const missionId = String(detail.mission || "");
        const missionIndex = cityMissionOrder.indexOf(missionId);
        if (missionIndex < 0) return;
        const status = phase === "complete"
            ? (body.dataset.lang === "fa" ? "مرحله کامل شد" : "STAGE COMPLETE")
            : phase === "step"
                ? (body.dataset.lang === "fa" ? `گام ${Number(detail.step) + 1}` : `STEP ${Number(detail.step) + 1}`)
                : (body.dataset.lang === "fa" ? "مرحله فعال" : "STAGE ACTIVE");
        updateStageState({
            id: missionId,
            index: missionIndex + 1,
            total: cityMissionOrder.length,
            title: cityMissionTitles[missionId],
            status,
        });
    }

    function syncVehicleBridgeHud() {
        if (!vehicleBridgeHud || vehicleBridgeHud.hidden) return;
        const values = [...vehicleBridgeHud.querySelectorAll("strong")].map((node) => node.textContent.trim());
        const speedMatch = values[0]?.match(/[\d.]+/);
        const routeMatch = values[1]?.match(/(\d+)\s*\/\s*(\d+)/);
        const state = { active: true };
        if (speedMatch) state.speed = Number(speedMatch[0]);
        if (routeMatch) {
            state.signsCurrent = Number(routeMatch[1]);
            state.signsTotal = Number(routeMatch[2]);
            state.routeProgress = Number(routeMatch[2]) > 0 ? Number(routeMatch[1]) / Number(routeMatch[2]) : 0;
        }
        updateVehicleState(state);
    }

    if (vehicleBridgeHud) {
        new MutationObserver(syncVehicleBridgeHud).observe(vehicleBridgeHud, {
            attributes: true,
            attributeFilter: ["hidden"],
            childList: true,
            characterData: true,
            subtree: true,
        });
    }

    async function shareResume() {
        const shareData = {
            title: resumeData.meta?.title || document.title,
            text: resumeData.meta?.description || "",
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                return;
            }
            await navigator.clipboard.writeText(window.location.href);
            showToast(labels.link_copied || (body.dataset.lang === "fa" ? "لینک کپی شد." : "Link copied."));
        } catch (error) {
            if (error?.name !== "AbortError") {
                showToast(labels.copy_failed || (body.dataset.lang === "fa" ? "کپی لینک ممکن نشد." : "Could not copy the link."));
            }
        }
    }

    function supportsWebGL() {
        try {
            const canvas = document.createElement("canvas");
            return Boolean(
                window.WebGLRenderingContext
                && (canvas.getContext("webgl2") || canvas.getContext("webgl")),
            );
        } catch (_error) {
            return false;
        }
    }

    function showWebGLFallback() {
        body.classList.add("no-webgl");
        if (fallback) fallback.hidden = false;
        if (bootScreen) bootScreen.classList.add("is-exiting");
    }

    document.addEventListener("click", (event) => {
        const actionTarget = event.target.closest("[data-action]");
        if (!actionTarget) return;

        const action = actionTarget.dataset.action;
        if (action === "open-resume") {
            event.preventDefault();
            setResumeState(true, actionTarget.dataset.resumeTarget || null);
        } else if (action === "close-resume") {
            event.preventDefault();
            setResumeState(false);
        } else if (action === "share-resume") {
            event.preventDefault();
            void shareResume();
        } else if (action === "show-onboarding") {
            event.preventDefault();
            setOnboardingState(true, { reason: "help" });
        } else if (action === "open-project-cinema") {
            event.preventDefault();
            openProjectCinema(actionTarget.dataset.projectId, actionTarget);
        } else if (action === "close-project-cinema") {
            event.preventDefault();
            closeProjectCinema();
        }
    });

    projectCinemaPlay?.addEventListener("click", () => {
        if (cinemaState.playing) pauseCinema();
        else playCinema();
    });
    projectCinemaRestart?.addEventListener("click", () => {
        cinemaState.elapsed = 0;
        renderCinemaFrame(true);
        playCinema();
    });
    projectCinemaScrubber?.addEventListener("input", () => {
        cinemaState.elapsed = Number(projectCinemaScrubber.value) || 0;
        cinemaState.lastTimestamp = null;
        renderCinemaFrame(true);
    });

    ["#start-tour", "#start-explore"].forEach((selector) => {
        document.querySelector(selector)?.addEventListener("click", () => {
            if (hasSeenOnboarding()) return;
            window.setTimeout(() => setOnboardingState(true, { reason: "first-start" }), 180);
        });
    });

    onboardingPrevious?.addEventListener("click", () => setOnboardingStep(onboardingStep - 1));
    onboardingNext?.addEventListener("click", () => {
        if (onboardingStep < onboardingSteps.length - 1) {
            setOnboardingStep(onboardingStep + 1);
            return;
        }
        setOnboardingState(false, { completed: true });
    });
    onboardingSkip?.addEventListener("click", () => setOnboardingState(false, { skipped: true }));

    document.querySelector("#map-list")?.addEventListener("click", (event) => {
        const destination = event.target.closest("button[data-zone]");
        if (!destination) return;
        destination.parentElement?.querySelectorAll("button[data-zone]").forEach((button) => {
            button.classList.toggle("is-active", button === destination);
        });
        const title = destination.querySelector(".map-list__copy strong")?.textContent?.trim();
        if (title && mapActiveDestination) mapActiveDestination.textContent = title;
        if (mapActiveStatus) {
            mapActiveStatus.textContent = body.dataset.lang === "fa" ? "مقصد روی HUD ثبت شد" : "Destination pinned to HUD";
        }
    });

    const vehicleKeyByAction = {
        "vehicle-steer-left": { code: "KeyA", key: "a" },
        "vehicle-steer-right": { code: "KeyD", key: "d" },
        "vehicle-throttle": { code: "KeyW", key: "w" },
        "vehicle-brake": { code: "KeyS", key: "s" },
    };

    function dispatchVehicleKey(action, pressed) {
        const keyBinding = vehicleKeyByAction[action];
        if (!keyBinding) return;
        window.dispatchEvent(new KeyboardEvent(pressed ? "keydown" : "keyup", {
            bubbles: true,
            cancelable: true,
            code: keyBinding.code,
            key: keyBinding.key,
        }));
    }

    document.querySelectorAll("[data-ui-bridge='true'][data-game-action]").forEach((control) => {
        const action = control.dataset.gameAction;
        if (!action) return;

        if (control.dataset.gameHold === "true") {
            const release = (event) => {
                if (!control.classList.contains("is-pressed")) return;
                control.classList.remove("is-pressed");
                window.dispatchEvent(new CustomEvent("portfolio:control", {
                    detail: { action, pressed: false, pointerId: event.pointerId },
                }));
                dispatchVehicleKey(action, false);
            };
            control.addEventListener("pointerdown", (event) => {
                event.preventDefault();
                control.classList.add("is-pressed");
                try { control.setPointerCapture(event.pointerId); } catch (_error) { /* optional */ }
                window.dispatchEvent(new CustomEvent("portfolio:control", {
                    detail: { action, pressed: true, pointerId: event.pointerId },
                }));
                dispatchVehicleKey(action, true);
            });
            ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
                control.addEventListener(eventName, release);
            });
            return;
        }

        control.addEventListener("click", () => {
            window.dispatchEvent(new CustomEvent("portfolio:game-action", {
                detail: { action, source: control.id || "city-ui" },
            }));
        });
    });

    document.querySelector(".skip-link")?.addEventListener("click", (event) => {
        event.preventDefault();
        setResumeState(true, "resume-about");
    });

    resumePanel?.querySelectorAll(".resume-toc a").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            target?.scrollIntoView({ behavior: "smooth", block: "start" });
            if (target?.id) history.replaceState(null, "", `#${target.id}`);
        });
    });

    function openResumeHash() {
        if (!window.location.hash || !resumePanel) return;
        const target = document.getElementById(window.location.hash.slice(1));
        if (target && resumePanel.contains(target)) setResumeState(true, target.id);
    }

    window.addEventListener("hashchange", openResumeHash);
    window.requestAnimationFrame(openResumeHash);

    document.addEventListener("keydown", (event) => {
        if (projectCinema && !projectCinema.hidden) {
            event.stopImmediatePropagation();
            if (event.key === "Escape") {
                event.preventDefault();
                closeProjectCinema();
                return;
            }
            if (event.code === "Space" && event.target !== projectCinemaScrubber) {
                event.preventDefault();
                if (cinemaState.playing) pauseCinema();
                else playCinema();
                return;
            }
            if (event.key !== "Tab") return;
            const focusable = [...projectCinemaScreen.querySelectorAll(
                "button:not([disabled]), a[href]:not([hidden]), input:not([disabled]), [tabindex]:not([tabindex='-1'])",
            )].filter((element) => !element.hidden && element.offsetParent !== null);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
            return;
        }

        if (onboarding?.getAttribute("aria-hidden") === "false") {
            event.stopImmediatePropagation();
            if (event.key === "Escape") {
                event.preventDefault();
                setOnboardingState(false, { skipped: true });
                return;
            }
            if (event.key === "ArrowRight" || event.key === "PageDown") {
                event.preventDefault();
                if (onboardingStep < onboardingSteps.length - 1) setOnboardingStep(onboardingStep + 1);
                return;
            }
            if (event.key === "ArrowLeft" || event.key === "PageUp") {
                event.preventDefault();
                setOnboardingStep(onboardingStep - 1);
                return;
            }
            if (event.key !== "Tab") {
                event.preventDefault();
                return;
            }

            const onboardingFocusable = [...onboarding.querySelectorAll(
                "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])",
            )].filter((element) => !element.hidden && element.offsetParent !== null);
            if (!onboardingFocusable.length) return;
            const first = onboardingFocusable[0];
            const last = onboardingFocusable[onboardingFocusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
            return;
        }

        if (event.key === "Escape" && resumePanel?.getAttribute("aria-hidden") === "false") {
            event.preventDefault();
            event.stopImmediatePropagation();
            setResumeState(false);
        }

        if (event.key !== "Tab" || resumePanel?.getAttribute("aria-hidden") !== "false") return;
        const focusable = [...resumeSurface.querySelectorAll(
            "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
        )].filter((element) => !element.hidden && element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }, true);

    if ("IntersectionObserver" in window && resumeDocument) {
        const tocLinks = [...resumePanel.querySelectorAll(".resume-toc a")];
        const sectionById = new Map(tocLinks.map((link) => [link.hash.slice(1), link]));
        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            tocLinks.forEach((link) => link.classList.remove("is-active"));
            sectionById.get(visible.target.id)?.classList.add("is-active");
        }, {
            root: resumeDocument,
            rootMargin: "-15% 0px -65%",
            threshold: [0.05, 0.25, 0.5],
        });
        sectionById.forEach((_link, id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
    }

    window.addEventListener("portfolio:webgl-error", showWebGLFallback);
    window.addEventListener("portfolio:webgl-failure", showWebGLFallback);
    window.addEventListener("portfolio:mission-stage", (event) => updateStageState(event.detail || {}));
    window.addEventListener("portfolio:guidance-state", (event) => updateGuidanceState(event.detail || {}));
    window.addEventListener("portfolio:vehicle-state", (event) => updateVehicleState(event.detail || {}));
    window.addEventListener("portfolio:vehicle-prompt", (event) => setVehiclePrompt(event.detail || {}));
    window.addEventListener("portfolio:vehicle-enter", (event) => updateVehicleState({ active: true, camera: event.detail?.camera }));
    window.addEventListener("portfolio:vehicle-exit", () => updateVehicleState({ active: false, speed: 0 }));
    window.addEventListener("portfolio:vehicle-camera", (event) => updateVehicleState({ camera: event.detail?.camera }));
    window.addEventListener("portfolio:road-sign-recognized", (event) => updateVehicleState({
        signsCurrent: event.detail?.checkpoint,
        signsTotal: event.detail?.total,
        routeProgress: Number(event.detail?.total) > 0 ? Number(event.detail?.checkpoint) / Number(event.detail?.total) : 0,
    }));
    window.addEventListener("portfolio:city-mission-start", (event) => updateCityMissionState(event.detail || {}, "active"));
    window.addEventListener("portfolio:city-mission-step", (event) => updateCityMissionState(event.detail || {}, "step"));
    window.addEventListener("portfolio:city-mission-complete", (event) => updateCityMissionState(event.detail || {}, "complete"));
    window.addEventListener("portfolio:open-project-cinema", (event) => {
        openProjectCinema(event.detail?.projectId, event.detail?.trigger || null);
    });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && cinemaState.playing) pauseCinema();
    });
    document.querySelector("#world-module")?.addEventListener("error", showWebGLFallback);
    window.addEventListener("offline", () => showToast(labels.offline || (body.dataset.lang === "fa" ? "اتصال اینترنت قطع است؛ رزومه همچنان در دسترس است." : "You are offline; the resume remains available.")));

    window.portfolioUI = Object.freeze({
        openResume: (targetId) => setResumeState(true, targetId),
        closeResume: () => setResumeState(false),
        showToast,
        showWebGLFallback,
        showOnboarding: (step = 0) => setOnboardingState(true, { step, reason: "api" }),
        closeOnboarding: (completed = false) => setOnboardingState(false, { completed }),
        updateMissionStage: updateStageState,
        updateVehicleState,
        setVehiclePrompt,
        openProjectCinema,
        closeProjectCinema,
        resumeData,
    });

    // Shareable film links are useful for reviewers who want to jump straight
    // to one project without first navigating the 3D city.
    const requestedFilm = new URLSearchParams(window.location.search).get("film");
    if (requestedFilm && cinemaProjectById(requestedFilm)) {
        requestAnimationFrame(() => openProjectCinema(requestedFilm));
    }

    if (!supportsWebGL()) showWebGLFallback();
})();
