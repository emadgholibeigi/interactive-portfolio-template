import * as THREE from "../vendor/three.module.min.js";

const STORAGE_KEY = "-portfolio-world:v3";
const LEGACY_STORAGE_KEY = "-portfolio-world:v2";
const STATE_VERSION = 3;
const PLAYER_RADIUS = 0.36;
const PLAYER_EYE_HEIGHT = 1.68;
const WORLD_RADIUS = 68;
const INTERACTION_DISTANCE = 4.2;
const TWO_PI = Math.PI * 2;
const GRAVITY = 18.5;
const JUMP_VELOCITY = 6.8;
const WALK_SPEED = 4.65;
const SPRINT_SPEED = 8.25;
const DASH_SPEED = 16.5;
const DASH_DURATION = 0.22;
const DASH_COST = 30;
const COMBO_WINDOW = 6.5;
const CIRCUIT_TIME_LIMIT = 52;
const COLLECTIBLE_COUNT = 30;

const FALLBACK_UI = Object.freeze({
  resume_title: "Resume",
  map_title: "Campus map",
  interact: "Press E to inspect {zone}",
  touch_interact: "Inspect {zone}",
  mission_tour: "Next mission: visit {zone}",
  mission_explore: "Explore any lab",
  mission_complete: "Campus tour complete",
  evidence_collected: "Evidence collected: {zone}",
  evidence_already_collected: "{zone} is already in your dossier",
  progress: "{current} of {total}",
  visited: "Visited",
  unvisited: "Not visited",
  fast_travel: "Fast travel to {zone}",
  arrived: "Arrived at {zone}",
  controls_desktop: "WASD move · mouse look · Shift sprint · Space jump · Q boost · E inspect · R career rush",
  controls_touch: "Move with the stick, drag to look, and use Jump, Boost and Rush",
  pointer_lock_hint: "Click the world to resume mouse look",
  paused: "Paused",
  reset_done: "Position reset",
  auto_walk_on: "Comfort walk started",
  auto_walk_off: "Comfort walk stopped",
  no_destination: "No remaining destination",
  quality: "Quality: {value}",
  quality_low: "Low",
  quality_medium: "Medium",
  quality_high: "High",
  sound: "Sound: {value}",
  sound_on: "On",
  sound_off: "Off",
  webgl_error: "3D is unavailable on this device. The complete resume is still available.",
  webgl_lost: "The 3D context was lost. Your progress has been saved.",
  webgl_restored: "3D rendering restored",
  section_profile: "Profile",
  section_contact: "Contact",
  section_stats: "Highlights",
  section_skills: "Skills",
  section_experience: "Experience",
  section_projects: "Projects",
  section_education: "Education",
  section_publication: "Publication",
  section_languages: "Languages",
  details: "Details",
  optional_challenge: "Optional interactive challenge",
  start_challenge: "Start challenge",
  replay_challenge: "Replay challenge",
  challenge_complete: "Challenge complete",
  research_challenge_title: "Visual comparison puzzle",
  research_challenge_instruction: "Compare Before and After, then select the three changed tiles in the After image.",
  research_before: "Before",
  research_after: "After",
  research_correct: "Correct — {remaining} remaining",
  research_wrong: "That tile did not change. Try another.",
  mobility_challenge_title: "City driving challenge",
  mobility_challenge_instruction: "The target is speed limit 60. Select it despite rain and visual degradation.",
  mobility_correct: "Correct. The target sign was recognized.",
  mobility_wrong: "Not this sign. Inspect the degraded choices and try again.",
  challenge_status_complete: "Completed",
  full_resume_hint: "Every item remains readable without completing a challenge",
  core_title: "Portfolio Core",
  core_prompt: "Open the portfolio",
  close: "Close",
  game_score: "Score",
  game_level: "Level",
  game_energy: "Boost",
  game_shards: "Insight shards",
  game_combo: "Combo",
  game_checkpoint: "Checkpoint reached: {zone}",
  game_collect: "+{score} insight",
  game_level_up: "LEVEL UP · {level}",
  game_jump: "Jump",
  game_boost: "Boost",
  game_rush: "Rush",
  game_boost_ready: "BOOST READY",
  game_boost_empty: "Boost is recharging",
  game_circuit_title: "CAREER RUSH",
  game_circuit_start: "Career Rush started — follow the glowing skill gates",
  game_circuit_gate: "Gate {current}/{total} · {skill}",
  game_circuit_complete: "Career Rush complete · {time}s · +{score}",
  game_circuit_failed: "Time expired — press R to try again",
  game_quest_guided: "Reach the highlighted lab, collect insights, then inspect its console",
  game_quest_explore: "Explore, collect insight shards and discover all career checkpoints",
  game_reward: "Achievement unlocked: {reward}",
  game_reward_scout: "Campus Pathfinder",
  game_reward_collector: "Insight Hunter",
  game_reward_speed: "Career Sprinter",
  game_reward_complete: "Full-Stack Explorer",
  city_map_hint: "Press M to open the city map",
  city_map_hint_touch: "Tap MAP to open the city map",
  city_tutorial: "City guide",
  city_tutorial_body: "Follow the road signs and mission beacons. Press M for the city map, E to interact, F to enter or exit a vehicle, and C to change the driving camera.",
  city_tutorial_touch: "Use the joystick to move, drag to look, tap MAP for the city map, and use the action button to interact. In a vehicle, use CAMERA and EXIT.",
  city_mission: "City mission",
  city_mission_complete: "MISSION COMPLETE · {mission} · +{score}",
  city_mission_retry: "Mission failed — retry from its landmark",
  city_enter_vehicle: "Enter test vehicle",
  city_exit_vehicle: "Exit vehicle",
  city_camera: "Camera",
  city_cockpit: "Cockpit",
  city_chase: "Chase",
  city_speed: "Speed",
  city_route: "Route",
  city_sign: "Sign recognized: {sign}",
  city_drive_start: "Driving challenge started — pass every checkpoint before time expires",
  city_drive_finish: "Road test complete",
  city_simulation_note: "Fictional gameplay only: all names, roles, scores, scans and transactions are sample data created for this demo. They do not represent real people or transactions.",
  city_non_clinical_note: "Fictional non-clinical gameplay only: every record, field, routing and audit detail is an invented workflow example, not a documented product capability. No patient data, diagnosis, medical advice or treatment is provided.",
  city_metro_start: "Career Line departing — ride to the rooftop course",
  city_parkour_start: "Reach every rooftop beacon to unlock the finale",
  city_finale: "Smart City portfolio restored",
});

const GAME_TRANSLATIONS = Object.freeze({
  en: {
    controls_desktop: FALLBACK_UI.controls_desktop,
    controls_touch: FALLBACK_UI.controls_touch,
  },
  fa: {
    controls_desktop: "WASD حرکت · ماوس نگاه · Shift دویدن · Space پرش · Q بوست · E بررسی · R رقابت",
    controls_touch: "با جوی‌استیک حرکت کن، برای نگاه بکش و از پرش، بوست و رقابت استفاده کن",
    game_score: "امتیاز",
    game_level: "سطح",
    game_energy: "بوست",
    game_shards: "داده‌های الهام",
    game_combo: "کمبو",
    game_checkpoint: "ایست بازرسی فتح شد: {zone}",
    game_collect: "+{score} داده",
    game_level_up: "ارتقای سطح · {level}",
    game_jump: "پرش",
    game_boost: "بوست",
    game_rush: "رقابت",
    game_boost_ready: "بوست آماده است",
    game_boost_empty: "بوست در حال شارژ است",
    game_circuit_title: "رقابت مسیر شغلی",
    game_circuit_start: "رقابت شروع شد؛ دروازه‌های مهارت را دنبال کن",
    game_circuit_gate: "دروازه {current} از {total} · {skill}",
    game_circuit_complete: "مسیر کامل شد · {time} ثانیه · +{score}",
    game_circuit_failed: "زمان تمام شد؛ برای تلاش دوباره R را بزن",
    game_quest_guided: "به آزمایشگاه مشخص‌شده برس، داده‌ها را جمع کن و کنسول را بررسی کن",
    game_quest_explore: "کاوش کن، داده‌ها را بگیر و همه ایست‌ها را فتح کن",
    game_reward: "دستاورد آزاد شد: {reward}",
    game_reward_scout: "مسیر‌یاب پردیس",
    game_reward_collector: "شکارچی داده",
    game_reward_speed: "دونده مسیر شغلی",
    game_reward_complete: "کاوشگر فول‌استک",
    city_map_hint: "برای باز کردن نقشهٔ شهر کلید M را بزن",
    city_map_hint_touch: "برای باز کردن نقشهٔ شهر دکمهٔ MAP را لمس کن",
    city_tutorial: "راهنمای شهر",
    city_tutorial_body: "تابلوها و نشانگر مأموریت را دنبال کن. M نقشه، E تعامل، F سوار یا پیاده‌شدن و C تغییر دوربین رانندگی است.",
    city_tutorial_touch: "با جوی‌استیک حرکت کن، برای نگاه صفحه را بکش، برای نقشه MAP و برای تعامل دکمهٔ عملیات را لمس کن. داخل خودرو از CAMERA و EXIT استفاده کن.",
    city_mission: "مأموریت شهری",
    city_mission_complete: "مأموریت کامل · {mission} · +{score}",
    city_mission_retry: "مأموریت ناموفق بود؛ از نشان همان بخش دوباره تلاش کن",
    city_enter_vehicle: "سوار خودروی آزمایش شو",
    city_exit_vehicle: "پیاده شو",
    city_camera: "دوربین",
    city_cockpit: "داخل کابین",
    city_chase: "تعقیبی",
    city_speed: "سرعت",
    city_route: "مسیر",
    city_sign: "تابلو شناسایی شد: {sign}",
    city_drive_start: "چالش رانندگی شروع شد؛ پیش از پایان زمان به همهٔ ایست‌ها برس",
    city_drive_finish: "آزمون جاده کامل شد",
    city_simulation_note: "این فعالیت کاملاً نمونه و خیالی است؛ نام‌ها، نقش‌ها، امتیازها و رویدادها به افراد یا تراکنش‌های واقعی اشاره نمی‌کنند.",
    city_non_clinical_note: "این گردش‌کار صرفاً نمایشی است؛ دادهٔ بیمار، تشخیص، توصیه یا درمان پزشکی ارائه نمی‌شود.",
    city_metro_start: "خط مسیر حرفه‌ای حرکت کرد؛ تا مسیر پشت‌بام همراه قطار بمان",
    city_parkour_start: "برای باز کردن پایان بازی به تمام نشانگرهای پشت‌بام برس",
    city_finale: "کاوش شهر کامل شد",
  },
});

const CIRCUIT_SKILLS = Object.freeze([
  { en: "Plan", fa: "برنامه‌ریزی" },
  { en: "Design", fa: "طراحی" },
  { en: "Build", fa: "ساخت" },
  { en: "Integrate", fa: "یکپارچه‌سازی" },
  { en: "Validate", fa: "اعتبارسنجی" },
  { en: "Deploy", fa: "استقرار" },
  { en: "Document", fa: "مستندسازی" },
  { en: "Improve", fa: "بهبود" },
]);

const SECTION_ORDER = [
  "profile",
  "stats",
  "skills",
  "experience",
  "projects",
  "education",
  "publication",
  "languages",
  "contact",
];

const SECTION_LABEL_KEYS = Object.freeze({
  profile: "section_profile",
  contact: "section_contact",
  stats: "section_stats",
  skills: "section_skills",
  experience: "section_experience",
  projects: "section_projects",
  education: "section_education",
  publication: "section_publication",
  publications: "section_publication",
  languages: "section_languages",
});

const UI_ALIASES = Object.freeze({
  resume_title: "classic_resume",
  map_title: "campus_map",
  touch_interact: "interact",
  mission_tour: "labels.objective",
  mission_explore: "labels.objective",
  evidence_collected: "evidence_modules",
  controls_desktop: "controls.desktop.move",
  controls_touch: "touch_hint",
  pointer_lock_hint: "controls.desktop.look",
  webgl_error: "webgl_fallback_body",
  core_title: "profile.title",
  close: "close",
});

const DEFAULT_ZONES = Object.freeze([
  { id: "research", title: "Ideas Lab", color: "#59d8ff" },
  { id: "mobility", title: "City District", color: "#ffb54a" },
  { id: "human-ai", title: "Design Workshop", color: "#c58cff" },
  { id: "health-language", title: "Community Center", color: "#50e3a4" },
  { id: "product", title: "Project Gallery", color: "#ff718d" },
  { id: "academy", title: "Learning Hub", color: "#ffd95a" },
]);

function $(selector) {
  return document.querySelector(selector);
}

/*
 * Smart City campaign
 * -------------------
 * This layer deliberately reuses the portfolio world's persistence, accessibility,
 * dossier and scoring contracts while replacing the former pavilion layout with a
 * believable, daylight city. Everything is procedural so the experience stays fast
 * and self-contained on desktop, tablet and mobile.
 */
function installSmartCityLayer() {
const CITY_ZONE_LAYOUT = Object.freeze({
  profile: {
    position: [0, 10],
    title: { en: "Smart City Arrival Hub", fa: "مرکز ورود به شهر هوشمند" },
    subtitle: { en: "Profile, highlights and the live city network", fa: "معرفی، دستاوردها و شبکهٔ زندهٔ شهر" },
  },
  skills: {
    position: [-19, -23],
    title: { en: "Skills Studio", fa: "کارگاه مهارت‌ها" },
    subtitle: { en: "Try the sample project workflow", fa: "گردش‌کار نمونهٔ پروژه را امتحان کن" },
  },
  experience: {
    position: [23, -22],
    title: { en: "Experience Avenue", fa: "خیابان تجربه‌ها" },
    subtitle: { en: "Explore the city route and add your experience", fa: "مسیر شهر را کاوش و تجربه‌های خود را اضافه کن" },
  },
  projects: {
    position: [-31, 2],
    title: { en: "Project Gallery", fa: "گالری پروژه‌ها" },
    subtitle: { en: "Explore the sample team and service-center missions", fa: "مأموریت‌های نمونهٔ مدیریت تیم و مرکز خدمات را کاوش کن" },
  },
  research: {
    position: [25, 26],
    title: { en: "Creative Lab", fa: "آزمایشگاه خلاقیت" },
    subtitle: { en: "Try the optional visual comparison puzzle", fa: "پازل اختیاری مقایسهٔ تصویر را امتحان کن" },
  },
  contact: {
    position: [-19, 31],
    title: { en: "Portfolio Hub", fa: "مرکز نمونه‌کار" },
    subtitle: { en: "Explore the portfolio and reach the city finale", fa: "نمونه‌کار را ببین و به پایان مسیر شهر برس" },
  },
});

const CITY_MISSION_META = Object.freeze({
  stadium: {
    title: { en: "Sample Team Challenge", fa: "چالش نمونهٔ مدیریت تیم" },
    zone: "projects",
  },
  "road-drive": {
    title: { en: "City Driving Challenge", fa: "چالش رانندگی شهری" },
    zone: "experience",
  },
  hospital: {
    title: { en: "Service Center Workflow", fa: "گردش‌کار مرکز خدمات" },
    zone: "projects",
  },
  satellite: {
    title: { en: "Visual Comparison Puzzle", fa: "پازل مقایسهٔ تصویری" },
    zone: "research",
  },
  "ai-tower": {
    title: { en: "AI/Data Pipeline", fa: "خط هوش مصنوعی و داده" },
    zone: "skills",
  },
  "metro-finale": {
    title: { en: "Career Line & Rooftop Finale", fa: "خط مسیر حرفه‌ای و پایان پشت‌بام" },
    zone: "contact",
  },
});

const CITY_MISSION_ORDER = Object.freeze([
  "ai-tower",
  "road-drive",
  "stadium",
  "hospital",
  "satellite",
  "metro-finale",
]);

const CITY_STAGE_MAP = Object.freeze({
  stadium: {
    destination: [-27.7, 3],
    focus: [-30.8, 3],
    subtitle: {
      en: "Enter the stadium and try the fictional team-management challenge",
      fa: "وارد استادیوم شو و چالش ساختگی مدیریت تیم را امتحان کن",
    },
  },
  "road-drive": {
    destination: [19.5, -19.2],
    focus: [19.5, -22.2],
    subtitle: {
      en: "Drive the test car and actively classify six degraded road signs",
      fa: "خودروی آزمایش را بران و شش تابلوی تخریب‌شده را فعالانه دسته‌بندی کن",
    },
  },
  hospital: {
    destination: [14, 6.7],
    focus: [14, 9.4],
    subtitle: {
      en: "Complete a fictional, non-clinical software-workflow safety exercise",
      fa: "یک تمرین ساختگی و غیرکلینیکی ایمنی گردش‌کار نرم‌افزار را کامل کن",
    },
  },
  satellite: {
    destination: [24.7, 26],
    focus: [27.3, 26],
    subtitle: {
      en: "Compare two illustrative scenes and find the visible differences",
      fa: "دو تصویر نمونه را مقایسه کن و تفاوت‌های دیداری را پیدا کن",
    },
  },
  "ai-tower": {
    destination: [-19, -24.8],
    focus: [-19, -22.1],
    subtitle: {
      en: "Assemble the general AI and data pipeline in the correct order",
      fa: "خط عمومی هوش مصنوعی و داده را با ترتیب درست بساز",
    },
  },
  "metro-finale": {
    destination: [-19, 29.6],
    focus: [-19, 32.7],
    subtitle: {
      en: "Ride the Career Line, then finish the seven-beacon rooftop route",
      fa: "سوار خط مسیر حرفه‌ای شو و مسیر هفت‌نشان پشت‌بام را تمام کن",
    },
  },
});

// A small, explicit road graph keeps the optional light corridor on walkable
// streets instead of drawing a misleading straight line through buildings.
const CITY_GUIDE_GRAPH = Object.freeze({
  A: [-29, -25], B: [0, -25], C: [25, -25],
  D: [-29, 0], E: [0, 0], F: [25, 0],
  G: [-29, 34], H: [0, 34], I: [25, 34],
});

const CITY_GUIDE_EDGES = Object.freeze([
  ["A", "B"], ["B", "C"], ["D", "E"], ["E", "F"], ["G", "H"], ["H", "I"],
  ["A", "D"], ["D", "G"], ["B", "E"], ["E", "H"], ["C", "F"], ["F", "I"],
]);

const CITY_GUIDE_DESTINATIONS = Object.freeze({
  "profile-intro": { node: "E", points: [[0, 10], [-5.4, 10]] },
  "ai-tower": { node: "A", points: [[-19, -25], [-19, -22.1]] },
  "road-drive": { node: "C", points: [[19.5, -25], [19.5, -22.2]] },
  stadium: { node: "D", points: [[-29, 3], [-30.8, 3]] },
  hospital: { node: "F", points: [[25, 6], [14, 6], [14, 9.4]] },
  satellite: { node: "I", points: [[25, 26], [27.3, 26]] },
  "metro-finale": { node: "H", points: [[-19, 34], [-19, 32.7]] },
});

const CITY_MISSION_PROJECT = Object.freeze({
  "ai-tower": "demo-project-5",
  "road-drive": "demo-project-2",
  stadium: "demo-project-13",
  hospital: "demo-project-14",
  satellite: "demo-project-1",
  "metro-finale": "demo-project-8",
});

const cityLocalized = (world, value) =>
  value[world.language.startsWith("fa") ? "fa" : "en"] || value.en;

const legacyNormalizeZones = PortfolioWorld.prototype.normalizeZones;
PortfolioWorld.prototype.normalizeZones = function normalizeSmartCityZones() {
  const zones = legacyNormalizeZones.call(this);
  zones.forEach((zone) => {
    const layout = CITY_ZONE_LAYOUT[zone.id];
    if (!layout) {
      return;
    }
    zone.position.set(layout.position[0], 0, layout.position[1]);
    zone.angle = Math.atan2(zone.position.x, zone.position.z);
    zone.interactionPosition.copy(zone.position);
    zone.title = cityLocalized(this, layout.title);
    zone.subtitle = cityLocalized(this, layout.subtitle);
  });
  return zones;
};

const legacyGetSpawnPosition = PortfolioWorld.prototype.getSpawnPosition;
PortfolioWorld.prototype.getSpawnPosition = function getSmartCitySpawnPosition() {
  const spawn = legacyGetSpawnPosition.call(this);
  if (Math.hypot(spawn.x, spawn.z - 11) < 3.5 || spawn.length() < 5) {
    return new THREE.Vector3(0, 0, 21.5);
  }
  return spawn;
};

PortfolioWorld.prototype.cityMaterial = function cityMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.62,
    metalness: options.metalness ?? 0.08,
    emissive: options.emissive || "#000000",
    emissiveIntensity: options.emissiveIntensity || 0,
    transparent: Boolean(options.transparent),
    opacity: options.opacity ?? 1,
  });
};

PortfolioWorld.prototype.cityBox = function cityBox(
  parent,
  size,
  position,
  material,
  options = {},
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.y = options.rotation || 0;
  mesh.castShadow = options.shadow !== false;
  mesh.receiveShadow = options.receive !== false;
  (parent || this.scene).add(mesh);
  if (options.collider) {
    this.obbColliders.push({
      x: position[0],
      z: position[2],
      halfX: size[0] / 2,
      halfZ: size[2] / 2,
      rotation: options.rotation || 0,
    });
  }
  return mesh;
};

PortfolioWorld.prototype.cityCylinder = function cityCylinder(
  parent,
  radii,
  height,
  position,
  material,
  options = {},
) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radii[0], radii[1], height, options.segments || 24),
    material,
  );
  mesh.position.set(position[0], position[1], position[2]);
  mesh.castShadow = options.shadow !== false;
  mesh.receiveShadow = true;
  (parent || this.scene).add(mesh);
  return mesh;
};

PortfolioWorld.prototype.createCampus = function createSmartCity() {
  this.highDetailGroup = new THREE.Group();
  this.highDetailGroup.name = "city-high-detail";
  this.mediumDetailGroup = new THREE.Group();
  this.mediumDetailGroup.name = "city-medium-detail";
  this.scene.add(this.mediumDetailGroup, this.highDetailGroup);
  this.renderer.toneMappingExposure = 0.9;

  const saved = safeStorageRead();
  this.cityMissions = isObject(saved.cityMissions) ? { ...saved.cityMissions } : {};
  this.cityCampaignCompleted = Boolean(saved.cityCampaignCompleted) && CITY_MISSION_ORDER.every(
    (id) => this.cityMissions[id]?.completed,
  );
  // A legacy shard/checkpoint visit must never masquerade as a completed city
  // district. Keep only visits backed by every real mission mapped to that zone.
  this.visited = new Set(Array.from(this.visited).filter((zoneId) => {
    const required = Object.entries(CITY_MISSION_META)
      .filter(([, meta]) => meta.zone === zoneId)
      .map(([id]) => id);
    return required.length > 0 && required.every((id) => this.cityMissions[id]?.completed);
  }));
  this.completed = this.visited;
  this.cityStadiumScans = new Set(
    Array.isArray(saved.cityStadiumScans) ? saved.cityStadiumScans : [],
  );
  this.cityStadiumScan = {
    active: false,
    startedAt: 0,
    remaining: 70,
    candidates: [],
  };
  this.cityMissionActive = "";
  this.cityMissionPanel = null;
  this.cityMissionStep = 0;
  this.cityOnboardingState = null;
  this.cityCinemaPauseState = null;
  this.cityPermanentDisclaimer = null;
  const hasCityProgress = CITY_MISSION_ORDER.some((id) => this.cityMissions[id]?.completed);
  this.cityGuide = {
    enabled: saved.cityGuideEnabled !== false,
    introSeen: saved.cityGuideIntroSeen === true || hasCityProgress,
    pinnedId: "",
    activeId: "",
    route: [],
    group: null,
    pulseMaterials: [],
    lastRouteCheck: 0,
    offRoute: false,
  };
  this.cityActors = { cars: [], drones: [], robots: [], people: [], trafficLights: [] };
  this.cityPlatforms = [];
  this.cityParkourTargets = [];
  this.cityDriveMarkers = [];
  this.cityVehicle = {
    active: false,
    mesh: null,
    speed: 0,
    yaw: 0,
    cameraMode: "cockpit",
    routeIndex: 0,
    remaining: 0,
    startedAt: 0,
    savedPlayer: null,
    pendingSign: null,
    limit: 72,
    deadlineTimer: 0,
  };
  this.cityMetro = { rideActive: false, elapsed: 0, parkourActive: false, target: 0 };

  this.createSky();
  this.createLighting();
  this.cityCreateGroundAndStreets();
  this.cityCreateHub();
  this.cityCreateLandmarks();
  this.cityCreateStreetLife();
  this.cityCreateParkourCourse();
  this.cityCreateMissionInterface();
  this.cityCreateResumeStartGate();
  this.createCollectibles();
  this.cityCreateCollectibleProxies();
  this.createCheckpoints();
  this.createCircuitCourse();
  this.createMissionMarker();
  this.cityUpdateVehicleHud();
  this.updateProgress();
  this.cityBuildGuidanceCorridor(true);
  this.dispatchWorldEvent("portfolio:city-ready", {
    missions: Object.keys(CITY_MISSION_META),
    daylight: true,
    view: "first-person",
    drivingViews: ["cockpit", "chase"],
  });
};

PortfolioWorld.prototype.cityGuidanceRecommendedId = function cityGuidanceRecommendedId() {
  if (!this.cityGuide?.introSeen) return "profile-intro";
  return CITY_MISSION_ORDER.find((id) => !this.cityMissions?.[id]?.completed) || "";
};

PortfolioWorld.prototype.cityGuidanceActiveId = function cityGuidanceActiveId() {
  if (!this.cityGuide) return "";
  const pinned = this.cityGuide.pinnedId;
  if (pinned && CITY_GUIDE_DESTINATIONS[pinned]) return pinned;
  return this.cityGuidanceRecommendedId();
};

PortfolioWorld.prototype.cityGuidanceTitle = function cityGuidanceTitle(id) {
  if (id === "profile-intro") {
    const zone = this.zones?.find((item) => item.id === "profile");
    return this.language.startsWith("fa")
      ? "شروع رزومه · معرفی "
      : "Resume start · Meet ";
  }
  const meta = CITY_MISSION_META[id];
  return meta ? cityLocalized(this, meta.title) : "";
};

PortfolioWorld.prototype.cityGuidanceSegmentClear = function cityGuidanceSegmentClear(from, to) {
  const distance = Math.hypot(to.x - from.x, to.z - from.z);
  const steps = Math.max(1, Math.ceil(distance / 0.8));
  for (let step = 1; step <= steps; step += 1) {
    const ratio = step / steps;
    const x = THREE.MathUtils.lerp(from.x, to.x, ratio);
    const z = THREE.MathUtils.lerp(from.z, to.z, ratio);
    for (const collider of this.circleColliders || []) {
      if (Math.hypot(x - collider.x, z - collider.z) < collider.radius + 0.75) return false;
    }
    for (const collider of this.obbColliders || []) {
      const cosine = Math.cos(-collider.rotation);
      const sine = Math.sin(-collider.rotation);
      const offsetX = x - collider.x;
      const offsetZ = z - collider.z;
      const localX = cosine * offsetX - sine * offsetZ;
      const localZ = sine * offsetX + cosine * offsetZ;
      if (
        Math.abs(localX) < collider.halfX + 0.75 &&
        Math.abs(localZ) < collider.halfZ + 0.75
      ) return false;
    }
  }
  return true;
};

PortfolioWorld.prototype.cityGuidanceRouteTo = function cityGuidanceRouteTo(id) {
  const destination = CITY_GUIDE_DESTINATIONS[id];
  if (!destination || !this.playerPosition) return [];
  const start = new THREE.Vector3(this.playerPosition.x, 0.22, this.playerPosition.z);

  // The opening route is intentionally cinematic: it passes through the
  // START RESUME gate before reaching the real profile console.
  if (id === "profile-intro" && start.z > 8 && Math.abs(start.x) < 12) {
    return [
      start,
      new THREE.Vector3(0, 0.22, 17.5),
      new THREE.Vector3(-3, 0.22, 14),
      new THREE.Vector3(-5.9, 0.22, 10),
      new THREE.Vector3(-5.4, 0.22, 10),
    ].filter((point, index, points) => index === 0 || point.distanceTo(points[index - 1]) > 0.12);
  }

  const nodeNames = Object.keys(CITY_GUIDE_GRAPH);
  const startNode = nodeNames
    .map((name) => {
      const [x, z] = CITY_GUIDE_GRAPH[name];
      const point = new THREE.Vector3(x, 0.22, z);
      return { name, point, distance: point.distanceTo(start) };
    })
    .sort((a, b) => a.distance - b.distance)
    .find((candidate) => this.cityGuidanceSegmentClear(start, candidate.point)) ||
    nodeNames.map((name) => {
      const [x, z] = CITY_GUIDE_GRAPH[name];
      return { name, point: new THREE.Vector3(x, 0.22, z), distance: Math.hypot(x - start.x, z - start.z) };
    }).sort((a, b) => a.distance - b.distance)[0];
  if (!startNode) return [];

  const adjacency = new Map(nodeNames.map((name) => [name, []]));
  CITY_GUIDE_EDGES.forEach(([left, right]) => {
    const a = CITY_GUIDE_GRAPH[left];
    const b = CITY_GUIDE_GRAPH[right];
    const weight = Math.hypot(a[0] - b[0], a[1] - b[1]);
    adjacency.get(left).push({ name: right, weight });
    adjacency.get(right).push({ name: left, weight });
  });
  const distance = new Map(nodeNames.map((name) => [name, Infinity]));
  const previous = new Map();
  const queue = new Set(nodeNames);
  distance.set(startNode.name, 0);
  while (queue.size) {
    const current = [...queue].sort((a, b) => distance.get(a) - distance.get(b))[0];
    queue.delete(current);
    if (current === destination.node) break;
    adjacency.get(current).forEach((edge) => {
      if (!queue.has(edge.name)) return;
      const alternate = distance.get(current) + edge.weight;
      if (alternate < distance.get(edge.name)) {
        distance.set(edge.name, alternate);
        previous.set(edge.name, current);
      }
    });
  }
  const pathNames = [];
  let cursor = destination.node;
  while (cursor) {
    pathNames.unshift(cursor);
    if (cursor === startNode.name) break;
    cursor = previous.get(cursor);
  }
  if (pathNames[0] !== startNode.name) pathNames.unshift(startNode.name);
  const route = [start];
  pathNames.forEach((name) => {
    const [x, z] = CITY_GUIDE_GRAPH[name];
    route.push(new THREE.Vector3(x, 0.22, z));
  });
  destination.points.forEach(([x, z]) => route.push(new THREE.Vector3(x, 0.22, z)));
  return route.filter((point, index, points) => index === 0 || point.distanceTo(points[index - 1]) > 0.18);
};

PortfolioWorld.prototype.cityDisposeGuidanceCorridor = function cityDisposeGuidanceCorridor() {
  const group = this.cityGuide?.group;
  if (!group) return;
  this.scene.remove(group);
  group.traverse((object) => {
    object.geometry?.dispose?.();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.filter(Boolean).forEach((material) => {
      material.map?.dispose?.();
      material.dispose?.();
    });
  });
  this.cityGuide.group = null;
  this.cityGuide.pulseMaterials = [];
};

PortfolioWorld.prototype.cityBuildGuidanceCorridor = function cityBuildGuidanceCorridor(force = false) {
  if (!this.cityGuide) return;
  const id = this.cityGuidanceActiveId();
  if (!force && id === this.cityGuide.activeId && this.cityGuide.group) return;
  this.cityDisposeGuidanceCorridor();
  this.cityGuide.activeId = id;
  this.cityGuide.route = id ? this.cityGuidanceRouteTo(id) : [];
  this.cityGuide.offRoute = false;

  const detail = {
    enabled: Boolean(this.cityGuide.enabled),
    id,
    mission: id === "profile-intro" ? "" : id,
    title: this.cityGuidanceTitle(id),
    index: id === "profile-intro" ? 0 : CITY_MISSION_ORDER.indexOf(id) + 1,
    total: CITY_MISSION_ORDER.length,
    status: this.language.startsWith("fa") ? "راهروی نور آماده است" : "Light corridor ready",
  };
  this.dispatchWorldEvent("portfolio:guidance-state", detail);
  if (!id || !this.cityGuide.route.length) return;

  const group = new THREE.Group();
  group.name = "optional-resume-light-corridor";
  const ribbonMaterial = new THREE.MeshBasicMaterial({
    color: "#49f5da",
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: "#fff087",
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const arrowMaterial = new THREE.MeshBasicMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  this.cityGuide.pulseMaterials = [ribbonMaterial, coreMaterial, arrowMaterial];
  const arrowGeometry = new THREE.BufferGeometry();
  arrowGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
    -0.34, 0, -0.28, 0.34, 0, -0.28, 0, 0, 0.58,
  ], 3));
  arrowGeometry.computeVertexNormals();
  const archTransforms = [];

  for (let index = 1; index < this.cityGuide.route.length; index += 1) {
    const from = this.cityGuide.route[index - 1];
    const to = this.cityGuide.route[index];
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const length = Math.hypot(dx, dz);
    if (length < 0.16) continue;
    const yaw = Math.atan2(dx, dz);
    const middleX = (from.x + to.x) / 2;
    const middleZ = (from.z + to.z) / 2;
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.025, length), ribbonMaterial);
    ribbon.position.set(middleX, 0.205, middleZ);
    ribbon.rotation.y = yaw;
    ribbon.renderOrder = 4;
    group.add(ribbon);
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, length), coreMaterial);
    core.position.set(middleX, 0.225, middleZ);
    core.rotation.y = yaw;
    core.renderOrder = 5;
    group.add(core);
    const spacing = this.quality === "low" ? 3.6 : 2.45;
    for (let along = spacing * 0.55; along < length; along += spacing) {
      const ratio = along / length;
      const arrow = new THREE.Mesh(arrowGeometry, arrowMaterial);
      arrow.position.set(from.x + dx * ratio, 0.255, from.z + dz * ratio);
      arrow.rotation.y = yaw;
      arrow.renderOrder = 6;
      group.add(arrow);
    }
    if (this.quality !== "low") {
      for (let along = 7; along < length; along += 10) {
        const ratio = along / length;
        archTransforms.push({
          x: from.x + dx * ratio,
          z: from.z + dz * ratio,
          yaw,
          normalX: dz / length,
          normalZ: -dx / length,
        });
      }
    }
  }

  if (archTransforms.length) {
    const archMaterial = new THREE.MeshBasicMaterial({
      color: "#65e9ff",
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.cityGuide.pulseMaterials.push(archMaterial);
    const postGeometry = new THREE.BoxGeometry(0.1, 2.35, 0.1);
    const topGeometry = new THREE.BoxGeometry(2.65, 0.1, 0.1);
    const posts = new THREE.InstancedMesh(postGeometry, archMaterial, archTransforms.length * 2);
    const tops = new THREE.InstancedMesh(topGeometry, archMaterial, archTransforms.length);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    archTransforms.forEach((arch, index) => {
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), arch.yaw);
      [-1, 1].forEach((side, sideIndex) => {
        matrix.compose(
          new THREE.Vector3(arch.x + arch.normalX * 1.27 * side, 1.38, arch.z + arch.normalZ * 1.27 * side),
          quaternion,
          scale,
        );
        posts.setMatrixAt(index * 2 + sideIndex, matrix);
      });
      matrix.compose(new THREE.Vector3(arch.x, 2.56, arch.z), quaternion, scale);
      tops.setMatrixAt(index, matrix);
    });
    posts.instanceMatrix.needsUpdate = true;
    tops.instanceMatrix.needsUpdate = true;
    group.add(posts, tops);
  }

  const destination = this.cityGuide.route[this.cityGuide.route.length - 1];
  const beaconMaterial = new THREE.MeshBasicMaterial({
    color: "#ffe561",
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  this.cityGuide.pulseMaterials.push(beaconMaterial);
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 1.15, 3.6, 24, 1, true), beaconMaterial);
  beacon.position.set(destination.x, 1.8, destination.z);
  group.add(beacon);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.09, 8, 40), arrowMaterial);
  ring.position.set(destination.x, 0.34, destination.z);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  const label = this.createLabelSprite(this.cityGuidanceTitle(id), "#20b9ad");
  label.position.set(destination.x, 3.75, destination.z);
  label.scale.set(6.8, 1.35, 1);
  group.add(label);

  group.visible = Boolean(this.cityGuide.enabled && this.started && !this.modal);
  this.scene.add(group);
  this.cityGuide.group = group;
};

PortfolioWorld.prototype.cityCreateResumeStartGate = function cityCreateResumeStartGate() {
  if (this.cityResumeStartGate) return;
  const group = new THREE.Group();
  group.name = "resume-start-gate";
  const frame = this.cityMaterial("#f8fff8", {
    emissive: "#4ee4d0",
    emissiveIntensity: 0.72,
    metalness: 0.35,
    roughness: 0.24,
  });
  this.cityBox(group, [0.18, 3.2, 0.18], [-1.85, 1.6, 17.5], frame, { shadow: false });
  this.cityBox(group, [0.18, 3.2, 0.18], [1.85, 1.6, 17.5], frame, { shadow: false });
  const top = this.cityBox(group, [3.88, 0.18, 0.18], [0, 3.18, 17.5], frame, { shadow: false });
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(2.25, 0.07, 8, 42, Math.PI),
    new THREE.MeshBasicMaterial({
      color: "#ffe66b",
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
    }),
  );
  halo.position.set(0, 3.12, 17.5);
  halo.rotation.z = Math.PI;
  group.add(halo);
  const title = this.language.startsWith("fa")
    ? "شروع رزومه · راهروی نور را دنبال کن"
    : "START RESUME · FOLLOW THE LIGHT";
  const label = this.createLabelSprite(title, "#12a995");
  label.position.set(0, 4.55, 17.5);
  label.scale.set(8.4, 1.55, 1);
  group.add(label);
  this.scene.add(group);
  this.cityResumeStartGate = group;
  this.registerInteraction({
    id: "resume-start-gate",
    kind: "guidance-start",
    title,
    position: new THREE.Vector3(0, 1.2, 17.5),
    mesh: top,
  });
};

PortfolioWorld.prototype.citySetGuideIntroSeen = function citySetGuideIntroSeen() {
  if (!this.cityGuide || this.cityGuide.introSeen) return;
  this.cityGuide.introSeen = true;
  if (this.cityGuide.pinnedId === "profile-intro") this.cityGuide.pinnedId = "";
  this.cityBuildGuidanceCorridor(true);
  this.updateMission?.();
  this.saveState(true);
};

PortfolioWorld.prototype.cityToggleGuidance = function cityToggleGuidance(forceValue) {
  if (!this.cityGuide) return false;
  this.cityGuide.enabled = typeof forceValue === "boolean" ? forceValue : !this.cityGuide.enabled;
  this.cityBuildGuidanceCorridor(true);
  const message = this.cityGuide.enabled
    ? (this.language.startsWith("fa") ? "راهروی نور روشن شد؛ دنبال‌کردنش اختیاری است." : "Light corridor enabled; following it is optional.")
    : (this.language.startsWith("fa") ? "راهروی نور خاموش شد؛ آزادانه شهر را بگرد." : "Light corridor disabled; explore freely.");
  this.toast(message, 3600);
  this.updateMission?.();
  this.saveState(true);
  return this.cityGuide.enabled;
};

PortfolioWorld.prototype.cityPinGuidanceMission = function cityPinGuidanceMission(id) {
  if (!this.cityGuide || !CITY_GUIDE_DESTINATIONS[id]) return false;
  this.cityGuide.pinnedId = id;
  this.cityGuide.enabled = true;
  this.cityBuildGuidanceCorridor(true);
  this.updateMission?.();
  this.saveState(true);
  return true;
};

PortfolioWorld.prototype.cityUpdateGuidance = function cityUpdateGuidance(elapsed) {
  const guide = this.cityGuide;
  if (!guide?.group) return;
  const blocked = Boolean(
    !guide.enabled || !this.started || this.modal || this.paused ||
    this.cityVehicle?.missionActive || this.cityStadiumScan?.active ||
    this.cityMetro?.rideActive || this.cityMetro?.parkourActive
  );
  guide.group.visible = !blocked;
  if (blocked) return;
  const wave = (Math.sin(elapsed * 3.2) + 1) / 2;
  guide.pulseMaterials.forEach((material, index) => {
    const base = index === 0 ? 0.26 : index === 1 ? 0.68 : 0.48;
    material.opacity = Math.min(0.96, base + wave * (index < 2 ? 0.2 : 0.28));
  });
  if (elapsed - guide.lastRouteCheck < 1.2 || guide.route.length < 2) return;
  guide.lastRouteCheck = elapsed;
  let nearest = Infinity;
  for (let index = 1; index < guide.route.length; index += 1) {
    const a = guide.route[index - 1];
    const b = guide.route[index];
    const vx = b.x - a.x;
    const vz = b.z - a.z;
    const lengthSquared = vx * vx + vz * vz || 1;
    const ratio = THREE.MathUtils.clamp(
      ((this.playerPosition.x - a.x) * vx + (this.playerPosition.z - a.z) * vz) / lengthSquared,
      0,
      1,
    );
    nearest = Math.min(nearest, Math.hypot(
      this.playerPosition.x - (a.x + vx * ratio),
      this.playerPosition.z - (a.z + vz * ratio),
    ));
  }
  guide.offRoute = nearest > 6.5;
  if (guide.offRoute) this.cityBuildGuidanceCorridor(true);
};

PortfolioWorld.prototype.createLighting = function createSmartCityLighting() {
  const hemisphere = new THREE.HemisphereLight("#e9f7ff", "#69815b", 1.32);
  this.scene.add(hemisphere);
  this.sunLight = new THREE.DirectionalLight("#fff2d1", 1.85);
  this.sunLight.position.set(-42, 62, -36);
  this.sunLight.castShadow = true;
  this.sunLight.shadow.camera.left = -64;
  this.sunLight.shadow.camera.right = 64;
  this.sunLight.shadow.camera.top = 64;
  this.sunLight.shadow.camera.bottom = -64;
  this.sunLight.shadow.camera.near = 1;
  this.sunLight.shadow.camera.far = 145;
  this.sunLight.shadow.bias = -0.00022;
  this.scene.add(this.sunLight);
  const plazaFill = new THREE.PointLight("#78e4d4", 3.8, 20, 2);
  plazaFill.position.set(0, 4.5, 10);
  plazaFill.name = "smart-city-hub-light";
  this.mediumDetailGroup.add(plazaFill);
};

PortfolioWorld.prototype.cityCreateGroundAndStreets = function cityCreateGroundAndStreets() {
  const grass = this.cityMaterial("#79b968", { roughness: 0.96 });
  const base = new THREE.Mesh(new THREE.CircleGeometry(78, 96), grass);
  base.rotation.x = -Math.PI / 2;
  base.receiveShadow = true;
  this.scene.add(base);

  const concrete = this.cityMaterial("#d8d9d2", { roughness: 0.88 });
  this.cityBox(this.scene, [108, 0.16, 108], [0, 0.02, 0], concrete, { shadow: false });

  const asphalt = this.cityMaterial("#59636a", { roughness: 0.91 });
  const roads = [
    [10, 0.12, 108, 0, 0.13, 0],
    [10, 0.12, 108, 25, 0.14, 0],
    [10, 0.12, 108, -29, 0.14, 0],
    [108, 0.12, 10, 0, 0.15, 0],
    [108, 0.12, 10, 0, 0.15, -25],
    [108, 0.12, 10, 0, 0.15, 34],
  ];
  roads.forEach(([w, h, d, x, y, z]) =>
    this.cityBox(this.scene, [w, h, d], [x, y, z], asphalt, { shadow: false }),
  );

  const lane = new THREE.MeshBasicMaterial({ color: "#f7efc9" });
  const dashTransforms = [];
  [0, 25, -29].forEach((x) => {
    for (let step = -48; step <= 48; step += 7) {
      dashTransforms.push({ x, z: step, rotation: 0 });
    }
  });
  [0, -25, 34].forEach((z) => {
    for (let step = -48; step <= 48; step += 7) {
      dashTransforms.push({ x: step, z, rotation: Math.PI / 2 });
    }
  });
  const dashMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.16, 0.025, 3.6),
    lane,
    dashTransforms.length,
  );
  const dashMatrix = new THREE.Matrix4();
  const dashQuaternion = new THREE.Quaternion();
  dashTransforms.forEach((transform, index) => {
    dashQuaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), transform.rotation);
    dashMatrix.compose(
      new THREE.Vector3(transform.x, 0.225, transform.z),
      dashQuaternion,
      new THREE.Vector3(1, 1, 1),
    );
    dashMesh.setMatrixAt(index, dashMatrix);
  });
  dashMesh.receiveShadow = false;
  dashMesh.frustumCulled = false;
  this.scene.add(dashMesh);

  const sidewalk = this.cityMaterial("#eff0e9", { roughness: 0.9 });
  [-6, 6, 19, 31, -23, -35].forEach((x) =>
    this.cityBox(this.scene, [1.15, 0.2, 108], [x, 0.18, 0], sidewalk, { shadow: false }),
  );
  [-6, 6, -19, -31, 28, 40].forEach((z) =>
    this.cityBox(this.scene, [108, 0.2, 1.15], [0, 0.19, z], sidewalk, { shadow: false }),
  );

  const crosswalkMaterial = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const crossings = [[0, 0], [25, 0], [0, -25], [-29, 34]];
  const crosswalkMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.72, 0.025, 4.3),
    crosswalkMaterial,
    crossings.length * 7,
  );
  let crossingIndex = 0;
  crossings.forEach(([cx, cz]) => {
    for (let stripe = -3; stripe <= 3; stripe += 1) {
      dashMatrix.makeTranslation(cx + stripe * 1.12, 0.235, cz);
      crosswalkMesh.setMatrixAt(crossingIndex, dashMatrix);
      crossingIndex += 1;
    }
  });
  crosswalkMesh.frustumCulled = false;
  this.scene.add(crosswalkMesh);

  const planter = this.cityMaterial("#f1e5ca", { roughness: 0.84 });
  const plant = this.cityMaterial("#45a35b", { roughness: 0.94 });
  [[-12, 13], [13, 13], [-12, -12], [12, -12], [38, 14], [-42, -12]].forEach(([x, z]) => {
    this.cityCylinder(this.scene, [1.25, 1.35], 0.48, [x, 0.34, z], planter, { segments: 18 });
    this.cityCylinder(this.mediumDetailGroup, [0.82, 1.0], 1.65, [x, 1.28, z], plant, { segments: 12 });
  });

  this.cityCreateSkyline();
};

PortfolioWorld.prototype.cityCreateSkyline = function cityCreateSkyline() {
  const random = mulberry32(260209529);
  this.citySkylineGroup = new THREE.Group();
  this.citySkylineGroup.name = "city-distant-skyline";
  this.mediumDetailGroup.add(this.citySkylineGroup);
  const wallPalette = ["#e8e0d5", "#d7e4e8", "#efcfaa", "#cdd8df", "#dfd4ea"];
  const glass = this.cityMaterial("#76b8cb", {
    roughness: 0.22,
    metalness: 0.28,
    emissive: "#8ad9e6",
    emissiveIntensity: 0.06,
  });
  for (let index = 0; index < 30; index += 1) {
    const angle = (index / 30) * TWO_PI + random() * 0.08;
    const radius = 53 + random() * 7;
    const width = 5 + random() * 5;
    const depth = 5 + random() * 5;
    const height = 7 + random() * 17;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    const building = new THREE.Group();
    const body = this.cityBox(
      building,
      [width, height, depth],
      [x, height / 2, z],
      this.cityMaterial(wallPalette[index % wallPalette.length], { roughness: 0.65 }),
      { collider: false },
    );
    body.castShadow = this.quality === "high";
    const windowBand = this.cityBox(
      building,
      [width + 0.04, Math.max(1, height * 0.52), depth + 0.04],
      [x, height * 0.56, z],
      glass,
      { shadow: false },
    );
    windowBand.scale.set(1, 1, 1);
    this.citySkylineGroup.add(building);
  }
};

PortfolioWorld.prototype.cityCreateLandmarkBanner = function cityCreateLandmarkBanner(
  text,
  color,
  position,
  scale = [15.5, 3.65],
) {
  const banner = this.createLabelSprite(text, color);
  banner.name = "city-landmark-banner";
  banner.position.set(position[0], position[1], position[2]);
  banner.scale.set(scale[0], scale[1], 1);
  banner.renderOrder = 8;
  this.scene.add(banner);
  return banner;
};

PortfolioWorld.prototype.cityCreateConsole = function cityCreateConsole(options) {
  const accent = safeColor(options.color || "#34c7c2", "#34c7c2");
  const accentHex = "#" + accent.getHexString();
  const group = new THREE.Group();
  group.name = "city-console-" + options.id;
  const base = this.cityCylinder(
    group,
    [0.72, 0.88],
    1.05,
    [options.x, 0.55, options.z],
    this.cityMaterial("#edf2ee", { metalness: 0.18 }),
    { segments: 14 },
  );
  base.castShadow = true;
  const screenMaterial = this.cityMaterial("#eaffff", {
    roughness: 0.16,
    metalness: 0.22,
    emissive: accentHex,
    emissiveIntensity: 0.58,
  });
  screenMaterial.userData.baseEmissiveIntensity = 0.58;
  const screen = this.cityBox(
    group,
    [2.05, 1.28, 0.18],
    [options.x, 1.72, options.z],
    screenMaterial,
    { rotation: options.rotation || 0 },
  );
  const label = this.createLabelSprite(options.title, accentHex);
  label.position.set(options.x, 4.65, options.z);
  label.scale.set(9.4, 2.25, 1);
  group.add(label);
  const beacon = new THREE.Mesh(
    new THREE.TorusGeometry(1.16, 0.07, 8, 40),
    new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.82 }),
  );
  beacon.position.set(options.x, 0.16, options.z);
  beacon.rotation.x = Math.PI / 2;
  group.add(beacon);
  this.scene.add(group);
  const interaction = {
    id: options.id,
    kind: options.kind || "city-mission",
    mission: options.mission || "",
    title: options.title,
    zone: options.zone || null,
    position: new THREE.Vector3(options.x, 1.45, options.z),
    mesh: screen,
    beacon,
    material: screenMaterial,
  };
  this.registerInteraction(interaction);
  return interaction;
};

PortfolioWorld.prototype.cityCreateHub = function cityCreateHub() {
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(8.2, 8.2, 0.28, 56),
    this.cityMaterial("#eee7d8", { roughness: 0.8 }),
  );
  plaza.position.set(0, 0.27, 10);
  plaza.receiveShadow = true;
  this.scene.add(plaza);

  const group = new THREE.Group();
  group.name = "smart-city-network-core";
  group.position.set(0, 0, 10);
  const coreMaterial = this.cityMaterial("#72e6d3", {
    roughness: 0.12,
    metalness: 0.25,
    emissive: "#20bca8",
    emissiveIntensity: 0.92,
    transparent: true,
    opacity: 0.82,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 2), coreMaterial);
  core.position.y = 3.35;
  group.add(core);
  const rings = [];
  [1.75, 2.35, 2.9].forEach((radius, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.045, 8, 52),
      new THREE.MeshBasicMaterial({
        color: index === 1 ? "#ffb54a" : "#3ed7e4",
        transparent: true,
        opacity: 0.76,
      }),
    );
    ring.position.y = 3.35;
    ring.rotation.x = Math.PI / 2 + index * 0.48;
    group.add(ring);
    rings.push(ring);
  });
  const mast = this.cityCylinder(
    group,
    [0.16, 0.28],
    3.0,
    [0, 1.5, 0],
    this.cityMaterial("#dce3df", { metalness: 0.55 }),
    { segments: 12 },
  );
  mast.castShadow = true;
  this.scene.add(group);
  this.coreAssembly = { group, core, rings, material: coreMaterial };

  const profileZone = this.zones.find((zone) => zone.id === "profile");
  if (profileZone) {
    profileZone.interactionPosition.set(-5.4, 1.2, 10);
    this.cityCreateConsole({
      id: "zone-profile",
      kind: "zone",
      title: profileZone.title,
      zone: profileZone,
      x: -5.4,
      z: 10,
      color: profileZone.color,
    });
  }
};

PortfolioWorld.prototype.cityCreateLandmarks = function cityCreateLandmarks() {
  this.cityCreateAiTower();
  this.cityCreateMobilityCenter();
  this.cityCreateStadium();
  this.cityCreateHospital();
  this.cityCreateSatelliteCenter();
  this.cityCreateMetroTerminal();
};

PortfolioWorld.prototype.cityCreateAiTower = function cityCreateAiTower() {
  const zone = this.zones.find((item) => item.id === "skills");
  if (!zone) return;
  const x = -18;
  const z = -15;
  const frame = this.cityMaterial("#e5e1d7", { roughness: 0.5, metalness: 0.2 });
  const glass = this.cityMaterial("#73c5d7", {
    roughness: 0.16,
    metalness: 0.34,
    emissive: "#77e2e9",
    emissiveIntensity: 0.09,
    transparent: true,
    opacity: 0.9,
  });
  this.cityBox(this.scene, [12, 20, 10], [x, 10.2, z], glass, { collider: true });
  [-5.3, 0, 5.3].forEach((offset) =>
    this.cityBox(this.scene, [0.34, 21, 10.35], [x + offset, 10.4, z], frame),
  );
  for (let level = 1; level <= 5; level += 1) {
    this.cityBox(
      this.scene,
      [12.45, 0.22, 10.45],
      [x, level * 3.6, z],
      frame,
      { shadow: false },
    );
  }
  const antenna = this.cityCylinder(
    this.scene,
    [0.08, 0.16],
    7,
    [x, 23.5, z],
    frame,
    { segments: 9 },
  );
  antenna.castShadow = true;
  [1.1, 1.8, 2.5].forEach((radius, index) => {
    const signal = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.055, 7, 38),
      new THREE.MeshBasicMaterial({ color: index % 2 ? "#ffb648" : "#59e1dd" }),
    );
    signal.position.set(x, 25.2 + index * 0.5, z);
    signal.rotation.x = Math.PI / 2;
    this.mediumDetailGroup.add(signal);
  });
  this.cityCreateLandmarkBanner(zone.title, zone.color, [x, 22.4, z], [15.5, 3.65]);
  zone.interactionPosition.set(-19, 1.4, -22.1);
  this.cityCreateConsole({
    id: "mission-ai-tower",
    mission: "ai-tower",
    title: cityLocalized(this, CITY_MISSION_META["ai-tower"].title),
    zone,
    x: -19,
    z: -22.1,
    color: zone.color,
  });
};

PortfolioWorld.prototype.cityCreateMobilityCenter = function cityCreateMobilityCenter() {
  const zone = this.zones.find((item) => item.id === "experience");
  if (!zone) return;
  const concrete = this.cityMaterial("#f1dfc4", { roughness: 0.66 });
  const glass = this.cityMaterial("#8ed0da", {
    roughness: 0.2,
    metalness: 0.24,
    emissive: "#75dce7",
    emissiveIntensity: 0.08,
  });
  this.cityBox(this.scene, [13, 7.5, 10], [36, 3.9, -17], concrete, { collider: true });
  this.cityBox(this.scene, [13.25, 3.8, 10.25], [36, 4.4, -17], glass);
  const tower = this.cityCylinder(
    this.scene,
    [1.15, 1.55],
    9,
    [36, 11.4, -17],
    glass,
    { segments: 18 },
  );
  tower.castShadow = true;
  const trafficScreen = this.cityBox(
    this.scene,
    [6.8, 2.5, 0.2],
    [29.38, 4.6, -17],
    this.cityMaterial("#dffcff", {
      roughness: 0.12,
      emissive: "#34d3b4",
      emissiveIntensity: 0.35,
    }),
    { rotation: Math.PI / 2 },
  );
  trafficScreen.userData.cityDataWall = true;
  this.cityCreateLandmarkBanner(zone.title, zone.color, [36, 16.8, -17], [15.5, 3.65]);

  const car = this.cityCreateCar("#ffb43f", 19.5, -22.2, 0, true);
  this.cityVehicle.mesh = car;
  const carHit = car.children.find((child) => child.isMesh) || car;
  this.registerInteraction({
    id: "road-test-vehicle",
    kind: "vehicle",
    mission: "road-drive",
    title: this.label("city_enter_vehicle", FALLBACK_UI.city_enter_vehicle),
    zone,
    position: new THREE.Vector3(19.5, 1, -22.2),
    mesh: carHit,
  });
  zone.interactionPosition.set(23, 1.2, -22);
  this.cityCreateConsole({
    id: "zone-experience",
    kind: "zone",
    title: zone.title,
    zone,
    x: 27.5,
    z: -22,
    color: zone.color,
  });
};

PortfolioWorld.prototype.cityCreateStadium = function cityCreateStadium() {
  const zone = this.zones.find((item) => item.id === "projects");
  if (!zone) return;
  const centerX = -42;
  const centerZ = 3;
  const concrete = this.cityMaterial("#e8e3d8", { roughness: 0.82 });
  const seatColors = ["#39a892", "#f1b74d", "#f5f2e9"];
  [13.4, 11.8, 10.2].forEach((radius, index) => {
    const stand = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.75, 8, 64),
      index === 2
        ? concrete
        : this.cityMaterial(seatColors[index], { roughness: 0.74 }),
    );
    stand.position.set(centerX, 1.1 + index * 0.75, centerZ);
    stand.rotation.x = Math.PI / 2;
    stand.scale.z = 0.68;
    stand.castShadow = true;
    this.scene.add(stand);
  });
  const field = new THREE.Mesh(
    new THREE.CircleGeometry(9.35, 48),
    this.cityMaterial("#48a758", { roughness: 1 }),
  );
  field.rotation.x = -Math.PI / 2;
  field.scale.z = 0.63;
  field.position.set(centerX, 0.25, centerZ);
  field.receiveShadow = true;
  this.scene.add(field);
  const lineMaterial = new THREE.MeshBasicMaterial({ color: "#f7fff3" });
  const centerLine = this.cityBox(this.scene, [0.12, 0.02, 10.6], [centerX, 0.28, centerZ], lineMaterial, { shadow: false });
  centerLine.receiveShadow = false;
  const centerCircle = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.055, 6, 32), lineMaterial);
  centerCircle.position.set(centerX, 0.29, centerZ);
  centerCircle.rotation.x = Math.PI / 2;
  this.scene.add(centerCircle);

  [-1, 1].forEach((side) => {
    const goal = new THREE.Group();
    const postMaterial = this.cityMaterial("#ffffff", { roughness: 0.6 });
    [-1.15, 1.15].forEach((offset) =>
      this.cityBox(goal, [0.09, 1.5, 0.09], [centerX + side * 7.65, 1.0, centerZ + offset], postMaterial),
    );
    this.cityBox(goal, [0.09, 0.09, 2.4], [centerX + side * 7.65, 1.74, centerZ], postMaterial);
    this.scene.add(goal);
  });

  this.cityCreateLandmarkBanner(
    this.language.startsWith("fa") ? "استادیوم شهر" : "CITY STADIUM",
    zone.color,
    [centerX, 9.2, centerZ],
    [17.5, 4.1],
  );

  zone.interactionPosition.set(-30.8, 1.4, 3);
  this.cityCreateConsole({
    id: "mission-stadium",
    mission: "stadium",
    title: cityLocalized(this, CITY_MISSION_META.stadium.title),
    zone,
    x: -30.8,
    z: 3,
    color: zone.color,
  });
  this.cityCreateStadiumPeople(centerX, centerZ);
  this.cityCreateStadiumCandidates(centerX, centerZ, zone);
};

PortfolioWorld.prototype.cityCreateStadiumCandidates = function cityCreateStadiumCandidates(x, z, zone) {
  const fa = this.language.startsWith("fa");
  const definitions = [
    { id: "candidate-a", role: fa ? "نامزد A · مهاجم" : "Candidate A · Forward", x: x - 4.8, z: z - 1.8 },
    { id: "candidate-b", role: fa ? "نامزد B · دروازه‌بان" : "Candidate B · Goalkeeper", x, z: z + 2.1 },
    { id: "candidate-c", role: fa ? "نامزد C · مدافع" : "Candidate C · Defender", x: x + 4.8, z: z - 1.8 },
  ];
  definitions.forEach((definition, index) => {
    const group = new THREE.Group();
    group.name = "stadium-scan-" + definition.id;
    const shirt = this.cityMaterial(index === 1 ? "#f0b641" : "#eff7f4", { roughness: 0.78 });
    const accent = this.cityMaterial("#2ab59d", {
      roughness: 0.3,
      emissive: "#2ab59d",
      emissiveIntensity: 0.3,
    });
    const torso = this.cityBox(group, [0.46, 0.76, 0.3], [definition.x, 1.05, definition.z], shirt);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 12, 9),
      this.cityMaterial(index === 2 ? "#8d5d43" : "#cf946b", { roughness: 0.92 }),
    );
    head.position.set(definition.x, 1.62, definition.z);
    group.add(head);
    [-0.16, 0.16].forEach((offset) =>
      this.cityBox(group, [0.12, 0.62, 0.12], [definition.x + offset, 0.46, definition.z], accent),
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.82, 0.08, 8, 34),
      new THREE.MeshBasicMaterial({ color: "#52ead1", transparent: true, opacity: 0.88 }),
    );
    ring.position.set(definition.x, 0.32, definition.z);
    ring.rotation.x = Math.PI / 2;
    ring.visible = false;
    group.add(ring);
    const scanBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.76, 2.2, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#61ead6",
        transparent: true,
        opacity: 0.13,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    scanBeam.position.set(definition.x, 1.1, definition.z);
    scanBeam.visible = false;
    group.add(scanBeam);
    const label = this.createLabelSprite(definition.role, "#2ab59d");
    label.position.set(definition.x, 2.55, definition.z);
    label.scale.set(3.1, 0.64, 1);
    label.visible = false;
    group.add(label);
    this.scene.add(group);
    const candidate = { ...definition, group, torso, ring, scanBeam, label, zone, scanned: false };
    this.cityStadiumScan.candidates.push(candidate);
    this.registerInteraction({
      id: "stadium-scan-" + definition.id,
      kind: "stadium-scan",
      title: definition.role,
      candidate,
      zone,
      position: new THREE.Vector3(definition.x, 1.1, definition.z),
      mesh: torso,
    });
  });
};

PortfolioWorld.prototype.cityCreateHospital = function cityCreateHospital() {
  const zone = this.zones.find((item) => item.id === "projects");
  const x = 14;
  const z = 17;
  const white = this.cityMaterial("#f3f5ef", { roughness: 0.7 });
  const glass = this.cityMaterial("#83c9d5", { roughness: 0.17, metalness: 0.25 });
  this.cityBox(this.scene, [14, 8.5, 11], [x, 4.4, z], white, { collider: true });
  this.cityBox(this.scene, [10.2, 5.2, 11.3], [x, 4.8, z], glass);
  this.cityBox(this.scene, [14.8, 0.45, 11.8], [x, 8.8, z], white);
  const entryCanopy = this.cityBox(this.scene, [7, 0.35, 3.0], [x, 3.2, 10.4], white);
  entryCanopy.rotation.x = -0.05;
  this.cityCreateLandmarkBanner(
    this.language.startsWith("fa") ? "مرکز شبیه‌سازی سلامت" : "HEALTH SIMULATION CENTER",
    "#20b890",
    [x, 11.2, z],
    [16.5, 3.9],
  );
  this.cityCreateConsole({
    id: "mission-hospital",
    mission: "hospital",
    title: cityLocalized(this, CITY_MISSION_META.hospital.title),
    zone,
    x,
    z: 9.4,
    color: "#20b890",
  });
};

PortfolioWorld.prototype.cityCreateSatelliteCenter = function cityCreateSatelliteCenter() {
  const zone = this.zones.find((item) => item.id === "research");
  if (!zone) return;
  const x = 37;
  const z = 26;
  const shell = this.cityMaterial("#ece7dd", { roughness: 0.69, metalness: 0.1 });
  const glass = this.cityMaterial("#6ab8d0", { roughness: 0.15, metalness: 0.28 });
  this.cityCylinder(this.scene, [7.2, 7.8], 5.5, [x, 2.85, z], shell, { segments: 28 });
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(5.3, 28, 14, 0, TWO_PI, 0, Math.PI / 2),
    glass,
  );
  dome.position.set(x, 5.5, z);
  dome.castShadow = true;
  this.scene.add(dome);
  this.circleColliders.push({ x, z, radius: 7.0 });
  const dishPivot = new THREE.Group();
  dishPivot.position.set(x, 9.5, z);
  const dish = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 24, 12, 0, TWO_PI, 0, Math.PI / 2.8),
    shell,
  );
  dish.rotation.z = -1.05;
  dishPivot.add(dish);
  const feed = this.cityCylinder(dishPivot, [0.08, 0.13], 3.0, [-1.3, 1.3, 0], shell, { segments: 8 });
  feed.rotation.z = -0.8;
  this.mediumDetailGroup.add(dishPivot);
  this.citySatelliteDish = dishPivot;
  this.cityCreateLandmarkBanner(zone.title, zone.color, [x, 14.2, z], [16.5, 3.9]);
  zone.interactionPosition.set(26, 1.4, 26);
  this.cityCreateConsole({
    id: "mission-satellite",
    mission: "satellite",
    title: cityLocalized(this, CITY_MISSION_META.satellite.title),
    zone,
    x: 27.3,
    z: 26,
    color: zone.color,
  });
};

PortfolioWorld.prototype.cityCreateMetroTerminal = function cityCreateMetroTerminal() {
  const zone = this.zones.find((item) => item.id === "contact");
  if (!zone) return;
  const steel = this.cityMaterial("#d8e1e0", { roughness: 0.42, metalness: 0.48 });
  const glass = this.cityMaterial("#86cede", {
    roughness: 0.13,
    metalness: 0.24,
    transparent: true,
    opacity: 0.78,
  });
  this.cityBox(this.scene, [18, 0.45, 8], [-18, 0.46, 39], steel);
  [-26, -22, -18, -14, -10].forEach((x) => {
    this.cityBox(this.scene, [0.2, 4.5, 0.2], [x, 2.45, 39], steel);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.1, 8, 24, Math.PI), steel);
    arch.position.set(x, 4.5, 39);
    arch.rotation.z = Math.PI;
    this.scene.add(arch);
  });
  this.cityBox(this.scene, [18, 0.16, 7.8], [-18, 4.45, 39], glass, { shadow: false });
  [-1.2, 1.2].forEach((offset) => {
    this.cityBox(this.scene, [108, 0.13, 0.12], [0, 0.32, 39 + offset], steel, { shadow: false });
  });
  this.cityCreateLandmarkBanner(zone.title, zone.color, [-18, 7.3, 39], [16.5, 3.9]);
  zone.interactionPosition.set(-19, 1.4, 32.7);
  this.cityCreateConsole({
    id: "mission-metro-finale",
    mission: "metro-finale",
    title: cityLocalized(this, CITY_MISSION_META["metro-finale"].title),
    zone,
    x: -19,
    z: 32.7,
    color: zone.color,
  });
  this.cityCreateTrain();
};

PortfolioWorld.prototype.cityCreateCar = function cityCreateCar(
  color,
  x,
  z,
  rotation = 0,
  testVehicle = false,
) {
  const car = new THREE.Group();
  car.name = testVehicle ? "road-test-vehicle" : "city-traffic-car";
  car.position.set(x, 0.32, z);
  car.rotation.y = rotation;
  const bodyMaterial = this.cityMaterial(color, { roughness: 0.38, metalness: 0.33 });
  const glass = this.cityMaterial("#93d8e5", {
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.78,
  });
  this.cityBox(car, [3.3, 0.62, 1.55], [0, 0.46, 0], bodyMaterial);
  const cabin = this.cityBox(car, [1.75, 0.72, 1.38], [-0.15, 1.05, 0], glass);
  cabin.rotation.z = -0.03;
  const wheelMaterial = this.cityMaterial("#29363b", { roughness: 0.92 });
  [-1.05, 1.05].forEach((localX) =>
    [-0.73, 0.73].forEach((localZ) => {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.18, 14),
        wheelMaterial,
      );
      wheel.position.set(localX, 0.28, localZ);
      wheel.rotation.x = Math.PI / 2;
      car.add(wheel);
    }),
  );
  const headlight = new THREE.MeshBasicMaterial({ color: "#fff4bd" });
  [-0.53, 0.53].forEach((localZ) =>
    this.cityBox(car, [0.08, 0.2, 0.25], [-1.68, 0.55, localZ], headlight, { shadow: false }),
  );
  this.scene.add(car);
  return car;
};

PortfolioWorld.prototype.cityCreateTrain = function cityCreateTrain() {
  const train = new THREE.Group();
  train.name = "career-line-train";
  const shell = this.cityMaterial("#f2f0e8", { roughness: 0.38, metalness: 0.35 });
  const stripe = this.cityMaterial("#29aa9d", {
    roughness: 0.31,
    metalness: 0.26,
    emissive: "#49d5c5",
    emissiveIntensity: 0.12,
  });
  const windowMaterial = this.cityMaterial("#6bb4c8", {
    roughness: 0.11,
    metalness: 0.3,
    emissive: "#7be1e6",
    emissiveIntensity: 0.08,
  });
  [-6.6, 0, 6.6].forEach((offset, carriageIndex) => {
    this.cityBox(train, [6.0, 2.25, 2.5], [offset, 1.43, 0], shell);
    this.cityBox(train, [5.7, 0.38, 2.56], [offset, 0.78, 0], stripe);
    [-1.75, -0.55, 0.65, 1.85].forEach((windowOffset) =>
      this.cityBox(
        train,
        [0.74, 0.72, 2.58],
        [offset + windowOffset, 1.63, 0],
        windowMaterial,
        { shadow: false },
      ),
    );
    if (carriageIndex === 0) {
      const nose = new THREE.Mesh(new THREE.CapsuleGeometry(1.15, 1.4, 5, 12), shell);
      nose.position.set(offset - 3, 1.43, 0);
      nose.rotation.z = Math.PI / 2;
      train.add(nose);
    }
  });
  train.position.set(-49, 0, 39);
  this.scene.add(train);
  this.cityTrain = train;
};

PortfolioWorld.prototype.cityCreateStadiumPeople = function cityCreateStadiumPeople(x, z) {
  const shirtColors = ["#ffffff", "#f4bd3b", "#27a894"];
  for (let index = 0; index < 8; index += 1) {
    const person = new THREE.Group();
    const shirt = this.cityMaterial(shirtColors[index % shirtColors.length], { roughness: 0.82 });
    const skin = this.cityMaterial(index % 3 === 0 ? "#8d5c3e" : "#d59b70", { roughness: 0.92 });
    const torso = this.cityBox(person, [0.34, 0.58, 0.24], [0, 0.86, 0], shirt);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), skin);
    head.position.y = 1.3;
    person.add(head);
    [-0.12, 0.12].forEach((offset) =>
      this.cityBox(person, [0.1, 0.5, 0.1], [offset, 0.35, 0], this.cityMaterial("#34444c")),
    );
    person.position.set(x - 5 + (index % 4) * 3.1, 0.28, z - 2.4 + Math.floor(index / 4) * 4.8);
    this.mediumDetailGroup.add(person);
    this.cityActors.people.push({
      group: person,
      baseX: person.position.x,
      baseZ: person.position.z,
      phase: index * 0.73,
      radius: 0.8 + (index % 3) * 0.35,
    });
  }
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 8),
    this.cityMaterial("#f8f6ea", { roughness: 0.78 }),
  );
  ball.position.set(x, 0.5, z);
  ball.castShadow = true;
  this.scene.add(ball);
  this.cityFootball = ball;
};

PortfolioWorld.prototype.cityCreateStreetLife = function cityCreateStreetLife() {
  const trafficData = [
    ["#ef6b5d", -48, -2.2, 0, "x", 8.5],
    ["#4fb8d2", 44, 2.2, Math.PI, "x", 7.2],
    ["#f6c44a", 2.2, -48, -Math.PI / 2, "z", 6.5],
    ["#f4f2e9", -2.2, 48, Math.PI / 2, "z", 8.0],
    ["#836fd3", 27.2, 45, Math.PI / 2, "z", 6.8],
  ];
  trafficData.forEach(([color, x, z, yaw, axis, speed], index) => {
    const car = this.cityCreateCar(color, x, z, yaw, false);
    this.cityActors.cars.push({ mesh: car, axis, speed, direction: index % 2 ? -1 : 1 });
  });

  const droneBody = this.cityMaterial("#eef4f1", { roughness: 0.35, metalness: 0.4 });
  for (let index = 0; index < 7; index += 1) {
    const drone = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8), droneBody);
    body.scale.set(1.3, 0.5, 0.85);
    drone.add(body);
    const rotors = [];
    [-0.68, 0.68].forEach((x) =>
      [-0.48, 0.48].forEach((z) => {
        this.cityBox(drone, [0.75, 0.055, 0.055], [x, 0, z], droneBody, { shadow: false });
        const rotor = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.38, 0.025, 14),
          new THREE.MeshBasicMaterial({ color: "#32464c", transparent: true, opacity: 0.72 }),
        );
        rotor.position.set(x, 0.05, z);
        drone.add(rotor);
        rotors.push(rotor);
      }),
    );
    this.mediumDetailGroup.add(drone);
    this.cityActors.drones.push({
      group: drone,
      rotors,
      radius: 16 + index * 4.5,
      altitude: 8 + (index % 4) * 2.6,
      phase: (index / 7) * TWO_PI,
      speed: 0.11 + index * 0.012,
    });
  }

  for (let index = 0; index < 6; index += 1) {
    const robot = new THREE.Group();
    const white = this.cityMaterial("#e9f0ed", { roughness: 0.35, metalness: 0.35 });
    const accent = this.cityMaterial(index % 2 ? "#f2a844" : "#31b8ad", {
      emissive: index % 2 ? "#f2a844" : "#31b8ad",
      emissiveIntensity: 0.2,
    });
    this.cityBox(robot, [0.8, 0.58, 0.7], [0, 0.65, 0], white);
    this.cityBox(robot, [0.58, 0.26, 0.55], [0, 1.1, 0], accent);
    [-0.32, 0.32].forEach((x) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 12), accent);
      wheel.position.set(x, 0.28, 0);
      wheel.rotation.z = Math.PI / 2;
      robot.add(wheel);
    });
    const startX = -20 + index * 8;
    const startZ = index % 2 ? 7.2 : -7.2;
    robot.position.set(startX, 0.22, startZ);
    this.mediumDetailGroup.add(robot);
    this.cityActors.robots.push({
      group: robot,
      origin: new THREE.Vector3(startX, 0.22, startZ),
      phase: index * 0.8,
      axis: index % 2 ? "x" : "z",
    });
  }
  this.cityCreateTrafficLights();
  this.cityCreateActorProxies();
};

PortfolioWorld.prototype.cityCreateTrafficLights = function cityCreateTrafficLights() {
  [[5.8, 5.8], [19.2, -5.8], [-23.2, -19.2], [-5.8, 28.2]].forEach(([x, z], index) => {
    const group = new THREE.Group();
    this.cityBox(group, [0.13, 3.5, 0.13], [x, 1.75, z], this.cityMaterial("#4f6265", { metalness: 0.62 }));
    const housing = this.cityBox(group, [0.54, 1.42, 0.44], [x, 3.28, z], this.cityMaterial("#314148"));
    const bulbs = ["#e8564f", "#f3b83e", "#41bd68"].map((color, bulbIndex) => {
      const material = new THREE.MeshBasicMaterial({ color });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), material);
      bulb.position.set(x, 3.72 - bulbIndex * 0.44, z - 0.23);
      group.add(bulb);
      return { mesh: bulb, material, color };
    });
    housing.castShadow = true;
    this.scene.add(group);
    this.cityActors.trafficLights.push({ bulbs, phase: index * 2.1, active: -1 });
  });
};

PortfolioWorld.prototype.cityCreateActorProxies = function cityCreateActorProxies() {
  const proxyGroup = new THREE.Group();
  proxyGroup.name = "city-instanced-actor-lod";
  const carMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(3.0, 0.78, 1.38),
    this.cityMaterial("#ffffff", { roughness: 0.48, metalness: 0.26 }),
    this.cityActors.cars.length,
  );
  const carColors = ["#ef6b5d", "#4fb8d2", "#f6c44a", "#f4f2e9", "#836fd3"];
  this.cityActors.cars.forEach((_actor, index) =>
    carMesh.setColorAt(index, new THREE.Color(carColors[index % carColors.length])),
  );
  const droneMesh = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(0.52, 0),
    this.cityMaterial("#e9f3f1", { roughness: 0.34, metalness: 0.42 }),
    this.cityActors.drones.length,
  );
  const robotMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.78, 1.1, 0.68),
    this.cityMaterial("#36bba7", { roughness: 0.42, metalness: 0.32 }),
    this.cityActors.robots.length,
  );
  const peopleMesh = new THREE.InstancedMesh(
    new THREE.CapsuleGeometry(0.16, 0.75, 4, 8),
    this.cityMaterial("#f0b641", { roughness: 0.78 }),
    this.cityActors.people.length,
  );
  [carMesh, droneMesh, robotMesh, peopleMesh].forEach((mesh) => {
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    proxyGroup.add(mesh);
  });

  const trainProxy = new THREE.Group();
  const trainBodyMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(6, 2.15, 2.45),
    this.cityMaterial("#edf1ed", { roughness: 0.4, metalness: 0.35 }),
    3,
  );
  const trainWindowMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(5.3, 0.65, 2.52),
    this.cityMaterial("#68b6c9", { roughness: 0.12, metalness: 0.3 }),
    3,
  );
  const matrix = new THREE.Matrix4();
  [-6.6, 0, 6.6].forEach((offset, index) => {
    matrix.makeTranslation(offset, 1.43, 0);
    trainBodyMesh.setMatrixAt(index, matrix);
    matrix.makeTranslation(offset, 1.65, 0);
    trainWindowMesh.setMatrixAt(index, matrix);
  });
  trainProxy.add(trainBodyMesh, trainWindowMesh);
  proxyGroup.add(trainProxy);
  this.scene.add(proxyGroup);
  this.cityActorProxies = {
    group: proxyGroup,
    carMesh,
    droneMesh,
    robotMesh,
    peopleMesh,
    trainProxy,
  };
  this.cityUpdateActorProxies("medium");
};

PortfolioWorld.prototype.cityUpdateActorProxies = function cityUpdateActorProxies(level = this.quality) {
  const proxies = this.cityActorProxies;
  if (!proxies) return;
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3(1, 1, 1);
  const updateInstances = (actors, mesh, limit, y, sourceKey) => {
    actors.forEach((actor, index) => {
      const source = actor[sourceKey];
      position.copy(source.position);
      if (Number.isFinite(y)) position.y = y;
      quaternion.setFromEuler(source.rotation);
      scale.setScalar(index < limit ? 1 : 0.0001);
      matrix.compose(position, quaternion, scale);
      mesh.setMatrixAt(index, matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  updateInstances(
    this.cityActors.cars,
    proxies.carMesh,
    level === "low" ? 4 : this.cityActors.cars.length,
    0.82,
    "mesh",
  );
  updateInstances(
    this.cityActors.drones,
    proxies.droneMesh,
    level === "low" ? 3 : this.cityActors.drones.length,
    NaN,
    "group",
  );
  updateInstances(
    this.cityActors.robots,
    proxies.robotMesh,
    level === "low" ? 3 : this.cityActors.robots.length,
    0.85,
    "group",
  );
  updateInstances(
    this.cityActors.people,
    proxies.peopleMesh,
    level === "low" ? 4 : this.cityActors.people.length,
    0.9,
    "group",
  );
  if (this.cityTrain) proxies.trainProxy.position.copy(this.cityTrain.position);
};

PortfolioWorld.prototype.cityCreateCollectibleProxies = function cityCreateCollectibleProxies() {
  if (!this.collectibles?.length) return;
  const count = this.collectibles.length;
  const group = new THREE.Group();
  group.name = "city-instanced-insight-lod";
  const crystalMesh = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(0.38, 0),
    new THREE.MeshBasicMaterial({ vertexColors: true }),
    count,
  );
  const ringMesh = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.58, 0.045, 6, 18),
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    count,
  );
  this.collectibles.forEach((collectible, index) => {
    const color = safeColor(collectible.color, "#6effd5");
    crystalMesh.setColorAt(index, color);
    ringMesh.setColorAt(index, color);
  });
  [crystalMesh, ringMesh].forEach((mesh) => {
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    group.add(mesh);
  });
  this.scene.add(group);
  this.cityCollectibleProxies = { group, crystalMesh, ringMesh };
  this.cityUpdateCollectibleProxies("medium");
};

PortfolioWorld.prototype.cityUpdateCollectibleProxies = function cityUpdateCollectibleProxies(
  level = this.quality,
) {
  const proxies = this.cityCollectibleProxies;
  if (!proxies || !this.collectibles) return;
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  this.collectibles.forEach((collectible, index) => {
    const visible = !collectible.collected && level !== "high";
    position.copy(collectible.group.position);
    scale.setScalar(visible ? 1 : 0.0001);
    matrix.compose(position, collectible.crystal.quaternion, scale);
    proxies.crystalMesh.setMatrixAt(index, matrix);
    matrix.compose(position, collectible.ring.quaternion, scale);
    proxies.ringMesh.setMatrixAt(index, matrix);
  });
  proxies.crystalMesh.instanceMatrix.needsUpdate = true;
  proxies.ringMesh.instanceMatrix.needsUpdate = true;
};

PortfolioWorld.prototype.cityCreateParkourCourse = function cityCreateParkourCourse() {
  const course = [
    [-36, 27, 0.8],
    [-32.4, 29, 1.6],
    [-28.8, 27.2, 2.4],
    [-25.2, 29.2, 3.2],
    [-21.6, 27.4, 4.0],
    [-18, 29.4, 4.8],
    [-14.4, 27.6, 5.6],
  ];
  const facade = this.cityMaterial("#d9e3e0", { roughness: 0.68 });
  const roof = this.cityMaterial("#f5c45a", { roughness: 0.7, metalness: 0.08 });
  course.forEach(([x, z, height], index) => {
    this.cityBox(this.scene, [4.8, height, 4.8], [x, height / 2, z], facade, { shadow: true });
    this.cityBox(this.scene, [5.0, 0.18, 5.0], [x, height + 0.05, z], roof);
    this.cityPlatforms.push({ x, z, width: 5.0, depth: 5.0, height: height + 0.15 });
    const target = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.075, 8, 32),
      new THREE.MeshBasicMaterial({ color: index === course.length - 1 ? "#fff16a" : "#55ead5" }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.35;
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.46, 10),
      new THREE.MeshBasicMaterial({ color: "#ffffff" }),
    );
    arrow.position.y = 1.2;
    arrow.rotation.x = Math.PI;
    target.add(ring, arrow);
    target.position.set(x, height + 0.18, z);
    target.visible = false;
    this.scene.add(target);
    this.cityParkourTargets.push({ group: target, position: new THREE.Vector3(x, height + 0.15, z), index });
  });
};

PortfolioWorld.prototype.cityCreateMissionInterface = function cityCreateMissionInterface() {
  if (!document.getElementById("smart-city-game-styles")) {
    const style = document.createElement("style");
    style.id = "smart-city-game-styles";
    style.textContent = `
      .city-mission{position:fixed;inset:0;z-index:92;display:grid;place-items:center;padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:rgba(28,54,62,.42);backdrop-filter:blur(10px)}
      .city-mission[hidden]{display:none}.city-mission__card{width:min(760px,100%);max-height:min(760px,92dvh);overflow:auto;border:1px solid rgba(255,255,255,.9);border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(236,249,246,.96));box-shadow:0 28px 80px rgba(26,67,70,.26);color:#173f48}
      .city-mission__head{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 20px;border-bottom:1px solid #d9e9e5;background:rgba(255,255,255,.94);backdrop-filter:blur(8px)}.city-mission__head h2{margin:0;font-size:clamp(19px,3vw,30px)}
      .city-mission__close{width:42px;height:42px;border:0;border-radius:50%;background:#e7f2ef;color:#194852;font-size:24px;cursor:pointer}.city-mission__body{display:grid;gap:16px;padding:22px}.city-mission__body p{margin:0;line-height:1.75}.city-mission__note{padding:11px 13px;border-inline-start:4px solid #f2ae43;border-radius:9px;background:#fff7dc;color:#5d4a25;font-size:13px}
      .city-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:11px}.city-option{min-height:72px;padding:13px;border:1px solid #bdddd7;border-radius:15px;background:#fff;color:#154c52;font:800 14px/1.45 Vazirmatn,Inter,sans-serif;cursor:pointer;box-shadow:0 5px 0 #c8dfda;transition:transform .16s,box-shadow .16s}.city-option:hover,.city-option:focus-visible{transform:translateY(-2px);box-shadow:0 7px 0 #91c9bd;outline:3px solid rgba(43,185,166,.22)}.city-option.is-selected{border-color:#20a991;background:#dff9f1}.city-option.is-wrong{border-color:#ef7969;background:#fff0ec}
      .city-progress{height:8px;overflow:hidden;border-radius:99px;background:#dcebe7}.city-progress i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#22bca4,#f3ba48);transition:width .25s}.city-grid-compare{display:grid;grid-template-columns:1fr 1fr;gap:12px}.city-satellite-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:8px;border-radius:14px;background:#96b786}.city-satellite-grid button,.city-satellite-grid span{aspect-ratio:1;border:0;border-radius:5px;background:linear-gradient(135deg,#d5ceb3 0 48%,#718d58 49%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3)}.city-satellite-grid button{cursor:crosshair}.city-satellite-grid button.is-hit{background:#ffd854;box-shadow:inset 0 0 0 3px #fff,0 0 0 2px #e39028}
      .city-sign-capture{display:grid;gap:9px;padding:10px;border:1px solid #b8d8d3;border-radius:18px;background:#dce9e5;overflow:hidden}.city-sign-capture canvas{display:block;width:100%;height:auto;aspect-ratio:21/11;border-radius:12px;background:#91a79f;box-shadow:inset 0 0 0 1px rgba(255,255,255,.7)}.city-sign-capture figcaption{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#294f58;font-size:12px;font-weight:800}.city-sign-capture b{padding:5px 9px;border-radius:99px;background:#fff1c5;color:#79551d;text-transform:uppercase;letter-spacing:.06em}
      .city-permanent-disclaimer{position:fixed;z-index:43;inset-inline-start:50%;inset-block-end:max(18px,env(safe-area-inset-bottom));translate:-50% 0;width:min(820px,calc(100vw - 24px));padding:10px 14px;border:2px solid #fff;border-inline-start:7px solid #f0a32e;border-radius:14px;background:rgba(255,249,224,.96);box-shadow:0 12px 35px rgba(55,72,55,.2);color:#614a20;font:800 11px/1.65 Vazirmatn,Inter,sans-serif;text-align:center;pointer-events:none}.city-permanent-disclaimer[hidden]{display:none}html[dir=rtl] .city-permanent-disclaimer{translate:50% 0}
      .city-vehicle-hud{position:fixed;z-index:40;inset-inline-start:50%;inset-block-end:max(18px,env(safe-area-inset-bottom));translate:-50% 0;display:grid;grid-template-columns:repeat(3,minmax(94px,1fr));gap:7px;width:min(460px,calc(100vw - 24px));padding:9px;border:1px solid rgba(255,255,255,.8);border-radius:16px;background:rgba(26,65,70,.86);color:#fff;backdrop-filter:blur(9px);pointer-events:auto}.city-vehicle-hud[hidden]{display:none}html[dir=rtl] .city-vehicle-hud{translate:50% 0}.city-vehicle-hud strong,.city-vehicle-hud small{display:block;text-align:center}.city-vehicle-hud strong{font-size:20px}.city-vehicle-hud small{font-size:9px;text-transform:uppercase;letter-spacing:.07em;color:#cdeee8}.city-vehicle-hud button{border:1px solid #fff;border-radius:10px;background:#f2b546;color:#173e45;font:800 11px Vazirmatn,Inter,sans-serif;cursor:pointer}
      .city-map-chip{position:fixed;z-index:27;inset-inline-start:50%;inset-block-start:max(138px,calc(env(safe-area-inset-top) + 124px));translate:-50% 0;padding:7px 12px;border:1px solid rgba(255,255,255,.9);border-radius:99px;background:rgba(255,255,255,.88);color:#155b62;font:800 11px Vazirmatn,Inter,sans-serif;box-shadow:0 7px 24px rgba(34,93,93,.16);pointer-events:none}html[dir=rtl] .city-map-chip{translate:50% 0}.city-map-chip[hidden]{display:none}
      @media(max-width:620px){.city-mission{padding:10px}.city-mission__card{border-radius:18px;max-height:94dvh}.city-mission__body{padding:16px}.city-grid-compare{grid-template-columns:1fr}.city-vehicle-hud{inset-block-end:max(92px,calc(env(safe-area-inset-bottom) + 84px));grid-template-columns:repeat(3,1fr)}.city-map-chip{inset-block-start:max(112px,calc(env(safe-area-inset-top) + 102px));max-width:75vw;text-align:center}.city-permanent-disclaimer{inset-block-end:max(86px,calc(env(safe-area-inset-bottom) + 76px));font-size:9px;line-height:1.5}.city-sign-capture figcaption{font-size:10px}}
    `;
    document.head.append(style);
  }

  let panel = document.getElementById("city-mission-panel");
  if (!panel) {
    panel = document.createElement("section");
    panel.id = "city-mission-panel";
    panel.className = "city-mission";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "city-mission-title");
    const card = document.createElement("div");
    card.className = "city-mission__card";
    const head = document.createElement("header");
    head.className = "city-mission__head";
    const title = document.createElement("h2");
    title.id = "city-mission-title";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "city-mission__close";
    close.textContent = "×";
    close.setAttribute("aria-label", this.label("close", FALLBACK_UI.close));
    const body = document.createElement("div");
    body.className = "city-mission__body";
    head.append(title, close);
    card.append(head, body);
    panel.append(card);
    document.body.append(panel);
    close.addEventListener("click", () => this.cityCloseMissionPanel());
  }
  this.cityMissionPanel = panel;
  this.cityMissionTitle = panel.querySelector("#city-mission-title");
  this.cityMissionBody = panel.querySelector(".city-mission__body");

  let vehicleHud = this.dom.vehicleHud;
  if (!vehicleHud) {
    vehicleHud = document.createElement("div");
    vehicleHud.id = "vehicle-hud";
    vehicleHud.className = "city-vehicle-hud";
    document.body.append(vehicleHud);
    this.dom.vehicleHud = vehicleHud;
  }
  const isUiBridge = vehicleHud.classList.contains("vehicle-hud-bridge");
  if (isUiBridge) {
    vehicleHud.dataset.cityBridge = "true";
    vehicleHud.style.setProperty("display", "none", "important");
  } else {
    vehicleHud.classList.add("city-vehicle-hud");
  }
  vehicleHud.hidden = true;

  let mapHint = this.dom.mapHint;
  if (!mapHint) {
    mapHint = document.createElement("div");
    mapHint.id = "city-map-hint";
    mapHint.className = "city-map-chip";
    mapHint.hidden = true;
    document.body.append(mapHint);
    this.dom.mapHint = mapHint;
  }
  mapHint.textContent = this.isTouch
    ? this.label("city_map_hint_touch", FALLBACK_UI.city_map_hint_touch)
    : this.label("city_map_hint", FALLBACK_UI.city_map_hint);

  let disclaimer = document.getElementById("city-simulation-disclaimer");
  if (!disclaimer) {
    disclaimer = document.createElement("aside");
    disclaimer.id = "city-simulation-disclaimer";
    disclaimer.className = "city-permanent-disclaimer";
    disclaimer.setAttribute("role", "note");
    disclaimer.hidden = true;
    document.body.append(disclaimer);
  }
  this.cityPermanentDisclaimer = disclaimer;

  const bindControl = (element, callback) => {
    if (element && element.dataset.cityBound !== "true") {
      element.dataset.cityBound = "true";
      element.addEventListener("click", callback);
    }
  };
  bindControl(this.dom.enterVehicle, () => this.cityEnterVehicle());
  bindControl(this.dom.exitVehicle, () => this.cityExitVehicle());
  bindControl(this.dom.cameraToggle, () => this.cityToggleCamera());
  let scanButton = document.getElementById("vehicle-scan-sign");
  if (!scanButton) {
    scanButton = document.createElement("button");
    scanButton.id = "vehicle-scan-sign";
    scanButton.type = "button";
    scanButton.dataset.gameAction = "vehicle-scan-sign";
    const scanLabel = this.cityElement(
      "small",
      "",
      this.language.startsWith("fa") ? "اسکن تابلو" : "SCAN SIGN",
    );
    const scanIcon = this.cityElement("span", "", "◎");
    scanIcon.setAttribute("aria-hidden", "true");
    scanButton.append(scanIcon, scanLabel);
    const mobileActions = document.querySelector(".vehicle-mobile-actions");
    (mobileActions || vehicleHud).prepend(scanButton);
  }
  scanButton.disabled = true;
  scanButton.setAttribute(
    "aria-label",
    this.language.startsWith("fa") ? "اسکن و دسته‌بندی تابلو" : "Scan and classify the sign",
  );
  bindControl(scanButton, () => this.cityOpenSignClassifier());
  this.cityVehicleScanButton = scanButton;
};

PortfolioWorld.prototype.cityElement = function cityElement(tag, className, textValue) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (textValue !== undefined) element.textContent = String(textValue);
  return element;
};

PortfolioWorld.prototype.cityMissionProgress = function cityMissionProgress(current, total) {
  const progress = this.cityElement("div", "city-progress");
  const fill = document.createElement("i");
  fill.style.width = ((Math.max(0, current) / Math.max(1, total)) * 100).toFixed(2) + "%";
  progress.append(fill);
  this.cityMissionBody.append(progress);
};

PortfolioWorld.prototype.cityMissionNote = function cityMissionNote(textValue) {
  this.cityMissionBody.append(this.cityElement("p", "city-mission__note", textValue));
};

PortfolioWorld.prototype.cityDisclaimerText = function cityDisclaimerText(id) {
  if (id === "stadium") {
    return this.label("city_simulation_note", FALLBACK_UI.city_simulation_note);
  }
  if (id === "hospital") {
    return this.label("city_non_clinical_note", FALLBACK_UI.city_non_clinical_note);
  }
  return "";
};

PortfolioWorld.prototype.cityShowPermanentDisclaimer = function cityShowPermanentDisclaimer(id) {
  const textValue = this.cityDisclaimerText(id);
  if (!this.cityPermanentDisclaimer || !textValue) return;
  this.cityPermanentDisclaimer.dataset.mission = id;
  this.cityPermanentDisclaimer.textContent = textValue;
  this.cityPermanentDisclaimer.hidden = false;
};

PortfolioWorld.prototype.cityHidePermanentDisclaimer = function cityHidePermanentDisclaimer(id = "") {
  if (!this.cityPermanentDisclaimer) return;
  if (id && this.cityPermanentDisclaimer.dataset.mission !== id) return;
  this.cityPermanentDisclaimer.hidden = true;
  delete this.cityPermanentDisclaimer.dataset.mission;
};

PortfolioWorld.prototype.cityMissionOptions = function cityMissionOptions(options, handler) {
  const grid = this.cityElement("div", "city-options");
  options.forEach((option) => {
    const button = this.cityElement("button", "city-option", option.label);
    button.type = "button";
    button.dataset.value = option.value;
    button.addEventListener("click", () => handler(option, button));
    grid.append(button);
  });
  this.cityMissionBody.append(grid);
  return grid;
};

PortfolioWorld.prototype.cityOpenMission = function cityOpenMission(id) {
  const meta = CITY_MISSION_META[id];
  if (!meta || !this.started || this.contextLost) return;
  if (["stadium", "hospital"].includes(id)) this.cityShowPermanentDisclaimer(id);
  const replayRequested = this.cityReplayMissionId === id;
  if (this.cityMissions?.[id]?.completed && this.cityReplayMissionId !== id) {
    this.cityMissionActive = id;
    this.cityMissionStep = 0;
    this.cityMissionRuntime = { completedLanding: true };
    this.paused = true;
    this.modal = "city-mission";
    this.velocity.set(0, 0, 0);
    this.keys.clear();
    this.releasePointerLock();
    this.cityMissionTitle.textContent = cityLocalized(this, meta.title);
    this.cityMissionPanel.hidden = false;
    this.cityRenderMission();
    this.cityMissionPanel.querySelector("button")?.focus({ preventScroll: true });
    return;
  }
  this.cityReplayMissionId = "";
  if (id === "stadium") {
    this.cityStartStadiumScan(replayRequested);
    return;
  }
  if (id === "road-drive") {
    this.cityEnterVehicle(true);
    return;
  }
  if (id === "metro-finale") {
    this.cityStartMetroMission();
    return;
  }
  this.cityMissionActive = id;
  this.cityMissionStep = 0;
  this.cityMissionRuntime = {};
  this.paused = true;
  this.modal = "city-mission";
  this.velocity.set(0, 0, 0);
  this.keys.clear();
  this.releasePointerLock();
  this.cityMissionTitle.textContent = cityLocalized(this, meta.title);
  this.cityMissionPanel.hidden = false;
  this.sound.setActionMode(true);
  this.cityRenderMission();
  this.cityMissionPanel.querySelector("button")?.focus({ preventScroll: true });
  this.dispatchWorldEvent("portfolio:city-mission-start", {
    mission: id,
    replay: Boolean(this.cityMissions[id]?.completed),
  });
};

PortfolioWorld.prototype.cityStartStadiumScan = function cityStartStadiumScan(replay = false) {
  const scan = this.cityStadiumScan;
  if (!scan || scan.active) return;
  if (replay) this.cityStadiumScans.clear();
  if (this.cityStadiumScans.size >= scan.candidates.length) {
    this.cityOpenStadiumTransferPanel();
    return;
  }
  scan.active = true;
  this.cityShowPermanentDisclaimer("stadium");
  scan.startedAt = performance.now() * 0.001;
  scan.remaining = 70;
  this.cityMissionActive = "stadium";
  this.sound.setActionMode(true);
  scan.candidates.forEach((candidate) => {
    candidate.scanned = this.cityStadiumScans.has(candidate.id);
    candidate.ring.visible = !candidate.scanned;
    candidate.scanBeam.visible = !candidate.scanned;
    candidate.label.visible = !candidate.scanned;
    candidate.torso.material.emissive.set(candidate.scanned ? "#2ab59d" : "#000000");
    candidate.torso.material.emissiveIntensity = candidate.scanned ? 0.34 : 0;
  });
  const fa = this.language.startsWith("fa");
  this.announceObjective(fa
    ? `استعدادیابی ورزشگاه · ${this.cityStadiumScans.size}/${scan.candidates.length} · به هر نامزد نزدیک شو و E را بزن`
    : `Stadium talent scan · ${this.cityStadiumScans.size}/${scan.candidates.length} · approach each candidate and press E`);
  this.toast(fa
    ? "تمام نامزدها و جزئیات اسکن ساختگی‌اند و قابلیت محصول نیستند؛ وارد زمین شو و هر سه را اسکن کن"
    : "All candidates and scan details are fictional gameplay, not product capabilities; enter the pitch and scan all three", 6600);
  this.dispatchWorldEvent("portfolio:city-mission-start", {
    mission: "stadium",
    phase: "in-world-scan",
    replay,
    scanned: this.cityStadiumScans.size,
    total: scan.candidates.length,
  });
  this.saveState(true);
};

PortfolioWorld.prototype.cityScanStadiumCandidate = function cityScanStadiumCandidate(candidate) {
  const scan = this.cityStadiumScan;
  if (!scan?.active || !candidate || this.cityStadiumScans.has(candidate.id)) return false;
  this.cityStadiumScans.add(candidate.id);
  candidate.scanned = true;
  candidate.ring.visible = false;
  candidate.scanBeam.visible = false;
  candidate.label.visible = false;
  candidate.torso.material.emissive.set("#2ab59d");
  candidate.torso.material.emissiveIntensity = 0.38;
  const combo = this.advanceCombo(performance.now() * 0.001);
  const earned = 170 * Math.max(1, combo);
  this.addScore(earned, 58);
  this.sound.checkpoint();
  this.flashGameHud();
  this.spawnBurst(candidate.position || new THREE.Vector3(candidate.x, 1, candidate.z), "#52ead1", 14);
  this.popGameHud((this.language.startsWith("fa") ? "استعداد اسکن شد · " : "TALENT SCANNED · ") + candidate.role);
  this.dispatchWorldEvent("portfolio:stadium-candidate-scan", {
    mission: "stadium",
    candidate: candidate.id,
    scanned: this.cityStadiumScans.size,
    total: scan.candidates.length,
    score: earned,
    combo,
  });
  this.dispatchWorldEvent("portfolio:city-mission-step", {
    mission: "stadium",
    step: this.cityStadiumScans.size,
    phase: "in-world-scan",
  });
  this.announceObjective(
    (this.language.startsWith("fa") ? "استعدادیابی ورزشگاه" : "Stadium talent scan") +
      ` · ${this.cityStadiumScans.size}/${scan.candidates.length}`,
  );
  if (this.cityStadiumScans.size >= scan.candidates.length) {
    scan.active = false;
    scan.candidates.forEach((item) => {
      item.ring.visible = false;
      item.scanBeam.visible = false;
      item.label.visible = false;
    });
    this.sound.reward();
    window.setTimeout(() => this.cityOpenStadiumTransferPanel(), 420);
  }
  this.saveState(true);
  return true;
};

PortfolioWorld.prototype.cityOpenStadiumTransferPanel = function cityOpenStadiumTransferPanel() {
  if (!this.started || this.modal) return;
  this.cityShowPermanentDisclaimer("stadium");
  this.cityMissionActive = "stadium";
  this.cityMissionStep = 2;
  this.cityMissionRuntime = {
    candidate: Array.from(this.cityStadiumScans)[0] || "candidate-a",
    inWorldScans: Array.from(this.cityStadiumScans),
  };
  this.paused = true;
  this.modal = "city-mission";
  this.velocity.set(0, 0, 0);
  this.keys.clear();
  this.releasePointerLock();
  this.cityMissionTitle.textContent = cityLocalized(this, CITY_MISSION_META.stadium.title);
  this.cityMissionPanel.hidden = false;
  this.cityRenderMission();
  this.cityMissionPanel.querySelector("button")?.focus({ preventScroll: true });
};

PortfolioWorld.prototype.cityUpdateStadiumScan = function cityUpdateStadiumScan(elapsed, delta) {
  const scan = this.cityStadiumScan;
  if (!scan?.active) return;
  scan.remaining = Math.max(0, 70 - (elapsed - scan.startedAt));
  scan.candidates.forEach((candidate, index) => {
    if (candidate.scanned) return;
    candidate.ring.rotation.z += delta * (1.1 + index * 0.15);
    candidate.scanBeam.material.opacity = 0.1 + Math.sin(elapsed * 3 + index) * 0.035;
  });
  if (scan.remaining <= 0) {
    scan.active = false;
    scan.candidates.forEach((candidate) => {
      candidate.ring.visible = false;
      candidate.scanBeam.visible = false;
      candidate.label.visible = false;
      candidate.scanned = false;
    });
    this.cityStadiumScans.clear();
    this.cityMissionActive = "";
    this.cityHidePermanentDisclaimer("stadium");
    this.sound.setActionMode(false);
    this.cityFailMission("stadium", "scan-time-expired");
    this.toast(this.label("city_mission_retry", FALLBACK_UI.city_mission_retry), 5200);
  }
};

PortfolioWorld.prototype.cityCloseMissionPanel = function cityCloseMissionPanel() {
  if (!this.cityMissionPanel || !["city-mission", "city-sign"].includes(this.modal)) return;
  const wasSignClassifier = this.modal === "city-sign";
  const closingMission = this.cityMissionActive;
  if (wasSignClassifier && this.cityVehicle) {
    window.clearTimeout(this.cityVehicle.deadlineTimer);
    this.cityVehicle.deadlineTimer = 0;
  }
  this.cityMissionPanel.hidden = true;
  this.modal = "";
  this.paused = !this.started;
  if (!wasSignClassifier) {
    this.cityMissionActive = "";
    this.sound.setActionMode(false);
    if (["stadium", "hospital"].includes(closingMission)) {
      this.cityHidePermanentDisclaimer(closingMission);
    }
  } else {
    this.sound.setActionMode(true);
  }
  if (this.started && !this.isTouch) this.requestPointerLock();
};

PortfolioWorld.prototype.cityRenderMission = function cityRenderMission() {
  if (!this.cityMissionBody) return;
  this.cityMissionBody.replaceChildren();
  if (this.cityMissionRuntime?.completedLanding) {
    this.cityRenderCompletedMissionLanding();
    this.cityAppendProjectFilmButton(this.cityMissionActive);
    return;
  }
  const renderers = {
    stadium: () => this.cityRenderStadiumMission(),
    hospital: () => this.cityRenderHospitalMission(),
    satellite: () => this.cityRenderSatelliteMission(),
    "ai-tower": () => this.cityRenderAiMission(),
  };
  renderers[this.cityMissionActive]?.();
  this.cityAppendProjectFilmButton(this.cityMissionActive);
};

PortfolioWorld.prototype.cityAppendProjectFilmButton = function cityAppendProjectFilmButton(missionId) {
  const projectId = CITY_MISSION_PROJECT[missionId];
  if (!projectId || !this.cityMissionBody || this.cityMissionBody.querySelector(`[data-project-id="${projectId}"]`)) return;
  const button = this.cityElement(
    "button",
    "city-project-film",
    this.language.startsWith("fa")
      ? "▶ انیمیشن ۶۰ ثانیه‌ای این پروژه"
      : "▶ Watch this project's 60-second animation",
  );
  button.type = "button";
  button.dataset.action = "open-project-cinema";
  button.dataset.projectId = projectId;
  this.cityMissionBody.append(button);
};

PortfolioWorld.prototype.cityRenderCompletedMissionLanding = function cityRenderCompletedMissionLanding() {
  const id = this.cityMissionActive;
  const meta = CITY_MISSION_META[id];
  if (!meta) return;
  const fa = this.language.startsWith("fa");
  this.cityMissionProgress(1, 1);
  if (["stadium", "hospital"].includes(id)) {
    this.cityMissionNote(this.cityDisclaimerText(id));
  }
  this.cityMissionBody.append(this.cityElement("p", "", fa
    ? "این مأموریت قبلاً کامل شده است. می‌توانی دوباره بازی کنی یا اطلاعات واقعی رزومهٔ مرتبط با این بخش را بخوانی."
    : "You already completed this mission. Replay it or read the real resume material connected to this district."));
  const options = [
    { value: "facts", label: fa ? "مشاهدهٔ اطلاعات واقعی رزومه" : "View real resume details" },
    { value: "replay", label: fa ? "اجرای دوبارهٔ مرحله" : "Replay mission" },
  ];
  this.cityMissionOptions(options, (option) => {
    if (option.value === "facts") {
      const zone = this.zones.find((item) => item.id === meta.zone);
      this.cityCloseMissionPanel();
      if (zone) window.setTimeout(() => this.openZoneDossier(zone), 40);
      return;
    }
    this.cityMissionRuntime = {};
    this.cityMissionStep = 0;
    this.cityReplayMissionId = id;
    this.cityCloseMissionPanel();
    window.setTimeout(() => {
      if (id === "road-drive") this.cityEnterVehicle(true);
      else if (id === "metro-finale") this.cityStartMetroMission();
      else this.cityOpenMission(id);
    }, 60);
  });
};

PortfolioWorld.prototype.cityAdvancePanelMission = function cityAdvancePanelMission(amount = 90) {
  this.cityMissionStep += 1;
  const combo = this.advanceCombo(performance.now() * 0.001);
  this.addScore(amount * Math.max(1, combo), 35);
  this.sound.gate();
  this.flashGameHud();
  this.dispatchWorldEvent("portfolio:city-mission-step", {
    mission: this.cityMissionActive,
    step: this.cityMissionStep,
    combo,
  });
  this.cityRenderMission();
};

PortfolioWorld.prototype.cityRenderStadiumMission = function cityRenderStadiumMission() {
  const fa = this.language.startsWith("fa");
  const step = this.cityMissionStep;
  this.cityMissionProgress(step, 4);
  this.cityMissionNote(this.cityDisclaimerText("stadium"));
  if (step === 0) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "وارد استادیوم شده‌ای. این فعالیت نمونه، یک چالش خیالی مدیریت تیم است و به افراد یا رویدادهای واقعی اشاره نمی‌کند."
      : "You are inside the stadium. This sample activity is a fictional team-management challenge and does not refer to real people or events."));
    this.cityMissionOptions([
      { value: "scan", label: fa ? "اسکن استعدادیابی شبیه‌سازی‌شده" : "Run simulated talent scan" },
    ], () => this.cityAdvancePanelMission());
    return;
  }
  if (step === 1) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "یک نقش را برای بررسی انتخاب کن. نام‌ها و داده‌های این مرحله ساختگی و صرفاً بخشی از گیم‌پلی‌اند."
      : "Choose a role to inspect. Candidates and game metrics are fictional gameplay data."));
    this.cityMissionOptions([
      { value: "player-a", label: fa ? "بازیکن A · مهاجم" : "Candidate A · Forward" },
      { value: "player-b", label: fa ? "بازیکن B · دروازه‌بان" : "Candidate B · Goalkeeper" },
      { value: "player-c", label: fa ? "بازیکن C · مدافع" : "Candidate C · Defender" },
    ], (option, button) => {
      this.cityMissionRuntime.candidate = option.value;
      button.classList.add("is-selected");
      window.setTimeout(() => this.cityAdvancePanelMission(110), 180);
    });
    return;
  }
  if (step === 2) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "نامزد انتخاب‌شده را وارد جریان نقل‌وانتقال شبیه‌سازی‌شده کن."
      : "Move the selected candidate into the simulated transfer flow."));
    this.cityMissionOptions([
      { value: "shortlist", label: fa ? "ثبت در فهرست نقل‌وانتقال" : "Register transfer shortlist" },
      { value: "review", label: fa ? "ارسال برای بررسی باشگاه" : "Send for club review" },
    ], (option) => {
      this.cityMissionRuntime.transfer = option.value;
      this.cityAdvancePanelMission(130);
    });
    return;
  }
  if (step === 3) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "برای کامل‌شدن جریان بازار، یک عضو کادر را نیز به درخواست باشگاه متصل کن."
      : "Complete the marketplace flow by linking a staff role to the club request."));
    this.cityMissionOptions([
      { value: "coach", label: fa ? "کادر فنی" : "Technical staff" },
      { value: "analyst", label: fa ? "تحلیل‌گر عملکرد" : "Performance analyst" },
      { value: "operations", label: fa ? "کادر اجرایی" : "Operations staff" },
    ], (option) => {
      this.cityMissionRuntime.staff = option.value;
      this.cityMissionStep = 4;
      this.cityCompleteMission("stadium", 1050);
    });
  }
};

PortfolioWorld.prototype.cityRenderHospitalMission = function cityRenderHospitalMission() {
  const fa = this.language.startsWith("fa");
  const step = this.cityMissionStep;
  this.cityMissionProgress(step, 3);
  this.cityMissionNote(this.cityDisclaimerText("hospital"));
  if (step === 0) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "سامانهٔ رزومه یک دستیار وب برای پشتیبانی از کار متخصصان بیهوشی است. در این مأموریت فقط گردش‌کار نرم‌افزاری و ایمنی اطلاعات تمرین می‌شود."
      : "The resume documents a web assistant intended to support anesthesiology specialists. This mission only exercises software workflow and information safety."));
    this.cityMissionOptions([
      { value: "check", label: fa ? "بررسی کامل‌بودن فیلدهای ورودی" : "Check required input fields" },
    ], () => this.cityAdvancePanelMission());
    return;
  }
  const wrong = (button, reason) => {
    button.classList.add("is-wrong");
    this.cityFailMission("hospital", reason, false);
    window.setTimeout(() => button.classList.remove("is-wrong"), 500);
  };
  if (step === 1) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "یک رکورد ناقص است. رفتار درست سامانه کدام است؟"
      : "A record is incomplete. What should the software workflow do?"));
    this.cityMissionOptions([
      { value: "route", label: fa ? "ارجاع به متخصص مسئول برای تکمیل" : "Route to the responsible specialist" },
      { value: "guess", label: fa ? "حدس‌زدن دادهٔ خالی" : "Guess the missing data" },
      { value: "diagnose", label: fa ? "ارائهٔ توصیهٔ درمانی خودکار" : "Issue an automatic treatment recommendation" },
    ], (option, button) => option.value === "route"
      ? this.cityAdvancePanelMission(120)
      : wrong(button, "unsafe-workflow"));
    return;
  }
  if (step === 2) {
    this.cityMissionBody.append(this.cityElement("p", "", fa
      ? "پس از ارجاع، مرحلهٔ مناسب برای قابلیت پیگیری چیست؟"
      : "After routing, which step preserves traceability?"));
    this.cityMissionOptions([
      { value: "audit", label: fa ? "ثبت تحویل و رویداد در گزارش" : "Record handoff and audit event" },
      { value: "erase", label: fa ? "حذف سابقهٔ رویداد" : "Erase the event history" },
    ], (option, button) => {
      if (option.value === "audit") {
        this.cityMissionStep = 3;
        this.cityCompleteMission("hospital", 950);
      } else {
        wrong(button, "missing-audit-trail");
      }
    });
  }
};

PortfolioWorld.prototype.citySatelliteChangeCells = function citySatelliteChangeCells() {
  return [
    { index: 2, kind: "facility" },
    { index: 5, kind: "connector" },
    { index: 9, kind: "solar-block" },
  ];
};

PortfolioWorld.prototype.cityDrawSatelliteScene = function cityDrawSatelliteScene(canvas, isAfter = false) {
  const width = 640;
  const height = 360;
  const pixelRatio = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  canvas.style.aspectRatio = `${width} / ${height}`;
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "auto";
  const context = canvas.getContext("2d");
  if (!context) return;
  context.scale(pixelRatio, pixelRatio);

  const ground = context.createLinearGradient(0, 0, width, height);
  ground.addColorStop(0, "#adc988");
  ground.addColorStop(0.52, "#80a876");
  ground.addColorStop(1, "#608f76");
  context.fillStyle = ground;
  context.fillRect(0, 0, width, height);

  const parcels = [
    [18, 18, 72, 78, "#b8ce8b"], [138, 18, 170, 102, "#94b97b"],
    [326, 16, 142, 96, "#a3c382"], [490, 20, 122, 130, "#8bb27b"],
    [18, 226, 72, 116, "#91b576"], [138, 238, 174, 104, "#abbf7f"],
    [334, 226, 146, 116, "#86a971"], [506, 222, 106, 120, "#77a477"],
  ];
  parcels.forEach(([x, y, parcelWidth, parcelHeight, color]) => {
    context.fillStyle = color;
    context.fillRect(x, y, parcelWidth, parcelHeight);
    context.strokeStyle = "rgba(236, 247, 211, .28)";
    context.lineWidth = 2;
    context.strokeRect(x + 1, y + 1, parcelWidth - 2, parcelHeight - 2);
  });

  context.fillStyle = "rgba(37, 57, 65, .22)";
  context.fillRect(0, 161, width, 54);
  context.fillRect(92, 0, 38, height);
  context.fillStyle = "#506267";
  context.fillRect(0, 165, width, 42);
  context.fillRect(97, 0, 28, height);
  context.strokeStyle = "#f6d675";
  context.lineWidth = 2;
  context.setLineDash([16, 13]);
  context.beginPath();
  context.moveTo(0, 186);
  context.lineTo(width, 186);
  context.moveTo(111, 0);
  context.lineTo(111, height);
  context.stroke();
  context.setLineDash([]);
  context.strokeStyle = "rgba(240, 250, 247, .7)";
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(0, 168);
  context.lineTo(width, 168);
  context.moveTo(0, 204);
  context.lineTo(width, 204);
  context.moveTo(100, 0);
  context.lineTo(100, height);
  context.moveTo(122, 0);
  context.lineTo(122, height);
  context.stroke();

  const drawBuilding = (x, y, buildingWidth, buildingHeight, roof, accent = "#c7e3de") => {
    context.fillStyle = "rgba(24, 47, 52, .32)";
    context.fillRect(x + 8, y + 9, buildingWidth, buildingHeight);
    context.fillStyle = roof;
    context.fillRect(x, y, buildingWidth, buildingHeight);
    context.fillStyle = accent;
    context.fillRect(x + 7, y + 7, buildingWidth - 14, 6);
    context.strokeStyle = "rgba(26, 52, 55, .42)";
    context.lineWidth = 2;
    context.strokeRect(x, y, buildingWidth, buildingHeight);
  };
  drawBuilding(34, 42, 44, 76, "#d3ae70", "#f4dca1");
  drawBuilding(150, 48, 80, 46, "#6c9fa1", "#b4e4dd");
  drawBuilding(245, 32, 58, 76, "#c98365", "#f4bea1");
  drawBuilding(342, 126, 66, 28, "#657e99", "#a9cae8");
  drawBuilding(502, 92, 88, 52, "#b3996f", "#e7d4a8");
  drawBuilding(356, 265, 92, 54, "#698a8c", "#b8d9d4");
  drawBuilding(515, 252, 66, 70, "#9d796c", "#d9b8a9");

  const trees = [
    [20, 142], [50, 138], [152, 132], [196, 130], [278, 136], [318, 142],
    [454, 130], [482, 145], [605, 46], [606, 126], [40, 245], [64, 274],
    [146, 254], [164, 314], [324, 288], [470, 286], [598, 304],
  ];
  trees.forEach(([x, y], index) => {
    context.fillStyle = "rgba(26, 57, 48, .25)";
    context.beginPath();
    context.arc(x + 4, y + 5, 8 + (index % 3), 0, Math.PI * 2);
    context.fill();
    context.fillStyle = index % 2 ? "#39785a" : "#4e8960";
    context.beginPath();
    context.arc(x, y, 7 + (index % 3), 0, Math.PI * 2);
    context.fill();
  });

  context.fillStyle = "#6ba8ad";
  context.fillRect(612, 0, 18, height);
  context.fillStyle = "rgba(216, 248, 245, .35)";
  context.fillRect(615, 0, 3, height);

  const activeChanges = new Set(isAfter
    ? this.citySatelliteChangeCells().map((change) => change.kind)
    : []);
  if (activeChanges.has("facility")) {
    context.fillStyle = "#697b7b";
    context.fillRect(426, 92, 12, 26);
    drawBuilding(354, 32, 90, 66, "#288f9a", "#8ff2e4");
    context.fillStyle = "#173f49";
    for (let panel = 0; panel < 4; panel += 1) {
      context.fillRect(365 + panel * 18, 53, 13, 26);
    }
  }
  if (activeChanges.has("connector")) {
    context.fillStyle = "rgba(42, 59, 63, .22)";
    context.fillRect(165, 214, 142, 24);
    context.fillStyle = "#516469";
    context.fillRect(165, 210, 142, 21);
    context.strokeStyle = "#f4d273";
    context.lineWidth = 2;
    context.setLineDash([10, 9]);
    context.beginPath();
    context.moveTo(174, 220);
    context.lineTo(294, 220);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#516469";
    context.beginPath();
    context.arc(294, 220, 20, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#79a36e";
    context.beginPath();
    context.arc(294, 220, 9, 0, Math.PI * 2);
    context.fill();
  }
  if (activeChanges.has("solar-block")) {
    drawBuilding(184, 270, 112, 58, "#577f91", "#a7dbe1");
    context.fillStyle = "#234e67";
    for (let column = 0; column < 5; column += 1) {
      context.fillRect(194 + column * 19, 286, 13, 27);
    }
  }

  const vignette = context.createRadialGradient(width / 2, height / 2, 90, width / 2, height / 2, 410);
  vignette.addColorStop(0, "rgba(255, 255, 255, 0)");
  vignette.addColorStop(1, "rgba(22, 48, 51, .23)");
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);
};

PortfolioWorld.prototype.cityRenderSatelliteMission = function cityRenderSatelliteMission() {
  const fa = this.language.startsWith("fa");
  const changes = this.citySatelliteChangeCells();
  const changed = new Set(changes.map((change) => change.index));
  const selected = this.cityMissionRuntime.selected || new Set();
  this.cityMissionRuntime.selected = selected;
  const isReady = selected.size === changed.size;
  const countLabel = () => (fa
    ? `${selected.size} از ${changed.size} تغییر تأیید شد`
    : `${selected.size} of ${changed.size} changes confirmed`);
  this.cityMissionProgress(selected.size, changed.size);

  this.cityMissionBody.append(this.cityElement("p", "", fa
    ? "دو ثبت هوایی را مقایسه کن. سه تغییر واقعی و قابل مشاهده را در تصویر «بعد» پیدا کن و همان خانه‌ها را انتخاب کن."
    : "Compare the two aerial captures. Find the three genuinely visible changes in the After image and select those cells."));
  this.cityMissionBody.append(this.cityElement("p", "city-mission__note city-satellite__disclaimer", fa
    ? "این یک پازل تصویری نمونه است. صحنه‌ها برای نمایش ساخته شده‌اند و خروجی پروژه یا مدرک دقت یک مدل نیستند."
    : "This is a sample visual puzzle. The scenes are illustrative and are not project outputs or evidence of model accuracy."));

  const counter = this.cityElement("p", "city-satellite__counter", countLabel());
  counter.setAttribute("role", "status");
  counter.setAttribute("aria-live", "polite");
  this.cityMissionBody.append(counter);

  const compare = this.cityElement("div", "city-grid-compare city-satellite-compare");
  const createFrame = (isAfter) => {
    const figure = this.cityElement("figure", "city-satellite-frame");
    figure.style.margin = "0";
    figure.style.minWidth = "0";
    const caption = this.cityElement("figcaption", "city-satellite-frame__caption", isAfter
      ? (fa ? "بعد · خانه‌های تغییرکرده را انتخاب کن" : "After · select the changed cells")
      : (fa ? "قبل · تصویر مرجع" : "Before · reference capture"));
    caption.style.marginBottom = "8px";
    caption.style.fontWeight = "800";
    const scene = this.cityElement("div", "city-satellite-frame__scene");
    scene.style.position = "relative";
    scene.style.overflow = "hidden";
    scene.style.borderRadius = "14px";
    scene.style.boxShadow = "0 10px 24px rgba(14, 54, 59, .17)";
    const canvas = document.createElement("canvas");
    canvas.className = "city-satellite-frame__canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", isAfter
      ? (fa ? "تصویر هوایی بعد از تغییرات ساختمان و راه" : "Aerial scene after building and road changes")
      : (fa ? "تصویر هوایی مرجع پیش از تغییرات" : "Reference aerial scene before the changes"));
    canvas.textContent = isAfter
      ? (fa ? "تصویر هوایی پس از تغییر" : "After-change aerial scene")
      : (fa ? "تصویر هوایی پیش از تغییر" : "Before-change aerial scene");
    scene.append(canvas);
    this.cityDrawSatelliteScene(canvas, isAfter);
    figure.append(caption, scene);
    return { figure, scene };
  };

  const beforeFrame = createFrame(false);
  const afterFrame = createFrame(true);
  const overlay = this.cityElement("div", "city-satellite-hotspots");
  overlay.setAttribute("role", "group");
  overlay.setAttribute("aria-label", fa ? "شبکه انتخاب تغییرات" : "Change selection grid");
  overlay.style.position = "absolute";
  overlay.style.inset = "0";
  overlay.style.display = "grid";
  overlay.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
  overlay.style.gridTemplateRows = "repeat(3, minmax(44px, 1fr))";
  overlay.style.direction = "ltr";

  for (let index = 0; index < 12; index += 1) {
    const row = Math.floor(index / 4) + 1;
    const column = (index % 4) + 1;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "city-satellite-hotspot";
    tile.style.minWidth = "44px";
    tile.style.minHeight = "44px";
    tile.style.padding = "0";
    tile.style.border = "1px solid rgba(255, 255, 255, .28)";
    tile.style.background = "transparent";
    tile.style.cursor = "crosshair";
    tile.setAttribute("aria-label", fa
      ? `خانه ردیف ${row}، ستون ${column}`
      : `Cell row ${row}, column ${column}`);
    tile.setAttribute("aria-pressed", selected.has(index) ? "true" : "false");
    if (selected.has(index)) {
      tile.classList.add("is-hit");
      tile.style.border = "3px solid #77ffe0";
      tile.style.background = "rgba(23, 207, 170, .24)";
      tile.style.boxShadow = "inset 0 0 0 2px rgba(255, 255, 255, .85)";
    }
    if (selected.has(index) || isReady) tile.disabled = true;
    tile.addEventListener("click", () => {
      if (selected.has(index) || isReady) return;
      if (!changed.has(index)) {
        tile.classList.add("is-wrong");
        tile.setAttribute("aria-invalid", "true");
        tile.style.border = "3px solid #ff6e65";
        tile.style.background = "rgba(255, 69, 58, .28)";
        counter.textContent = fa
          ? "در این خانه تغییر پایداری دیده نمی‌شود؛ دوباره مقایسه کن."
          : "No persistent change appears in this cell; compare again.";
        this.cityFailMission("satellite", "false-positive", false);
        window.setTimeout(() => {
          if (!tile.isConnected) return;
          tile.classList.remove("is-wrong");
          tile.removeAttribute("aria-invalid");
          tile.style.border = "1px solid rgba(255, 255, 255, .28)";
          tile.style.background = "transparent";
          counter.textContent = countLabel();
        }, 650);
        return;
      }
      selected.add(index);
      tile.classList.add("is-hit");
      tile.disabled = true;
      tile.setAttribute("aria-pressed", "true");
      tile.style.border = "3px solid #77ffe0";
      tile.style.background = "rgba(23, 207, 170, .24)";
      tile.style.boxShadow = "inset 0 0 0 2px rgba(255, 255, 255, .85)";
      this.addScore(130 * this.advanceCombo(performance.now() * 0.001), 45);
      this.sound.gate();
      this.dispatchWorldEvent("portfolio:city-mission-step", {
        mission: "satellite",
        tile: index,
        correct: selected.size,
        total: changed.size,
      });
      this.cityMissionStep = selected.size;
      this.cityRenderMission();
      window.requestAnimationFrame(() => {
        this.cityMissionBody.querySelector(
          selected.size === changed.size
            ? ".city-satellite-result__continue"
            : ".city-satellite-hotspot:not(:disabled)",
        )?.focus({ preventScroll: true });
      });
    });
    overlay.append(tile);
  }
  afterFrame.scene.append(overlay);
  compare.append(beforeFrame.figure, afterFrame.figure);
  this.cityMissionBody.append(compare);

  if (isReady) {
    const result = this.cityElement("div", "city-satellite-result");
    result.setAttribute("aria-live", "polite");
    result.style.padding = "16px";
    result.style.border = "1px solid #8ad9c8";
    result.style.borderRadius = "14px";
    result.style.background = "#e8fbf5";
    result.append(this.cityElement("strong", "", fa
      ? "تحلیل کامل شد: هر سه تغییر درست پیدا شد."
      : "Analysis complete: all three changes were correctly located."));
    result.append(this.cityElement("p", "", fa
      ? "برای ثبت امتیاز و ادامهٔ مسیر رزومه، دکمهٔ ادامه را بزن."
      : "Use Continue to bank the score and return to the resume route."));
    const continueButton = this.cityElement("button", "city-option city-satellite-result__continue", fa
      ? "ادامه و تکمیل مأموریت"
      : "Continue and complete mission");
    continueButton.type = "button";
    continueButton.addEventListener("click", () => {
      continueButton.disabled = true;
      this.cityMissionStep = changed.size;
      this.cityCompleteMission("satellite", 1200);
    });
    result.append(continueButton);
    this.cityMissionBody.append(result);
  }

  const filmButton = this.cityElement("button", "city-option city-project-film", fa
    ? "تماشای انیمیشن ۶۰ ثانیه‌ای این پروژه"
    : "Watch this project's 60-second animation");
  filmButton.type = "button";
  filmButton.dataset.projectId = "demo-project-1";
  filmButton.addEventListener("click", () => {
    this.dispatchWorldEvent("portfolio:open-project-cinema", {
      projectId: "demo-project-1",
      source: "satellite-mission",
      trigger: filmButton,
    });
  });
  this.cityMissionBody.append(filmButton);
};

// The research dossier uses the same visible comparison language as the city
// mission, so visitors never fall back to the old tile-guessing prototype.
PortfolioWorld.prototype.buildResearchChallenge = function buildSmartResearchChallenge(stage) {
  const fa = this.language.startsWith("fa");
  const changed = new Set(this.citySatelliteChangeCells().map((change) => change.index));
  const found = new Set();
  stage.replaceChildren();
  const title = this.cityElement("h4", "", fa ? "آزمایشگاه مقایسهٔ تصویر" : "Visual comparison lab");
  const instruction = this.cityElement("p", "", fa
    ? "نمای قبل و بعد را دقیق مقایسه کن و سه ناحیه‌ای را که واقعاً تغییر کرده‌اند در تصویر بعد انتخاب کن."
    : "Compare the aligned Before and After scenes and select the three areas that visibly changed.");
  const note = this.cityElement("p", "city-mission__note", fa
    ? "تصاویر برای گیم‌پلی تولید شده‌اند و خروجی یا معیار واقعی مقاله نیستند."
    : "The scenes are generated for gameplay and are not paper outputs or reported metrics.");
  const status = this.cityElement("p", "city-satellite__counter", fa ? "۰ از ۳ تغییر" : "0 of 3 changes");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const comparison = this.cityElement("div", "city-grid-compare city-satellite-compare");
  const makeFrame = (after) => {
    const figure = this.cityElement("figure", "city-satellite-frame");
    const caption = this.cityElement("figcaption", "city-satellite-frame__caption", after
      ? (fa ? "بعد · ناحیه تغییر را انتخاب کن" : "After · select changed areas")
      : (fa ? "قبل · مرجع" : "Before · reference"));
    const scene = this.cityElement("div", "city-satellite-frame__scene");
    scene.style.position = "relative";
    scene.style.overflow = "hidden";
    scene.style.borderRadius = "14px";
    const canvas = document.createElement("canvas");
    canvas.className = "city-satellite-frame__canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", caption.textContent);
    this.cityDrawSatelliteScene(canvas, after);
    scene.append(canvas);
    figure.append(caption, scene);
    return { figure, scene };
  };
  const before = makeFrame(false);
  const after = makeFrame(true);
  const overlay = this.cityElement("div", "city-satellite-hotspots");
  overlay.setAttribute("role", "group");
  overlay.setAttribute("aria-label", fa ? "شبکه انتخاب تغییرات" : "Change selection grid");
  Object.assign(overlay.style, {
    position: "absolute",
    inset: "0",
    display: "grid",
    gridTemplateColumns: "repeat(4,minmax(0,1fr))",
    gridTemplateRows: "repeat(3,minmax(44px,1fr))",
    direction: "ltr",
  });
  for (let index = 0; index < 12; index += 1) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "city-satellite-hotspot";
    cell.setAttribute("aria-pressed", "false");
    cell.setAttribute("aria-label", fa ? `ناحیه ${index + 1}` : `Area ${index + 1}`);
    Object.assign(cell.style, {
      minWidth: "44px",
      minHeight: "44px",
      padding: "0",
      border: "1px solid rgba(255,255,255,.28)",
      background: "transparent",
      cursor: "crosshair",
    });
    cell.addEventListener("click", () => {
      if (found.has(index)) return;
      if (!changed.has(index)) {
        cell.classList.add("is-wrong");
        cell.setAttribute("aria-invalid", "true");
        status.textContent = fa ? "در این ناحیه تغییر پایداری نیست؛ دوباره مقایسه کن." : "No persistent change here; compare again.";
        window.setTimeout(() => {
          cell.classList.remove("is-wrong");
          cell.removeAttribute("aria-invalid");
        }, 650);
        return;
      }
      found.add(index);
      cell.classList.add("is-hit");
      cell.setAttribute("aria-pressed", "true");
      cell.disabled = true;
      status.textContent = fa ? `${found.size} از ۳ تغییر` : `${found.size} of 3 changes`;
      if (found.size === changed.size) this.completeChallenge("research", status);
    });
    overlay.append(cell);
  }
  after.scene.append(overlay);
  comparison.append(before.figure, after.figure);
  const film = this.cityElement("button", "dossier-card__cinema", fa
    ? "▶ فیلم کوتاه ۶۰ ثانیه‌ای پروژه"
    : "▶ 60-second project film");
  film.type = "button";
  film.dataset.action = "open-project-cinema";
  film.dataset.projectId = "demo-project-1";
  stage.append(title, instruction, note, status, comparison, film);
};

PortfolioWorld.prototype.cityRenderAiMission = function cityRenderAiMission() {
  const fa = this.language.startsWith("fa");
  const expected = ["ingest", "validate", "model", "evaluate", "deploy"];
  const labels = {
    ingest: fa ? "دریافت داده" : "Data intake",
    validate: fa ? "اعتبارسنجی داده" : "Data validation",
    model: fa ? "آموزش/اجرای مدل" : "Model training/inference",
    evaluate: fa ? "ارزیابی" : "Evaluation",
    deploy: fa ? "استقرار" : "Deployment",
  };
  const selected = this.cityMissionRuntime.pipeline || [];
  this.cityMissionRuntime.pipeline = selected;
  this.cityMissionProgress(selected.length, expected.length);
  this.cityMissionBody.append(this.cityElement("p", "", fa
    ? "با استفاده از مفاهیم مهارتی ثبت‌شده در رزومه، اجزای یک خط استاندارد را به ترتیب منطقی فعال کن. این معماریِ یک پروژهٔ مشخص ادعا نمی‌شود."
    : "Arrange the sample stages into a typical data pipeline. Customize this activity to match the skills you add to the template."));
  if (selected.length) {
    this.cityMissionNote(selected.map((item) => labels[item]).join(" → "));
  }
  const shuffled = ["model", "ingest", "deploy", "validate", "evaluate"];
  this.cityMissionOptions(
    shuffled.filter((item) => !selected.includes(item)).map((item) => ({ value: item, label: labels[item] })),
    (option, button) => {
      const next = expected[selected.length];
      if (option.value !== next) {
        button.classList.add("is-wrong");
        this.cityFailMission("ai-tower", "pipeline-order", false);
        this.cityMissionRuntime.pipeline = [];
        window.setTimeout(() => this.cityRenderMission(), 500);
        return;
      }
      selected.push(option.value);
      this.addScore(105 * this.advanceCombo(performance.now() * 0.001), 40);
      this.sound.gate();
      if (selected.length === expected.length) {
        this.cityMissionStep = expected.length;
        this.cityCompleteMission("ai-tower", 1150);
      } else {
        this.cityRenderMission();
      }
    },
  );
};

PortfolioWorld.prototype.cityFailMission = function cityFailMission(id, reason, closePanel = true) {
  this.missionFailures[id] = (Number(this.missionFailures[id]) || 0) + 1;
  this.failure = this.missionFailures;
  this.combo = 0;
  this.sound.failure();
  this.flashFailureHud();
  this.dispatchWorldEvent("portfolio:city-mission-fail", {
    mission: id,
    reason,
    failures: this.missionFailures[id],
  });
  this.dispatchWorldEvent("portfolio:mission-retry", {
    zone: CITY_MISSION_META[id]?.zone || id,
    mission: id,
    reason,
    failures: this.missionFailures[id],
  });
  if (closePanel) {
    this.toast(this.label("city_mission_retry", FALLBACK_UI.city_mission_retry), 4400);
  }
  this.saveState(true);
};

PortfolioWorld.prototype.cityCompleteMission = function cityCompleteMission(id, reward) {
  const meta = CITY_MISSION_META[id];
  if (!meta) return;
  const firstCompletion = !this.cityMissions[id]?.completed;
  const earned = firstCompletion ? reward : Math.max(100, Math.round(reward * 0.1));
  this.cityMissions[id] = {
    completed: true,
    completedAt: Date.now(),
    attempts: (Number(this.cityMissions[id]?.attempts) || 0) + 1,
  };
  this.addScore(earned, firstCompletion ? Math.round(reward * 0.32) : 20);
  this.sound.reward();
  this.flashGameHud();
  this.haptic([35, 28, 70]);
  const title = cityLocalized(this, meta.title);
  this.popGameHud(this.label("city_mission_complete", FALLBACK_UI.city_mission_complete, {
    mission: title,
    score: earned,
  }));
  this.dispatchWorldEvent("portfolio:city-mission-complete", {
    mission: id,
    zone: meta.zone,
    firstCompletion,
    score: earned,
    totalCompleted: Object.values(this.cityMissions).filter((mission) => mission?.completed).length,
  });
  if (id === "road-drive") this.cityMissionActive = "";
  if (this.cityGuide?.pinnedId === id) this.cityGuide.pinnedId = "";
  this.cityMaybeCompleteZone(meta.zone);
  if (this.modal === "city-mission") {
    window.setTimeout(() => this.cityCloseMissionPanel(), 320);
  }
  if (
    !this.cityCampaignCompleted &&
    Object.keys(CITY_MISSION_META).every((missionId) => this.cityMissions[missionId]?.completed)
  ) {
    this.cityCampaignCompleted = true;
    this.unlockReward("smart-city", "game_reward_complete");
    this.toast(this.label("city_finale", FALLBACK_UI.city_finale), 7000);
    this.dispatchWorldEvent("portfolio:smart-city-complete", { score: this.score, xp: this.xp });
  }
  this.updateProgress();
  this.cityBuildGuidanceCorridor(true);
  this.updateMission();
  this.saveState(true);
};

const legacyCompleteZoneMission = PortfolioWorld.prototype.completeZoneMission;
PortfolioWorld.prototype.completeZoneMission = function completeSmartCityZoneMission(zone) {
  if (!zone) return false;
  const required = Object.entries(CITY_MISSION_META)
    .filter(([, meta]) => meta.zone === zone.id)
    .map(([id]) => id);
  if (!required.length || !required.every((id) => this.cityMissions?.[id]?.completed)) {
    return false;
  }
  legacyCompleteZoneMission.call(this, zone);
  return this.visited.has(zone.id);
};

PortfolioWorld.prototype.cityMaybeCompleteZone = function cityMaybeCompleteZone(zoneId) {
  const zone = this.zones.find((item) => item.id === zoneId);
  if (!zone || this.visited.has(zoneId)) return;
  const required = Object.entries(CITY_MISSION_META)
    .filter(([, meta]) => meta.zone === zoneId)
    .map(([id]) => id);
  if (!required.length || !required.every((id) => this.cityMissions[id]?.completed)) return;
  this.discovered.add(zoneId);
  this.checkpoints.add(zoneId);
  this.completeZoneMission(zone);
};

PortfolioWorld.prototype.cityEnsureDriveRoute = function cityEnsureDriveRoute() {
  if (this.cityDriveRoute?.length) return;
  this.cityDriveRoute = [
    { x: 11, z: -22.4, sign: "60" },
    { x: 4.7, z: -15, sign: "30" },
    { x: 4.7, z: -5, sign: this.language.startsWith("fa") ? "عابر پیاده" : "Pedestrian" },
    { x: 15.5, z: -2.2, sign: "50" },
    { x: 24.8, z: -8.5, sign: this.language.startsWith("fa") ? "پیچ" : "Turn" },
    { x: 24.8, z: -18.5, sign: "80" },
  ];
  this.cityDriveRoute.forEach((checkpoint, index) => {
    const group = new THREE.Group();
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: index % 2 ? "#ffbd49" : "#4ee8d2",
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.1, 9, 44), ringMaterial);
    ring.position.y = 1.1;
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.85, 12),
      new THREE.MeshBasicMaterial({ color: "#ffffff" }),
    );
    arrow.position.y = 3.2;
    arrow.rotation.x = Math.PI;
    group.add(arrow);
    group.position.set(checkpoint.x, 0.18, checkpoint.z);
    group.visible = false;
    this.scene.add(group);
    this.cityDriveMarkers.push({ group, ring, checkpoint, index });
    this.cityCreateRoadSign(checkpoint.x, checkpoint.z, checkpoint.sign, index);
  });
};

PortfolioWorld.prototype.cityCreateRoadSign = function cityCreateRoadSign(x, z, label, index) {
  const group = new THREE.Group();
  const post = this.cityBox(
    group,
    [0.1, 2.7, 0.1],
    [x + (index % 2 ? 2.7 : -2.7), 1.35, z + (index % 3 === 0 ? 1.2 : -1.2)],
    this.cityMaterial("#718080", { metalness: 0.64 }),
  );
  post.castShadow = true;
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(96, 96, 82, 0, TWO_PI);
    context.fill();
    context.strokeStyle = "#e34e43";
    context.lineWidth = 18;
    context.stroke();
    context.fillStyle = "#24363c";
    context.font = "bold 54px Inter, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(String(label), 96, 100, 140);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.35),
    new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }),
  );
  sign.position.set(
    x + (index % 2 ? 2.7 : -2.7),
    2.75,
    z + (index % 3 === 0 ? 1.2 : -1.2),
  );
  sign.rotation.y = index < 3 ? Math.PI / 2 : 0;
  group.add(sign);
  this.scene.add(group);
};

PortfolioWorld.prototype.cityEnterVehicle = function cityEnterVehicle(startMission = false) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.mesh || vehicle.active || !this.started || this.modal) return;
  window.clearTimeout(vehicle.deadlineTimer);
  vehicle.deadlineTimer = 0;
  vehicle.savedPlayer = {
    position: this.playerPosition.clone(),
    yaw: this.yaw,
  };
  vehicle.active = true;
  vehicle.missionActive = true;
  vehicle.speed = 0;
  vehicle.yaw = Math.PI / 2;
  vehicle.cameraMode = "cockpit";
  vehicle.routeIndex = 0;
  vehicle.pendingSign = null;
  vehicle.remaining = 72;
  vehicle.startedAt = performance.now() * 0.001;
  vehicle.mesh.position.set(19.5, 0.32, -22.2);
  vehicle.mesh.rotation.y = vehicle.yaw - Math.PI / 2;
  this.playerPosition.set(vehicle.mesh.position.x, 0, vehicle.mesh.position.z);
  this.velocity.set(0, 0, 0);
  this.verticalVelocity = 0;
  this.grounded = true;
  this.autoWalking = false;
  this.cityMissionActive = "road-drive";
  this.cityEnsureDriveRoute();
  this.cityDriveMarkers.forEach((marker, index) => {
    marker.group.visible = index === 0;
  });
  this.dom.vehicleHud.hidden = false;
  document.body.classList.add("is-driving", "vehicle-active");
  this.sound.setActionMode(true);
  this.cityUpdateVehicleHud();
  this.toast(this.label("city_drive_start", FALLBACK_UI.city_drive_start), 5200);
  this.dispatchWorldEvent("portfolio:vehicle-enter", {
    vehicle: "road-test-car",
    mission: "road-drive",
    camera: vehicle.cameraMode,
    explicitStart: Boolean(startMission),
  });
  this.dispatchWorldEvent("portfolio:city-mission-start", {
    mission: "road-drive",
    replay: Boolean(this.cityMissions["road-drive"]?.completed),
  });
};

PortfolioWorld.prototype.cityExitVehicle = function cityExitVehicle(options = {}) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active) return;
  window.clearTimeout(vehicle.deadlineTimer);
  vehicle.deadlineTimer = 0;
  vehicle.active = false;
  vehicle.missionActive = false;
  vehicle.pendingSign = null;
  vehicle.speed = 0;
  this.cityDriveMarkers.forEach((marker) => {
    marker.group.visible = false;
  });
  const forward = new THREE.Vector3(-Math.sin(vehicle.yaw), 0, -Math.cos(vehicle.yaw));
  this.playerPosition.set(
    vehicle.mesh.position.x + forward.z * 2.3,
    0,
    vehicle.mesh.position.z - forward.x * 2.3,
  );
  this.resolveCollisions(this.playerPosition);
  this.yaw = vehicle.yaw;
  this.pitch = 0;
  this.camera.position.set(this.playerPosition.x, PLAYER_EYE_HEIGHT, this.playerPosition.z);
  this.dom.vehicleHud.hidden = true;
  document.body.classList.remove("is-driving", "vehicle-active");
  this.sound.setActionMode(false);
  this.cityMissionActive = "";
  this.dispatchWorldEvent("portfolio:vehicle-exit", {
    vehicle: "road-test-car",
    reason: options.reason || "manual",
  });
  if (!this.isTouch && !this.paused && !this.modal) this.requestPointerLock();
};

PortfolioWorld.prototype.cityToggleCamera = function cityToggleCamera() {
  if (!this.cityVehicle?.active) return;
  this.cityVehicle.cameraMode = this.cityVehicle.cameraMode === "cockpit" ? "chase" : "cockpit";
  this.cityUpdateVehicleHud();
  this.haptic(16);
  this.dispatchWorldEvent("portfolio:vehicle-camera", {
    camera: this.cityVehicle.cameraMode,
  });
};

PortfolioWorld.prototype.cityUpdateVehicleHud = function cityUpdateVehicleHud() {
  const hud = this.dom.vehicleHud;
  if (!hud || !this.cityVehicle) return;
  const fa = this.language.startsWith("fa");
  const speed = Math.max(0, Math.round(Math.abs(this.cityVehicle.speed) * 3.6));
  const route = Math.min(this.cityDriveRoute?.length || 6, this.cityVehicle.routeIndex || 0);
  const total = this.cityDriveRoute?.length || 6;
  hud.replaceChildren();
  const makeValue = (value, label) => {
    const block = this.cityElement("div", "");
    block.append(this.cityElement("strong", "", value), this.cityElement("small", "", label));
    return block;
  };
  hud.append(
    makeValue(speed + " km/h", this.label("city_speed", FALLBACK_UI.city_speed)),
    makeValue(route + "/" + total, this.label("city_route", FALLBACK_UI.city_route)),
  );
  const cameraButton = this.cityElement(
    "button",
    "",
    this.cityVehicle.cameraMode === "cockpit"
      ? this.label("city_cockpit", FALLBACK_UI.city_cockpit)
      : this.label("city_chase", FALLBACK_UI.city_chase),
  );
  cameraButton.type = "button";
  cameraButton.addEventListener("click", () => this.cityToggleCamera());
  const exitButton = this.cityElement("button", "", this.label("city_exit_vehicle", FALLBACK_UI.city_exit_vehicle));
  exitButton.type = "button";
  exitButton.setAttribute("aria-label", fa ? "پیاده‌شدن از خودرو" : "Exit the vehicle");
  exitButton.addEventListener("click", () => this.cityExitVehicle());
  const controls = this.cityElement("div", "");
  controls.style.display = "grid";
  controls.style.gap = "5px";
  controls.append(cameraButton, exitButton);
  hud.append(controls);
  this.dispatchWorldEvent("portfolio:vehicle-state", {
    active: Boolean(this.cityVehicle.active),
    speed,
    signsCurrent: route,
    signsTotal: total,
    routeProgress: total > 0 ? route / total : 0,
    camera: this.cityVehicle.cameraMode,
    remaining: this.cityVehicle.remaining,
  });
  if (this.cityVehicleScanButton) {
    this.cityVehicleScanButton.disabled = !this.cityVehicle.active || !this.cityVehicle.pendingSign;
    this.cityVehicleScanButton.classList.toggle(
      "is-ready",
      Boolean(this.cityVehicle.active && this.cityVehicle.pendingSign),
    );
  }
};

PortfolioWorld.prototype.citySignCondition = function citySignCondition(marker) {
  const conditions = [
    { id: "glare", en: "sun glare", fa: "تابش شدید" },
    { id: "rain", en: "heavy rain", fa: "باران شدید" },
    { id: "occlusion", en: "partial occlusion", fa: "پوشیدگی جزئی" },
    { id: "tilt", en: "tilted sign", fa: "تابلوی کج" },
  ];
  return conditions[(Number(marker?.index) || 0) % conditions.length];
};

PortfolioWorld.prototype.cityCreateSignCapture = function cityCreateSignCapture(marker) {
  const condition = this.citySignCondition(marker);
  const figure = this.cityElement("figure", "city-sign-capture");
  figure.dataset.condition = condition.id;
  const canvas = document.createElement("canvas");
  canvas.width = 630;
  canvas.height = 330;
  canvas.setAttribute(
    "aria-label",
    (this.language.startsWith("fa") ? "تصویر تابلوی ثبت‌شده با وضعیت " : "Captured road sign with ") +
      (this.language.startsWith("fa") ? condition.fa : condition.en),
  );
  const context = canvas.getContext("2d");
  if (context) {
    const random = mulberry32(0x51a9 + (Number(marker.index) || 0) * 7919);
    const sky = context.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, condition.id === "rain" ? "#718991" : "#8ed3ee");
    sky.addColorStop(0.58, condition.id === "rain" ? "#a9b5b4" : "#d8eee6");
    sky.addColorStop(0.59, "#65766f");
    sky.addColorStop(1, "#303d3d");
    context.fillStyle = sky;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(255,255,255,.38)";
    context.fillRect(0, 194, canvas.width, 5);
    context.fillStyle = "rgba(255,213,93,.75)";
    for (let x = 30; x < canvas.width; x += 120) context.fillRect(x, 271, 70, 7);

    context.save();
    context.translate(335, 145);
    if (condition.id === "tilt") context.rotate(-0.22);
    context.fillStyle = "#566461";
    context.fillRect(-8, 62, 16, 150);
    const sign = String(marker.checkpoint.sign);
    const numeric = /^\d+$/.test(sign);
    if (numeric) {
      context.beginPath();
      context.arc(0, 0, 70, 0, TWO_PI);
      context.fillStyle = "#fdfdf8";
      context.fill();
      context.lineWidth = 16;
      context.strokeStyle = "#df493e";
      context.stroke();
      context.fillStyle = "#27363a";
      context.font = "900 58px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(sign, 0, 4);
    } else {
      context.beginPath();
      context.moveTo(0, -78);
      context.lineTo(82, 64);
      context.lineTo(-82, 64);
      context.closePath();
      context.fillStyle = "#fffdf4";
      context.fill();
      context.lineWidth = 15;
      context.strokeStyle = "#df493e";
      context.stroke();
      context.fillStyle = "#27363a";
      context.font = "900 25px Vazirmatn, Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(sign, 0, 12, 122);
    }
    context.restore();

    if (condition.id === "glare") {
      const glare = context.createRadialGradient(500, 45, 4, 500, 45, 185);
      glare.addColorStop(0, "rgba(255,255,245,.98)");
      glare.addColorStop(0.25, "rgba(255,240,178,.67)");
      glare.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = glare;
      context.fillRect(270, 0, 360, 280);
    } else if (condition.id === "rain") {
      context.strokeStyle = "rgba(220,244,255,.72)";
      context.lineWidth = 3;
      for (let index = 0; index < 80; index += 1) {
        const x = random() * canvas.width;
        const y = random() * canvas.height;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x - 13, y + 30 + random() * 25);
        context.stroke();
      }
      context.fillStyle = "rgba(41,70,78,.18)";
      context.fillRect(0, 0, canvas.width, canvas.height);
    } else if (condition.id === "occlusion") {
      context.strokeStyle = "#455f3c";
      context.lineWidth = 24;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(470, 14);
      context.bezierCurveTo(390, 70, 420, 125, 335, 168);
      context.stroke();
      context.lineWidth = 11;
      for (let index = 0; index < 7; index += 1) {
        context.beginPath();
        context.moveTo(410 - index * 9, 85 + index * 12);
        context.lineTo(360 - index * 15, 52 + index * 18);
        context.stroke();
      }
    } else {
      context.strokeStyle = "rgba(255,190,57,.78)";
      context.lineWidth = 4;
      context.setLineDash([12, 9]);
      context.strokeRect(248, 45, 177, 189);
      context.setLineDash([]);
    }
    context.fillStyle = "rgba(12,48,56,.74)";
    context.fillRect(14, 14, 164, 32);
    context.fillStyle = "#d9fff6";
    context.font = "800 16px Inter, sans-serif";
    context.fillText(`road FRAME ${String(marker.index + 1).padStart(2, "0")}`, 26, 36);
  }
  const caption = document.createElement("figcaption");
  caption.append(
    this.cityElement("span", "", this.language.startsWith("fa") ? "فریم ثبت‌شدهٔ دوربین" : "Captured camera frame"),
    this.cityElement("b", "", this.language.startsWith("fa") ? condition.fa : condition.en),
  );
  figure.append(canvas, caption);
  return figure;
};

PortfolioWorld.prototype.cityOpenSignClassifier = function cityOpenSignClassifier() {
  const vehicle = this.cityVehicle;
  const marker = vehicle?.pendingSign;
  if (!vehicle?.active || !marker || this.modal) return;
  if (!this.cityCheckDriveDeadline("deadline-before-classification")) return;
  this.paused = true;
  this.modal = "city-sign";
  this.velocity.set(0, 0, 0);
  this.keys.clear();
  this.releasePointerLock();
  this.cityMissionTitle.textContent = this.language.startsWith("fa")
    ? "اسکنر داخل خودرو · دسته‌بندی تابلو"
    : "Onboard scanner · classify the sign";
  this.cityMissionBody.replaceChildren();
  this.cityMissionProgress(vehicle.routeIndex, this.cityDriveRoute.length);
  this.cityMissionBody.append(this.cityCreateSignCapture(marker));
  this.cityMissionBody.append(this.cityElement(
    "p",
    "",
    this.language.startsWith("fa")
      ? "تصویر ثبت‌شده را با تابلوی کنار خیابان تطبیق بده. انتخاب اشتباه ۵ ثانیه جریمه دارد و زمان مرحله هنگام بازبودن اسکنر ادامه پیدا می‌کند."
      : "Match the degraded camera frame to the roadside sign. A wrong class costs five seconds, and the stage deadline keeps running while the scanner is open.",
  ));
  const pool = ["30", "50", "60", "80", this.language.startsWith("fa") ? "عابر پیاده" : "Pedestrian", this.language.startsWith("fa") ? "پیچ" : "Turn"];
  const correct = String(marker.checkpoint.sign);
  const decoys = pool.filter((item) => item !== correct);
  const first = decoys[(marker.index * 2) % decoys.length];
  const second = decoys[(marker.index * 2 + 3) % decoys.length];
  const choices = [correct, first, second]
    .sort((a, b) => ((String(a).charCodeAt(0) + marker.index) % 5) - ((String(b).charCodeAt(0) + marker.index) % 5))
    .map((labelValue) => ({ value: labelValue, label: labelValue }));
  this.cityMissionOptions(choices, (option, button) => {
    if (!this.cityCheckDriveDeadline("deadline-during-classification")) return;
    if (String(option.value) !== correct) {
      button.classList.add("is-wrong");
      vehicle.startedAt -= 5;
      vehicle.remaining = Math.max(0, vehicle.remaining - 5);
      if (vehicle.remaining <= 0) {
        this.cityExpireDriveMission("deadline-after-penalty");
        return;
      }
      this.addScore(-120, 0);
      this.combo = 0;
      this.missionFailures["road-drive"] = (Number(this.missionFailures["road-drive"]) || 0) + 1;
      this.sound.failure();
      this.flashFailureHud();
      this.dispatchWorldEvent("portfolio:road-classification", {
        correct: false,
        selected: option.value,
        checkpoint: marker.index + 1,
        penaltySeconds: 5,
        failures: this.missionFailures["road-drive"],
      });
      this.toast(
        this.language.startsWith("fa") ? "دسته‌بندی اشتباه · ۵ ثانیه جریمه" : "Wrong class · 5 second penalty",
        3200,
      );
      window.setTimeout(() => button.classList.remove("is-wrong"), 520);
      this.updateGameHud(true);
      this.cityScheduleClassifierDeadline();
      this.saveState(true);
      return;
    }
    this.cityConfirmDriveCheckpoint(marker);
  });
  this.cityMissionPanel.hidden = false;
  this.cityScheduleClassifierDeadline();
  this.cityMissionPanel.querySelector("button")?.focus({ preventScroll: true });
  this.dispatchWorldEvent("portfolio:road-scan-open", {
    checkpoint: marker.index + 1,
    total: this.cityDriveRoute.length,
    condition: this.citySignCondition(marker).id,
  });
};

PortfolioWorld.prototype.cityScheduleClassifierDeadline = function cityScheduleClassifierDeadline() {
  const vehicle = this.cityVehicle;
  if (!vehicle) return;
  window.clearTimeout(vehicle.deadlineTimer);
  vehicle.deadlineTimer = 0;
  if (!vehicle.active || !vehicle.missionActive || this.modal !== "city-sign") return;
  vehicle.remaining = this.cityDriveRemainingAt();
  vehicle.deadlineTimer = window.setTimeout(() => {
    vehicle.deadlineTimer = 0;
    if (this.modal === "city-sign" && vehicle.active && vehicle.missionActive) {
      if (this.cityCheckDriveDeadline("deadline-during-classification")) {
        this.cityScheduleClassifierDeadline();
      }
    }
  }, Math.max(20, Math.ceil(vehicle.remaining * 1000) + 20));
};

PortfolioWorld.prototype.cityDriveRemainingAt = function cityDriveRemainingAt(now = performance.now() * 0.001) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.startedAt) return 0;
  return Math.max(0, (vehicle.limit || 72) - (now - vehicle.startedAt));
};

PortfolioWorld.prototype.cityExpireDriveMission = function cityExpireDriveMission(reason = "time-expired") {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active) return false;
  window.clearTimeout(vehicle.deadlineTimer);
  vehicle.deadlineTimer = 0;
  vehicle.remaining = 0;
  vehicle.missionActive = false;
  if (this.modal === "city-sign") {
    this.cityMissionPanel.hidden = true;
    this.modal = "";
    this.paused = !this.started;
  }
  this.cityFailMission("road-drive", reason);
  this.cityExitVehicle({ reason });
  return false;
};

PortfolioWorld.prototype.cityCheckDriveDeadline = function cityCheckDriveDeadline(reason = "time-expired") {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active || !vehicle.missionActive) return false;
  vehicle.remaining = this.cityDriveRemainingAt();
  if (vehicle.remaining <= 0) return this.cityExpireDriveMission(reason);
  return true;
};

PortfolioWorld.prototype.cityConfirmDriveCheckpoint = function cityConfirmDriveCheckpoint(marker) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active || vehicle.pendingSign !== marker) return false;
  if (!this.cityCheckDriveDeadline("deadline-during-classification")) return false;
  const elapsed = performance.now() * 0.001;
  marker.group.visible = false;
  vehicle.pendingSign = null;
  const combo = this.advanceCombo(elapsed);
  const earned = 220 * Math.max(1, combo);
  this.addScore(earned, 72);
  this.sound.checkpoint();
  this.flashGameHud();
  this.popGameHud(this.label("city_sign", FALLBACK_UI.city_sign, { sign: marker.checkpoint.sign }));
  vehicle.routeIndex += 1;
  const next = this.cityDriveMarkers[vehicle.routeIndex];
  if (next) next.group.visible = true;
  this.dispatchWorldEvent("portfolio:road-classification", {
    correct: true,
    selected: marker.checkpoint.sign,
    checkpoint: vehicle.routeIndex,
    total: this.cityDriveRoute.length,
    score: earned,
  });
  this.dispatchWorldEvent("portfolio:road-sign-recognized", {
    sign: marker.checkpoint.sign,
    checkpoint: vehicle.routeIndex,
    total: this.cityDriveRoute.length,
    elapsed: elapsed - vehicle.startedAt,
    explicitlyClassified: true,
  });
  this.cityCloseMissionPanel();
  this.cityUpdateVehicleHud();
  if (vehicle.routeIndex >= this.cityDriveRoute.length) {
    vehicle.missionActive = false;
    const timeBonus = Math.max(0, Math.round(vehicle.remaining * 12));
    this.cityCompleteMission("road-drive", 1250 + timeBonus);
    this.toast(this.label("city_drive_finish", FALLBACK_UI.city_drive_finish), 5200);
  }
  return true;
};

PortfolioWorld.prototype.cityUpdateVehicleMovement = function cityUpdateVehicleMovement(delta) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active) return;
  let throttle =
    (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) -
    (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) +
    this.touchMove.y;
  if (vehicle.pendingSign) throttle = 0;
  const steering =
    (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) -
    (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) +
    this.touchMove.x;
  const acceleration = throttle >= 0 ? 9.5 : 13.5;
  vehicle.speed += throttle * acceleration * delta;
  if (Math.abs(throttle) < 0.06) vehicle.speed *= Math.exp(-2.25 * delta);
  if (vehicle.pendingSign) vehicle.speed *= Math.exp(-5.5 * delta);
  vehicle.speed = THREE.MathUtils.clamp(vehicle.speed, -4.2, 17.5);
  const steeringInfluence = THREE.MathUtils.clamp(Math.abs(vehicle.speed) / 4.5, 0.18, 1);
  vehicle.yaw -= steering * steeringInfluence * delta * 1.28 * (vehicle.speed < 0 ? -1 : 1);
  const forward = new THREE.Vector3(-Math.sin(vehicle.yaw), 0, -Math.cos(vehicle.yaw));
  vehicle.mesh.position.addScaledVector(forward, vehicle.speed * delta);
  const radius = Math.hypot(vehicle.mesh.position.x, vehicle.mesh.position.z);
  if (radius > WORLD_RADIUS - 2.2) {
    vehicle.mesh.position.multiplyScalar((WORLD_RADIUS - 2.2) / radius);
    vehicle.speed *= -0.18;
  }
  vehicle.mesh.rotation.y = vehicle.yaw - Math.PI / 2;
  this.playerPosition.set(vehicle.mesh.position.x, 0, vehicle.mesh.position.z);
  this.yaw = vehicle.yaw;
  this.pitch = vehicle.cameraMode === "cockpit" ? 0 : -0.16;
  if (vehicle.cameraMode === "cockpit") {
    this.camera.position.set(
      vehicle.mesh.position.x + forward.x * 0.62,
      1.52,
      vehicle.mesh.position.z + forward.z * 0.62,
    );
  } else {
    this.camera.position.set(
      vehicle.mesh.position.x - forward.x * 6.4,
      3.25,
      vehicle.mesh.position.z - forward.z * 6.4,
    );
  }
  const targetFov = this.reducedMotion ? 74 : 74 + Math.min(10, Math.abs(vehicle.speed) * 0.52);
  this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, delta * 5);
  this.camera.updateProjectionMatrix();
  if (Math.random() < delta * 5) this.cityUpdateVehicleHud();
};

PortfolioWorld.prototype.cityUpdateDriveMission = function cityUpdateDriveMission(elapsed, delta) {
  const vehicle = this.cityVehicle;
  if (!vehicle?.active || !vehicle.missionActive) return;
  vehicle.remaining = this.cityDriveRemainingAt(elapsed);
  const marker = this.cityDriveMarkers[vehicle.routeIndex];
  if (marker) {
    marker.ring.rotation.z += delta * 1.8;
    const distance = Math.hypot(
      vehicle.mesh.position.x - marker.checkpoint.x,
      vehicle.mesh.position.z - marker.checkpoint.z,
    );
    if (distance < 3.0 && !vehicle.pendingSign) {
      vehicle.pendingSign = marker;
      vehicle.speed *= 0.24;
      marker.ring.material.color.set("#ffb33f");
      this.toast(
        this.language.startsWith("fa")
          ? "تابلو ثبت شد · E یا دکمه اسکن را بزن و کلاس درست را انتخاب کن"
          : "Sign captured · press E or SCAN and choose the correct class",
        5200,
      );
      this.dispatchWorldEvent("portfolio:road-sign-captured", {
        checkpoint: vehicle.routeIndex + 1,
        total: this.cityDriveRoute.length,
        requiresClassification: true,
      });
      this.cityUpdateVehicleHud();
    }
  }
  if (vehicle.remaining <= 0 && vehicle.missionActive) {
    this.cityExpireDriveMission("time-expired");
  }
};

PortfolioWorld.prototype.cityStartMetroMission = function cityStartMetroMission() {
  if (!this.cityTrain || this.cityMetro.rideActive || this.cityMetro.parkourActive) return;
  this.cityMissionActive = "metro-finale";
  this.cityMetro.rideActive = true;
  this.cityMetro.elapsed = 0;
  this.cityMetro.target = 0;
  this.cityTrain.position.set(-48, 0, 39);
  this.velocity.set(0, 0, 0);
  this.autoWalking = false;
  this.sound.setActionMode(true);
  this.toast(this.label("city_metro_start", FALLBACK_UI.city_metro_start), 5200);
  this.dispatchWorldEvent("portfolio:city-mission-start", {
    mission: "metro-finale",
    replay: Boolean(this.cityMissions["metro-finale"]?.completed),
  });
};

PortfolioWorld.prototype.cityUpdateMetroMission = function cityUpdateMetroMission(delta) {
  if (this.cityMetro.rideActive) {
    this.cityMetro.elapsed += delta;
    const progress = THREE.MathUtils.clamp(this.cityMetro.elapsed / 7.5, 0, 1);
    this.cityTrain.position.x = THREE.MathUtils.lerp(-48, -34, progress);
    const smooth = progress * progress * (3 - 2 * progress);
    this.playerPosition.set(this.cityTrain.position.x + 6.4, 0, 39);
    this.camera.position.set(this.cityTrain.position.x + 7.6, 2.05, 39);
    this.yaw = -Math.PI / 2;
    this.pitch = Math.sin(smooth * Math.PI) * -0.025;
    if (progress >= 1) {
      this.cityMetro.rideActive = false;
      this.cityMetro.parkourActive = true;
      this.cityMetro.target = 0;
      const start = this.cityParkourTargets[0];
      this.playerPosition.copy(start.position);
      this.verticalVelocity = 0;
      this.grounded = true;
      this.cityParkourTargets.forEach((target, index) => {
        target.group.visible = index === 0;
      });
      this.camera.position.set(
        this.playerPosition.x,
        PLAYER_EYE_HEIGHT + this.playerPosition.y,
        this.playerPosition.z,
      );
      this.facePosition(this.cityParkourTargets[1]?.position || start.position, true);
      this.toast(this.label("city_parkour_start", FALLBACK_UI.city_parkour_start), 5200);
      this.dispatchWorldEvent("portfolio:metro-arrive", { station: "rooftop-course" });
    }
    return;
  }
  if (!this.cityMetro.parkourActive) return;
  const target = this.cityParkourTargets[this.cityMetro.target];
  if (!target) return;
  const horizontalDistance = Math.hypot(
    this.playerPosition.x - target.position.x,
    this.playerPosition.z - target.position.z,
  );
  const heightDifference = Math.abs(this.playerPosition.y - target.position.y);
  if (horizontalDistance < 1.15 && heightDifference < 0.75) {
    target.group.visible = false;
    this.cityMetro.target += 1;
    const combo = this.advanceCombo(performance.now() * 0.001);
    this.addScore(170 * Math.max(1, combo), 62);
    this.sound.gate();
    this.spawnBurst(target.position.clone().setY(target.position.y + 0.7), "#55ead5", 16);
    const next = this.cityParkourTargets[this.cityMetro.target];
    this.dispatchWorldEvent("portfolio:parkour-checkpoint", {
      checkpoint: this.cityMetro.target,
      total: this.cityParkourTargets.length,
    });
    if (next) {
      next.group.visible = true;
      this.facePosition(next.position, false);
    } else {
      this.cityMetro.parkourActive = false;
      this.cityMissionActive = "";
      this.sound.setActionMode(false);
      this.spawnBurst(target.position.clone().setY(target.position.y + 1.5), "#fff36b", 42);
      this.cityCompleteMission("metro-finale", 1550);
    }
  }
};

PortfolioWorld.prototype.cityFloorHeightAt = function cityFloorHeightAt(position, ceiling = Infinity) {
  let height = 0;
  this.cityPlatforms.forEach((platform) => {
    if (
      Math.abs(position.x - platform.x) <= platform.width / 2 &&
      Math.abs(position.z - platform.z) <= platform.depth / 2 &&
      platform.height <= ceiling + 0.12
    ) {
      height = Math.max(height, platform.height);
    }
  });
  return height;
};

const legacyAmbientAnimation = PortfolioWorld.prototype.updateAmbientAnimation;
PortfolioWorld.prototype.updateAmbientAnimation = function updateSmartCityAnimation(elapsed, delta) {
  legacyAmbientAnimation.call(this, elapsed, delta);
  if (!this.cityActors) return;
  this.cityActors.cars.forEach((actor) => {
    if (actor.axis === "x") {
      actor.mesh.position.x += actor.speed * actor.direction * delta;
      if (actor.mesh.position.x > 55) actor.mesh.position.x = -55;
      if (actor.mesh.position.x < -55) actor.mesh.position.x = 55;
      actor.mesh.rotation.y = actor.direction > 0 ? Math.PI : 0;
    } else {
      actor.mesh.position.z += actor.speed * actor.direction * delta;
      if (actor.mesh.position.z > 55) actor.mesh.position.z = -55;
      if (actor.mesh.position.z < -55) actor.mesh.position.z = 55;
      actor.mesh.rotation.y = actor.direction > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
  });
  this.cityActors.drones.forEach((actor) => {
    const angle = actor.phase + elapsed * actor.speed;
    actor.group.position.set(
      Math.sin(angle) * actor.radius,
      actor.altitude + Math.sin(elapsed * 1.4 + actor.phase) * 0.42,
      Math.cos(angle) * actor.radius,
    );
    actor.group.rotation.y = angle + Math.PI / 2;
    actor.rotors.forEach((rotor, index) => {
      rotor.rotation.y += delta * (18 + index * 2.4);
    });
  });
  this.cityActors.robots.forEach((actor) => {
    const distance = Math.sin(elapsed * 0.35 + actor.phase) * 8;
    actor.group.position.copy(actor.origin);
    actor.group.position[actor.axis] += distance;
    actor.group.rotation.y = actor.axis === "x" ? Math.PI / 2 : 0;
    actor.group.position.y = actor.origin.y + Math.sin(elapsed * 5 + actor.phase) * 0.025;
  });
  this.cityActors.people.forEach((actor) => {
    const angle = elapsed * 0.35 + actor.phase;
    actor.group.position.x = actor.baseX + Math.sin(angle) * actor.radius;
    actor.group.position.z = actor.baseZ + Math.cos(angle) * actor.radius;
    actor.group.rotation.y = angle + Math.PI / 2;
  });
  this.cityActors.trafficLights.forEach((light) => {
    const active = Math.floor((elapsed + light.phase) / 3.2) % 3;
    if (active !== light.active) {
      light.active = active;
      light.bulbs.forEach((bulb, index) => {
        bulb.material.color.set(index === active ? bulb.color : "#34464a");
      });
    }
  });
  if (this.cityTrain && !this.cityMetro?.rideActive) {
    this.cityTrain.position.x = ((elapsed * 4.2 + 56) % 118) - 59;
  }
  if (this.citySatelliteDish) {
    this.citySatelliteDish.rotation.y = Math.sin(elapsed * 0.14) * 0.65;
  }
  if (this.cityFootball) {
    this.cityFootball.position.x = -42 + Math.sin(elapsed * 0.8) * 5.5;
    this.cityFootball.position.z = 3 + Math.sin(elapsed * 1.1) * 1.7;
    this.cityFootball.position.y = 0.5 + Math.abs(Math.sin(elapsed * 2.2)) * 0.45;
    this.cityFootball.rotation.x += delta * 2.6;
  }
  this.cityParkourTargets?.forEach((target, index) => {
    if (target.group.visible) {
      target.group.rotation.y += delta * (0.8 + index * 0.05);
      target.group.position.y = target.position.y + Math.sin(elapsed * 2.3 + index) * 0.08;
    }
  });
  this.cityDriveMarkers?.forEach((marker, index) => {
    if (marker.group.visible) {
      marker.group.position.y = 0.18 + Math.sin(elapsed * 2.5 + index) * 0.1;
    }
  });
  this.cityUpdateActorProxies();
  this.cityUpdateCollectibleProxies();
  this.cityUpdateGuidance(elapsed);
};

const legacyUpdateGameplay = PortfolioWorld.prototype.updateGameplay;
PortfolioWorld.prototype.updateGameplay = function updateSmartCityGameplay(elapsed, delta) {
  legacyUpdateGameplay.call(this, elapsed, delta);
  this.cityUpdateStadiumScan(elapsed, delta);
  this.cityUpdateDriveMission(elapsed, delta);
  this.cityUpdateMetroMission(delta);
};

const legacyUpdateMovement = PortfolioWorld.prototype.updateMovement;
PortfolioWorld.prototype.updateMovement = function updateSmartCityMovement(delta) {
  if (this.cityVehicle?.active) {
    this.cityUpdateVehicleMovement(delta);
    return;
  }
  if (this.cityMetro?.rideActive) {
    this.velocity.set(0, 0, 0);
    return;
  }
  legacyUpdateMovement.call(this, delta);
};

const legacyStartCircuitChallenge = PortfolioWorld.prototype.startCircuitChallenge;
PortfolioWorld.prototype.startCircuitChallenge = function startSmartCityCircuitChallenge() {
  const blockedByCityStage = Boolean(
    this.cityVehicle?.active ||
    this.cityMetro?.rideActive ||
    this.cityMetro?.parkourActive ||
    this.cityStadiumScan?.active ||
    this.cityMissionActive ||
    this.circuit?.active
  );
  if (blockedByCityStage) {
    if (this.started && !this.paused && !this.modal) {
      this.toast(this.language.startsWith("fa")
        ? "ابتدا مرحلهٔ فعال شهر را تمام کن"
        : "Finish the active city stage first", 2400);
    }
    return false;
  }
  legacyStartCircuitChallenge.call(this);
  return Boolean(this.circuit?.active);
};

PortfolioWorld.prototype.updateVerticalPhysics = function updateSmartCityVerticalPhysics(delta) {
  const previousY = this.playerPosition.y;
  const standingFloor = this.cityFloorHeightAt(this.playerPosition, previousY + 0.16);
  if (this.grounded && Math.abs(previousY - standingFloor) > 0.22) {
    this.grounded = false;
  }
  if (!this.grounded || this.verticalVelocity > 0 || previousY > standingFloor) {
    this.verticalVelocity -= GRAVITY * delta;
    this.playerPosition.y += this.verticalVelocity * delta;
    const landingFloor = this.cityFloorHeightAt(this.playerPosition, previousY + 0.18);
    if (this.verticalVelocity <= 0 && previousY >= landingFloor - 0.08 && this.playerPosition.y <= landingFloor) {
      const impact = Math.abs(this.verticalVelocity);
      this.playerPosition.y = landingFloor;
      this.verticalVelocity = 0;
      if (!this.grounded) {
        this.grounded = true;
        this.landKick = this.reducedMotion ? 0 : Math.min(0.075, impact * 0.009);
        this.sound.land(impact);
        this.dispatchWorldEvent("portfolio:land", { impact, elevation: landingFloor });
      }
    }
  } else {
    this.playerPosition.y = standingFloor;
  }
};

const legacyActivateInteraction = PortfolioWorld.prototype.activateCurrentInteraction;
PortfolioWorld.prototype.activateCurrentInteraction = function activateSmartCityInteraction() {
  if (!this.currentInteraction || this.paused || this.modal) return;
  if (this.currentInteraction.kind === "guidance-start") {
    this.cityGuide.pinnedId = "profile-intro";
    this.cityToggleGuidance(true);
    const next = this.cityGuide.route?.[1];
    if (next) this.facePosition(next, false);
    return;
  }
  if (this.currentInteraction.kind === "city-mission") {
    this.cityOpenMission(this.currentInteraction.mission);
    return;
  }
  if (this.currentInteraction.kind === "stadium-scan") {
    if (this.cityStadiumScan?.active) {
      this.cityScanStadiumCandidate(this.currentInteraction.candidate);
    } else {
      this.toast(this.language.startsWith("fa")
        ? "ابتدا مأموریت استادیوم را از پایانهٔ ورودی شروع کن"
        : "Start the stadium mission at the entrance terminal first", 4200);
    }
    return;
  }
  if (this.currentInteraction.kind === "vehicle") {
    this.cityEnterVehicle(true);
    return;
  }
  if (this.currentInteraction.kind === "zone" && this.currentInteraction.zone?.id === "profile") {
    this.citySetGuideIntroSeen();
  }
  legacyActivateInteraction.call(this);
};

const legacyUpdateInteractionPrompt = PortfolioWorld.prototype.updateInteractionPrompt;
PortfolioWorld.prototype.updateInteractionPrompt = function updateSmartCityInteractionPrompt() {
  legacyUpdateInteractionPrompt.call(this);
  const vehicleNearby = this.currentInteraction?.kind === "vehicle" && !this.cityVehicle?.active;
  if (vehicleNearby) showElement(this.dom.interactionPrompt, false);
  this.dispatchWorldEvent("portfolio:vehicle-prompt", {
    visible: Boolean(vehicleNearby && !this.paused && !this.modal),
    mode: this.cityVehicle?.active ? "exit" : "enter",
    text: vehicleNearby
      ? this.label("city_enter_vehicle", FALLBACK_UI.city_enter_vehicle)
      : this.label("city_exit_vehicle", FALLBACK_UI.city_exit_vehicle),
  });
};

PortfolioWorld.prototype.cityHandleGameAction = function cityHandleGameAction(action) {
  const normalized = normalizeId(action);
  if (normalized === "jump") {
    this.jump();
  } else if (normalized === "boost") {
    this.triggerDash();
  } else if (normalized === "guidance-toggle") {
    this.cityToggleGuidance();
  } else if (["career-rush", "rush"].includes(normalized)) {
    this.startCircuitChallenge();
  }
};

const legacyHandleAction = PortfolioWorld.prototype.handleAction;
PortfolioWorld.prototype.handleAction = function handleSmartCityAction(action) {
  const normalized = normalizeId(action);
  const cityActions = {
    "enter-vehicle": () => this.cityEnterVehicle(true),
    "exit-vehicle": () => this.cityExitVehicle(),
    "camera-toggle": () => this.cityToggleCamera(),
    "toggle-camera": () => this.cityToggleCamera(),
    "city-map": () => this.modal === "map" ? this.closeMap() : this.openMap(),
    "city-tutorial": () => this.toast(
      this.isTouch
        ? this.label("city_tutorial_touch", FALLBACK_UI.city_tutorial_touch)
        : this.label("city_tutorial_body", FALLBACK_UI.city_tutorial_body),
      8500,
    ),
    "mission-stadium": () => this.cityOpenMission("stadium"),
    "mission-hospital": () => this.cityOpenMission("hospital"),
    "mission-satellite": () => this.cityOpenMission("satellite"),
    "mission-ai-tower": () => this.cityOpenMission("ai-tower"),
    "mission-road-drive": () => this.cityOpenMission("road-drive"),
    "mission-metro-finale": () => this.cityOpenMission("metro-finale"),
  };
  if (cityActions[normalized]) {
    cityActions[normalized]();
    return;
  }
  legacyHandleAction.call(this, action);
};

const legacyOnKeyDown = PortfolioWorld.prototype.onKeyDown;
PortfolioWorld.prototype.onKeyDown = function onSmartCityKeyDown(event) {
  if (event.code === "Escape" && this.modal === "city-mission") {
    event.preventDefault();
    this.cityCloseMissionPanel();
    return;
  }
  if (this.started && !event.repeat && event.code === "KeyM") {
    if (this.modal === "map") {
      event.preventDefault();
      this.closeMap();
      return;
    }
    if (!this.modal) {
      event.preventDefault();
      this.openMap();
      return;
    }
  }
  if (this.started && !event.repeat && event.code === "KeyL" && this.modal !== "city-mission") {
    event.preventDefault();
    this.cityToggleGuidance();
    return;
  }
  if (this.started && !event.repeat && !this.modal && !this.paused) {
    if (event.code === "KeyE" && this.cityVehicle?.active && this.cityVehicle.pendingSign) {
      event.preventDefault();
      this.cityOpenSignClassifier();
      return;
    }
    if (event.code === "KeyE" && !this.cityVehicle?.active && this.currentInteraction?.kind === "vehicle") {
      event.preventDefault();
      this.toast(this.language.startsWith("fa")
        ? "برای سوار یا پیاده‌شدن F و برای تغییر دوربین C را بزن"
        : "Press F to enter or exit; press C to change the driving camera", 3600);
      return;
    }
    if (event.code === "KeyF") {
      event.preventDefault();
      if (this.cityVehicle?.active) this.cityExitVehicle();
      else if (this.currentInteraction?.kind === "vehicle") this.cityEnterVehicle(true);
      return;
    }
    if (event.code === "KeyC" && this.cityVehicle?.active) {
      event.preventDefault();
      this.cityToggleCamera();
      return;
    }
  }
  legacyOnKeyDown.call(this, event);
};

const legacyStartGame = PortfolioWorld.prototype.startGame;
PortfolioWorld.prototype.startGame = function startSmartCityGame(mode) {
  const firstStart = !this.started;
  // Guided mode belonged to the old radial shard tour. Smart City guidance is
  // now the optional, road-safe light corridor.
  legacyStartGame.call(this, "explore");
  this.guided = false;
  if (this.started) {
    this.cityBuildGuidanceCorridor(true);
    this.updateMission();
  }
  if (firstStart && this.started) {
    window.setTimeout(() => {
      if (!this.started || this.modal) return;
      if (this.dom.mapHint) {
        this.dom.mapHint.hidden = false;
        window.setTimeout(() => {
          if (this.dom.mapHint) this.dom.mapHint.hidden = true;
        }, 9000);
      }
      const hint = this.isTouch
        ? this.label("city_map_hint_touch", FALLBACK_UI.city_map_hint_touch)
        : this.label("city_map_hint", FALLBACK_UI.city_map_hint);
      if (this.dom.mapHint) this.dom.mapHint.textContent = hint;
      this.toast(hint, 5200);
      this.dispatchWorldEvent("portfolio:tutorial", {
        map: this.isTouch ? "MAP" : "M",
        interact: "E",
        vehicle: "F",
        camera: "C",
        mobile: ["joystick", "drag-look", "interact", "MAP", "CAMERA", "EXIT"],
      });
    }, 1300);
  }
};

const legacyUpdateMission = PortfolioWorld.prototype.updateMission;
PortfolioWorld.prototype.updateMission = function updateSmartCityMissionObjective() {
  if (!this.cityGuide) {
    legacyUpdateMission.call(this);
    return;
  }
  let objective = "";
  if (this.cityVehicle?.missionActive) {
    objective = this.language.startsWith("fa")
      ? "آزمون road · مسیر و تابلوهای مشخص‌شده را دنبال کن"
      : "Driving challenge · follow the marked route and reach each checkpoint";
  } else if (this.cityStadiumScan?.active) {
    objective = this.language.startsWith("fa")
      ? "استعدادیابی · سه نامزد داخل استادیوم را اسکن کن"
      : "Talent scan · inspect all three candidates inside the stadium";
  } else if (this.cityMetro?.parkourActive) {
    objective = this.language.startsWith("fa")
      ? "پایان مسیر · نشان‌های روشن پارکور را به‌ترتیب لمس کن"
      : "Finale · reach the luminous parkour beacons in order";
  } else {
    const targetId = this.cityGuidanceActiveId();
    if (!targetId) {
      objective = this.language.startsWith("fa")
        ? "مسیر اصلی رزومه کامل شد؛ شهر و فیلم پروژه‌ها آزاد هستند."
        : "Core resume route complete; the city and project films remain open.";
    } else if (this.cityGuide.enabled) {
      objective = this.language.startsWith("fa")
        ? `راهروی نور را تا «${this.cityGuidanceTitle(targetId)}» دنبال کن · دنبال‌کردن مسیر اختیاری است`
        : `Follow the light corridor to “${this.cityGuidanceTitle(targetId)}” · the route is optional`;
    } else {
      objective = this.language.startsWith("fa")
        ? `مقصد بعدی: «${this.cityGuidanceTitle(targetId)}» · برای مسیر نور L را بزن`
        : `Next: “${this.cityGuidanceTitle(targetId)}” · press L for the light route`;
    }
  }
  this.announceObjective(objective);
};

PortfolioWorld.prototype.cityPauseForOnboarding = function cityPauseForOnboarding(detail = {}) {
  if (this.cityOnboardingState) return;
  const now = performance.now() * 0.001;
  this.cityOnboardingState = {
    openedAt: now,
    previousModal: this.modal,
    previousPaused: this.paused,
    pauseMenuVisible: Boolean(this.dom.pauseMenu && !this.dom.pauseMenu.hidden),
    reason: detail.reason || "manual",
  };
  if (this.dom.pauseMenu) showElement(this.dom.pauseMenu, false);
  this.modal = "onboarding";
  this.paused = true;
  this.velocity.set(0, 0, 0);
  this.keys.clear();
  this.touchMove.set(0, 0);
  this.touchSprint = false;
  if (this.cityVehicle) {
    window.clearTimeout(this.cityVehicle.deadlineTimer);
    this.cityVehicle.deadlineTimer = 0;
  }
  this.releasePointerLock();
  this.dispatchWorldEvent("portfolio:world-paused-for-onboarding", {
    reason: this.cityOnboardingState.reason,
  });
};

PortfolioWorld.prototype.cityResumeFromOnboarding = function cityResumeFromOnboarding(detail = {}) {
  const state = this.cityOnboardingState;
  if (!state) return;
  const now = performance.now() * 0.001;
  const pausedDuration = Math.max(0, now - state.openedAt);
  if (this.cityVehicle?.active && this.cityVehicle.missionActive) {
    this.cityVehicle.startedAt += pausedDuration;
    this.cityVehicle.remaining = this.cityDriveRemainingAt(now);
    this.cityUpdateVehicleHud();
  }
  if (this.cityStadiumScan?.active) {
    this.cityStadiumScan.startedAt += pausedDuration;
  }
  if (this.circuit?.active) {
    this.circuit.startedAt += pausedDuration;
  }
  if (this.comboExpiresAt > 0) this.comboExpiresAt += pausedDuration;

  this.cityOnboardingState = null;
  this.modal = state.previousModal || "";
  if (state.previousModal === "pause") {
    this.paused = true;
    if (this.dom.pauseMenu) showElement(this.dom.pauseMenu, true);
  } else if (state.previousModal) {
    this.paused = true;
  } else {
    this.paused = state.previousPaused || !this.started;
  }
  this.dispatchWorldEvent("portfolio:world-resumed-from-onboarding", {
    duration: pausedDuration,
    completed: Boolean(detail.completed),
    skipped: Boolean(detail.skipped),
    restoredModal: this.modal,
  });
  if (this.modal === "city-sign") this.cityScheduleClassifierDeadline();
  if (this.started && !this.paused && !this.modal && !this.isTouch) {
    window.setTimeout(() => this.requestPointerLock(), 30);
  }
};

PortfolioWorld.prototype.cityPauseForCinema = function cityPauseForCinema(detail = {}) {
  if (this.cityCinemaPauseState) return;
  const now = performance.now() * 0.001;
  this.cityCinemaPauseState = {
    openedAt: now,
    previousModal: this.modal,
    previousPaused: this.paused,
    projectId: detail.projectId || "",
  };
  this.modal = "project-cinema";
  this.paused = true;
  this.velocity.set(0, 0, 0);
  this.keys.clear();
  this.touchMove.set(0, 0);
  this.touchSprint = false;
  if (this.cityVehicle) {
    window.clearTimeout(this.cityVehicle.deadlineTimer);
    this.cityVehicle.deadlineTimer = 0;
  }
  this.releasePointerLock();
  this.dispatchWorldEvent("portfolio:world-paused-for-cinema", {
    projectId: this.cityCinemaPauseState.projectId,
  });
};

PortfolioWorld.prototype.cityResumeFromCinema = function cityResumeFromCinema(detail = {}) {
  const state = this.cityCinemaPauseState;
  if (!state) return;
  const now = performance.now() * 0.001;
  const pausedDuration = Math.max(0, now - state.openedAt);
  if (this.cityVehicle?.active && this.cityVehicle.missionActive) {
    this.cityVehicle.startedAt += pausedDuration;
    this.cityVehicle.remaining = this.cityDriveRemainingAt(now);
    this.cityUpdateVehicleHud();
  }
  if (this.cityStadiumScan?.active) this.cityStadiumScan.startedAt += pausedDuration;
  if (this.circuit?.active) this.circuit.startedAt += pausedDuration;
  if (this.comboExpiresAt > 0) this.comboExpiresAt += pausedDuration;
  this.cityCinemaPauseState = null;
  this.modal = state.previousModal || "";
  this.paused = state.previousModal ? true : state.previousPaused || !this.started;
  this.dispatchWorldEvent("portfolio:world-resumed-from-cinema", {
    projectId: detail.projectId || state.projectId,
    duration: pausedDuration,
    restoredModal: this.modal,
  });
  if (this.modal === "city-sign") this.cityScheduleClassifierDeadline();
  if (this.started && !this.paused && !this.modal && !this.isTouch) {
    window.setTimeout(() => this.requestPointerLock(), 30);
  }
};

PortfolioWorld.prototype.buildMapList = function buildSmartCityMapList() {
  if (!this.dom.mapList) return;
  this.dom.mapList.replaceChildren();
  CITY_MISSION_ORDER.forEach((id, index) => {
    const meta = CITY_MISSION_META[id];
    const stage = CITY_STAGE_MAP[id];
    const zone = this.zones.find((item) => item.id === meta.zone);
    const title = cityLocalized(this, meta.title);
    const item = this.cityElement("div", "map-list__item");
    item.dataset.mapItem = id;
    const routeButton = document.createElement("button");
    routeButton.type = "button";
    routeButton.className = "map-list__button";
    routeButton.dataset.zone = id;
    routeButton.dataset.mission = id;
    routeButton.setAttribute(
      "aria-label",
      (this.language.startsWith("fa") ? "نمایش مسیر نوری به " : "Pin light route to ") + title,
    );
    const marker = this.cityElement("span", "map-list__marker", String(index + 1).padStart(2, "0"));
    marker.style.setProperty("--zone-color", zone?.color || "#26a997");
    const copy = this.cityElement("span", "map-list__copy");
    copy.append(
      this.cityElement("strong", "", title),
      this.cityElement("small", "", cityLocalized(this, stage.subtitle)),
    );
    const status = this.cityElement("span", "map-list__state");
    status.dataset.mapStatus = id;
    routeButton.append(marker, copy, status);
    routeButton.addEventListener("click", () => {
      this.cityPinGuidanceMission(id);
      this.updateMapList();
      showElement(this.dom.mapPanel, false);
      this.modal = "";
      this.paused = false;
      this.toast(this.language.startsWith("fa")
        ? `راهروی نور تا «${title}» تنظیم شد.`
        : `Light corridor pinned to “${title}”.`, 3400);
      if (!this.isTouch) window.setTimeout(() => this.requestPointerLock(), 50);
    });
    const travel = this.cityElement(
      "button",
      "map-list__travel",
      this.language.startsWith("fa") ? "سفر سریع" : "FAST TRAVEL",
    );
    travel.type = "button";
    travel.dataset.travelMission = id;
    travel.addEventListener("click", () => this.cityFastTravelToMission(id));
    item.append(routeButton, travel);
    this.dom.mapList.append(item);
  });
  this.updateMapList();
};

PortfolioWorld.prototype.updateMapList = function updateSmartCityMapList() {
  if (!this.dom.mapList) return;
  let completed = 0;
  CITY_MISSION_ORDER.forEach((id) => {
    const isComplete = Boolean(this.cityMissions?.[id]?.completed);
    if (isComplete) completed += 1;
    const status = this.dom.mapList.querySelector(`[data-map-status="${id}"]`);
    const button = this.dom.mapList.querySelector(`button[data-mission="${id}"]`);
    const travel = this.dom.mapList.querySelector(`button[data-travel-mission="${id}"]`);
    const isActive = this.cityGuidanceActiveId?.() === id;
    if (status) {
      status.textContent = this.label(
        isComplete ? "visited" : "unvisited",
        isComplete ? FALLBACK_UI.visited : FALLBACK_UI.unvisited,
      );
    }
    button?.classList.toggle("is-complete", isComplete);
    button?.classList.toggle("is-active", isActive);
    if (button) {
      if (isActive) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
    if (travel) {
      travel.disabled = !isComplete;
      travel.hidden = !isComplete;
      travel.setAttribute("aria-label", this.label("fast_travel", FALLBACK_UI.fast_travel, {
        zone: cityLocalized(this, CITY_MISSION_META[id].title),
      }));
    }
  });
  const current = document.getElementById("map-stage-current");
  const total = document.getElementById("map-stage-total");
  const progress = document.getElementById("map-stage-progress");
  if (current) current.textContent = String(completed);
  if (total) total.textContent = String(CITY_MISSION_ORDER.length);
  if (progress) progress.style.width = `${(completed / CITY_MISSION_ORDER.length) * 100}%`;
  const activeId = this.cityGuidanceActiveId?.() || "";
  const activeDestination = document.getElementById("map-active-destination");
  const activeStatus = document.getElementById("map-active-status");
  if (activeDestination) {
    activeDestination.textContent = activeId
      ? this.cityGuidanceTitle(activeId)
      : (this.language.startsWith("fa") ? "رزومه کامل شد" : "Resume route complete");
  }
  if (activeStatus) {
    activeStatus.textContent = this.cityGuide?.enabled
      ? (this.language.startsWith("fa") ? "راهروی نور روشن است" : "Light corridor enabled")
      : (this.language.startsWith("fa") ? "راهروی نور خاموش است" : "Light corridor disabled");
  }
};

PortfolioWorld.prototype.cityFastTravelToMission = function cityFastTravelToMission(id) {
  const meta = CITY_MISSION_META[id];
  const stage = CITY_STAGE_MAP[id];
  if (!meta || !stage) return false;
  if (!this.started) this.startGame("explore");
  if (this.cityVehicle?.active) this.cityExitVehicle({ reason: "fast-travel" });
  if (this.cityMetro) {
    this.cityMetro.rideActive = false;
    this.cityMetro.parkourActive = false;
    this.cityParkourTargets?.forEach((target) => { target.group.visible = false; });
  }
  const destination = new THREE.Vector3(stage.destination[0], 0, stage.destination[1]);
  const focus = new THREE.Vector3(stage.focus[0], 1.2, stage.focus[1]);
  const performTravel = () => {
    this.playerPosition.copy(destination);
    this.verticalVelocity = 0;
    this.grounded = true;
    this.velocity.set(0, 0, 0);
    this.resolveCollisions(this.playerPosition);
    this.camera.position.set(this.playerPosition.x, PLAYER_EYE_HEIGHT, this.playerPosition.z);
    this.facePosition(focus, true);
    this.autoWalking = false;
    this.autoPath = [];
    this.currentInteraction = null;
    this.updateAutoButton();
    this.cityGuide.pinnedId = id;
    this.cityBuildGuidanceCorridor(true);
    this.saveState(true);
  };
  if (typeof this.dom.canvas?.animate === "function" && !this.reducedMotion) {
    const animation = this.dom.canvas.animate(
      [{ opacity: 1 }, { opacity: 0.08 }, { opacity: 1 }],
      { duration: 360, easing: "ease-in-out" },
    );
    window.setTimeout(performTravel, 170);
    animation.catch?.(() => {});
  } else {
    performTravel();
  }
  showElement(this.dom.mapPanel, false);
  this.modal = "";
  this.paused = false;
  const title = cityLocalized(this, meta.title);
  this.toast(this.label("arrived", FALLBACK_UI.arrived, { zone: title }));
  this.dispatchWorldEvent("portfolio:fast-travel", { mission: id, title });
  if (!this.isTouch) window.setTimeout(() => this.requestPointerLock(), 370);
  return true;
};

const legacyUpdateCompass = PortfolioWorld.prototype.updateCompass;
PortfolioWorld.prototype.updateCompass = function updateSmartCityCompass() {
  legacyUpdateCompass.call(this);
  if (!this.dom.compassNeedle || !this.started) return;
  let target = null;
  if (this.cityVehicle?.active && this.cityVehicle.missionActive) {
    const marker = this.cityDriveMarkers[this.cityVehicle.routeIndex];
    target = marker?.checkpoint || null;
  } else if (this.cityMetro?.parkourActive) {
    target = this.cityParkourTargets[this.cityMetro.target]?.position || null;
  } else if (this.cityStadiumScan?.active) {
    const candidate = this.cityStadiumScan.candidates.find(
      (item) => !this.cityStadiumScans.has(item.id),
    );
    target = candidate ? { x: candidate.x, z: candidate.z } : null;
  } else if (this.cityGuide?.enabled && this.cityGuide.route?.length) {
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    this.cityGuide.route.forEach((point, index) => {
      const distance = Math.hypot(point.x - this.playerPosition.x, point.z - this.playerPosition.z);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    target = this.cityGuide.route[Math.min(this.cityGuide.route.length - 1, nearestIndex + 1)];
  }
  if (!target) return;
  const deltaX = target.x - this.playerPosition.x;
  const deltaZ = target.z - this.playerPosition.z;
  const targetYaw = Math.atan2(-deltaX, -deltaZ);
  const relative = shortestAngleDifference(this.yaw, targetYaw);
  const offset = THREE.MathUtils.clamp(relative / (Math.PI / 2), -1, 1) * 43;
  this.dom.compassNeedle.style.transform = "translateX(calc(-50% + " + offset.toFixed(1) + "px))";
  this.dom.compassNeedle.style.opacity = Math.abs(relative) > Math.PI / 2 ? "0.5" : "1";
};

const legacyUpdateProgress = PortfolioWorld.prototype.updateProgress;
PortfolioWorld.prototype.updateProgress = function updateSmartCityProgress() {
  if (!this.cityMissions) {
    legacyUpdateProgress.call(this);
    return;
  }
  const current = CITY_MISSION_ORDER.filter(
    (id) => this.cityMissions[id]?.completed,
  ).length;
  if (this.dom.progressCurrent) this.dom.progressCurrent.textContent = String(current);
  if (this.dom.progressTotal) this.dom.progressTotal.textContent = String(CITY_MISSION_ORDER.length);
  this.updateMapList();
  this.dispatchWorldEvent("portfolio:campaign-progress", {
    current,
    total: CITY_MISSION_ORDER.length,
    completedMissionIds: CITY_MISSION_ORDER.filter(
      (id) => this.cityMissions[id]?.completed,
    ),
  });
};

const legacyCompleteCareerQuest = PortfolioWorld.prototype.completeCareerQuest;
PortfolioWorld.prototype.completeCareerQuest = function completeSmartCityCareerQuest() {
  const campaignReady = Object.keys(CITY_MISSION_META).every(
    (id) => this.cityMissions?.[id]?.completed,
  );
  if (!campaignReady) {
    this.dispatchWorldEvent("portfolio:bonus-route-complete", {
      type: "legacy-exploration",
      campaignCompleted: false,
      completedMissionIds: Object.keys(CITY_MISSION_META).filter(
        (id) => this.cityMissions?.[id]?.completed,
      ),
    });
    return;
  }
  legacyCompleteCareerQuest.call(this);
};

const legacyResetPlayer = PortfolioWorld.prototype.resetPlayer;
PortfolioWorld.prototype.resetPlayer = function resetSmartCityPlayer() {
  if (this.cityVehicle?.active) this.cityExitVehicle({ reason: "reset" });
  if (this.cityMetro) {
    this.cityMetro.rideActive = false;
    this.cityMetro.parkourActive = false;
    this.cityParkourTargets?.forEach((target) => { target.group.visible = false; });
  }
  legacyResetPlayer.call(this);
  this.cityBuildGuidanceCorridor(true);
};

const legacyFastTravel = PortfolioWorld.prototype.fastTravel;
PortfolioWorld.prototype.fastTravel = function fastTravelSmartCity(zone) {
  if (this.cityVehicle?.active) this.cityExitVehicle({ reason: "fast-travel" });
  if (this.cityMetro) {
    this.cityMetro.rideActive = false;
    this.cityMetro.parkourActive = false;
    this.cityParkourTargets?.forEach((target) => { target.group.visible = false; });
  }
  legacyFastTravel.call(this, zone);
  this.cityBuildGuidanceCorridor(true);
};

const legacyToggleAutoWalk = PortfolioWorld.prototype.toggleAutoWalk;
PortfolioWorld.prototype.toggleAutoWalk = function toggleSmartCityAutoWalk() {
  if (!this.cityGuide) {
    legacyToggleAutoWalk.call(this);
    return;
  }
  if (!this.started || this.paused || this.modal || this.cityVehicle?.active) return;
  if (this.autoWalking) {
    this.autoWalking = false;
    this.autoPath = [];
    this.updateAutoButton();
    this.toast(this.language.startsWith("fa") ? "دنبال‌کردن خودکار متوقف شد." : "Automatic corridor follow stopped.");
    return;
  }
  this.cityGuide.enabled = true;
  this.cityBuildGuidanceCorridor(true);
  this.autoPath = this.cityGuide.route
    .slice(1)
    .map((point) => new THREE.Vector3(point.x, 0, point.z))
    .filter((point) => point.distanceTo(this.playerPosition.clone().setY(0)) > 0.45);
  if (!this.autoPath.length) {
    this.toast(this.label("no_destination", FALLBACK_UI.no_destination));
    return;
  }
  this.autoWalking = true;
  this.updateAutoButton();
  this.toast(this.language.startsWith("fa")
    ? "حرکت خودکار روی راهروی نور فعال شد؛ هر لحظه با جوی‌استیک لغوش کن."
    : "Auto-following the light corridor; move manually at any time to cancel.", 3800);
};

const legacySaveState = PortfolioWorld.prototype.saveState;
PortfolioWorld.prototype.saveState = function saveSmartCityState(force) {
  legacySaveState.call(this, force);
  if (!this.cityMissions) return;
  const saved = safeStorageRead();
  safeStorageWrite({
    ...saved,
    cityMissions: { ...this.cityMissions },
    cityStadiumScans: Array.from(this.cityStadiumScans || []),
    cityCampaignCompleted: Boolean(this.cityCampaignCompleted),
    cityGuideEnabled: this.cityGuide?.enabled !== false,
    cityGuideIntroSeen: Boolean(this.cityGuide?.introSeen),
  });
};

const legacyApplyQuality = PortfolioWorld.prototype.applyQuality;
PortfolioWorld.prototype.applyQuality = function applySmartCityQuality(level, announce) {
  legacyApplyQuality.call(this, level, announce);
  if (!this.cityActors || !this.mediumDetailGroup) return;
  this.mediumDetailGroup.visible = true;
  if (this.citySkylineGroup) {
    this.citySkylineGroup.visible = this.quality !== "low";
    const skylineLimit = this.quality === "high" ? this.citySkylineGroup.children.length : 12;
    this.citySkylineGroup.children.forEach((building, index) => {
      building.visible = index < skylineLimit;
    });
  }
  const showDetailedActors = this.quality === "high";
  this.cityActors.cars.forEach((actor) => { actor.mesh.visible = showDetailedActors; });
  this.cityActors.drones.forEach((actor) => { actor.group.visible = showDetailedActors; });
  this.cityActors.robots.forEach((actor) => { actor.group.visible = showDetailedActors; });
  this.cityActors.people.forEach((actor) => { actor.group.visible = showDetailedActors; });
  if (this.cityTrain) this.cityTrain.visible = showDetailedActors;
  if (this.cityActorProxies) {
    this.cityActorProxies.group.visible = !showDetailedActors;
    this.cityUpdateActorProxies(this.quality);
  }
  if (this.cityCollectibleProxies) {
    this.collectibles.forEach((collectible) => {
      collectible.group.visible = showDetailedActors && !collectible.collected;
    });
    this.cityCollectibleProxies.group.visible = !showDetailedActors;
    this.cityUpdateCollectibleProxies(this.quality);
  }
  if (this.cityGuide) this.cityBuildGuidanceCorridor(true);
};

const legacyDebugState = PortfolioWorld.prototype.getDebugState;
PortfolioWorld.prototype.getDebugState = function getSmartCityDebugState() {
  const state = legacyDebugState.call(this);
  const completedMissionIds = CITY_MISSION_ORDER.filter(
    (id) => this.cityMissions?.[id]?.completed,
  );
  return {
    ...state,
    // Smart City missions are the only campaign completion source. Legacy zone
    // visits remain available internally as optional exploration progress.
    completed: completedMissionIds,
    completedZones: completedMissionIds,
    world: "smart-city-v3",
    view: this.cityVehicle?.active
      ? this.cityVehicle.cameraMode
      : this.cityMetro?.rideActive
        ? "metro-passenger"
        : "first-person",
    city: {
      daylight: true,
      missions: { ...(this.cityMissions || {}) },
      completedMissionIds,
      activeMission: this.cityMissionActive || "",
      actors: {
        cars: this.cityActors?.cars.length || 0,
        drones: this.cityActors?.drones.length || 0,
        robots: this.cityActors?.robots.length || 0,
        stadiumPeople: this.cityActors?.people.length || 0,
        train: Boolean(this.cityTrain),
      },
      vehicle: this.cityVehicle
        ? {
            active: this.cityVehicle.active,
            missionActive: Boolean(this.cityVehicle.missionActive),
            camera: this.cityVehicle.cameraMode,
            speed: this.cityVehicle.speed,
            routeIndex: this.cityVehicle.routeIndex,
            routeTotal: this.cityDriveRoute?.length || 0,
            remaining: this.cityVehicle.remaining,
            deadlineAt: this.cityVehicle.startedAt
              ? this.cityVehicle.startedAt + (this.cityVehicle.limit || 72)
              : 0,
            pendingSign: this.cityVehicle.pendingSign
              ? {
                  checkpoint: this.cityVehicle.pendingSign.index + 1,
                  requiresClassification: true,
                  condition: this.citySignCondition(this.cityVehicle.pendingSign).id,
                }
              : null,
          }
        : null,
      metro: { ...(this.cityMetro || {}) },
      stadiumScan: this.cityStadiumScan
        ? {
            active: this.cityStadiumScan.active,
            scanned: Array.from(this.cityStadiumScans || []),
            scannedCount: this.cityStadiumScans?.size || 0,
            total: this.cityStadiumScan.candidates.length,
            remaining: this.cityStadiumScan.remaining,
          }
        : null,
      parkourTargets: this.cityParkourTargets?.length || 0,
      mapStageIds: CITY_MISSION_ORDER.slice(),
      guidance: this.cityGuide
        ? {
            enabled: this.cityGuide.enabled,
            introSeen: this.cityGuide.introSeen,
            activeId: this.cityGuidanceActiveId(),
            pinnedId: this.cityGuide.pinnedId,
            routePoints: this.cityGuide.route.length,
            offRoute: this.cityGuide.offRoute,
          }
        : null,
      onboardingPaused: Boolean(this.cityOnboardingState),
      disclaimer: this.cityPermanentDisclaimer && !this.cityPermanentDisclaimer.hidden
        ? {
            mission: this.cityPermanentDisclaimer.dataset.mission || "",
            text: this.cityPermanentDisclaimer.textContent || "",
          }
        : null,
      campaign: {
        completed: Boolean(this.cityCampaignCompleted),
        completedMissionIds,
        completedDistricts: completedMissionIds,
        total: CITY_MISSION_ORDER.length,
        arrivalHubIsStage: false,
      },
      controls: {
        map: this.isTouch ? "MAP" : "M",
        interact: "E",
        enterExitVehicle: "F",
        camera: "C",
      },
    },
  };
};

PortfolioWorld.prototype.debugStartCityMission = function debugStartCityMission(id) {
  this.cityOpenMission(normalizeId(id));
  return this.getDebugState();
};

PortfolioWorld.prototype.debugCompleteCityMission = function debugCompleteCityMission(id) {
  const normalized = normalizeId(id);
  if (!CITY_MISSION_META[normalized]) return false;
  this.cityCompleteMission(normalized, 0);
  return true;
};
}

function readJsonData() {
  const script = document.getElementById("resume-data");
  if (!script) {
    return {};
  }
  try {
    return JSON.parse(script.textContent || "{}");
  } catch (error) {
    console.error("Could not parse #resume-data.", error);
    return {};
  }
}

function getDomContract() {
  return {
    canvas: $("#world-canvas"),
    boot: $("#boot-screen"),
    startTour: $("#start-tour"),
    startExplore: $("#start-explore"),
    openResume: $("#open-resume"),
    hud: $("#hud"),
    missionLabel: $("#mission-label"),
    progressCurrent: $("#progress-current"),
    progressTotal: $("#progress-total"),
    compassNeedle: $("#compass-needle"),
    crosshair: $("#crosshair"),
    interactionPrompt: $("#interaction-prompt"),
    dossier: $("#dossier"),
    dossierTitle: $("#dossier-title"),
    dossierBody: $("#dossier-body"),
    dossierClose: $("#dossier-close"),
    pauseMenu: $("#pause-menu"),
    resumeGame: $("#resume-game"),
    resetPosition: $("#reset-position"),
    qualityToggle: $("#quality-toggle"),
    soundToggle: $("#sound-toggle"),
    mapPanel: $("#map-panel"),
    mapList: $("#map-list"),
    mapClose: $("#map-close"),
    toast: $("#toast"),
    mobileControls: $("#mobile-controls"),
    joystick: $("#joystick"),
    joystickKnob: $("#joystick-knob"),
    lookZone: $("#look-zone"),
    touchInteract: $("#touch-interact"),
    touchMap: $("#touch-map"),
    touchAuto: $("#touch-auto"),
    webglFallback: $("#webgl-fallback"),
    classicResume: $("#classic-resume"),
    tutorial: $("#city-tutorial, #tutorial"),
    mapHint: $("#city-map-hint, #map-hint"),
    enterVehicle: $("#enter-vehicle"),
    exitVehicle: $("#exit-vehicle"),
    cameraToggle: $("#camera-toggle"),
    vehicleHud: $("#vehicle-hud"),
  };
}

function showElement(element, visible) {
  if (!element) {
    return;
  }
  element.hidden = !visible;
  element.setAttribute("aria-hidden", visible ? "false" : "true");
  element.classList.toggle("is-open", visible);
  element.classList.toggle("is-visible", visible);
}

function safeStorageRead() {
  try {
    const currentValue = window.localStorage.getItem(STORAGE_KEY);
    if (currentValue) return JSON.parse(currentValue);
    const legacyValue = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacyValue) return {};
    const legacy = JSON.parse(legacyValue);
    return {
      ...legacy,
      version: Math.min(Number(legacy.version) || 0, STATE_VERSION - 1),
      visited: [],
      discovered: [],
      checkpoints: [],
      collectibles: [],
      rewards: [],
      position: null,
      yaw: 0,
      cityMissions: {},
      cityStadiumScans: [],
      cityCampaignCompleted: false,
    };
  } catch (_error) {
    return {};
  }
}

function safeStorageWrite(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch (_error) {
    // Storage can be unavailable in private browsing or constrained embeds.
  }
}

function normalizeId(value) {
  return String(value || "")
    .trim()
    .toLocaleLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-+/g, "-");
}

function localizedScalar(value, language) {
  if (value === null || value === undefined) {
    return "";
  }
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (typeof value !== "object" || Array.isArray(value)) {
    return "";
  }
  const languageKey = String(language || "en").toLowerCase();
  const shortLanguage = languageKey.split("-")[0];
  const candidates = [
    value[languageKey],
    value[shortLanguage],
    value.en,
    value.fa,
    value.text,
    value.label,
  ];
  for (const candidate of candidates) {
    if (typeof candidate === "string" || typeof candidate === "number") {
      return String(candidate);
    }
  }
  return "";
}

function getPath(object, path) {
  return String(path)
    .split(".")
    .reduce((current, key) => {
      if (!current || typeof current !== "object") {
        return undefined;
      }
      return current[key];
    }, object);
}

function humanizeKey(key) {
  return String(key || "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatMessage(template, replacements) {
  let output = String(template || "");
  Object.entries(replacements || {}).forEach(([key, value]) => {
    output = output.split("{" + key + "}").join(String(value));
  });
  return output;
}

function safeColor(value, fallback) {
  try {
    return new THREE.Color(value || fallback);
  } catch (_error) {
    return new THREE.Color(fallback);
  }
}

function safeHref(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }
  try {
    const url = new URL(value, window.location.origin);
    if (["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
      return url.href;
    }
  } catch (_error) {
    return "";
  }
  return "";
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shortestAngleDifference(from, to) {
  let difference = (to - from + Math.PI) % TWO_PI;
  if (difference < 0) {
    difference += TWO_PI;
  }
  return difference - Math.PI;
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function indexToWarmWall(index) {
  const palette = ["#fff4df", "#f6efdc", "#fff8ea", "#eee8d7", "#fff1d8", "#f5f3e7"];
  return palette[Math.abs(Number(index) || 0) % palette.length];
}

class SoundSystem {
  constructor(enabled) {
    this.enabled = Boolean(enabled);
    this.context = null;
    this.master = null;
    this.ambientNodes = [];
    this.lastStepAt = 0;
    this.beatTimer = 0;
    this.beatIndex = 0;
    this.actionMode = false;
  }

  unlock() {
    if (!this.enabled) {
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }
    const activation = navigator.userActivation;
    if (activation && !activation.isActive && !activation.hasBeenActive) {
      return;
    }
    if (!this.context) {
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = 0.0001;
      this.master.connect(this.context.destination);

      const filter = this.context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1800;
      filter.Q.value = 0.35;
      filter.connect(this.master);

      [196, 293.66].forEach((frequency, index) => {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.018 : 0.008;
        oscillator.connect(gain);
        gain.connect(filter);
        oscillator.start();
        this.ambientNodes.push(oscillator, gain);
      });
      this.beatTimer = window.setInterval(() => this.beat(), 480);
    }
    if (this.context.state === "suspended") {
      this.context.resume().catch(() => {});
    }
    this.setEnabled(true);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.context || !this.master) {
      return;
    }
    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.enabled ? 0.095 : 0.0001, now, 0.08);
    const activation = navigator.userActivation;
    if (
      this.enabled &&
      this.context.state === "suspended" &&
      (!activation || activation.isActive || activation.hasBeenActive)
    ) {
      this.context.resume().catch(() => {});
    }
  }

  step(isSprinting) {
    if (!this.enabled || !this.context || !this.master || this.context.state !== "running") {
      return;
    }
    const now = this.context.currentTime;
    const minimumGap = isSprinting ? 0.29 : 0.42;
    if (now - this.lastStepAt < minimumGap) {
      return;
    }
    this.lastStepAt = now;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(isSprinting ? 135 : 105, now);
    oscillator.frequency.exponentialRampToValueAtTime(58, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + 0.1);
  }

  chime() {
    if (!this.enabled || !this.context || !this.master || this.context.state !== "running") {
      return;
    }
    const now = this.context.currentTime;
    [440, 660, 880].forEach((frequency, index) => {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const start = now + index * 0.07;
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.055, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
      oscillator.connect(gain);
      gain.connect(this.master);
      oscillator.start(start);
      oscillator.stop(start + 0.24);
    });
  }

  beat() {
    if (!this.enabled || !this.context || !this.master || this.context.state !== "running") {
      return;
    }
    const beat = this.beatIndex % 8;
    this.beatIndex += 1;
    const accent = beat === 0 || beat === 4;
    const offbeat = beat % 2 === 1;
    this.tone(accent ? 92 : offbeat ? 210 : 125, {
      duration: accent ? 0.13 : 0.065,
      volume: this.actionMode ? (accent ? 0.052 : 0.024) : accent ? 0.026 : 0.011,
      type: accent ? "triangle" : "sine",
      slide: accent ? 0.52 : 0.84,
    });
    if (this.actionMode && beat % 2 === 0) {
      const melody = [392, 523.25, 440, 659.25][(beat / 2) % 4];
      this.tone(melody, { duration: 0.1, volume: 0.018, type: "square", slide: 1.01 });
    }
  }

  setActionMode(active) {
    this.actionMode = Boolean(active);
  }

  tone(frequencies, options = {}) {
    if (!this.enabled || !this.context || !this.master || this.context.state !== "running") {
      return;
    }
    const values = Array.isArray(frequencies) ? frequencies : [frequencies];
    const now = this.context.currentTime;
    const duration = options.duration || 0.2;
    const volume = options.volume || 0.05;
    values.forEach((frequency, index) => {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const start = now + index * (options.stagger || 0.035);
      oscillator.type = options.type || "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      if (options.slide) {
        oscillator.frequency.exponentialRampToValueAtTime(
          Math.max(20, frequency * options.slide),
          start + duration,
        );
      }
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(this.master);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
    });
  }

  collect(combo) {
    const lift = Math.min(5, Math.max(0, Number(combo) || 0)) * 24;
    this.tone([620 + lift, 880 + lift], {
      duration: 0.16,
      stagger: 0.045,
      volume: 0.07,
      type: "sine",
    });
  }

  jump() {
    this.tone(170, { duration: 0.18, volume: 0.07, type: "triangle", slide: 2.1 });
  }

  land(strength) {
    this.tone(95, {
      duration: 0.11,
      volume: Math.min(0.09, 0.035 + strength * 0.007),
      type: "triangle",
      slide: 0.45,
    });
  }

  dash() {
    this.tone([150, 340], {
      duration: 0.24,
      stagger: 0.015,
      volume: 0.07,
      type: "sawtooth",
      slide: 2.25,
    });
  }

  checkpoint() {
    this.tone([392, 523.25, 659.25, 783.99], {
      duration: 0.27,
      stagger: 0.055,
      volume: 0.065,
    });
  }

  gate() {
    this.tone([520, 740], { duration: 0.12, stagger: 0.025, volume: 0.055 });
  }

  reward() {
    this.tone([523.25, 659.25, 783.99, 1046.5], {
      duration: 0.38,
      stagger: 0.075,
      volume: 0.07,
    });
  }

  failure() {
    this.tone([290, 210, 145], {
      duration: 0.3,
      stagger: 0.075,
      volume: 0.07,
      type: "sawtooth",
      slide: 0.72,
    });
  }
}

class PortfolioWorld {
  constructor(data, dom) {
    this.data = data || {};
    this.resume = isObject(this.data.resume) ? this.data.resume : this.data;
    this.ui = isObject(this.data.ui) ? this.data.ui : {};
    this.dom = dom;
    this.language = document.body.dataset.lang || document.documentElement.lang || "en";
    this.direction = document.body.dataset.dir || document.documentElement.dir || "ltr";
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const primaryPointerIsCoarse = window.matchMedia("(pointer: coarse)").matches;
    const finePointerAvailable = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)",
    ).matches;
    this.isTouch =
      primaryPointerIsCoarse ||
      (!finePointerAvailable && Number(navigator.maxTouchPoints || 0) > 0);

    const savedState = safeStorageRead();
    const savedQuality = ["low", "medium", "high"].includes(savedState.quality)
      ? savedState.quality
      : null;
    this.qualityWasManuallyChosen = true;
    this.quality = savedState.qualityManual && savedQuality ? savedQuality : "high";
    this.soundEnabled = savedState.sound !== false;
    const legacyVisited = Array.isArray(savedState.visited) ? savedState.visited : [];
    this.visited = new Set(savedState.version >= STATE_VERSION ? legacyVisited : []);
    this.discovered = new Set(
      Array.isArray(savedState.discovered) ? savedState.discovered : legacyVisited,
    );
    this.challengeState = isObject(savedState.challenges) ? savedState.challenges : {};
    this.savedPosition = this.validateSavedPosition(savedState.position);
    this.savedYaw = Number.isFinite(savedState.yaw) ? savedState.yaw : 0;
    this.score = Math.max(0, Number(savedState.score) || 0);
    this.xp = Math.max(0, Number(savedState.xp) || 0);
    this.collected = new Set(
      Array.isArray(savedState.collectibles) ? savedState.collectibles : [],
    );
    this.checkpoints = new Set(
      Array.isArray(savedState.checkpoints) ? savedState.checkpoints : [],
    );
    this.rewards = new Set(Array.isArray(savedState.rewards) ? savedState.rewards : []);
    this.missionFailures = isObject(savedState.failures) ? { ...savedState.failures } : {};
    this.completed = this.visited;
    this.failure = this.missionFailures;

    this.zones = this.normalizeZones();
    this.contentIndex = this.buildContentIndex();
    this.sound = new SoundSystem(this.soundEnabled);

    this.scene = null;
    this.renderer = null;
    this.camera = null;
    this.clock = new THREE.Clock(false);
    this.frameHandle = 0;
    this.webglAvailable = false;
    this.contextLost = false;
    this.started = false;
    this.paused = true;
    this.modal = "";
    this.guided = false;
    this.tourIndex = 0;
    this.currentInteraction = null;
    this.lastInteraction = null;
    this.pointerLocked = false;
    this.visible = !document.hidden;
    this.autoWalking = false;
    this.autoPath = [];
    this.lastStateSaveAt = 0;
    this.lastQualitySampleAt = 0;
    this.lastInteractionCheckAt = 0;
    this.qualityFrameTimes = [];
    this.toastTimer = 0;
    this.previousFocus = null;
    this.resumeReturnState = null;

    this.keys = new Set();
    this.touchMove = new THREE.Vector2();
    this.touchSprint = false;
    this.velocity = new THREE.Vector3();
    this.playerPosition = new THREE.Vector3(0, 0, 10);
    this.spawnPosition = this.getSpawnPosition();
    this.yaw = this.savedYaw;
    this.pitch = 0;
    this.headBobPhase = 0;
    this.wasMoving = false;
    this.verticalVelocity = 0;
    this.grounded = true;
    this.landKick = 0;
    this.stamina = 100;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashDirection = new THREE.Vector3();
    this.cameraRoll = 0;
    this.combo = 0;
    this.comboExpiresAt = 0;
    this.circuit = {
      active: false,
      gateIndex: 0,
      startedAt: 0,
      remaining: CIRCUIT_TIME_LIMIT,
      bestTime: Number(savedState.circuitBest) || 0,
    };
    this.circuitBest = this.circuit.bestTime;
    this.gameHud = {};
    this.collectibles = [];
    this.checkpointObjects = [];
    this.circuitGates = [];
    this.effectBursts = [];
    this.clouds = [];
    this.birds = [];
    this.waterSurfaces = [];
    this.boostPads = [];
    this.worldElapsed = 0;
    this.lastHudSnapshot = "";
    this.lastObjectiveText = "";

    this.obbColliders = [];
    this.circleColliders = [];
    this.interactables = [];
    this.interactiveMeshes = [];
    this.labelSprites = [];
    this.zoneGroups = new Map();
    this.zoneLandmarks = [];
    this.highDetailGroup = null;
    this.mediumDetailGroup = null;
    this.targetMarker = null;
    this.coreAssembly = null;
    this.sunLight = null;
    this.raycaster = new THREE.Raycaster();
    this.screenCenter = new THREE.Vector2(0, 0);
    this.tempVector = new THREE.Vector3();
    this.tempVectorB = new THREE.Vector3();
    this.tempMatrix = new THREE.Matrix4();

    this.bindInterface();
    this.createGameInterface();
    this.buildMapList();
    this.updateProgress();
    this.updateControlLabels();
    this.initializeThree();
  }

  label(key, fallback, replacements) {
    const alias = UI_ALIASES[key];
    const uiCandidates = [
      getPath(GAME_TRANSLATIONS, this.language + "." + key),
      getPath(GAME_TRANSLATIONS, this.language.split("-")[0] + "." + key),
      getPath(this.ui, key),
      alias ? getPath(this.ui, alias) : undefined,
      getPath(this.ui, this.language + "." + key),
      getPath(this.data, "translations." + this.language + "." + key),
      FALLBACK_UI[key],
      fallback,
      key,
    ];
    let value = "";
    for (const candidate of uiCandidates) {
      value = localizedScalar(candidate, this.language);
      if (value) {
        break;
      }
    }
    return formatMessage(value || String(fallback || key), replacements);
  }

  chooseInitialQuality() {
    const memory = Number(navigator.deviceMemory || 0);
    const cores = Number(navigator.hardwareConcurrency || 0);
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      (memory > 0 && memory <= 4) ||
      (cores > 0 && cores <= 4)
    ) {
      return "low";
    }
    if ((memory > 0 && memory <= 8) || (cores > 0 && cores <= 8)) {
      return "medium";
    }
    return "high";
  }

  validateSavedPosition(position) {
    if (
      !position ||
      !Number.isFinite(position.x) ||
      !Number.isFinite(position.z) ||
      Math.hypot(position.x, position.z) > WORLD_RADIUS
    ) {
      return null;
    }
    return { x: position.x, z: position.z };
  }

  getSpawnPosition() {
    const meta = isObject(this.resume.meta) ? this.resume.meta : this.data.meta;
    const raw =
      (meta && (meta.spawn_position || meta.spawn)) ||
      this.resume.spawn_position ||
      null;
    if (Array.isArray(raw) && raw.length >= 2) {
      const x = Number(raw[0]);
      const z = Number(raw.length >= 3 ? raw[2] : raw[1]);
      if (Number.isFinite(x) && Number.isFinite(z) && Math.hypot(x, z) < WORLD_RADIUS) {
        return new THREE.Vector3(x, 0, z);
      }
    }
    return new THREE.Vector3(0, 0, 11);
  }

  normalizeZones() {
    const rawZonesValue = this.resume.world_zones || this.data.world_zones || [];
    let rawZones = [];
    if (Array.isArray(rawZonesValue)) {
      rawZones = rawZonesValue.slice(0, 6);
    } else if (isObject(rawZonesValue)) {
      rawZones = Object.entries(rawZonesValue)
        .map(([id, value]) => (isObject(value) ? { id, ...value } : { id, title: value }))
        .slice(0, 6);
    }

    const usedIds = new Set(rawZones.map((zone) => normalizeId(zone.id || zone.slug)));
    for (const fallback of DEFAULT_ZONES) {
      if (rawZones.length >= 6) {
        break;
      }
      if (!usedIds.has(normalizeId(fallback.id))) {
        rawZones.push({ ...fallback });
        usedIds.add(normalizeId(fallback.id));
      }
    }

    const rawCoordinates = rawZones.map((rawZone) => {
      const position = rawZone.position || rawZone.coordinates;
      if (!Array.isArray(position) || position.length < 2) {
        return null;
      }
      const x = Number(position[0]);
      const z = Number(position.length >= 3 ? position[2] : position[1]);
      return Number.isFinite(x) && Number.isFinite(z) ? { x, z } : null;
    });
    const validCoordinates = rawCoordinates.filter(Boolean);
    let coordinateTransform = null;
    if (validCoordinates.length === rawZones.length && validCoordinates.length > 1) {
      const minimumX = Math.min(...validCoordinates.map((point) => point.x));
      const maximumX = Math.max(...validCoordinates.map((point) => point.x));
      const minimumZ = Math.min(...validCoordinates.map((point) => point.z));
      const maximumZ = Math.max(...validCoordinates.map((point) => point.z));
      const centerX = (minimumX + maximumX) / 2;
      const centerZ = (minimumZ + maximumZ) / 2;
      const maximumRadius = Math.max(
        1,
        ...validCoordinates.map((point) =>
          Math.hypot(point.x - centerX, point.z - centerZ),
        ),
      );
      const needsFit =
        maximumRadius > 42 ||
        validCoordinates.some((point) => Math.hypot(point.x, point.z) < 16);
      if (needsFit) {
        coordinateTransform = {
          centerX,
          centerZ,
          scale: Math.min(1, 39 / maximumRadius),
        };
      }
    }

    return rawZones.map((rawZone, index) => {
      const fallback = DEFAULT_ZONES[index % DEFAULT_ZONES.length];
      const id = normalizeId(rawZone.id || rawZone.slug || fallback.id) || "zone-" + (index + 1);
      const title =
        localizedScalar(rawZone.title || rawZone.name || rawZone.label, this.language) ||
        fallback.title;
      const subtitle = localizedScalar(
        rawZone.subtitle || rawZone.summary || rawZone.description,
        this.language,
      );
      const angle = (index / Math.max(1, rawZones.length)) * TWO_PI;
      const fallbackRadius = 34;
      let x = Math.sin(angle) * fallbackRadius;
      let z = Math.cos(angle) * fallbackRadius;
      const rawPosition = rawZone.position || rawZone.coordinates;
      if (Array.isArray(rawPosition) && rawPosition.length >= 2) {
        let possibleX = Number(rawPosition[0]);
        let possibleZ = Number(rawPosition.length >= 3 ? rawPosition[2] : rawPosition[1]);
        if (
          coordinateTransform &&
          Number.isFinite(possibleX) &&
          Number.isFinite(possibleZ)
        ) {
          possibleX =
            (possibleX - coordinateTransform.centerX) * coordinateTransform.scale;
          possibleZ =
            (possibleZ - coordinateTransform.centerZ) * coordinateTransform.scale;
        }
        let radius = Math.hypot(possibleX, possibleZ);
        if (radius > 0.001 && radius < 28) {
          const outwardScale = 28 / radius;
          possibleX *= outwardScale;
          possibleZ *= outwardScale;
          radius = 28;
        }
        if (
          Number.isFinite(possibleX) &&
          Number.isFinite(possibleZ) &&
          radius >= 13 &&
          radius <= 44
        ) {
          x = possibleX;
          z = possibleZ;
        }
      } else if (Number.isFinite(rawZone.x) && Number.isFinite(rawZone.z)) {
        const radius = Math.hypot(rawZone.x, rawZone.z);
        if (radius >= 20 && radius <= 44) {
          x = Number(rawZone.x);
          z = Number(rawZone.z);
        }
      }
      const color = localizedScalar(rawZone.color, this.language) || fallback.color;
      const sectionIds = Array.isArray(rawZone.section_ids)
        ? rawZone.section_ids.map((value) => String(value))
        : Array.isArray(rawZone.sections)
          ? rawZone.sections.map((value) =>
              typeof value === "string" || typeof value === "number"
                ? String(value)
                : String(value.id || value.slug || ""),
            )
          : [];
      const challenge = normalizeId(rawZone.challenge || rawZone.challenge_type || id);
      return {
        id,
        order: index,
        title,
        subtitle,
        color,
        sectionIds: sectionIds.filter(Boolean),
        challenge,
        raw: rawZone,
        position: new THREE.Vector3(x, 0, z),
        interactionPosition: new THREE.Vector3(x, 0, z),
        angle: Math.atan2(x, z),
      };
    });
  }

  buildContentIndex() {
    const index = new Map();
    const seen = new WeakSet();
    const skipTopLevel = new Set(["ui", "world_zones", "resume", "meta"]);

    const add = (id, value, sectionKey) => {
      const normalized = normalizeId(id);
      if (normalized && !index.has(normalized)) {
        index.set(normalized, { value, sectionKey: sectionKey || "" });
      }
    };

    const visit = (value, sectionKey, depth) => {
      if (depth > 6 || value === null || value === undefined) {
        return;
      }
      if (Array.isArray(value)) {
        value.forEach((item) => visit(item, sectionKey, depth + 1));
        return;
      }
      if (!isObject(value) || seen.has(value)) {
        return;
      }
      seen.add(value);
      if (value.id !== undefined) {
        add(value.id, value, sectionKey);
      }
      if (value.slug !== undefined) {
        add(value.slug, value, sectionKey);
      }
      Object.entries(value).forEach(([key, nested]) => {
        if (!["position", "coordinates", "world_zones"].includes(key)) {
          visit(nested, sectionKey, depth + 1);
        }
      });
    };

    Object.entries(this.resume).forEach(([key, value]) => {
      if (skipTopLevel.has(key)) {
        return;
      }
      add(key, value, key);
      visit(value, key, 0);
    });
    if (this.resume.profile) {
      add("about", this.resume.profile, "profile");
    }
    if (this.resume.publication) {
      add("publications", this.resume.publication, "publication");
    }
    return index;
  }

  createGameInterface() {
    if (!document.getElementById("portfolio-gameplay-styles")) {
      const style = document.createElement("style");
      style.id = "portfolio-gameplay-styles";
      style.textContent = `
        #gameplay-hud{position:fixed;inset:0;z-index:24;pointer-events:none;color:#fff;font-family:"Segoe UI",Tahoma,Arial,system-ui,sans-serif;opacity:0;transition:opacity .3s ease}
        body.world-started #gameplay-hud{opacity:1}
        .game-stats{position:absolute;inset-block-end:max(22px,env(safe-area-inset-bottom));inset-inline-start:max(18px,env(safe-area-inset-left));display:grid;grid-template-columns:repeat(2,minmax(105px,auto));gap:8px;filter:drop-shadow(0 5px 16px rgba(23,66,65,.18))}
        .game-stat{min-width:108px;padding:8px 12px;border:1px solid rgba(255,255,255,.72);border-radius:12px;background:linear-gradient(135deg,rgba(18,101,105,.88),rgba(24,132,119,.7));box-shadow:inset 0 1px rgba(255,255,255,.35);backdrop-filter:blur(8px)}
        .game-stat span{display:block;color:#dffdf6;font-size:12px;font-weight:750;letter-spacing:.04em;text-transform:uppercase}
        .game-stat strong{display:block;margin-top:2px;font-size:21px;line-height:1;font-variant-numeric:tabular-nums}
        .game-level{position:absolute;inset-block-end:max(22px,env(safe-area-inset-bottom));inset-inline-end:max(18px,env(safe-area-inset-right));min-width:210px;padding:10px 13px;border:1px solid rgba(255,255,255,.72);border-radius:14px;background:linear-gradient(135deg,rgba(255,133,52,.93),rgba(244,184,59,.86));color:#173c42;box-shadow:0 8px 28px rgba(143,84,18,.18),inset 0 1px rgba(255,255,255,.5)}
        .game-level__row{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:13px;font-weight:850;text-transform:uppercase;letter-spacing:.03em}
        .game-energy{height:7px;margin-top:8px;overflow:hidden;border-radius:99px;background:rgba(32,75,75,.2)}
        .game-energy i{display:block;width:100%;height:100%;border-radius:inherit;background:linear-gradient(90deg,#fff66d,#fff,#74fff0);box-shadow:0 0 12px #fff;transform-origin:left center;transition:transform .12s linear}
        html[dir=rtl] .game-energy i{transform-origin:right center}
        .game-objective{display:none;position:absolute;inset-inline-start:50%;inset-block-start:max(88px,calc(env(safe-area-inset-top) + 76px));translate:-50% 0;width:max-content;max-width:min(620px,58vw);padding:10px 18px;border-radius:99px;background:rgba(255,255,255,.9);border:1px solid #fff;color:#14616a;box-shadow:0 8px 28px rgba(41,104,99,.16);font-size:14px;font-weight:800;letter-spacing:0;text-align:center;backdrop-filter:blur(10px)}
        html[dir=rtl] .game-objective{translate:50% 0}
        .game-combo{position:absolute;inset-inline-start:50%;inset-block-end:17%;translate:-50% 0;color:#fff;text-align:center;font-style:italic;font-weight:950;font-size:clamp(20px,4vw,48px);letter-spacing:-.04em;text-shadow:0 4px 0 #eb7f31,0 0 24px #ffed69;opacity:0;scale:.7;transition:opacity .15s,scale .2s cubic-bezier(.2,1.7,.3,1)}
        html[dir=rtl] .game-combo{translate:50% 0}
        .game-combo.is-active{opacity:1;scale:1}
        .game-timer{position:absolute;inset-inline-start:50%;inset-block-start:142px;translate:-50% 0;min-width:150px;padding:7px 14px;border:2px solid #fff;border-radius:11px;background:linear-gradient(135deg,#f15f46,#ff9a3d);font-weight:950;font-size:21px;text-align:center;font-variant-numeric:tabular-nums;box-shadow:0 6px 22px rgba(164,60,31,.25);display:none}
        html[dir=rtl] .game-timer{translate:50% 0}
        .game-timer.is-active{display:block;animation:gameTimerPulse 1s infinite alternate}
        .game-speedfx{position:absolute;inset:-20%;opacity:0;background:repeating-conic-gradient(from 0deg at 50% 50%,transparent 0deg 5deg,rgba(255,255,255,.17) 5.2deg 5.7deg,transparent 6deg 12deg);mask-image:radial-gradient(circle,transparent 0 26%,#000 66%);transition:opacity .14s;animation:gameSpeedSpin .75s linear infinite}
        .game-speedfx.is-active{opacity:.85}
        .game-flash{position:absolute;inset:0;opacity:0;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.78),rgba(88,255,211,.16) 35%,transparent 66%);mix-blend-mode:screen}
        .game-flash.is-active{animation:gameFlash .45s ease-out}
        .game-pop{position:absolute;inset-inline-start:50%;inset-block-start:48%;translate:-50% -50%;padding:5px 12px;color:#fff;font-size:22px;font-weight:950;text-shadow:0 3px 0 #f27a32,0 0 18px rgba(255,255,255,.9);white-space:nowrap;animation:gamePop .75s ease-out forwards}
        html[dir=rtl] .game-pop{translate:50% -50%}
        .game-mobile-actions{position:absolute;inset-inline-end:max(18px,env(safe-area-inset-right));inset-block-end:max(110px,calc(env(safe-area-inset-bottom) + 98px));display:none;grid-template-columns:repeat(2,62px);gap:10px;pointer-events:auto}
        .game-mobile-actions button{width:62px;height:62px;border:2px solid rgba(255,255,255,.94);border-radius:50%;background:linear-gradient(145deg,rgba(255,145,49,.94),rgba(231,74,61,.92));box-shadow:0 8px 0 rgba(133,57,41,.52),0 12px 26px rgba(80,55,27,.22);color:#fff;font:850 10px/1 Vazirmatn,Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;touch-action:none}
        .game-mobile-actions button:active{translate:0 5px;box-shadow:0 3px 0 rgba(133,57,41,.52)}
        .game-mobile-actions [data-game-action=jump]{background:linear-gradient(145deg,#20bc9f,#0b8297)}
        .game-mobile-actions [data-game-action=rush]{grid-column:1/-1;width:92px;height:46px;justify-self:end;border-radius:99px;background:linear-gradient(145deg,#765cdb,#c24ed0);box-shadow:0 5px 0 rgba(67,39,107,.5)}
        @keyframes gameTimerPulse{to{box-shadow:0 6px 28px rgba(255,88,47,.55)}}
        @keyframes gameSpeedSpin{to{rotate:6deg;scale:1.03}}
        @keyframes gameFlash{0%{opacity:1}100%{opacity:0}}
        @keyframes gamePop{0%{opacity:0;transform:scale(.55)}20%{opacity:1;transform:scale(1.18)}100%{opacity:0;transform:translateY(-52px) scale(.95)}}
        @media(pointer:coarse),(max-width:760px){.game-stats{inset-block-start:max(174px,calc(env(safe-area-inset-top) + 162px));inset-block-end:auto;inset-inline-start:10px;grid-template-columns:repeat(2,minmax(82px,auto));gap:5px}.game-stat{min-width:82px;padding:7px 9px}.game-stat span{font-size:10px}.game-stat strong{font-size:18px}.game-level{inset-block-start:max(174px,calc(env(safe-area-inset-top) + 162px));inset-block-end:auto;inset-inline-end:10px;min-width:142px;padding:8px 10px}.game-level__row{font-size:11px}.game-objective{display:none}.game-timer{inset-block-start:225px;font-size:18px}.game-mobile-actions{display:grid}.game-combo{inset-block-end:28%}}
        @media(pointer:coarse) and (max-height:560px){.game-stats,.game-level{display:none}.game-timer{inset-block-start:92px}}
        @media(max-width:420px){.game-level{min-width:112px}.game-objective{display:none}.game-stat:nth-child(2){display:none}.game-mobile-actions{grid-template-columns:repeat(2,56px);inset-inline-end:12px}.game-mobile-actions button{width:56px;height:56px}}
        @media(prefers-reduced-motion:reduce){.game-speedfx{animation:none}.game-timer{animation:none}.game-flash.is-active,.game-pop{animation-duration:.01ms}}
      `;
      document.head.append(style);
    }

    let root = document.getElementById("gameplay-hud");
    if (!root) {
      root = document.createElement("div");
      root.id = "gameplay-hud";
      root.setAttribute("aria-hidden", "true");

      const stats = document.createElement("div");
      stats.className = "game-stats";
      const makeStat = (key, valueKey) => {
        const stat = document.createElement("div");
        stat.className = "game-stat";
        const label = document.createElement("span");
        label.textContent = this.label(key, FALLBACK_UI[key]);
        const value = document.createElement("strong");
        value.dataset.gameValue = valueKey;
        value.textContent = "0";
        stat.append(label, value);
        return stat;
      };
      stats.append(
        makeStat("game_score", "score"),
        makeStat("game_shards", "shards"),
      );

      const level = document.createElement("div");
      level.className = "game-level";
      const levelRow = document.createElement("div");
      levelRow.className = "game-level__row";
      const levelLabel = document.createElement("span");
      levelLabel.textContent = this.label("game_level", FALLBACK_UI.game_level);
      const levelValue = document.createElement("strong");
      levelValue.dataset.gameValue = "level";
      const energyLabel = document.createElement("span");
      energyLabel.textContent = this.label("game_energy", FALLBACK_UI.game_energy);
      levelRow.append(levelLabel, levelValue, energyLabel);
      const energy = document.createElement("div");
      energy.className = "game-energy";
      const energyFill = document.createElement("i");
      energy.append(energyFill);
      level.append(levelRow, energy);

      const objective = document.createElement("div");
      objective.className = "game-objective";
      objective.setAttribute("aria-live", "polite");
      const combo = document.createElement("div");
      combo.className = "game-combo";
      const timer = document.createElement("div");
      timer.className = "game-timer";
      const speedFx = document.createElement("div");
      speedFx.className = "game-speedfx";
      const flash = document.createElement("div");
      flash.className = "game-flash";

      root.append(speedFx, flash, stats, level, objective, combo, timer);
      document.body.append(root);
      this.gameHud = {
        root,
        score: root.querySelector('[data-game-value="score"]'),
        shards: root.querySelector('[data-game-value="shards"]'),
        level: root.querySelector('[data-game-value="level"]'),
        energy: energyFill,
        objective,
        combo,
        timer,
        speedFx,
        flash,
      };
    } else {
      this.gameHud = { root };
    }

    // The template owns the single mobile Jump/Boost/Career Rush control set.
    // Remove stale controls injected by older builds instead of creating duplicates.
    this.dom.mobileControls?.querySelector(".game-mobile-actions")?.remove();
    this.updateGameHud(true);
  }

  initializeThree() {
    if (!this.dom.canvas) {
      this.handleWebGLFailure(new Error("Missing #world-canvas."));
      return;
    }
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.dom.canvas,
        antialias: this.quality !== "low",
        powerPreference: this.quality === "low" ? "default" : "high-performance",
        alpha: false,
        stencil: false,
      });
      this.webglAvailable = true;
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.18;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color("#8fd5fb");
      this.scene.fog = new THREE.Fog("#bfe8f4", 72, 178);

      this.camera = new THREE.PerspectiveCamera(74, 1, 0.08, 240);
      this.camera.rotation.order = "YXZ";
      this.playerPosition.copy(this.savedPosition
        ? new THREE.Vector3(this.savedPosition.x, 0, this.savedPosition.z)
        : this.spawnPosition);
      this.camera.position.set(
        this.playerPosition.x,
        PLAYER_EYE_HEIGHT,
        this.playerPosition.z,
      );

      this.createCampus();
      this.resolveCollisions(this.playerPosition);
      this.camera.position.set(
        this.playerPosition.x,
        PLAYER_EYE_HEIGHT,
        this.playerPosition.z,
      );
      this.applyQuality(this.quality, false);
      this.resize();
      this.bindThreeEvents();
      this.clock.start();
      document.body.classList.add("world-ready");
      this.animate();
    } catch (error) {
      this.handleWebGLFailure(error);
    }
  }

  createCampus() {
    this.highDetailGroup = new THREE.Group();
    this.highDetailGroup.name = "high-detail";
    this.mediumDetailGroup = new THREE.Group();
    this.mediumDetailGroup.name = "medium-detail";
    this.scene.add(this.mediumDetailGroup, this.highDetailGroup);

    this.createSky();
    this.createLighting();
    this.createGroundAndRoads();
    this.createCentralCore();
    this.zones.forEach((zone) => this.createZoneBuilding(zone));
    this.createLandscaping();
    this.createCollectibles();
    this.createCheckpoints();
    this.createCircuitCourse();
    this.createMissionMarker();
  }

  createGlowTexture(color) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      const gradient = context.createRadialGradient(64, 64, 2, 64, 64, 62);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.2, color || "rgba(255,255,255,.9)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createSky() {
    const geometry = new THREE.SphereGeometry(130, 24, 16);
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color("#3c9fe9") },
        horizonColor: { value: new THREE.Color("#d9f3ff") },
        bottomColor: { value: new THREE.Color("#8ed178") },
        offset: { value: 12 },
        exponent: { value: 0.58 },
      },
      vertexShader:
        "varying vec3 vWorldPosition;" +
        "void main(){" +
        "vec4 worldPosition=modelMatrix*vec4(position,1.0);" +
        "vWorldPosition=worldPosition.xyz;" +
        "gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);" +
        "}",
      fragmentShader:
        "uniform vec3 topColor;" +
        "uniform vec3 horizonColor;" +
        "uniform vec3 bottomColor;" +
        "uniform float offset;" +
        "uniform float exponent;" +
        "varying vec3 vWorldPosition;" +
        "void main(){" +
        "float h=normalize(vWorldPosition+vec3(0.0,offset,0.0)).y;" +
        "float upper=pow(max(h,0.0),exponent);" +
        "float lower=pow(max(-h,0.0),0.6);" +
        "vec3 color=mix(horizonColor,topColor,upper);" +
        "color=mix(color,bottomColor,lower);" +
        "gl_FragColor=vec4(color,1.0);" +
        "}",
    });
    const sky = new THREE.Mesh(geometry, material);
    sky.frustumCulled = false;
    this.scene.add(sky);

    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 20, 12),
      new THREE.MeshBasicMaterial({ color: "#fff5bd", fog: false }),
    );
    sun.position.set(-64, 62, -92);
    this.scene.add(sun);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.createGlowTexture("#fff6ba"),
        color: "#fff8cc",
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    halo.position.copy(sun.position);
    halo.scale.set(18, 18, 1);
    this.scene.add(halo);
  }

  createLighting() {
    const hemisphere = new THREE.HemisphereLight("#dff6ff", "#5c8547", 2.15);
    this.scene.add(hemisphere);

    this.sunLight = new THREE.DirectionalLight("#fff5d6", 3.05);
    this.sunLight.position.set(-38, 58, -28);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.camera.left = -48;
    this.sunLight.shadow.camera.right = 48;
    this.sunLight.shadow.camera.top = 48;
    this.sunLight.shadow.camera.bottom = -48;
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 100;
    this.sunLight.shadow.bias = -0.00025;
    this.scene.add(this.sunLight);

    const coreLight = new THREE.PointLight("#ffb44c", 13, 25, 2);
    coreLight.position.set(0, 5.5, 0);
    coreLight.name = "core-light";
    this.mediumDetailGroup.add(coreLight);
  }

  createGroundAndRoads() {
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: "#68a84e",
      roughness: 0.93,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 96), groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    const roadMaterial = new THREE.MeshStandardMaterial({
      color: "#d7b982",
      roughness: 0.9,
      metalness: 0.02,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(14, 22.5, 96), roadMaterial);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.018;
    ring.receiveShadow = true;
    this.scene.add(ring);

    const innerLine = new THREE.Mesh(
      new THREE.RingGeometry(17.95, 18.08, 96),
      new THREE.MeshBasicMaterial({ color: "#fff1bd", transparent: true, opacity: 0.9 }),
    );
    innerLine.rotation.x = -Math.PI / 2;
    innerLine.position.y = 0.038;
    this.scene.add(innerLine);

    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(10.5, 10.5, 0.24, 64),
      new THREE.MeshStandardMaterial({
        color: "#f0d7a6",
        roughness: 0.78,
        metalness: 0.02,
      }),
    );
    plaza.position.y = 0.08;
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    this.zones.forEach((zone) => {
      const radius = zone.position.length();
      const length = Math.max(5, radius - 17);
      const middleRadius = 17 + length / 2;
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.08, length),
        roadMaterial,
      );
      spoke.position.set(
        Math.sin(zone.angle) * middleRadius,
        0.055,
        Math.cos(zone.angle) * middleRadius,
      );
      spoke.rotation.y = zone.angle;
      spoke.receiveShadow = true;
      this.scene.add(spoke);

      const guideLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.012, length - 0.5),
        new THREE.MeshBasicMaterial({
          color: safeColor(zone.color, "#50d8ff"),
          transparent: true,
          opacity: 0.82,
        }),
      );
      guideLine.position.copy(spoke.position);
      guideLine.position.y = 0.105;
      guideLine.rotation.y = zone.angle;
      this.scene.add(guideLine);
    });

    const grassPatchMaterial = new THREE.MeshStandardMaterial({
      color: "#83bd5f",
      roughness: 1,
      metalness: 0,
    });
    [
      [-22, 0.016, 9, 11, 5],
      [24, 0.017, -8, 10, 6],
      [7, 0.018, 30, 8, 4],
      [-5, 0.016, -30, 9, 5],
    ].forEach(([x, y, z, radius, scaleZ]) => {
      const patch = new THREE.Mesh(new THREE.CircleGeometry(radius, 32), grassPatchMaterial);
      patch.rotation.x = -Math.PI / 2;
      patch.position.set(x, y, z);
      patch.scale.z = scaleZ / radius;
      patch.receiveShadow = true;
      this.scene.add(patch);
    });

    const waterMaterial = new THREE.MeshStandardMaterial({
      color: "#38b9dd",
      emissive: "#0c88ac",
      emissiveIntensity: 0.12,
      transparent: true,
      opacity: 0.86,
      roughness: 0.16,
      metalness: 0.14,
      side: THREE.DoubleSide,
    });
    const riverCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(51, 0, -68),
      new THREE.Vector3(45, 0, -43),
      new THREE.Vector3(49, 0, -19),
      new THREE.Vector3(44, 0, 7),
      new THREE.Vector3(50, 0, 33),
      new THREE.Vector3(47, 0, 68),
    ]);
    const riverBank = this.createTerrainRibbon(
      riverCurve,
      6.2,
      new THREE.MeshStandardMaterial({ color: "#d8bd82", roughness: 1 }),
      0.042,
    );
    const river = this.createTerrainRibbon(riverCurve, 4.65, waterMaterial, 0.062);
    riverBank.receiveShadow = true;
    this.scene.add(riverBank, river);
    this.waterSurfaces.push({ mesh: river, baseY: river.position.y });

    const water = new THREE.Mesh(new THREE.CircleGeometry(7.4, 48), waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.scale.z = 0.55;
    water.position.set(39, 0.055, -28);
    this.scene.add(water);
    this.waterSurfaces.push({ mesh: water, baseY: water.position.y });

    const bank = new THREE.Mesh(
      new THREE.RingGeometry(7.3, 8.15, 48),
      new THREE.MeshStandardMaterial({ color: "#d8bd82", roughness: 1 }),
    );
    bank.rotation.x = -Math.PI / 2;
    bank.scale.z = 0.55;
    bank.position.set(39, 0.045, -28);
    bank.receiveShadow = true;
    this.scene.add(bank);

    const bridgeMaterial = new THREE.MeshStandardMaterial({
      color: "#b77b43",
      roughness: 0.82,
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.22, 3.4), bridgeMaterial);
    bridge.position.set(45.5, 0.12, 7);
    bridge.rotation.y = -0.1;
    bridge.castShadow = true;
    bridge.receiveShadow = true;
    this.scene.add(bridge);
    [-1.42, 1.42].forEach((zOffset) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(12.5, 0.1, 0.1),
        new THREE.MeshStandardMaterial({ color: "#f4cc7d", roughness: 0.7 }),
      );
      rail.position.set(45.5, 0.82, 7 + zOffset);
      rail.rotation.y = -0.1;
      this.mediumDetailGroup.add(rail);
    });

    const rampMaterial = new THREE.MeshStandardMaterial({
      color: "#f38b3f",
      roughness: 0.56,
      metalness: 0.08,
    });
    [
      [10, 9, -2.3],
      [-10, -9, 0.84],
    ].forEach(([x, z, rotation]) => {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 5.2), rampMaterial);
      ramp.position.set(x, 0.55, z);
      ramp.rotation.set(-0.18, rotation, 0);
      ramp.castShadow = true;
      ramp.receiveShadow = true;
      this.mediumDetailGroup.add(ramp);
      this.boostPads.push({
        position: new THREE.Vector3(x, 0, z),
        direction: new THREE.Vector3(-Math.sin(rotation), 0, -Math.cos(rotation)),
        readyAt: 0,
      });
    });
  }

  createTerrainRibbon(curve, width, material, y) {
    const segments = 42;
    const positions = [];
    const indices = [];
    for (let index = 0; index <= segments; index += 1) {
      const t = index / segments;
      const point = curve.getPoint(t);
      const tangent = curve.getTangent(t).setY(0).normalize();
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).multiplyScalar(width / 2);
      positions.push(
        point.x + side.x,
        y,
        point.z + side.z,
        point.x - side.x,
        y,
        point.z - side.z,
      );
      if (index < segments) {
        const offset = index * 2;
        indices.push(offset, offset + 2, offset + 1, offset + 2, offset + 3, offset + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 0;
    return mesh;
  }

  createCentralCore() {
    const group = new THREE.Group();
    group.name = "career-core";
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.8, 0.8, 32),
      new THREE.MeshStandardMaterial({
        color: "#fff1d1",
        roughness: 0.5,
        metalness: 0.12,
      }),
    );
    base.position.y = 0.48;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: "#ffcb57",
      emissive: "#ef7d27",
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.72,
      roughness: 0.12,
      metalness: 0.15,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.28, 2), coreMaterial);
    core.position.y = 3.35;
    core.castShadow = true;
    core.userData.interactionId = "career-core";
    group.add(core);

    const rings = [];
    [2.0, 2.65, 3.25].forEach((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.055 + index * 0.01, 10, 64),
        new THREE.MeshBasicMaterial({
          color: index === 1 ? "#21bda2" : "#ff8a3d",
          transparent: true,
          opacity: 0.72,
        }),
      );
      ring.position.y = 3.35;
      ring.rotation.x = Math.PI / 2 + index * 0.45;
      ring.rotation.z = index * 0.8;
      group.add(ring);
      rings.push(ring);
    });

    const label = this.createLabelSprite(
      this.label("core_title", FALLBACK_UI.core_title),
      "#ff8d3c",
    );
    label.position.set(0, 6.8, 0);
    group.add(label);

    this.scene.add(group);
    this.coreAssembly = { group, core, rings, material: coreMaterial };
    this.circleColliders.push({ x: 0, z: 0, radius: 3.35 });
    this.registerInteraction({
      id: "career-core",
      kind: "resume",
      title: this.label("core_title", FALLBACK_UI.core_title),
      position: new THREE.Vector3(0, 3.1, 0),
      mesh: core,
    });
  }

  createZoneBuilding(zone) {
    const group = new THREE.Group();
    group.name = "zone-" + zone.id;
    group.position.copy(zone.position);
    group.rotation.y = zone.angle;
    this.scene.add(group);
    this.zoneGroups.set(zone.id, group);

    const accent = safeColor(zone.color, "#50d8ff");
    const wallMaterial = new THREE.MeshStandardMaterial({
      color: indexToWarmWall(zone.order),
      roughness: 0.64,
      metalness: 0.04,
    });
    const insetMaterial = new THREE.MeshStandardMaterial({
      color: "#d4ad72",
      roughness: 0.78,
      metalness: 0.02,
    });
    const accentMaterial = new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.3,
    });

    const floor = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.3, 10.5), insetMaterial);
    floor.position.y = 0.18;
    floor.receiveShadow = true;
    group.add(floor);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.32, 10.7), wallMaterial);
    roof.position.y = 6.1;
    roof.castShadow = true;
    group.add(roof);

    const addWall = (width, height, depth, x, y, z) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wallMaterial);
      wall.position.set(x, y, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      group.add(wall);
      this.registerLocalBoxCollider(group, x, z, width, depth);
      return wall;
    };
    addWall(11.6, 5.8, 0.34, 0, 3.05, 5.05);
    addWall(0.34, 5.8, 10.2, -5.63, 3.05, 0);
    addWall(0.34, 5.8, 10.2, 5.63, 3.05, 0);
    addWall(3.15, 5.8, 0.34, -4.23, 3.05, -5.05);
    addWall(3.15, 5.8, 0.34, 4.23, 3.05, -5.05);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.45, 1.1, 0.38), wallMaterial);
    lintel.position.set(0, 5.48, -5.05);
    lintel.castShadow = true;
    group.add(lintel);

    const accentStrip = new THREE.Mesh(
      new THREE.BoxGeometry(11.0, 0.12, 0.12),
      accentMaterial,
    );
    accentStrip.position.set(0, 5.75, -5.28);
    group.add(accentStrip);

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: "#8ae0ee",
      emissive: accent,
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.54,
      roughness: 0.12,
      metalness: 0.28,
    });
    [-3.25, 0, 3.25].forEach((x) => {
      const windowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 2.0),
        windowMaterial,
      );
      windowMesh.position.set(x, 3.55, 4.86);
      windowMesh.rotation.y = Math.PI;
      group.add(windowMesh);
    });

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.95, 1.3, 20),
      insetMaterial,
    );
    pedestal.position.set(0, 0.82, 2.15);
    pedestal.castShadow = true;
    group.add(pedestal);

    const screenMaterial = new THREE.MeshStandardMaterial({
      color: "#fffbea",
      emissive: accent,
      emissiveIntensity: 0.48,
      roughness: 0.2,
      metalness: 0.08,
    });
    screenMaterial.userData.baseEmissiveIntensity = 0.58;
    const screen = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.65, 0.18), screenMaterial);
    screen.position.set(0, 2.15, 2.15);
    screen.castShadow = true;
    group.add(screen);

    const localInteraction = new THREE.Vector3(0, 1.8, 1.55);
    localInteraction.applyAxisAngle(new THREE.Vector3(0, 1, 0), zone.angle);
    localInteraction.add(zone.position);
    zone.interactionPosition.copy(localInteraction);
    screen.userData.interactionId = "zone-" + zone.id;

    const label = this.createLabelSprite(zone.title, zone.color);
    label.position.set(0, 7.35, -4.15);
    group.add(label);

    const beacon = new THREE.Mesh(
      new THREE.TorusGeometry(1.3, 0.065, 8, 48),
      new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: this.visited.has(zone.id) ? 0.35 : 0.78,
      }),
    );
    beacon.position.set(0, 3.9, 2.22);
    beacon.rotation.x = Math.PI / 2;
    group.add(beacon);

    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 0.22, 2.2),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.18,
        roughness: 0.48,
      }),
    );
    canopy.position.set(0, 5.4, -5.85);
    canopy.rotation.x = -0.08;
    canopy.castShadow = true;
    group.add(canopy);

    const pennantMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      side: THREE.DoubleSide,
    });
    [-4.8, 4.8].forEach((x) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.065, 4.6, 7),
        new THREE.MeshStandardMaterial({ color: "#6a765f", roughness: 0.55 }),
      );
      post.position.set(x, 2.3, -6.3);
      const pennant = new THREE.Mesh(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(x < 0 ? 1.25 : -1.25, -0.38, 0),
          new THREE.Vector3(0, -0.78, 0),
        ]),
        pennantMaterial,
      );
      pennant.position.set(x, 4.35, -6.3);
      group.add(post, pennant);
    });

    this.createZoneLandmark(group, zone, accentMaterial);

    this.registerInteraction({
      id: "zone-" + zone.id,
      kind: "zone",
      title: zone.title,
      zone,
      position: zone.interactionPosition,
      mesh: screen,
      beacon,
      material: screenMaterial,
    });
  }

  createZoneLandmark(group, zone, accentMaterial) {
    const lightMaterial = new THREE.MeshStandardMaterial({
      color: "#fff7dc",
      roughness: 0.52,
      metalness: 0.04,
    });
    const landmark = new THREE.Group();
    landmark.name = "landmark-" + zone.id;
    landmark.position.set(0, 6.35, 0.45);

    switch (zone.order % 6) {
      case 0: {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.16, 10, 42), accentMaterial);
        halo.position.y = 1.55;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 1.3, 16), lightMaterial);
        base.position.y = 0.55;
        landmark.add(halo, base);
        break;
      }
      case 1: {
        [-1.05, 0, 1.05].forEach((x, index) => {
          const column = new THREE.Mesh(
            new THREE.BoxGeometry(0.68, 1.4 + index * 0.7, 0.68),
            index === 1 ? accentMaterial : lightMaterial,
          );
          column.position.set(x, 0.7 + index * 0.35, 0);
          column.rotation.y = index * 0.35;
          landmark.add(column);
        });
        break;
      }
      case 2: {
        [-1, 1].forEach((x, index) => {
          const fin = new THREE.Mesh(new THREE.ConeGeometry(0.72, 2.8, 4), index ? lightMaterial : accentMaterial);
          fin.position.set(x, 1.35, 0);
          fin.rotation.y = Math.PI / 4;
          landmark.add(fin);
        });
        break;
      }
      case 3: {
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.22, 10, 32), accentMaterial);
        wheel.position.y = 1.55;
        [0, Math.PI / 2].forEach((rotation) => {
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.16, 0.16), lightMaterial);
          spoke.position.y = 1.55;
          spoke.rotation.z = rotation;
          landmark.add(spoke);
        });
        landmark.add(wheel);
        break;
      }
      case 4: {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 2.4, 10), lightMaterial);
        mast.position.y = 1.05;
        mast.rotation.z = -0.38;
        const dish = new THREE.Mesh(
          new THREE.SphereGeometry(1.25, 18, 10, 0, TWO_PI, 0, Math.PI / 2.8),
          accentMaterial,
        );
        dish.position.set(-0.62, 2.15, 0);
        dish.rotation.z = -1.08;
        landmark.add(mast, dish);
        break;
      }
      default: {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 3.2, 9), lightMaterial);
        mast.position.y = 1.5;
        landmark.add(mast);
        [0.65, 1.05, 1.45].forEach((radius, index) => {
          const signal = new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.075, 7, 30),
            accentMaterial,
          );
          signal.position.y = 2.2;
          signal.scale.y = 0.5;
          signal.rotation.x = Math.PI / 2 + index * 0.08;
          landmark.add(signal);
        });
      }
    }
    landmark.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
      }
    });
    group.add(landmark);
    this.zoneLandmarks.push(landmark);
  }

  registerLocalBoxCollider(group, localX, localZ, width, depth) {
    const local = new THREE.Vector3(localX, 0, localZ);
    local.applyAxisAngle(new THREE.Vector3(0, 1, 0), group.rotation.y);
    local.add(group.position);
    this.obbColliders.push({
      x: local.x,
      z: local.z,
      halfX: Math.max(0.03, width / 2),
      halfZ: Math.max(0.03, depth / 2),
      rotation: group.rotation.y,
    });
  }

  createLabelSprite(text, color) {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 240;
    const context = canvas.getContext("2d");
    const accent = safeColor(color, "#50d8ff");
    const cssAccent = "#" + accent.getHexString();
    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.shadowColor = "rgba(10, 45, 58, 0.34)";
      context.shadowBlur = 22;
      context.shadowOffsetY = 10;
      context.fillStyle = cssAccent;
      context.strokeStyle = "rgba(255, 255, 255, 0.96)";
      context.lineWidth = 10;
      context.beginPath();
      if (typeof context.roundRect === "function") {
        context.roundRect(18, 18, canvas.width - 36, canvas.height - 42, 34);
      } else {
        context.rect(18, 18, canvas.width - 36, canvas.height - 42);
      }
      context.fill();
      context.stroke();
      context.shadowColor = "transparent";

      const sheen = context.createLinearGradient(0, 18, 0, canvas.height - 24);
      sheen.addColorStop(0, "rgba(255,255,255,.30)");
      sheen.addColorStop(0.42, "rgba(255,255,255,.05)");
      sheen.addColorStop(1, "rgba(0,35,52,.18)");
      context.fillStyle = sheen;
      context.beginPath();
      if (typeof context.roundRect === "function") {
        context.roundRect(23, 23, canvas.width - 46, canvas.height - 52, 28);
      } else {
        context.rect(23, 23, canvas.width - 46, canvas.height - 52);
      }
      context.fill();

      const hex = accent.getHex();
      const red = (hex >> 16) & 255;
      const green = (hex >> 8) & 255;
      const blue = hex & 255;
      const luminance = (red * 299 + green * 587 + blue * 114) / 1000;
      const textColor = luminance > 170 ? "#102f3c" : "#ffffff";
      context.direction = this.direction === "rtl" ? "rtl" : "ltr";
      context.textAlign = "center";
      context.textBaseline = "middle";
      const normalizedText = String(text || "");
      const displayText =
        normalizedText.length > 38 ? normalizedText.slice(0, 36) + "…" : normalizedText;
      const fontSize = displayText.length > 30 ? 54 : displayText.length > 22 ? 62 : 72;
      context.fillStyle = textColor;
      context.font = `800 ${fontSize}px Tahoma, Arial, sans-serif`;
      context.shadowColor = luminance > 170 ? "rgba(255,255,255,.44)" : "rgba(0,30,45,.38)";
      context.shadowBlur = 7;
      context.shadowOffsetY = 3;
      context.fillText(displayText, canvas.width / 2, canvas.height / 2 - 2);

      context.shadowColor = "transparent";
      context.fillStyle = textColor;
      context.globalAlpha = 0.86;
      context.font = "800 34px Arial, sans-serif";
      context.fillText("◆", 60, canvas.height / 2 - 2);
      context.fillText("◆", canvas.width - 60, canvas.height / 2 - 2);
      context.globalAlpha = 1;
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    if (this.renderer?.capabilities) {
      texture.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    }
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(12.8, 3.0, 1);
    sprite.visible = this.started;
    this.labelSprites.push(sprite);
    return sprite;
  }

  createLandscaping() {
    const random = mulberry32(73421);
    const treeCount = 72;
    const trunkGeometry = new THREE.CylinderGeometry(0.14, 0.2, 2.3, 7);
    const crownGeometry = new THREE.ConeGeometry(1.2, 3.2, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({
      color: "#584738",
      roughness: 0.95,
    });
    const crownMaterial = new THREE.MeshStandardMaterial({
      color: "#3e8a46",
      roughness: 0.9,
    });
    const trunks = new THREE.InstancedMesh(trunkGeometry, trunkMaterial, treeCount);
    const crowns = new THREE.InstancedMesh(crownGeometry, crownMaterial, treeCount);
    trunks.castShadow = true;
    trunks.receiveShadow = true;
    crowns.castShadow = true;
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    for (let index = 0; index < treeCount; index += 1) {
      const angle = random() * TWO_PI;
      const radius = 40 + random() * 18;
      const size = 0.72 + random() * 0.68;
      position.set(Math.sin(angle) * radius, 1.15 * size, Math.cos(angle) * radius);
      scale.set(size, size, size);
      matrix.compose(position, quaternion, scale);
      trunks.setMatrixAt(index, matrix);
      position.y = 3.15 * size;
      matrix.compose(position, quaternion, scale);
      crowns.setMatrixAt(index, matrix);
    }
    this.mediumDetailGroup.add(trunks, crowns);

    const mountainMaterial = new THREE.MeshStandardMaterial({
      color: "#6c966b",
      roughness: 1,
      flatShading: true,
    });
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * TWO_PI + random() * 0.12;
      const radius = 74 + random() * 14;
      const mountain = new THREE.Mesh(
        new THREE.ConeGeometry(9 + random() * 8, 15 + random() * 14, 5),
        mountainMaterial,
      );
      mountain.position.set(
        Math.sin(angle) * radius,
        4 + random() * 2,
        Math.cos(angle) * radius,
      );
      mountain.rotation.y = random() * TWO_PI;
      this.mediumDetailGroup.add(mountain);
    }

    const lampGroup = new THREE.Group();
    const postGeometry = new THREE.CylinderGeometry(0.045, 0.075, 3.2, 8);
    const postMaterial = new THREE.MeshStandardMaterial({
      color: "#617167",
      metalness: 0.7,
      roughness: 0.35,
    });
    const glowMaterial = new THREE.MeshBasicMaterial({ color: "#fff2a6" });
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * TWO_PI;
      const radius = index % 2 ? 14.7 : 22.0;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const post = new THREE.Mesh(postGeometry, postMaterial);
      post.position.set(x, 1.6, z);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), glowMaterial);
      lamp.position.set(x, 3.2, z);
      lampGroup.add(post, lamp);
    }
    this.highDetailGroup.add(lampGroup);

    const rockGeometry = new THREE.DodecahedronGeometry(0.65, 0);
    const rockMaterial = new THREE.MeshStandardMaterial({
      color: "#8c9b83",
      roughness: 0.96,
      flatShading: true,
    });
    const rocks = new THREE.InstancedMesh(rockGeometry, rockMaterial, 36);
    for (let index = 0; index < 36; index += 1) {
      const angle = random() * TWO_PI;
      const radius = 25 + random() * 33;
      position.set(Math.sin(angle) * radius, 0.28, Math.cos(angle) * radius);
      const sx = 0.45 + random() * 1.25;
      scale.set(sx, 0.45 + random() * 0.8, 0.55 + random() * 1.2);
      quaternion.setFromEuler(
        new THREE.Euler(random() * 0.4, random() * TWO_PI, random() * 0.25),
      );
      matrix.compose(position, quaternion, scale);
      rocks.setMatrixAt(index, matrix);
    }
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    this.highDetailGroup.add(rocks);

    const flowerGeometry = new THREE.IcosahedronGeometry(0.075, 0);
    const flowerMaterial = new THREE.MeshBasicMaterial({ vertexColors: true });
    const flowers = new THREE.InstancedMesh(flowerGeometry, flowerMaterial, 150);
    const flowerColors = ["#ffec58", "#fff7dc", "#ff7868", "#8d6cff", "#54dfca"];
    for (let index = 0; index < 150; index += 1) {
      const angle = random() * TWO_PI;
      const radius = 11 + random() * 48;
      position.set(Math.sin(angle) * radius, 0.1, Math.cos(angle) * radius);
      const size = 0.7 + random() * 1.45;
      scale.setScalar(size);
      quaternion.identity();
      matrix.compose(position, quaternion, scale);
      flowers.setMatrixAt(index, matrix);
      flowers.setColorAt(index, new THREE.Color(flowerColors[index % flowerColors.length]));
    }
    this.highDetailGroup.add(flowers);

    const cloudMaterial = new THREE.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      fog: false,
    });
    for (let index = 0; index < 9; index += 1) {
      const cloud = new THREE.Group();
      const angle = random() * TWO_PI;
      const radius = 42 + random() * 62;
      cloud.position.set(
        Math.sin(angle) * radius,
        25 + random() * 19,
        Math.cos(angle) * radius,
      );
      for (let puffIndex = 0; puffIndex < 5; puffIndex += 1) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(2.4 + random() * 2.8, 10, 7),
          cloudMaterial,
        );
        puff.position.set((puffIndex - 2) * 2.5, random() * 1.5, random() * 1.8);
        puff.scale.y = 0.55 + random() * 0.28;
        cloud.add(puff);
      }
      this.mediumDetailGroup.add(cloud);
      this.clouds.push({ group: cloud, speed: 0.35 + random() * 0.34 });
    }

    const birdMaterial = new THREE.LineBasicMaterial({ color: "#315b61" });
    for (let index = 0; index < 10; index += 1) {
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.55, 0, 0),
        new THREE.Vector3(0, -0.16, 0),
        new THREE.Vector3(0.55, 0, 0),
      ]);
      const bird = new THREE.Line(geometry, birdMaterial);
      const angle = random() * TWO_PI;
      bird.position.set(
        Math.sin(angle) * (25 + random() * 35),
        10 + random() * 12,
        Math.cos(angle) * (25 + random() * 35),
      );
      this.highDetailGroup.add(bird);
      this.birds.push({
        mesh: bird,
        angle,
        radius: Math.hypot(bird.position.x, bird.position.z),
        speed: 0.08 + random() * 0.08,
        baseY: bird.position.y,
        phase: random() * TWO_PI,
      });
    }
  }

  createCollectibles() {
    const crystalGeometry = new THREE.OctahedronGeometry(0.42, 0);
    const ringGeometry = new THREE.TorusGeometry(0.68, 0.055, 7, 26);
    const glowTexture = this.createGlowTexture("#7effd3");
    const positions = [];

    this.zones.forEach((zone) => {
      const inward = zone.position.clone().setY(0).normalize().multiplyScalar(-1);
      const tangent = new THREE.Vector3(-inward.z, 0, inward.x);
      [
        { distance: 10.5, side: -2.8 },
        { distance: 8.5, side: 2.6 },
        { distance: 5.8, side: -1.8 },
      ].forEach((placement, localIndex) => {
        positions.push({
          id: zone.id + "-insight-" + (localIndex + 1),
          zoneId: zone.id,
          color: zone.color,
          position: zone.position
            .clone()
            .addScaledVector(inward, placement.distance)
            .addScaledVector(tangent, placement.side),
        });
      });
    });

    const remaining = Math.max(0, COLLECTIBLE_COUNT - positions.length);
    for (let index = 0; index < remaining; index += 1) {
      const angle = (index / Math.max(1, remaining)) * TWO_PI + 0.18;
      const radius = index % 2 ? 15.8 : 21.2;
      positions.push({
        id: "career-insight-" + (index + 1),
        zoneId: "circuit",
        color: index % 2 ? "#ff9b42" : "#4fe4c1",
        position: new THREE.Vector3(
          Math.sin(angle) * radius,
          0,
          Math.cos(angle) * radius,
        ),
      });
    }

    positions.forEach((definition, index) => {
      const color = safeColor(definition.color, "#6effd5");
      const group = new THREE.Group();
      group.position.copy(definition.position);
      group.position.y = 1.35;

      const crystalMaterial = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.2,
        roughness: 0.18,
        metalness: 0.18,
      });
      const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
      crystal.castShadow = true;
      crystal.rotation.z = Math.PI / 4;
      const ring = new THREE.Mesh(
        ringGeometry,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      ring.rotation.x = Math.PI / 2;
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color,
          transparent: true,
          opacity: 0.56,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      glow.scale.set(3.8, 3.8, 1);
      group.add(glow, ring, crystal);
      group.visible = !this.collected.has(definition.id);
      this.scene.add(group);
      this.collectibles.push({
        ...definition,
        group,
        crystal,
        ring,
        baseY: group.position.y,
        phase: index * 0.73,
        collected: this.collected.has(definition.id),
      });
    });
  }

  createCheckpoints() {
    this.zones.forEach((zone, index) => {
      const inward = zone.position.clone().setY(0).normalize().multiplyScalar(-1);
      const position = zone.position.clone().addScaledVector(inward, 7.15);
      const accent = safeColor(zone.color, "#ff8b3d");
      const group = new THREE.Group();
      group.name = "checkpoint-" + zone.id;
      group.position.set(position.x, 2.05, position.z);
      group.rotation.y = zone.angle;

      const material = new THREE.MeshStandardMaterial({
        color: this.checkpoints.has(zone.id) ? "#58e3a5" : "#ff8b3d",
        emissive: this.checkpoints.has(zone.id) ? "#1aab78" : accent,
        emissiveIntensity: this.checkpoints.has(zone.id) ? 0.4 : 0.72,
        roughness: 0.35,
        metalness: 0.16,
      });
      const arch = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.16, 10, 48), material);
      arch.scale.y = 1.12;
      arch.castShadow = true;
      const inner = new THREE.Mesh(
        new THREE.TorusGeometry(1.72, 0.045, 7, 42),
        new THREE.MeshBasicMaterial({
          color: "#fff5c9",
          transparent: true,
          opacity: this.checkpoints.has(zone.id) ? 0.24 : 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      inner.scale.y = 1.12;
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(2.55, 2.85, 0.16, 36),
        new THREE.MeshStandardMaterial({
          color: "#f2c264",
          emissive: accent,
          emissiveIntensity: 0.18,
          roughness: 0.7,
        }),
      );
      base.position.y = -2;
      base.scale.z = 0.62;
      base.receiveShadow = true;
      group.add(arch, inner, base);
      this.scene.add(group);
      this.checkpointObjects.push({
        zone,
        group,
        arch,
        inner,
        material,
        position: new THREE.Vector3(position.x, 0, position.z),
        activated: this.checkpoints.has(zone.id),
        phase: index * 0.8,
      });
    });
  }

  createCircuitCourse() {
    const gateRadius = 18.7;
    CIRCUIT_SKILLS.forEach((skill, index) => {
      const angle = (index / CIRCUIT_SKILLS.length) * TWO_PI + 0.23;
      const accent = index % 2 ? new THREE.Color("#ff8a3d") : new THREE.Color("#21c6ad");
      const group = new THREE.Group();
      group.position.set(
        Math.sin(angle) * gateRadius,
        2.05,
        Math.cos(angle) * gateRadius,
      );
      group.rotation.y = angle;
      group.visible = false;
      const material = new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.35,
        roughness: 0.25,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.115, 8, 44), material);
      ring.scale.y = 1.18;
      const arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.7, 10),
        new THREE.MeshBasicMaterial({ color: "#fff5b8" }),
      );
      arrow.position.y = 2.35;
      arrow.rotation.x = Math.PI;
      const labelText = localizedScalar(skill, this.language);
      const label = this.createLabelSprite(labelText, "#ff8b3d");
      label.position.y = 3.3;
      label.scale.set(5.5, 1.15, 1);
      label.visible = false;
      group.add(ring, arrow, label);
      this.scene.add(group);
      this.circuitGates.push({
        index,
        skill: labelText,
        group,
        ring,
        arrow,
        label,
        material,
        position: new THREE.Vector3(group.position.x, 0, group.position.z),
        angle,
      });
    });
  }

  spawnBurst(position, color, amount = 12) {
    if (!this.scene || this.reducedMotion) {
      return;
    }
    const group = new THREE.Group();
    group.position.copy(position);
    const material = new THREE.MeshBasicMaterial({
      color: safeColor(color, "#fff36b"),
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const geometry = new THREE.IcosahedronGeometry(0.08, 0);
    const particles = [];
    const random = mulberry32(Math.floor(performance.now()) + amount);
    for (let index = 0; index < amount; index += 1) {
      const mesh = new THREE.Mesh(geometry, material);
      const angle = random() * TWO_PI;
      const speed = 2.4 + random() * 4.8;
      mesh.position.set(0, 0, 0);
      group.add(mesh);
      particles.push({
        mesh,
        velocity: new THREE.Vector3(
          Math.sin(angle) * speed,
          2 + random() * 4.5,
          Math.cos(angle) * speed,
        ),
      });
    }
    this.scene.add(group);
    this.effectBursts.push({ group, material, geometry, particles, life: 0.9 });
  }

  updateEffectBursts(delta) {
    for (let index = this.effectBursts.length - 1; index >= 0; index -= 1) {
      const burst = this.effectBursts[index];
      burst.life -= delta;
      burst.material.opacity = Math.max(0, burst.life / 0.9);
      burst.particles.forEach((particle) => {
        particle.velocity.y -= 8 * delta;
        particle.mesh.position.addScaledVector(particle.velocity, delta);
        particle.mesh.rotation.x += delta * 5;
        particle.mesh.rotation.y += delta * 7;
      });
      if (burst.life <= 0) {
        this.scene.remove(burst.group);
        burst.geometry.dispose();
        burst.material.dispose();
        this.effectBursts.splice(index, 1);
      }
    }
  }

  createMissionMarker() {
    const group = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.08, 10, 56),
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 0.82, 12),
      new THREE.MeshBasicMaterial({ color: "#ffffff", depthWrite: false }),
    );
    arrow.position.y = 2.1;
    arrow.rotation.x = Math.PI;
    group.add(ring, arrow);
    group.visible = false;
    this.scene.add(group);
    this.targetMarker = group;
  }

  registerInteraction(interaction) {
    this.interactables.push(interaction);
    if (interaction.mesh) {
      interaction.mesh.userData.interactionId = interaction.id;
      this.interactiveMeshes.push(interaction.mesh);
    }
  }

  bindInterface() {
    const bind = (element, eventName, handler, options) => {
      if (!element) {
        return;
      }
      element.addEventListener(eventName, handler, options);
      element.dataset.worldBound = "true";
    };

    bind(this.dom.startTour, "click", () => this.startGame("tour"));
    bind(this.dom.startExplore, "click", () => this.startGame("explore"));
    if (this.dom.openResume && !this.dom.openResume.hasAttribute("data-action")) {
      bind(this.dom.openResume, "click", () => this.openFullResume());
    }
    bind(this.dom.dossierClose, "click", () => this.closeDossier());
    bind(this.dom.resumeGame, "click", () => this.resumeFromPause());
    bind(this.dom.resetPosition, "click", () => this.resetPlayer());
    bind(this.dom.qualityToggle, "click", () => this.cycleQuality());
    bind(this.dom.soundToggle, "click", () => this.toggleSound());
    bind(this.dom.mapClose, "click", () => this.closeMap());
    bind(this.dom.touchInteract, "click", () => this.activateCurrentInteraction());
    bind(this.dom.touchMap, "click", () => this.openMap());
    bind(this.dom.touchAuto, "click", () => this.toggleAutoWalk());

    document.querySelectorAll("[data-action]").forEach((element) => {
      if (element.dataset.worldBound === "true") {
        return;
      }
      bind(element, "click", () => {
        if (normalizeId(element.dataset.action) !== "open-resume") {
          this.handleAction(element.dataset.action);
        }
      });
    });

    window.addEventListener("keydown", (event) => this.onKeyDown(event), { passive: false });
    window.addEventListener("keyup", (event) => this.onKeyUp(event));
    window.addEventListener("resize", () => this.resize(), { passive: true });
    window.addEventListener("orientationchange", () => {
      window.setTimeout(() => this.resize(), 120);
    });
    document.addEventListener("visibilitychange", () => this.onVisibilityChange());
    window.addEventListener("portfolio:resume-open", () => this.onClassicResumeOpen());
    window.addEventListener("portfolio:resume-close", () => this.onClassicResumeClose());
    window.addEventListener("portfolio:game-action", (event) => {
      this.cityHandleGameAction?.(event.detail?.action);
    });
    window.addEventListener("portfolio:onboarding-open", (event) => {
      this.cityPauseForOnboarding?.(event.detail || {});
    });
    window.addEventListener("portfolio:onboarding-close", (event) => {
      this.cityResumeFromOnboarding?.(event.detail || {});
    });
    window.addEventListener("portfolio:cinema-open", (event) => {
      this.cityPauseForCinema?.(event.detail || {});
    });
    window.addEventListener("portfolio:cinema-close", (event) => {
      this.cityResumeFromCinema?.(event.detail || {});
    });
    window.addEventListener("pagehide", () => this.saveState(true));
    window.addEventListener("beforeunload", () => this.saveState(true));

    this.bindTouchControls();
    showElement(this.dom.hud, false);
    showElement(this.dom.pauseMenu, false);
    showElement(this.dom.mapPanel, false);
    showElement(this.dom.dossier, false);
    showElement(this.dom.mobileControls, false);
    showElement(this.dom.interactionPrompt, false);
    if (this.dom.toast) {
      this.dom.toast.setAttribute("aria-live", "polite");
    }
  }

  handleAction(action) {
    const normalized = normalizeId(action);
    const actions = {
      "start-tour": () => this.startGame("tour"),
      "start-explore": () => this.startGame("explore"),
      "open-resume": () => this.openFullResume(),
      "resume-game": () => this.resumeFromPause(),
      "reset-position": () => this.resetPlayer(),
      "toggle-quality": () => this.cycleQuality(),
      "quality-toggle": () => this.cycleQuality(),
      "toggle-sound": () => this.toggleSound(),
      "sound-toggle": () => this.toggleSound(),
      "open-map": () => this.openMap(),
      "close-map": () => this.closeMap(),
      "close-dossier": () => this.closeDossier(),
      interact: () => this.activateCurrentInteraction(),
      "auto-walk": () => this.toggleAutoWalk(),
      pause: () => this.pauseGame("menu"),
    };
    if (actions[normalized]) {
      actions[normalized]();
    }
  }

  bindThreeEvents() {
    this.dom.canvas.addEventListener("click", () => {
      if (this.started && !this.paused && !this.isTouch && !this.pointerLocked) {
        this.requestPointerLock();
      }
    });
    this.dom.canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      this.contextLost = true;
      this.pauseGame("context");
      this.saveState(true);
      this.dispatchWorldEvent("portfolio:webgl-failure", { reason: "context-lost" });
      this.dispatchWorldEvent("portfolio:webgl-error", { reason: "context-lost" });
      this.toast(this.label("webgl_lost", FALLBACK_UI.webgl_lost), 7000);
    });
    this.dom.canvas.addEventListener("webglcontextrestored", () => {
      this.contextLost = false;
      this.applyQuality(this.quality, false);
      this.dispatchWorldEvent("portfolio:webgl-restored", {});
      this.toast(this.label("webgl_restored", FALLBACK_UI.webgl_restored));
    });
    document.addEventListener("pointerlockchange", () => {
      this.pointerLocked = document.pointerLockElement === this.dom.canvas;
      if (
        this.started &&
        !this.isTouch &&
        !this.pointerLocked &&
        !this.modal &&
        !this.paused
      ) {
        this.pauseGame("pointer");
      }
    });
    document.addEventListener("mousemove", (event) => {
      if (!this.pointerLocked || this.paused || this.modal) {
        return;
      }
      const sensitivity = 0.00215;
      this.yaw -= event.movementX * sensitivity;
      this.pitch -= event.movementY * sensitivity;
      this.pitch = THREE.MathUtils.clamp(this.pitch, -1.42, 1.42);
    });
  }

  bindTouchControls() {
    if (!this.dom.joystick || !this.dom.joystickKnob) {
      return;
    }
    let joystickPointer = null;
    const resetJoystick = () => {
      joystickPointer = null;
      this.touchMove.set(0, 0);
      this.dom.joystickKnob.style.transform =
        (this.direction === "rtl" ? "translate(50%, -50%)" : "translate(-50%, -50%)");
    };
    this.dom.joystick.addEventListener("pointerdown", (event) => {
      joystickPointer = event.pointerId;
      this.dom.joystick.setPointerCapture(event.pointerId);
      this.autoWalking = false;
      this.updateAutoButton();
      this.updateJoystick(event);
      event.preventDefault();
    });
    this.dom.joystick.addEventListener("pointermove", (event) => {
      if (event.pointerId !== joystickPointer) {
        return;
      }
      this.updateJoystick(event);
      event.preventDefault();
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
      this.dom.joystick.addEventListener(eventName, (event) => {
        if (joystickPointer === null || event.pointerId === joystickPointer) {
          resetJoystick();
        }
      });
    });

    if (this.dom.lookZone) {
      let lookPointer = null;
      let previousX = 0;
      let previousY = 0;
      this.dom.lookZone.addEventListener("pointerdown", (event) => {
        lookPointer = event.pointerId;
        previousX = event.clientX;
        previousY = event.clientY;
        this.dom.lookZone.setPointerCapture(event.pointerId);
        event.preventDefault();
      });
      this.dom.lookZone.addEventListener("pointermove", (event) => {
        if (event.pointerId !== lookPointer || this.paused || this.modal) {
          return;
        }
        const deltaX = event.clientX - previousX;
        const deltaY = event.clientY - previousY;
        previousX = event.clientX;
        previousY = event.clientY;
        this.yaw -= deltaX * 0.0042;
        this.pitch -= deltaY * 0.0038;
        this.pitch = THREE.MathUtils.clamp(this.pitch, -1.38, 1.38);
        event.preventDefault();
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
        this.dom.lookZone.addEventListener(eventName, (event) => {
          if (lookPointer === null || event.pointerId === lookPointer) {
            lookPointer = null;
          }
        });
      });
    }
  }

  updateJoystick(event) {
    const rect = this.dom.joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maximum = Math.max(24, Math.min(rect.width, rect.height) * 0.34);
    let deltaX = event.clientX - centerX;
    let deltaY = event.clientY - centerY;
    const length = Math.hypot(deltaX, deltaY);
    if (length > maximum) {
      deltaX = (deltaX / length) * maximum;
      deltaY = (deltaY / length) * maximum;
    }
    this.touchMove.set(deltaX / maximum, -deltaY / maximum);
    this.dom.joystickKnob.style.transform =
      (this.direction === "rtl" ? "translate(50%, -50%) " : "translate(-50%, -50%) ") +
      "translate3d(" + deltaX.toFixed(1) + "px," + deltaY.toFixed(1) + "px,0)";
  }

  onKeyDown(event) {
    const code = event.code;
    if (
      event.key === "Tab" &&
      ["dossier", "map", "pause"].includes(this.modal)
    ) {
      this.trapPanelFocus(event);
      return;
    }
    if (code === "Escape" && this.modal === "dossier") {
      event.preventDefault();
      this.closeDossier();
      return;
    }
    if (code === "Escape" && this.modal === "map") {
      event.preventDefault();
      this.closeMap();
      return;
    }
    const movementCodes = new Set([
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ShiftLeft",
      "ShiftRight",
    ]);
    if (this.started && movementCodes.has(code) && !this.modal) {
      event.preventDefault();
      this.keys.add(code);
      if (code !== "ShiftLeft" && code !== "ShiftRight") {
        this.autoWalking = false;
        this.updateAutoButton();
      }
    }
    if (!this.started || event.repeat) {
      return;
    }
    if (code === "KeyE" && !this.modal && !this.paused) {
      event.preventDefault();
      this.activateCurrentInteraction();
    } else if (code === "Space" && !this.modal && !this.paused) {
      event.preventDefault();
      this.jump();
    } else if (code === "KeyQ" && !this.modal && !this.paused) {
      event.preventDefault();
      this.triggerDash();
    } else if (code === "KeyR" && !this.modal && !this.paused) {
      event.preventDefault();
      this.startCircuitChallenge();
    } else if (code === "KeyM" && !this.paused) {
      event.preventDefault();
      this.openMap();
    }
  }

  trapPanelFocus(event) {
    const panel =
      this.modal === "dossier"
        ? this.dom.dossier
        : this.modal === "map"
          ? this.dom.mapPanel
          : this.dom.pauseMenu;
    if (!panel) {
      return;
    }
    const focusable = Array.from(
      panel.querySelectorAll(
        "a[href], button:not([disabled]), input:not([disabled]), " +
          "select:not([disabled]), textarea:not([disabled]), " +
          "[tabindex]:not([tabindex=\"-1\"])",
      ),
    ).filter((element) => !element.hidden && element.getAttribute("aria-hidden") !== "true");
    if (!focusable.length) {
      event.preventDefault();
      panel.focus({ preventScroll: true });
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  onKeyUp(event) {
    this.keys.delete(event.code);
  }

  startGame(mode) {
    if (!this.webglAvailable) {
      this.openFullResume();
      return;
    }
    const firstStart = !this.started;
    this.started = true;
    this.guided = mode === "tour";
    this.paused = false;
    this.modal = "";
    this.labelSprites.forEach((label) => {
      label.visible = true;
    });
    document.body.classList.add("world-started");
    showElement(this.dom.boot, false);
    showElement(this.dom.dossier, false);
    showElement(this.dom.mapPanel, false);
    showElement(this.dom.pauseMenu, false);
    showElement(this.dom.hud, true);
    showElement(this.dom.mobileControls, this.isTouch);
    this.gameHud.root?.setAttribute("aria-hidden", "false");
    this.clock.getDelta();
    this.sound.unlock();
    this.findNextTourTarget();
    this.updateMission();
    this.updateGameHud(true);
    if (this.guided && this.currentTourZone()) {
      this.facePosition(this.currentTourZone().interactionPosition, true);
    }
    if (!this.isTouch) {
      this.requestPointerLock();
    }
    this.toast(
      this.label(
        this.isTouch ? "controls_touch" : "controls_desktop",
        this.isTouch ? FALLBACK_UI.controls_touch : FALLBACK_UI.controls_desktop,
      ),
      5500,
    );
    if (firstStart) {
      this.dispatchWorldEvent("portfolio:game-start", {
        mode: this.guided ? "guided" : "explore",
        language: this.language,
        sound: this.soundEnabled,
      });
    }
  }

  requestPointerLock() {
    if (
      this.isTouch ||
      !this.dom.canvas ||
      !this.started ||
      this.paused ||
      this.modal ||
      typeof this.dom.canvas.requestPointerLock !== "function"
    ) {
      return;
    }
    try {
      const lockRequest = this.dom.canvas.requestPointerLock();
      if (lockRequest && typeof lockRequest.catch === "function") {
        lockRequest.catch(() => {
          if (this.started && !this.paused && !this.modal) {
            this.toast(this.label("pointer_lock_hint", FALLBACK_UI.pointer_lock_hint));
          }
        });
      }
    } catch (_error) {
      this.toast(this.label("pointer_lock_hint", FALLBACK_UI.pointer_lock_hint));
    }
  }

  releasePointerLock() {
    if (document.pointerLockElement && typeof document.exitPointerLock === "function") {
      document.exitPointerLock();
    }
  }

  onClassicResumeOpen() {
    if (this.modal === "classic-resume") {
      return;
    }
    this.resumeReturnState = {
      paused: this.paused,
      modal: this.modal,
    };
    this.paused = true;
    this.modal = "classic-resume";
    this.velocity.set(0, 0, 0);
    this.dashTimer = 0;
    this.gameHud.speedFx?.classList.remove("is-active");
    this.keys.clear();
    this.releasePointerLock();
    this.saveState(true);
  }

  onClassicResumeClose() {
    if (this.modal !== "classic-resume") {
      return;
    }
    const returnState = this.resumeReturnState || { paused: !this.started, modal: "" };
    this.resumeReturnState = null;
    this.modal = returnState.modal || "";
    this.paused = this.started ? Boolean(returnState.paused) : true;
    if (this.started && !this.paused && !this.modal && !this.isTouch) {
      this.requestPointerLock();
    }
  }

  pauseGame(reason) {
    if (!this.started) {
      return;
    }
    this.paused = true;
    this.velocity.set(0, 0, 0);
    this.keys.clear();
    this.touchMove.set(0, 0);
    this.touchSprint = false;
    this.dashTimer = 0;
    this.gameHud.speedFx?.classList.remove("is-active");
    this.releasePointerLock();
    if (!this.modal && reason !== "context") {
      showElement(this.dom.pauseMenu, true);
      this.modal = "pause";
      this.focusPanel(this.dom.pauseMenu);
    }
  }

  resumeFromPause() {
    if (!this.started || this.contextLost) {
      return;
    }
    this.modal = "";
    this.paused = false;
    showElement(this.dom.pauseMenu, false);
    this.clock.getDelta();
    if (!this.isTouch) {
      this.requestPointerLock();
    }
  }

  onVisibilityChange() {
    this.visible = !document.hidden;
    if (!this.visible && this.started) {
      this.saveState(true);
      this.pauseGame("visibility");
    } else if (this.visible && this.renderer) {
      this.clock.getDelta();
    }
  }

  resize() {
    if (!this.renderer || !this.camera || !this.dom.canvas) {
      return;
    }
    const width = Math.max(1, this.dom.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.dom.canvas.clientHeight || window.innerHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  animate() {
    this.frameHandle = window.requestAnimationFrame(() => this.animate());
    if (!this.renderer || !this.scene || !this.camera || !this.visible || this.contextLost) {
      return;
    }
    const delta = Math.min(0.05, Math.max(0, this.clock.getDelta()));
    const elapsed = performance.now() * 0.001;
    this.worldElapsed = elapsed;

    this.updateAmbientAnimation(elapsed, delta);
    this.updateEffectBursts(delta);
    if (this.started && !this.paused && !this.modal) {
      this.updateMovement(delta);
      this.updateGameplay(elapsed, delta);
      this.updateInteraction(elapsed);
      this.maybeSaveState(elapsed);
    }
    this.updateCompass();
    this.camera.rotation.set(this.pitch + this.landKick, this.yaw, this.cameraRoll, "YXZ");
    this.renderer.render(this.scene, this.camera);
    this.monitorQuality(delta, elapsed);
  }

  updateAmbientAnimation(elapsed, delta) {
    if (this.coreAssembly) {
      this.coreAssembly.core.rotation.x += delta * 0.18;
      this.coreAssembly.core.rotation.y += delta * 0.34;
      this.coreAssembly.core.position.y = 3.35 + Math.sin(elapsed * 1.25) * 0.16;
      this.coreAssembly.rings.forEach((ring, index) => {
        ring.rotation.z += delta * (0.14 + index * 0.07) * (index % 2 ? -1 : 1);
      });
      const completion = this.visited.size / Math.max(1, this.zones.length);
      this.coreAssembly.material.emissiveIntensity = 1.0 + completion * 1.15;
    }
    if (this.targetMarker && this.targetMarker.visible) {
      this.targetMarker.rotation.y += delta * 0.7;
      this.targetMarker.position.y =
        0.18 + Math.sin(elapsed * 2.25) * (this.reducedMotion ? 0.03 : 0.18);
    }
    this.interactables.forEach((interaction) => {
      if (interaction.material) {
        const base = interaction.material.userData.baseEmissiveIntensity || 0.5;
        const isCurrent = this.currentInteraction === interaction;
        interaction.material.emissiveIntensity =
          base + (isCurrent ? 0.72 + Math.sin(elapsed * 4) * 0.14 : 0);
      }
      if (interaction.beacon) {
        interaction.beacon.rotation.z += delta * 0.25;
      }
    });
    this.clouds.forEach((cloud) => {
      cloud.group.position.x += cloud.speed * delta;
      if (cloud.group.position.x > 118) {
        cloud.group.position.x = -118;
      }
    });
    this.birds.forEach((bird) => {
      bird.angle += bird.speed * delta;
      bird.mesh.position.x = Math.sin(bird.angle) * bird.radius;
      bird.mesh.position.z = Math.cos(bird.angle) * bird.radius;
      bird.mesh.position.y = bird.baseY + Math.sin(elapsed * 2.3 + bird.phase) * 0.55;
      bird.mesh.rotation.y = bird.angle + Math.PI / 2;
      bird.mesh.rotation.z = Math.sin(elapsed * 5 + bird.phase) * 0.12;
    });
    this.waterSurfaces.forEach((surface, index) => {
      surface.mesh.position.y = surface.baseY + Math.sin(elapsed * 1.25 + index) * 0.018;
      surface.mesh.material.emissiveIntensity = 0.1 + Math.sin(elapsed * 0.7) * 0.035;
    });
    this.collectibles.forEach((collectible) => {
      if (collectible.collected) {
        return;
      }
      collectible.group.position.y =
        collectible.baseY + Math.sin(elapsed * 2.8 + collectible.phase) * 0.24;
      collectible.crystal.rotation.y += delta * 1.75;
      collectible.crystal.rotation.x += delta * 0.72;
      collectible.ring.rotation.z += delta * 0.9;
    });
    this.checkpointObjects.forEach((checkpoint) => {
      checkpoint.inner.rotation.z += delta * (checkpoint.activated ? 0.35 : 0.78);
      checkpoint.group.position.y =
        2.05 + Math.sin(elapsed * 1.8 + checkpoint.phase) * 0.045;
    });
    this.circuitGates.forEach((gate, index) => {
      if (!gate.group.visible) {
        return;
      }
      gate.ring.rotation.z += delta * (index === this.circuit.gateIndex ? 1.8 : 0.45);
      gate.arrow.position.y = 2.35 + Math.sin(elapsed * 4 + index) * 0.18;
    });
  }

  updateGameplay(elapsed, delta) {
    if (!this.isSprinting && this.dashTimer <= 0) {
      this.stamina = Math.min(100, this.stamina + delta * 19);
    }
    this.dashCooldown = Math.max(0, this.dashCooldown - delta);
    if (this.combo > 0 && elapsed > this.comboExpiresAt) {
      this.combo = 0;
    }

    this.boostPads.forEach((pad) => {
      if (!this.grounded || elapsed < pad.readyAt) {
        return;
      }
      const distance = Math.hypot(
        pad.position.x - this.playerPosition.x,
        pad.position.z - this.playerPosition.z,
      );
      if (distance < 1.85) {
        pad.readyAt = elapsed + 2.2;
        this.grounded = false;
        this.verticalVelocity = 8.7;
        this.velocity.addScaledVector(pad.direction, 7.2);
        this.sound.dash();
        this.flashGameHud();
        this.popGameHud(this.language.startsWith("fa") ? "پرتاب سرعتی!" : "LAUNCH BOOST!");
        this.dispatchWorldEvent("portfolio:launch-pad", {
          position: { x: pad.position.x, z: pad.position.z },
        });
      }
    });

    this.collectibles.forEach((collectible) => {
      if (collectible.collected) {
        return;
      }
      const distance = Math.hypot(
        collectible.group.position.x - this.playerPosition.x,
        collectible.group.position.z - this.playerPosition.z,
      );
      const heightDifference = Math.abs(
        collectible.group.position.y - (this.playerPosition.y + 1.05),
      );
      if (distance < 1.18 && heightDifference < 1.65) {
        this.collectCollectible(collectible, elapsed);
      }
    });

    this.checkpointObjects.forEach((checkpoint) => {
      if (checkpoint.activated) {
        return;
      }
      const distance = Math.hypot(
        checkpoint.position.x - this.playerPosition.x,
        checkpoint.position.z - this.playerPosition.z,
      );
      if (distance < 2.05) {
        this.enterCheckpoint(checkpoint, elapsed);
      }
    });

    if (this.circuit.active) {
      this.circuit.remaining = Math.max(
        0,
        CIRCUIT_TIME_LIMIT - (elapsed - this.circuit.startedAt),
      );
      if (this.circuit.remaining <= 0) {
        this.failCircuitChallenge();
      } else {
        const gate = this.circuitGates[this.circuit.gateIndex];
        if (gate) {
          const distance = Math.hypot(
            gate.position.x - this.playerPosition.x,
            gate.position.z - this.playerPosition.z,
          );
          if (distance < 1.72 && this.playerPosition.y < 3.6) {
            this.advanceCircuitGate(gate, elapsed);
          }
        }
      }
    }

    this.updateGameHud();
  }

  zoneShardCount(zoneId) {
    return this.collectibles.filter(
      (collectible) => collectible.zoneId === zoneId && collectible.collected,
    ).length;
  }

  collectCollectible(collectible, elapsed) {
    if (!collectible || collectible.collected) {
      return;
    }
    collectible.collected = true;
    collectible.group.visible = false;
    this.collected.add(collectible.id);
    const combo = this.advanceCombo(elapsed);
    const earned = 75 * Math.max(1, combo);
    this.addScore(earned, 34);
    this.spawnBurst(collectible.group.position, collectible.color, 15);
    this.flashGameHud();
    this.popGameHud(
      this.label("game_collect", FALLBACK_UI.game_collect, { score: earned }),
    );
    this.sound.collect(combo);
    this.haptic(18);
    this.dispatchWorldEvent("portfolio:collectible", {
      id: collectible.id,
      zone: collectible.zoneId,
      score: earned,
      combo,
      total: this.collected.size,
    });
    this.dispatchWorldEvent("portfolio:collect", {
      id: collectible.id,
      zone: collectible.zoneId,
      score: earned,
      combo,
      total: this.collected.size,
    });

    if (collectible.zoneId !== "circuit") {
      const zone = this.zones.find((item) => item.id === collectible.zoneId);
      if (zone) {
        this.evaluateZoneMission(zone, false);
      }
    }
    if (this.collected.size >= 12) {
      this.unlockReward("collector", "game_reward_collector");
    }
    this.saveState(true);
  }

  enterCheckpoint(checkpoint, elapsed) {
    if (!checkpoint || checkpoint.activated) {
      return;
    }
    checkpoint.activated = true;
    this.checkpoints.add(checkpoint.zone.id);
    checkpoint.material.color.set("#58e3a5");
    checkpoint.material.emissive.set("#1aab78");
    checkpoint.material.emissiveIntensity = 0.42;
    checkpoint.inner.material.opacity = 0.28;
    const combo = this.advanceCombo(elapsed);
    this.addScore(190 * Math.max(1, combo), 70);
    this.spawnBurst(checkpoint.group.position, "#ff9b42", 20);
    this.sound.checkpoint();
    this.haptic([28, 24, 46]);
    this.popGameHud(
      this.label("game_checkpoint", FALLBACK_UI.game_checkpoint, {
        zone: checkpoint.zone.title,
      }),
    );
    this.dispatchWorldEvent("portfolio:checkpoint", {
      zone: checkpoint.zone.id,
      checkpoints: this.checkpoints.size,
      requiredShards: 2,
      collectedShards: this.zoneShardCount(checkpoint.zone.id),
    });

    if (this.zoneShardCount(checkpoint.zone.id) < 2) {
      this.missionFailures[checkpoint.zone.id] =
        (Number(this.missionFailures[checkpoint.zone.id]) || 0) + 1;
      this.failure = this.missionFailures;
      this.dispatchWorldEvent("portfolio:mission-retry", {
        zone: checkpoint.zone.id,
        reason: "missing-insights",
        failures: this.missionFailures[checkpoint.zone.id],
      });
    }
    this.evaluateZoneMission(checkpoint.zone, true);
    if (this.checkpoints.size >= this.zones.length) {
      this.unlockReward("scout", "game_reward_scout");
    }
    this.saveState(true);
  }

  evaluateZoneMission(zone, announce) {
    if (!zone || this.visited.has(zone.id)) {
      return true;
    }
    const shardCount = this.zoneShardCount(zone.id);
    const crossedCheckpoint = this.checkpoints.has(zone.id);
    const inspected = this.discovered.has(zone.id);
    if (shardCount >= 2 && crossedCheckpoint && inspected) {
      this.completeZoneMission(zone);
      return true;
    }
    if (announce) {
      const missing = [];
      if (shardCount < 2) {
        missing.push(
          this.language.startsWith("fa")
            ? `${2 - shardCount} دادهٔ درخشان`
            : `${2 - shardCount} glowing insight${2 - shardCount === 1 ? "" : "s"}`,
        );
      }
      if (!crossedCheckpoint) {
        missing.push(this.language.startsWith("fa") ? "عبور از دروازه" : "checkpoint gate");
      }
      if (!inspected) {
        missing.push(this.language.startsWith("fa") ? "بررسی کنسول رزومه" : "inspect the resume console");
      }
      this.toast(
        (this.language.startsWith("fa") ? "ماموریت: " : "Mission: ") + missing.join(" · "),
        4600,
      );
    }
    this.updateGameObjective();
    return false;
  }

  completeZoneMission(zone) {
    if (!zone || this.visited.has(zone.id)) {
      return;
    }
    this.visited.add(zone.id);
    this.completed = this.visited;
    const earned = 650 + Math.min(350, this.combo * 70);
    this.addScore(earned, 240);
    this.spawnBurst(zone.interactionPosition.clone().setY(2.2), zone.color, 28);
    this.sound.reward();
    this.flashGameHud();
    this.popGameHud(
      (this.language.startsWith("fa") ? "ماموریت کامل · " : "MISSION COMPLETE · ") +
        zone.title +
        "  +" +
        earned,
    );
    const interaction = this.interactables.find((item) => item.zone === zone);
    if (interaction && interaction.beacon && interaction.beacon.material) {
      interaction.beacon.material.opacity = 0.22;
    }
    this.updateProgress();
    this.updateMapList();
    if (this.guided) {
      this.findNextTourTarget();
    }
    this.updateMission();
    this.dispatchWorldEvent("portfolio:mission-complete", {
      zone: zone.id,
      completed: this.visited.size,
      total: this.zones.length,
      score: this.score,
    });
    if (this.visited.size >= this.zones.length) {
      this.completeCareerQuest();
    }
    this.saveState(true);
  }

  completeCareerQuest() {
    if (this.rewards.has("complete")) {
      return;
    }
    this.addScore(2500, 900);
    this.unlockReward("complete", "game_reward_complete");
    this.spawnBurst(new THREE.Vector3(0, 4, 0), "#fff36b", 40);
    if (this.coreAssembly) {
      this.coreAssembly.material.color.set("#fff36b");
      this.coreAssembly.material.emissive.set("#ff8a32");
      this.coreAssembly.material.emissiveIntensity = 2.3;
    }
    this.dispatchWorldEvent("portfolio:career-complete", {
      score: this.score,
      xp: this.xp,
      collectibles: this.collected.size,
      failures: { ...this.missionFailures },
    });
    this.dispatchWorldEvent("portfolio:game-complete", {
      score: this.score,
      xp: this.xp,
      collectibles: this.collected.size,
      failures: { ...this.missionFailures },
    });
  }

  addScore(points, xp) {
    const previousLevel = this.getLevel();
    this.score = Math.max(0, this.score + Math.round(points || 0));
    this.xp = Math.max(0, this.xp + Math.round(xp || 0));
    const nextLevel = this.getLevel();
    if (nextLevel > previousLevel) {
      this.popGameHud(
        this.label("game_level_up", FALLBACK_UI.game_level_up, { level: nextLevel }),
      );
      this.sound.reward();
      this.dispatchWorldEvent("portfolio:level-up", { level: nextLevel, xp: this.xp });
    }
    this.dispatchWorldEvent("portfolio:score", {
      score: this.score,
      xp: this.xp,
      level: nextLevel,
    });
  }

  getLevel() {
    return 1 + Math.floor(Math.sqrt(this.xp / 240));
  }

  advanceCombo(elapsed) {
    this.combo = elapsed <= this.comboExpiresAt ? Math.min(8, this.combo + 1) : 1;
    this.comboExpiresAt = elapsed + COMBO_WINDOW;
    return this.combo;
  }

  unlockReward(id, labelKey) {
    if (this.rewards.has(id)) {
      return;
    }
    this.rewards.add(id);
    const reward = this.label(labelKey, FALLBACK_UI[labelKey]);
    this.toast(
      this.label("game_reward", FALLBACK_UI.game_reward, { reward }),
      5200,
    );
    this.sound.reward();
    this.dispatchWorldEvent("portfolio:reward", { id, reward });
    this.saveState(true);
  }

  jump() {
    if (!this.started || this.paused || this.modal || !this.grounded) {
      return;
    }
    this.verticalVelocity = JUMP_VELOCITY;
    this.grounded = false;
    this.landKick = this.reducedMotion ? 0 : -0.025;
    this.sound.jump();
    this.dispatchWorldEvent("portfolio:jump", {
      position: { x: this.playerPosition.x, z: this.playerPosition.z },
    });
  }

  triggerDash() {
    if (!this.started || this.paused || this.modal) {
      return;
    }
    if (this.stamina < DASH_COST || this.dashCooldown > 0) {
      this.toast(this.label("game_boost_empty", FALLBACK_UI.game_boost_empty), 1500);
      return;
    }
    const forwardInput =
      (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) -
      (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) +
      this.touchMove.y;
    const rightInput =
      (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) -
      (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) +
      this.touchMove.x;
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.dashDirection
      .set(0, 0, 0)
      .addScaledVector(forward, Math.abs(forwardInput) + Math.abs(rightInput) > 0.1 ? forwardInput : 1)
      .addScaledVector(right, rightInput)
      .normalize();
    this.dashTimer = DASH_DURATION;
    this.dashCooldown = 0.55;
    this.stamina = Math.max(0, this.stamina - DASH_COST);
    this.sound.dash();
    this.haptic(22);
    this.flashGameHud();
    this.gameHud.speedFx?.classList.add("is-active");
    window.setTimeout(() => this.gameHud.speedFx?.classList.remove("is-active"), 310);
    this.dispatchWorldEvent("portfolio:dash", {
      energy: this.stamina,
      direction: { x: this.dashDirection.x, z: this.dashDirection.z },
    });
  }

  startCircuitChallenge() {
    if (!this.started || this.paused || this.modal) {
      return;
    }
    this.circuit.active = true;
    this.circuit.gateIndex = 0;
    this.circuit.startedAt = performance.now() * 0.001;
    this.circuit.remaining = CIRCUIT_TIME_LIMIT;
    this.sound.setActionMode(true);
    this.circuitGates.forEach((gate, index) => {
      gate.group.visible = true;
      gate.label.visible = index === 0;
      gate.material.opacity = index === 0 ? 1 : 0.18;
      gate.material.emissiveIntensity = index === 0 ? 1.55 : 0.18;
    });
    this.toast(
      this.label("game_circuit_start", FALLBACK_UI.game_circuit_start),
      4500,
    );
    this.sound.checkpoint();
    this.updateGameObjective();
    this.updateMissionMarker();
    this.dispatchWorldEvent("portfolio:circuit-start", {
      limit: CIRCUIT_TIME_LIMIT,
      gates: this.circuitGates.length,
    });
    this.dispatchWorldEvent("portfolio:challenge-start", {
      type: "career-rush",
      limit: CIRCUIT_TIME_LIMIT,
      gates: this.circuitGates.length,
    });
  }

  advanceCircuitGate(gate, elapsed) {
    if (!this.circuit.active || gate.index !== this.circuit.gateIndex) {
      return;
    }
    gate.group.visible = false;
    this.circuit.gateIndex += 1;
    this.advanceCombo(elapsed);
    this.addScore(120 * Math.max(1, this.combo), 48);
    this.spawnBurst(gate.group.position, gate.index % 2 ? "#ff8a3d" : "#32e4c3", 16);
    this.sound.gate();
    this.dispatchWorldEvent("portfolio:circuit-gate", {
      gate: this.circuit.gateIndex,
      total: this.circuitGates.length,
      skill: gate.skill,
      remaining: this.circuit.remaining,
    });
    if (this.circuit.gateIndex >= this.circuitGates.length) {
      this.completeCircuitChallenge();
      return;
    }
    const next = this.circuitGates[this.circuit.gateIndex];
    next.group.visible = true;
    next.label.visible = true;
    next.material.opacity = 1;
    next.material.emissiveIntensity = 1.55;
    this.updateGameObjective();
    this.updateMissionMarker();
  }

  completeCircuitChallenge() {
    const time = Math.max(0, CIRCUIT_TIME_LIMIT - this.circuit.remaining);
    const reward = Math.round(1100 + this.circuit.remaining * 28);
    this.circuit.active = false;
    this.sound.setActionMode(false);
    this.circuitGates.forEach((gate) => {
      gate.group.visible = false;
      gate.label.visible = false;
    });
    this.circuit.bestTime =
      this.circuit.bestTime > 0 ? Math.min(this.circuit.bestTime, time) : time;
    this.circuitBest = this.circuit.bestTime;
    this.addScore(reward, 420);
    this.flashGameHud();
    this.popGameHud(
      this.label("game_circuit_complete", FALLBACK_UI.game_circuit_complete, {
        time: time.toFixed(1),
        score: reward,
      }),
    );
    this.sound.reward();
    if (time <= 38) {
      this.unlockReward("speed", "game_reward_speed");
    }
    this.dispatchWorldEvent("portfolio:circuit-complete", {
      time,
      bestTime: this.circuit.bestTime,
      reward,
      score: this.score,
    });
    this.dispatchWorldEvent("portfolio:challenge-complete", {
      type: "career-rush",
      time,
      bestTime: this.circuit.bestTime,
      reward,
    });
    this.updateMission();
    this.updateMissionMarker();
    this.saveState(true);
  }

  failCircuitChallenge() {
    if (!this.circuit.active) {
      return;
    }
    this.circuit.active = false;
    this.sound.setActionMode(false);
    this.circuit.remaining = 0;
    this.circuitGates.forEach((gate) => {
      gate.group.visible = false;
      gate.label.visible = false;
    });
    this.missionFailures.circuit = (Number(this.missionFailures.circuit) || 0) + 1;
    this.failure = this.missionFailures;
    this.combo = 0;
    this.sound.failure();
    this.haptic([55, 35, 80]);
    this.flashFailureHud();
    this.toast(
      this.label("game_circuit_failed", FALLBACK_UI.game_circuit_failed),
      5200,
    );
    this.dispatchWorldEvent("portfolio:circuit-failed", {
      failures: this.missionFailures.circuit,
      gate: this.circuit.gateIndex,
    });
    this.dispatchWorldEvent("portfolio:challenge-fail", {
      type: "career-rush",
      failures: this.missionFailures.circuit,
      gate: this.circuit.gateIndex,
    });
    this.updateMission();
    this.updateMissionMarker();
    this.saveState(true);
  }

  updateGameObjective() {
    if (!this.gameHud.objective) {
      return;
    }
    if (this.circuit.active) {
      const gate = this.circuitGates[this.circuit.gateIndex];
      const circuitObjective = this.label(
        "game_circuit_gate",
        FALLBACK_UI.game_circuit_gate,
        {
          current: this.circuit.gateIndex + 1,
          total: this.circuitGates.length,
          skill: gate ? gate.skill : "",
        },
      );
      this.announceObjective(circuitObjective);
      return;
    }
    const target = this.guided ? this.currentTourZone() : null;
    if (target) {
      const shards = this.zoneShardCount(target.id);
      const details = `${Math.min(2, shards)}/2`;
      this.gameHud.objective.textContent =
        this.label("game_quest_guided", FALLBACK_UI.game_quest_guided) +
        " · " +
        target.title +
        " · " +
        details;
    } else {
      this.gameHud.objective.textContent = this.label(
        "game_quest_explore",
        FALLBACK_UI.game_quest_explore,
      );
    }
  }

  updateGameHud(force = false) {
    if (!this.gameHud.root) {
      return;
    }
    const snapshot = [
      this.score,
      this.xp,
      this.collected.size,
      this.combo,
      Math.round(this.stamina),
      this.circuit.active ? this.circuit.remaining.toFixed(1) : "-",
      this.guided ? this.tourIndex : -1,
    ].join("|");
    if (!force && snapshot === this.lastHudSnapshot) {
      return;
    }
    this.lastHudSnapshot = snapshot;
    if (this.gameHud.score) {
      this.gameHud.score.textContent = this.score.toLocaleString(this.language);
    }
    if (this.gameHud.shards) {
      this.gameHud.shards.textContent = `${this.collected.size}/${this.collectibles.length || COLLECTIBLE_COUNT}`;
    }
    if (this.gameHud.level) {
      this.gameHud.level.textContent = String(this.getLevel());
    }
    if (this.gameHud.energy) {
      this.gameHud.energy.style.transform = `scaleX(${THREE.MathUtils.clamp(this.stamina / 100, 0, 1).toFixed(3)})`;
    }
    if (this.gameHud.combo) {
      this.gameHud.combo.textContent = this.combo > 1 ? `×${this.combo} COMBO` : "";
      this.gameHud.combo.classList.toggle("is-active", this.combo > 1);
    }
    if (this.gameHud.timer) {
      this.gameHud.timer.classList.toggle("is-active", this.circuit.active);
      this.gameHud.timer.textContent = this.circuit.active
        ? `${this.label("game_circuit_title", FALLBACK_UI.game_circuit_title)} · ${this.circuit.remaining.toFixed(1)}`
        : "";
    }
    this.updateGameObjective();
  }

  popGameHud(message) {
    if (!this.gameHud.root || !message) {
      return;
    }
    const pop = document.createElement("div");
    pop.className = "game-pop";
    pop.textContent = String(message);
    this.gameHud.root.append(pop);
    window.setTimeout(() => pop.remove(), 820);
  }

  flashGameHud() {
    if (!this.gameHud.flash) {
      return;
    }
    this.gameHud.flash.classList.remove("is-active");
    void this.gameHud.flash.offsetWidth;
    this.gameHud.flash.classList.add("is-active");
  }

  flashFailureHud() {
    if (!this.gameHud.flash) {
      return;
    }
    this.gameHud.flash.style.background =
      "radial-gradient(circle at 50% 50%,rgba(255,224,181,.62),rgba(255,69,57,.35) 42%,transparent 70%)";
    this.flashGameHud();
    window.setTimeout(() => {
      if (this.gameHud.flash) {
        this.gameHud.flash.style.background = "";
      }
    }, 480);
  }

  haptic(pattern) {
    const activation = navigator.userActivation;
    if (
      !this.isTouch ||
      typeof navigator.vibrate !== "function" ||
      (activation && !activation.isActive && !activation.hasBeenActive)
    ) {
      return;
    }
    try {
      navigator.vibrate(pattern);
    } catch (_error) {
      // Vibration can be blocked by browser or OS policy.
    }
  }

  updateCompass() {
    if (!this.dom.compassNeedle || !this.started) {
      return;
    }
    const circuitGate = this.circuit.active
      ? this.circuitGates[this.circuit.gateIndex]
      : null;
    const target = circuitGate
      ? { interactionPosition: circuitGate.position }
      : this.currentTourZone() ||
        this.zones.find((zone) => !this.visited.has(zone.id)) ||
        null;
    if (!target) {
      this.dom.compassNeedle.style.transform = "translateX(-50%)";
      this.dom.compassNeedle.style.opacity = "0.45";
      return;
    }
    const deltaX = target.interactionPosition.x - this.playerPosition.x;
    const deltaZ = target.interactionPosition.z - this.playerPosition.z;
    const targetYaw = Math.atan2(-deltaX, -deltaZ);
    const relative = shortestAngleDifference(this.yaw, targetYaw);
    const offset = THREE.MathUtils.clamp(relative / (Math.PI / 2), -1, 1) * 43;
    this.dom.compassNeedle.style.transform =
      "translateX(calc(-50% + " + offset.toFixed(1) + "px))";
    this.dom.compassNeedle.style.opacity =
      Math.abs(relative) > Math.PI / 2 ? "0.5" : "1";
  }

  updateMovement(delta) {
    if (this.autoWalking && this.autoPath.length) {
      this.updateAutoWalk(delta);
      this.updateVerticalPhysics(delta);
      return;
    }

    const forwardInput =
      (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) -
      (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) +
      this.touchMove.y;
    const rightInput =
      (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) -
      (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) +
      this.touchMove.x;
    const input = new THREE.Vector2(rightInput, forwardInput);
    if (input.lengthSq() > 1) {
      input.normalize();
    }

    const wantsSprint =
      this.keys.has("ShiftLeft") ||
      this.keys.has("ShiftRight") ||
      this.touchSprint;
    const sprinting = wantsSprint && input.lengthSq() > 0.08 && this.stamina > 1;
    this.isSprinting = sprinting;
    if (sprinting && this.dashTimer <= 0) {
      this.stamina = Math.max(0, this.stamina - delta * 23);
    }
    const speed = sprinting ? SPRINT_SPEED : WALK_SPEED;
    const forward = this.tempVector.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = this.tempVectorB.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    let targetVelocity;
    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - delta);
      targetVelocity = this.dashDirection.clone().multiplyScalar(DASH_SPEED);
    } else {
      targetVelocity = new THREE.Vector3()
        .addScaledVector(forward, input.y * speed)
        .addScaledVector(right, input.x * speed);
    }
    const response =
      this.dashTimer > 0
        ? 1 - Math.exp(-28 * delta)
        : 1 - Math.exp(-(input.lengthSq() > 0 ? 15 : 10) * delta);
    this.velocity.lerp(targetVelocity, response);
    if (input.lengthSq() === 0 && this.velocity.lengthSq() < 0.002) {
      this.velocity.set(0, 0, 0);
    }

    const displacement = this.velocity.clone().multiplyScalar(delta);
    this.movePlayer(displacement);
    this.updateVerticalPhysics(delta);
    const moving = this.velocity.lengthSq() > 0.18;
    this.updateHeadBob(moving, sprinting, delta);
    if (moving && this.grounded) {
      this.sound.step(sprinting);
    }

    const desiredFov = this.reducedMotion
      ? 74
      : this.dashTimer > 0
        ? 88
        : sprinting
          ? 80
          : 74;
    this.camera.fov += (desiredFov - this.camera.fov) * Math.min(1, delta * 8);
    if (Math.abs(desiredFov - this.camera.fov) > 0.01) {
      this.camera.updateProjectionMatrix();
    }
    const targetRoll = this.reducedMotion ? 0 : -input.x * (sprinting ? 0.025 : 0.014);
    this.cameraRoll += (targetRoll - this.cameraRoll) * Math.min(1, delta * 8);
    this.landKick += (0 - this.landKick) * Math.min(1, delta * 10);
  }

  updateVerticalPhysics(delta) {
    if (!this.grounded || this.verticalVelocity > 0 || this.playerPosition.y > 0) {
      this.verticalVelocity -= GRAVITY * delta;
      this.playerPosition.y += this.verticalVelocity * delta;
      if (this.playerPosition.y <= 0) {
        const impact = Math.abs(this.verticalVelocity);
        this.playerPosition.y = 0;
        this.verticalVelocity = 0;
        if (!this.grounded) {
          this.grounded = true;
          this.landKick = this.reducedMotion ? 0 : Math.min(0.075, impact * 0.009);
          this.sound.land(impact);
          this.dispatchWorldEvent("portfolio:land", { impact });
        }
      }
    }
  }

  updateHeadBob(moving, sprinting, delta) {
    if (moving) {
      this.headBobPhase += delta * (sprinting ? 12.5 : 8.8);
    } else {
      this.headBobPhase += delta * 3;
    }
    const amplitude = this.reducedMotion ? 0 : moving ? (sprinting ? 0.045 : 0.028) : 0;
    const bob = Math.sin(this.headBobPhase) * amplitude;
    const settle = moving ? bob : 0;
    this.camera.position.set(
      this.playerPosition.x,
      PLAYER_EYE_HEIGHT + this.playerPosition.y + settle,
      this.playerPosition.z,
    );
    this.wasMoving = moving;
  }

  movePlayer(displacement) {
    if (!Number.isFinite(displacement.x) || !Number.isFinite(displacement.z)) {
      return;
    }
    const candidate = this.playerPosition.clone();
    candidate.x += displacement.x;
    this.resolveCollisions(candidate);
    candidate.z += displacement.z;
    this.resolveCollisions(candidate);
    this.playerPosition.copy(candidate);
    this.camera.position.x = candidate.x;
    this.camera.position.z = candidate.z;
  }

  resolveCollisions(position) {
    for (let iteration = 0; iteration < 3; iteration += 1) {
      this.circleColliders.forEach((collider) => {
        const deltaX = position.x - collider.x;
        const deltaZ = position.z - collider.z;
        const minimumDistance = collider.radius + PLAYER_RADIUS;
        const distanceSquared = deltaX * deltaX + deltaZ * deltaZ;
        if (distanceSquared < minimumDistance * minimumDistance) {
          const distance = Math.sqrt(distanceSquared);
          const normalX = distance > 0.0001 ? deltaX / distance : 1;
          const normalZ = distance > 0.0001 ? deltaZ / distance : 0;
          position.x = collider.x + normalX * minimumDistance;
          position.z = collider.z + normalZ * minimumDistance;
        }
      });

      this.obbColliders.forEach((collider) => {
        const cosine = Math.cos(collider.rotation);
        const sine = Math.sin(collider.rotation);
        const deltaX = position.x - collider.x;
        const deltaZ = position.z - collider.z;
        let localX = cosine * deltaX - sine * deltaZ;
        let localZ = sine * deltaX + cosine * deltaZ;
        const expandedX = collider.halfX + PLAYER_RADIUS;
        const expandedZ = collider.halfZ + PLAYER_RADIUS;
        if (Math.abs(localX) >= expandedX || Math.abs(localZ) >= expandedZ) {
          return;
        }
        const penetrationX = expandedX - Math.abs(localX);
        const penetrationZ = expandedZ - Math.abs(localZ);
        if (penetrationX < penetrationZ) {
          localX = (localX >= 0 ? 1 : -1) * expandedX;
        } else {
          localZ = (localZ >= 0 ? 1 : -1) * expandedZ;
        }
        position.x = collider.x + cosine * localX + sine * localZ;
        position.z = collider.z - sine * localX + cosine * localZ;
      });
    }

    const radius = Math.hypot(position.x, position.z);
    const maximum = WORLD_RADIUS - PLAYER_RADIUS;
    if (radius > maximum) {
      position.x = (position.x / radius) * maximum;
      position.z = (position.z / radius) * maximum;
    }
  }

  updateInteraction(elapsed) {
    const now = Number.isFinite(elapsed) ? elapsed : performance.now() * 0.001;
    if (now - this.lastInteractionCheckAt < 0.075) {
      return;
    }
    this.lastInteractionCheckAt = now;
    let selected = null;
    this.raycaster.setFromCamera(this.screenCenter, this.camera);
    const intersections = this.raycaster.intersectObjects(this.interactiveMeshes, false);
    for (const hit of intersections) {
      if (hit.distance > INTERACTION_DISTANCE) {
        break;
      }
      const id = hit.object.userData.interactionId;
      selected = this.interactables.find((item) => item.id === id) || null;
      if (selected) {
        break;
      }
    }

    if (!selected) {
      let nearestDistance = 2.25;
      this.interactables.forEach((interaction) => {
        const horizontalDistance = Math.hypot(
          interaction.position.x - this.playerPosition.x,
          interaction.position.z - this.playerPosition.z,
        );
        if (horizontalDistance < nearestDistance) {
          nearestDistance = horizontalDistance;
          selected = interaction;
        }
      });
    }

    this.currentInteraction = selected;
    if (selected !== this.lastInteraction) {
      this.lastInteraction = selected;
      this.updateInteractionPrompt();
    }
  }

  updateInteractionPrompt() {
    if (!this.dom.interactionPrompt) {
      return;
    }
    if (!this.currentInteraction || this.paused || this.modal) {
      showElement(this.dom.interactionPrompt, false);
      this.dom.crosshair?.classList.remove("is-active");
      if (this.dom.touchInteract) {
        this.dom.touchInteract.disabled = true;
      }
      return;
    }
    const zoneTitle = this.currentInteraction.title;
    const promptText = this.label(
      this.isTouch ? "touch_interact" : "interact",
      this.isTouch ? FALLBACK_UI.touch_interact : FALLBACK_UI.interact,
      { zone: zoneTitle },
    );
    const promptCopy = this.dom.interactionPrompt.querySelector("span");
    if (promptCopy) {
      promptCopy.textContent = promptText;
    } else {
      this.dom.interactionPrompt.textContent = promptText;
    }
    showElement(this.dom.interactionPrompt, true);
    this.dom.crosshair?.classList.add("is-active");
    if (this.dom.touchInteract) {
      this.dom.touchInteract.disabled = false;
      this.dom.touchInteract.setAttribute(
        "aria-label",
        this.label("touch_interact", FALLBACK_UI.touch_interact, { zone: zoneTitle }),
      );
    }
  }

  activateCurrentInteraction() {
    if (!this.currentInteraction || this.paused || this.modal) {
      return;
    }
    if (this.currentInteraction.kind === "zone") {
      this.openZoneDossier(this.currentInteraction.zone);
    } else if (this.currentInteraction.kind === "resume") {
      this.openFullResume();
    }
  }

  collectEvidence(zone) {
    const alreadyDiscovered = this.discovered.has(zone.id);
    this.discovered.add(zone.id);
    const interaction = this.interactables.find((item) => item.zone === zone);
    if (interaction && interaction.beacon && interaction.beacon.material) {
      interaction.beacon.material.opacity = this.visited.has(zone.id) ? 0.22 : 0.48;
    }
    if (!alreadyDiscovered) {
      let evidenceMessage = this.label(
        "evidence_collected",
        FALLBACK_UI.evidence_collected,
        {
          zone: zone.title,
        },
      );
      if (!evidenceMessage.includes(zone.title)) {
        evidenceMessage += " · " + zone.title;
      }
      this.toast(evidenceMessage);
      this.sound.chime();
    }
    this.evaluateZoneMission(zone, true);
    this.saveState(true);
  }

  findNextTourTarget() {
    const firstUnvisited = this.zones.findIndex((zone) => !this.visited.has(zone.id));
    this.tourIndex = firstUnvisited >= 0 ? firstUnvisited : this.zones.length;
    this.updateMissionMarker();
  }

  currentTourZone() {
    if (this.tourIndex < 0 || this.tourIndex >= this.zones.length) {
      return null;
    }
    return this.zones[this.tourIndex];
  }

  updateMission() {
    if (this.visited.size >= this.zones.length) {
      this.announceObjective(
        this.label("mission_complete", FALLBACK_UI.mission_complete),
      );
      return;
    }
    if (this.guided) {
      const target = this.currentTourZone();
      if (target) {
        const shardCount = this.zoneShardCount(target.id);
        const needsCheckpoint = !this.checkpoints.has(target.id);
        const needsInspection = !this.discovered.has(target.id);
        const actions = [];
        if (shardCount < 2) {
          actions.push(
            this.language.startsWith("fa")
              ? `${2 - shardCount} دادهٔ درخشان را بگیر`
              : `collect ${2 - shardCount} glowing insight${2 - shardCount === 1 ? "" : "s"}`,
          );
        }
        if (needsCheckpoint) {
          actions.push(
            this.language.startsWith("fa") ? "از دروازهٔ نارنجی رد شو" : "cross the orange checkpoint",
          );
        }
        if (needsInspection) {
          actions.push(
            this.language.startsWith("fa") ? "کنسول رزومه را بررسی کن" : "inspect the resume console",
          );
        }
        const mission = target.title + " · " + actions.join(" · ");
        this.announceObjective(mission);
      } else {
        this.announceObjective(
          this.label("mission_complete", FALLBACK_UI.mission_complete),
        );
      }
    } else {
      this.announceObjective(
        this.label("game_quest_explore", FALLBACK_UI.game_quest_explore),
      );
    }
  }

  announceObjective(text) {
    const value = String(text || "");
    if (this.dom.missionLabel) {
      this.dom.missionLabel.textContent = value;
    }
    if (this.gameHud.objective) {
      this.gameHud.objective.textContent = value;
    }
    if (value && value !== this.lastObjectiveText) {
      this.lastObjectiveText = value;
      this.dispatchWorldEvent("portfolio:objective-change", { objective: value });
    }
  }

  updateMissionMarker() {
    if (!this.targetMarker) {
      return;
    }
    const activeGate = this.circuit.active
      ? this.circuitGates[this.circuit.gateIndex]
      : null;
    const target = activeGate
      ? {
          interactionPosition: activeGate.position,
          color: activeGate.index % 2 ? "#ff8a3d" : "#21c6ad",
        }
      : this.guided
        ? this.currentTourZone()
        : null;
    if (!target) {
      this.targetMarker.visible = false;
      return;
    }
    this.targetMarker.visible = true;
    this.targetMarker.position.set(
      target.interactionPosition.x,
      0.2,
      target.interactionPosition.z,
    );
    const markerColor = safeColor(target.color, "#ffffff");
    this.targetMarker.children.forEach((child) => {
      if (child.material && child.material.color) {
        child.material.color.copy(markerColor);
      }
    });
  }

  updateProgress() {
    const validVisited = this.zones.filter((zone) => this.visited.has(zone.id)).length;
    if (this.dom.progressCurrent) {
      this.dom.progressCurrent.textContent = String(validVisited);
    }
    if (this.dom.progressTotal) {
      this.dom.progressTotal.textContent = String(this.zones.length);
    }
  }

  buildMapList() {
    if (!this.dom.mapList) {
      return;
    }
    this.dom.mapList.replaceChildren();
    this.zones.forEach((zone, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "map-list__button";
      button.dataset.zone = zone.id;
      button.setAttribute(
        "aria-label",
        this.label("fast_travel", FALLBACK_UI.fast_travel, { zone: zone.title }),
      );

      const marker = document.createElement("span");
      marker.className = "map-list__marker";
      marker.textContent = String(index + 1).padStart(2, "0");
      marker.style.setProperty("--zone-color", zone.color);

      const copy = document.createElement("span");
      copy.className = "map-list__copy";
      const label = document.createElement("strong");
      label.textContent = zone.title;
      const subtitle = document.createElement("small");
      subtitle.textContent = zone.subtitle;
      copy.append(label, subtitle);

      const status = document.createElement("span");
      status.className = "map-list__state";
      status.dataset.mapStatus = zone.id;

      button.append(marker, copy, status);
      button.addEventListener("click", () => this.fastTravel(zone));
      this.dom.mapList.append(button);
    });
    this.updateMapList();
  }

  updateMapList() {
    if (!this.dom.mapList) {
      return;
    }
    this.zones.forEach((zone) => {
      const status = this.dom.mapList.querySelector(
        "[data-map-status=\"" + zone.id + "\"]",
      );
      const button = this.dom.mapList.querySelector(
        "button[data-zone=\"" + zone.id + "\"]",
      );
      const visited = this.visited.has(zone.id);
      if (status) {
        status.textContent = this.label(
          visited ? "visited" : "unvisited",
          visited ? FALLBACK_UI.visited : FALLBACK_UI.unvisited,
        );
      }
      if (button) {
        button.classList.toggle("is-complete", visited);
      }
    });
  }

  openMap() {
    if (this.modal) {
      return;
    }
    this.previousFocus = document.activeElement;
    this.modal = "map";
    this.paused = true;
    this.velocity.set(0, 0, 0);
    this.releasePointerLock();
    showElement(this.dom.mapPanel, true);
    showElement(this.dom.interactionPrompt, false);
    this.dom.crosshair?.classList.remove("is-active");
    this.focusPanel(this.dom.mapPanel);
  }

  closeMap() {
    if (this.modal !== "map") {
      return;
    }
    showElement(this.dom.mapPanel, false);
    this.modal = "";
    this.paused = !this.started;
    this.restoreFocus();
    if (this.started && !this.isTouch) {
      this.requestPointerLock();
    }
  }

  fastTravel(zone) {
    if (!zone) {
      return;
    }
    if (!this.started) {
      this.startGame("explore");
    }
    const directionToCenter = zone.position
      .clone()
      .setY(0)
      .normalize()
      .multiplyScalar(-1);
    const destination = zone.position
      .clone()
      .addScaledVector(directionToCenter, 7.2)
      .setY(0);

    const performTravel = () => {
      this.playerPosition.copy(destination);
      this.playerPosition.y = 0;
      this.verticalVelocity = 0;
      this.grounded = true;
      this.resolveCollisions(this.playerPosition);
      this.camera.position.set(
        this.playerPosition.x,
        PLAYER_EYE_HEIGHT,
        this.playerPosition.z,
      );
      this.facePosition(zone.interactionPosition, true);
      this.autoWalking = false;
      this.autoPath = [];
      this.updateAutoButton();
      this.saveState(true);
    };

    if (typeof this.dom.canvas.animate === "function" && !this.reducedMotion) {
      const animation = this.dom.canvas.animate(
        [{ opacity: 1 }, { opacity: 0.08 }, { opacity: 1 }],
        { duration: 360, easing: "ease-in-out" },
      );
      window.setTimeout(performTravel, 170);
      animation.catch?.(() => {});
    } else {
      performTravel();
    }
    showElement(this.dom.mapPanel, false);
    this.modal = "";
    this.paused = false;
    this.toast(
      this.label("arrived", FALLBACK_UI.arrived, { zone: zone.title }),
    );
    if (!this.isTouch) {
      window.setTimeout(() => this.requestPointerLock(), 370);
    }
  }

  toggleAutoWalk() {
    if (!this.started || this.paused || this.modal) {
      return;
    }
    if (this.autoWalking) {
      this.autoWalking = false;
      this.autoPath = [];
      this.updateAutoButton();
      this.toast(this.label("auto_walk_off", FALLBACK_UI.auto_walk_off));
      return;
    }
    const target =
      this.currentTourZone() || this.zones.find((zone) => !this.visited.has(zone.id));
    if (!target) {
      this.toast(this.label("no_destination", FALLBACK_UI.no_destination));
      return;
    }
    this.autoPath = this.buildAutoPath(target);
    this.autoWalking = this.autoPath.length > 0;
    this.updateAutoButton();
    if (this.autoWalking) {
      this.toast(this.label("auto_walk_on", FALLBACK_UI.auto_walk_on));
    }
  }

  buildAutoPath(zone) {
    const path = [];
    const current = this.playerPosition.clone().setY(0);
    const currentRadius = current.length();
    const navigationRadius = 18.5;
    let currentAngle = Math.atan2(current.x, current.z);
    const targetAngle = zone.angle;

    if (currentRadius > navigationRadius + 1.5 || currentRadius < navigationRadius - 5) {
      const radialAngle = currentRadius > 0.1 ? currentAngle : targetAngle;
      path.push(
        new THREE.Vector3(
          Math.sin(radialAngle) * navigationRadius,
          0,
          Math.cos(radialAngle) * navigationRadius,
        ),
      );
      currentAngle = radialAngle;
    }

    const angleDifference = shortestAngleDifference(currentAngle, targetAngle);
    const segments = Math.max(1, Math.ceil(Math.abs(angleDifference) / (Math.PI / 7)));
    for (let index = 1; index <= segments; index += 1) {
      const angle = currentAngle + angleDifference * (index / segments);
      path.push(
        new THREE.Vector3(
          Math.sin(angle) * navigationRadius,
          0,
          Math.cos(angle) * navigationRadius,
        ),
      );
    }

    const inward = zone.position.clone().normalize().multiplyScalar(-1);
    path.push(zone.position.clone().addScaledVector(inward, 7.2).setY(0));
    path.push(
      new THREE.Vector3(
        zone.interactionPosition.x,
        0,
        zone.interactionPosition.z - Math.cos(zone.angle) * 1.8,
      ).add(new THREE.Vector3(-Math.sin(zone.angle) * 1.8, 0, 0)),
    );
    return path;
  }

  updateAutoWalk(delta) {
    this.isSprinting = false;
    if (!this.autoPath.length) {
      this.autoWalking = false;
      this.updateAutoButton();
      return;
    }
    const target = this.autoPath[0];
    const direction = target.clone().sub(this.playerPosition);
    direction.y = 0;
    const distance = direction.length();
    if (distance < 0.34) {
      this.autoPath.shift();
      if (!this.autoPath.length) {
        this.autoWalking = false;
        this.updateAutoButton();
      }
      return;
    }
    direction.normalize();
    const speed = 3.35;
    this.velocity.lerp(direction.clone().multiplyScalar(speed), 1 - Math.exp(-9 * delta));
    this.movePlayer(this.velocity.clone().multiplyScalar(delta));
    if (!this.reducedMotion) {
      const desiredYaw = Math.atan2(-direction.x, -direction.z);
      this.yaw +=
        shortestAngleDifference(this.yaw, desiredYaw) * Math.min(1, delta * 1.7);
    }
    this.updateHeadBob(true, false, delta);
    this.sound.step(false);
  }

  updateAutoButton() {
    if (!this.dom.touchAuto) {
      return;
    }
    this.dom.touchAuto.classList.toggle("is-active", this.autoWalking);
    this.dom.touchAuto.setAttribute("aria-pressed", this.autoWalking ? "true" : "false");
  }

  facePosition(position, immediate) {
    const deltaX = position.x - this.playerPosition.x;
    const deltaZ = position.z - this.playerPosition.z;
    const targetYaw = Math.atan2(-deltaX, -deltaZ);
    if (immediate || this.reducedMotion) {
      this.yaw = targetYaw;
    } else {
      this.yaw += shortestAngleDifference(this.yaw, targetYaw) * 0.35;
    }
    this.pitch = 0;
  }

  resetPlayer() {
    this.playerPosition.copy(this.spawnPosition);
    this.playerPosition.y = 0;
    this.resolveCollisions(this.playerPosition);
    this.camera?.position.set(
      this.playerPosition.x,
      PLAYER_EYE_HEIGHT,
      this.playerPosition.z,
    );
    this.velocity.set(0, 0, 0);
    this.verticalVelocity = 0;
    this.grounded = true;
    this.autoWalking = false;
    this.autoPath = [];
    this.pitch = 0;
    this.yaw = 0;
    const target = this.currentTourZone();
    if (target) {
      this.facePosition(target.interactionPosition, true);
    }
    this.updateAutoButton();
    this.saveState(true);
    this.toast(this.label("reset_done", FALLBACK_UI.reset_done));
  }

  openZoneDossier(zone) {
    if (!zone) {
      return;
    }
    this.collectEvidence(zone);
    this.openDossierShell(zone.title);
    if (zone.subtitle) {
      const subtitle = document.createElement("p");
      subtitle.className = "dossier__subtitle";
      subtitle.textContent = zone.subtitle;
      this.dom.dossierBody.append(subtitle);
    }

    const resolved = [];
    const seenIds = new Set();
    zone.sectionIds.forEach((sectionId) => {
      const normalized = normalizeId(sectionId);
      const match = this.contentIndex.get(normalized);
      if (match && !seenIds.has(normalized)) {
        seenIds.add(normalized);
        resolved.push({ id: normalized, ...match });
      }
    });

    if (!resolved.length && zone.raw.content) {
      resolved.push({
        id: zone.id + "-content",
        value: zone.raw.content,
        sectionKey: "details",
      });
    }

    if (!resolved.length) {
      const description =
        zone.subtitle ||
        localizedScalar(zone.raw.description || zone.raw.summary, this.language);
      if (description) {
        this.renderContentBlock(
          this.dom.dossierBody,
          description,
          this.label("details", FALLBACK_UI.details),
        );
      }
    } else {
      resolved.forEach((entry) => {
        const sectionLabel = this.sectionLabel(entry.sectionKey);
        this.renderContentBlock(this.dom.dossierBody, entry.value, sectionLabel);
      });
    }

    const hint = document.createElement("p");
    hint.className = "dossier__access-note";
    hint.textContent = this.label("full_resume_hint", FALLBACK_UI.full_resume_hint);
    this.dom.dossierBody.append(hint);
    this.appendOptionalChallenge(zone);
  }

  openFullResume() {
    if (
      window.portfolioUI &&
      typeof window.portfolioUI.openResume === "function"
    ) {
      window.portfolioUI.openResume();
      return;
    }
    this.openDossierShell(this.getResumeTitle());
    SECTION_ORDER.forEach((sectionKey) => {
      const value = this.resume[sectionKey];
      if (value !== undefined && value !== null) {
        this.renderContentBlock(
          this.dom.dossierBody,
          value,
          this.sectionLabel(sectionKey),
        );
      }
    });

    Object.entries(this.resume).forEach(([key, value]) => {
      if (
        SECTION_ORDER.includes(key) ||
        ["ui", "meta", "world_zones", "resume"].includes(key)
      ) {
        return;
      }
      this.renderContentBlock(this.dom.dossierBody, value, this.sectionLabel(key));
    });
  }

  getResumeTitle() {
    const profile = this.resume.profile;
    if (isObject(profile)) {
      const name = localizedScalar(
        profile.name || profile.full_name || profile.title,
        this.language,
      );
      if (name) {
        return name;
      }
    }
    return this.label("resume_title", FALLBACK_UI.resume_title);
  }

  sectionLabel(sectionKey) {
    const normalized = normalizeId(sectionKey).replace(/-/g, "_");
    const nestedLabel = localizedScalar(
      getPath(this.ui, "sections." + normalized),
      this.language,
    );
    if (nestedLabel) {
      return nestedLabel;
    }
    if (normalized === "stats") {
      return this.label("highlights", FALLBACK_UI.section_stats);
    }
    const uiKey = SECTION_LABEL_KEYS[normalized] || "section_" + normalized;
    return this.label(uiKey, FALLBACK_UI[uiKey] || humanizeKey(sectionKey));
  }

  openDossierShell(title) {
    if (!this.dom.dossier || !this.dom.dossierBody || !this.dom.dossierTitle) {
      return;
    }
    this.previousFocus = document.activeElement;
    this.dom.dossierTitle.textContent = String(title || this.label("resume_title", "Resume"));
    this.dom.dossierBody.replaceChildren();
    if (this.started) {
      this.paused = true;
      this.modal = "dossier";
      this.velocity.set(0, 0, 0);
      this.releasePointerLock();
    } else {
      this.modal = "dossier";
    }
    showElement(this.dom.dossier, true);
    showElement(this.dom.interactionPrompt, false);
    this.dom.crosshair?.classList.remove("is-active");
    this.focusPanel(this.dom.dossier);
  }

  closeDossier() {
    if (this.modal !== "dossier") {
      return;
    }
    showElement(this.dom.dossier, false);
    this.modal = "";
    if (this.started) {
      this.paused = false;
      if (!this.isTouch) {
        this.requestPointerLock();
      }
    }
    this.restoreFocus();
  }

  focusPanel(panel) {
    if (!panel) {
      return;
    }
    window.requestAnimationFrame(() => {
      const focusable = panel.querySelector(
        "button:not([disabled]), a[href], [tabindex]:not([tabindex=\"-1\"])",
      );
      if (focusable) {
        focusable.focus({ preventScroll: true });
      } else {
        panel.setAttribute("tabindex", "-1");
        panel.focus({ preventScroll: true });
      }
    });
  }

  restoreFocus() {
    if (this.previousFocus && typeof this.previousFocus.focus === "function") {
      this.previousFocus.focus({ preventScroll: true });
    }
    this.previousFocus = null;
  }

  renderContentBlock(parent, value, label) {
    if (!parent || value === undefined || value === null || value === "") {
      return;
    }
    const section = document.createElement("section");
    section.className = "dossier-section";
    if (label) {
      const heading = document.createElement("h3");
      heading.className = "dossier-section__title";
      heading.textContent = String(label);
      section.append(heading);
    }
    this.renderValue(section, value, 0, "");
    if (section.childNodes.length > (label ? 1 : 0)) {
      parent.append(section);
    }
  }

  renderValue(parent, value, depth, fieldKey) {
    if (depth > 5 || value === null || value === undefined || value === "") {
      return;
    }
    if (typeof value === "string" || typeof value === "number") {
      this.appendPrimitive(parent, String(value), fieldKey);
      return;
    }
    if (typeof value === "boolean") {
      if (value) {
        this.appendPrimitive(parent, this.label("yes", "Yes"), fieldKey);
      }
      return;
    }
    if (Array.isArray(value)) {
      if (!value.length) {
        return;
      }
      const allPrimitive = value.every(
        (item) =>
          typeof item === "string" ||
          typeof item === "number" ||
          typeof item === "boolean",
      );
      if (allPrimitive) {
        const list = document.createElement("ul");
        list.className = "dossier-list";
        value.forEach((item) => {
          const listItem = document.createElement("li");
          listItem.textContent =
            typeof item === "boolean"
              ? this.label(item ? "yes" : "no", item ? "Yes" : "No")
              : String(item);
          list.append(listItem);
        });
        parent.append(list);
      } else {
        value.forEach((item) => {
          if (isObject(item)) {
            this.renderObjectCard(parent, item, depth + 1);
          } else {
            this.renderValue(parent, item, depth + 1, fieldKey);
          }
        });
      }
      return;
    }
    if (!isObject(value)) {
      return;
    }

    const scalar = localizedScalar(value, this.language);
    const keys = Object.keys(value);
    const translationOnly = keys.every((key) =>
      ["fa", "en", "text", "label", this.language].includes(key),
    );
    if (scalar && translationOnly) {
      this.appendPrimitive(parent, scalar, fieldKey);
      return;
    }
    this.renderObjectCard(parent, value, depth + 1);
  }

  renderObjectCard(parent, object, depth) {
    const card = document.createElement("article");
    card.className = "dossier-card";
    const titleKeys = ["title", "name", "role", "degree", "project", "heading"];
    const metaKeys = [
      "company",
      "organization",
      "institution",
      "university",
      "period",
      "date",
      "dates",
      "location",
      "status",
    ];
    const richKeys = [
      "summary",
      "description",
      "about",
      "details",
      "highlights",
      "bullets",
      "responsibilities",
      "achievements",
      "technologies",
      "skills",
      "tags",
    ];
    const hiddenKeys = new Set([
      "id",
      "slug",
      "world_zone",
      "world_zone_id",
      "zone",
      "zone_id",
      "position",
      "coordinates",
      "color",
      "section_ids",
      "challenge",
      "challenge_type",
      "hero_summary",
      "email_href",
      "email_link",
      "phone_href",
      "phone_link",
    ]);

    let titleKey = "";
    let title = "";
    for (const key of titleKeys) {
      title = localizedScalar(object[key], this.language);
      if (title) {
        titleKey = key;
        break;
      }
    }
    if (title) {
      const heading = document.createElement(depth <= 2 ? "h4" : "h5");
      heading.className = "dossier-card__title";
      heading.textContent = title;
      card.append(heading);
    }

    const metaValues = [];
    metaKeys.forEach((key) => {
      const value = localizedScalar(object[key], this.language);
      if (value && value !== title) {
        metaValues.push(value);
      }
    });
    if (metaValues.length) {
      const meta = document.createElement("p");
      meta.className = "dossier-card__meta";
      meta.textContent = metaValues.join(" · ");
      card.append(meta);
    }

    richKeys.forEach((key) => {
      if (object[key] !== undefined) {
        this.renderValue(card, object[key], depth + 1, key);
      }
    });

    Object.entries(object).forEach(([key, value]) => {
      if (
        hiddenKeys.has(key) ||
        key === titleKey ||
        metaKeys.includes(key) ||
        richKeys.includes(key)
      ) {
        return;
      }
      if (value === null || value === undefined || value === "") {
        return;
      }
      if (key === "url" || key === "link" || key.endsWith("_url")) {
        const href = safeHref(localizedScalar(value, this.language));
        if (href) {
          const link = document.createElement("a");
          link.className = "dossier-card__link";
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = this.label("open_link", humanizeKey(key));
          card.append(link);
        }
        return;
      }

      const wrapper = document.createElement("div");
      wrapper.className = "dossier-field dossier-field--" + normalizeId(key);
      const fieldLabel = document.createElement("strong");
      fieldLabel.className = "dossier-field__label";
      fieldLabel.textContent = this.label("field_" + key, humanizeKey(key));
      wrapper.append(fieldLabel);
      this.renderValue(wrapper, value, depth + 1, key);
      if (wrapper.childNodes.length > 1) {
        card.append(wrapper);
      }
    });

    const projectId = typeof object.id === "string" ? object.id : "";
    const isResumeProject = projectId && Array.isArray(this.resume.projects) &&
      this.resume.projects.some((project) => project?.id === projectId);
    if (isResumeProject) {
      const cinema = document.createElement("button");
      cinema.type = "button";
      cinema.className = "dossier-card__cinema";
      cinema.dataset.action = "open-project-cinema";
      cinema.dataset.projectId = projectId;
      cinema.textContent = this.language.startsWith("fa")
        ? "▶ فیلم کوتاه ۶۰ ثانیه‌ای پروژه"
        : "▶ 60-second project film";
      card.append(cinema);
    }

    if (card.childNodes.length) {
      parent.append(card);
    }
  }

  appendPrimitive(parent, text, fieldKey) {
    const value = String(text || "").trim();
    if (!value) {
      return;
    }
    const href = safeHref(value);
    if (href && /^https?:/i.test(value)) {
      const link = document.createElement("a");
      link.className = "dossier-link";
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = value;
      parent.append(link);
      return;
    }
    const paragraph = document.createElement("p");
    paragraph.className = fieldKey
      ? "dossier-copy dossier-copy--" + normalizeId(fieldKey)
      : "dossier-copy";
    paragraph.textContent = value;
    parent.append(paragraph);
  }

  appendOptionalChallenge(zone) {
    const challengeType = this.getChallengeType(zone);
    if (!challengeType || !this.dom.dossierBody) {
      return;
    }
    const section = document.createElement("section");
    section.className = "dossier-challenge";
    const heading = document.createElement("h3");
    heading.textContent = this.label(
      "optional_challenge",
      FALLBACK_UI.optional_challenge,
    );
    const launch = document.createElement("button");
    launch.type = "button";
    launch.className = "dossier-challenge__launch";
    const complete = this.challengeState[challengeType] === true;
    launch.textContent = this.label(
      complete ? "replay_challenge" : "start_challenge",
      complete ? FALLBACK_UI.replay_challenge : FALLBACK_UI.start_challenge,
    );
    const stage = document.createElement("div");
    stage.className = "dossier-challenge__stage";
    stage.setAttribute("aria-live", "polite");
    if (complete) {
      const status = document.createElement("p");
      status.className = "dossier-challenge__completed";
      status.textContent = this.label(
        "challenge_status_complete",
        FALLBACK_UI.challenge_status_complete,
      );
      stage.append(status);
    }
    launch.addEventListener("click", () => {
      if (challengeType === "research") {
        this.buildResearchChallenge(stage);
      } else if (challengeType === "mobility") {
        this.buildMobilityChallenge(stage);
      }
    });
    section.append(heading, launch, stage);
    this.dom.dossierBody.append(section);
  }

  getChallengeType(zone) {
    const value = normalizeId(
      zone.challenge + " " + zone.id + " " + zone.title,
    );
    if (
      value.includes("research") ||
      value.includes("satellite") ||
      value.includes("visual comparison") ||
      value.includes("change")
    ) {
      return "research";
    }
    if (
      value.includes("mobility") ||
      value.includes("road") ||
      value.includes("traffic") ||
      value.includes("adas") ||
      value.includes("robot")
    ) {
      return "mobility";
    }
    return "";
  }

  buildResearchChallenge(stage) {
    stage.replaceChildren();
    const title = document.createElement("h4");
    title.textContent = this.label(
      "research_challenge_title",
      FALLBACK_UI.research_challenge_title,
    );
    const instruction = document.createElement("p");
    instruction.textContent = this.label(
      "research_challenge_instruction",
      FALLBACK_UI.research_challenge_instruction,
    );
    const comparison = document.createElement("div");
    comparison.className = "change-challenge";
    comparison.style.display = "grid";
    comparison.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    comparison.style.gap = "1rem";

    const changedTiles = new Set([1, 5, 7]);
    const foundTiles = new Set();
    const basePatterns = [
      "linear-gradient(28deg,#758171 0 28%,#b5aaa0 29% 36%,#637765 37% 100%)",
      "linear-gradient(90deg,#677f69 0 43%,#9a9488 44% 54%,#566f60 55% 100%)",
      "linear-gradient(145deg,#596d5e 0 48%,#89958a 49% 62%,#465d50 63% 100%)",
      "linear-gradient(38deg,#6f765f 0 32%,#888477 33% 47%,#536c5a 48% 100%)",
      "linear-gradient(110deg,#657666 0 42%,#aaa192 43% 56%,#536455 57% 100%)",
      "linear-gradient(16deg,#4f6859 0 55%,#8e887b 56% 67%,#647263 68% 100%)",
      "linear-gradient(70deg,#61725f 0 36%,#969083 37% 48%,#4a6352 49% 100%)",
      "linear-gradient(130deg,#607867 0 45%,#817d72 46% 57%,#526a58 58% 100%)",
      "linear-gradient(48deg,#596e5c 0 39%,#a19b8f 40% 52%,#4f6253 53% 100%)",
    ];
    const changeOverlays = {
      1: "linear-gradient(0deg,transparent 0 35%,#d8ddd7 36% 48%,transparent 49% 100%),",
      5: "linear-gradient(90deg,transparent 0 55%,#c8c2b5 56% 77%,transparent 78% 100%),",
      7: "radial-gradient(circle at 32% 35%,#c9c4b8 0 18%,transparent 19%),",
    };
    const status = document.createElement("p");
    status.className = "change-challenge__status";
    status.setAttribute("aria-live", "polite");

    const createBoard = (after) => {
      const wrapper = document.createElement("section");
      const heading = document.createElement("h5");
      heading.textContent = this.label(
        after ? "research_after" : "research_before",
        after ? FALLBACK_UI.research_after : FALLBACK_UI.research_before,
      );
      const grid = document.createElement("div");
      grid.style.display = "grid";
      grid.style.gridTemplateColumns = "repeat(3, minmax(38px, 1fr))";
      grid.style.gap = "4px";
      grid.setAttribute("role", after ? "group" : "img");
      grid.setAttribute("aria-label", heading.textContent);
      basePatterns.forEach((pattern, index) => {
        const tile = document.createElement(after ? "button" : "span");
        if (after) {
          tile.type = "button";
          tile.setAttribute(
            "aria-label",
            this.label("research_tile", "After tile {number}", { number: index + 1 }),
          );
        }
        tile.style.display = "block";
        tile.style.aspectRatio = "1";
        tile.style.minHeight = "46px";
        tile.style.border = after ? "1px solid rgba(255,255,255,.32)" : "0";
        tile.style.borderRadius = "4px";
        tile.style.background = (after && changedTiles.has(index)
          ? changeOverlays[index] || ""
          : "") + pattern;
        if (after) {
          tile.style.cursor = "pointer";
          tile.addEventListener("click", () => {
            if (foundTiles.has(index)) {
              return;
            }
            if (changedTiles.has(index)) {
              foundTiles.add(index);
              tile.style.outline = "3px solid #55e3a4";
              tile.setAttribute("aria-pressed", "true");
              const remaining = changedTiles.size - foundTiles.size;
              status.textContent = this.label(
                "research_correct",
                FALLBACK_UI.research_correct,
                { remaining },
              );
              if (remaining === 0) {
                this.completeChallenge("research", status);
              }
            } else {
              tile.animate?.(
                [
                  { transform: "translateX(0)" },
                  { transform: "translateX(-3px)" },
                  { transform: "translateX(3px)" },
                  { transform: "translateX(0)" },
                ],
                { duration: 190 },
              );
              status.textContent = this.label(
                "research_wrong",
                FALLBACK_UI.research_wrong,
              );
            }
          });
        }
        grid.append(tile);
      });
      wrapper.append(heading, grid);
      return wrapper;
    };

    comparison.append(createBoard(false), createBoard(true));
    stage.append(title, instruction, comparison, status);
  }

  buildMobilityChallenge(stage) {
    stage.replaceChildren();
    const title = document.createElement("h4");
    title.textContent = this.label(
      "mobility_challenge_title",
      FALLBACK_UI.mobility_challenge_title,
    );
    const instruction = document.createElement("p");
    instruction.textContent = this.label(
      "mobility_challenge_instruction",
      FALLBACK_UI.mobility_challenge_instruction,
    );
    const choices = document.createElement("div");
    choices.className = "road-challenge";
    choices.style.display = "grid";
    choices.style.gridTemplateColumns = "repeat(4, minmax(58px, 1fr))";
    choices.style.gap = ".65rem";
    const status = document.createElement("p");
    status.setAttribute("aria-live", "polite");
    [30, 80, 60, 50].forEach((speed, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "road-challenge__choice";
      button.setAttribute("aria-label", this.label("speed_limit", "Speed limit {speed}", { speed }));
      button.style.position = "relative";
      button.style.minHeight = "88px";
      button.style.border = "1px solid rgba(255,255,255,.24)";
      button.style.borderRadius = "8px";
      button.style.background =
        "repeating-linear-gradient(105deg,rgba(170,210,230,.16) 0 2px,transparent 2px 9px),#162936";
      button.style.overflow = "hidden";

      const sign = document.createElement("span");
      sign.textContent = String(speed);
      sign.style.display = "grid";
      sign.style.placeItems = "center";
      sign.style.width = "54px";
      sign.style.height = "54px";
      sign.style.margin = "auto";
      sign.style.border = "7px solid #cf3f45";
      sign.style.borderRadius = "50%";
      sign.style.background = "#f2eee7";
      sign.style.color = "#17212a";
      sign.style.fontWeight = "800";
      sign.style.fontSize = "1.15rem";
      sign.style.filter = index === 2 ? "blur(.45px) contrast(.9)" : "blur(.2px)";
      sign.style.transform =
        index === 0 ? "rotate(-7deg)" : index === 1 ? "rotate(5deg)" : "rotate(1deg)";
      button.append(sign);

      const occlusion = document.createElement("span");
      occlusion.setAttribute("aria-hidden", "true");
      occlusion.style.position = "absolute";
      occlusion.style.inset = index === 2 ? "52% -8% auto 28%" : "70% -8% auto 62%";
      occlusion.style.height = "13px";
      occlusion.style.background = "rgba(32,52,59,.68)";
      occlusion.style.transform = "rotate(-12deg)";
      button.append(occlusion);

      button.addEventListener("click", () => {
        if (speed === 60) {
          button.style.outline = "3px solid #55e3a4";
          status.textContent = this.label(
            "mobility_correct",
            FALLBACK_UI.mobility_correct,
          );
          this.completeChallenge("mobility", status);
          choices.querySelectorAll("button").forEach((choice) => {
            choice.disabled = true;
          });
        } else {
          button.style.outline = "2px solid #ff718d";
          status.textContent = this.label(
            "mobility_wrong",
            FALLBACK_UI.mobility_wrong,
          );
          window.setTimeout(() => {
            button.style.outline = "";
          }, 700);
        }
      });
      choices.append(button);
    });
    stage.append(title, instruction, choices, status);
  }

  completeChallenge(type, statusElement) {
    const firstCompletion = this.challengeState[type] !== true;
    this.challengeState[type] = true;
    statusElement.textContent = this.label(
      "challenge_complete",
      FALLBACK_UI.challenge_complete,
    );
    statusElement.classList.add("is-complete");
    this.sound.chime();
    if (firstCompletion) {
      this.addScore(900, 320);
      this.popGameHud(
        (this.language.startsWith("fa") ? "چالش تخصصی کامل · +900" : "EXPERT CHALLENGE · +900"),
      );
      this.dispatchWorldEvent("portfolio:expert-challenge", {
        type,
        score: this.score,
      });
    }
    this.saveState(true);
    this.toast(this.label("challenge_complete", FALLBACK_UI.challenge_complete));
  }

  cycleQuality() {
    const levels = ["low", "medium", "high"];
    const nextIndex = (levels.indexOf(this.quality) + 1) % levels.length;
    this.qualityWasManuallyChosen = true;
    this.applyQuality(levels[nextIndex], true);
  }

  applyQuality(level, announce) {
    this.quality = ["low", "medium", "high"].includes(level) ? level : "medium";
    if (!this.renderer) {
      this.updateControlLabels();
      return;
    }
    const caps = { low: 0.95, medium: 1.25, high: 1.5 };
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, caps[this.quality]));
    this.renderer.shadowMap.enabled = this.quality === "high";
    if (this.sunLight) {
      this.sunLight.castShadow = this.quality === "high";
      const mapSize = this.quality === "high" ? 1536 : 512;
      this.sunLight.shadow.mapSize.set(mapSize, mapSize);
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
    }
    if (this.highDetailGroup) {
      this.highDetailGroup.visible = this.quality === "high";
    }
    if (this.mediumDetailGroup) {
      this.mediumDetailGroup.visible = this.quality !== "low";
    }
    this.zoneLandmarks.forEach((landmark) => {
      landmark.visible = this.quality !== "low";
    });
    if (this.scene && this.scene.fog) {
      this.scene.fog.far = this.quality === "low" ? 128 : this.quality === "medium" ? 152 : 178;
    }
    this.resize();
    this.updateControlLabels();
    this.saveState(true);
    if (announce) {
      this.toast(
        this.label("quality", FALLBACK_UI.quality, {
          value: this.qualityLabel(),
        }),
      );
    }
  }

  qualityLabel() {
    return this.label(
      "quality_" + this.quality,
      FALLBACK_UI["quality_" + this.quality],
    );
  }

  monitorQuality(delta, elapsed) {
    if (
      this.qualityWasManuallyChosen ||
      !this.started ||
      this.paused ||
      delta <= 0 ||
      elapsed - this.lastQualitySampleAt < 0.1
    ) {
      return;
    }
    this.lastQualitySampleAt = elapsed;
    this.qualityFrameTimes.push(delta);
    if (this.qualityFrameTimes.length < 50) {
      return;
    }
    const average =
      this.qualityFrameTimes.reduce((sum, value) => sum + value, 0) /
      this.qualityFrameTimes.length;
    this.qualityFrameTimes.length = 0;
    if (average > 1 / 24 && this.quality !== "low") {
      const next = this.quality === "high" ? "medium" : "low";
      this.applyQuality(next, true);
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    if (this.soundEnabled) {
      this.sound.unlock();
    }
    this.sound.setEnabled(this.soundEnabled);
    this.updateControlLabels();
    this.saveState(true);
    this.toast(
      this.label("sound", FALLBACK_UI.sound, {
        value: this.label(
          this.soundEnabled ? "sound_on" : "sound_off",
          this.soundEnabled ? FALLBACK_UI.sound_on : FALLBACK_UI.sound_off,
        ),
      }),
    );
  }

  updateControlLabels() {
    if (this.dom.qualityToggle) {
      const value =
        this.dom.qualityToggle.querySelector("[data-value]") ||
        this.dom.qualityToggle.querySelector("span");
      if (value) {
        value.textContent = this.qualityLabel();
      }
      this.dom.qualityToggle.dataset.quality = this.quality;
      this.dom.qualityToggle.setAttribute(
        "aria-label",
        this.label("quality", FALLBACK_UI.quality, { value: this.qualityLabel() }),
      );
    }
    if (this.dom.soundToggle) {
      const soundValue = this.label(
        this.soundEnabled ? "sound_on" : "sound_off",
        this.soundEnabled ? FALLBACK_UI.sound_on : FALLBACK_UI.sound_off,
      );
      const value =
        this.dom.soundToggle.querySelector("[data-value]") ||
        this.dom.soundToggle.querySelector("span");
      if (value) {
        value.textContent = soundValue;
      }
      this.dom.soundToggle.dataset.sound = this.soundEnabled ? "on" : "off";
      this.dom.soundToggle.setAttribute("aria-pressed", this.soundEnabled ? "true" : "false");
      this.dom.soundToggle.setAttribute(
        "aria-label",
        this.label("sound", FALLBACK_UI.sound, { value: soundValue }),
      );
    }
  }

  maybeSaveState(elapsed) {
    if (elapsed - this.lastStateSaveAt > 2.5) {
      this.lastStateSaveAt = elapsed;
      this.saveState(false);
    }
  }

  saveState(force) {
    if (!force && !this.started) {
      return;
    }
    safeStorageWrite({
      version: STATE_VERSION,
      visited: Array.from(this.visited),
      discovered: Array.from(this.discovered),
      checkpoints: Array.from(this.checkpoints),
      collectibles: Array.from(this.collected),
      rewards: Array.from(this.rewards),
      failures: { ...this.missionFailures },
      score: this.score,
      xp: this.xp,
      circuitBest: Number((this.circuit.bestTime || 0).toFixed(3)),
      position: {
        x: Number(this.playerPosition.x.toFixed(3)),
        z: Number(this.playerPosition.z.toFixed(3)),
      },
      yaw: Number(this.yaw.toFixed(5)),
      quality: this.quality,
      qualityManual: this.qualityWasManuallyChosen,
      sound: this.soundEnabled,
      challenges: this.challengeState,
    });
  }

  toast(message, duration) {
    if (!this.dom.toast) {
      return;
    }
    window.clearTimeout(this.toastTimer);
    this.dom.toast.textContent = String(message || "");
    showElement(this.dom.toast, true);
    this.toastTimer = window.setTimeout(() => {
      showElement(this.dom.toast, false);
    }, Number(duration) || 3200);
  }

  handleWebGLFailure(error) {
    this.webglAvailable = false;
    console.error("Portfolio 3D could not start.", error);
    this.dispatchWorldEvent("portfolio:webgl-failure", {
      reason: "initialization",
      message: error instanceof Error ? error.message : String(error),
    });
    this.dispatchWorldEvent("portfolio:webgl-error", {
      reason: "initialization",
      message: error instanceof Error ? error.message : String(error),
    });
    document.body.classList.add("no-webgl");
    showElement(this.dom.webglFallback, true);
    if (this.dom.canvas) {
      this.dom.canvas.hidden = true;
    }
    const message = this.label("webgl_error", FALLBACK_UI.webgl_error);
    this.toast(message, 10000);
    if (this.dom.boot && !this.dom.boot.querySelector("[data-webgl-fallback]")) {
      const fallback = document.createElement("p");
      fallback.dataset.webglFallback = "true";
      fallback.className = "webgl-fallback";
      fallback.textContent = message;
      this.dom.boot.append(fallback);
    }
  }

  dispatchWorldEvent(name, detail) {
    const event = new CustomEvent(name, { detail });
    window.dispatchEvent(event);
  }

  getDebugState() {
    return {
      started: this.started,
      paused: this.paused,
      modal: this.modal,
      position: {
        x: this.playerPosition.x,
        y: this.playerPosition.y,
        z: this.playerPosition.z,
      },
      velocity: {
        x: this.velocity.x,
        y: this.verticalVelocity,
        z: this.velocity.z,
      },
      grounded: this.grounded,
      sprinting: Boolean(this.isSprinting),
      boost: this.stamina,
      stamina: this.stamina,
      combo: this.combo,
      score: this.score,
      xp: this.xp,
      level: this.getLevel(),
      discovered: Array.from(this.discovered),
      completed: Array.from(this.visited),
      completedZones: Array.from(this.visited),
      checkpoints: Array.from(this.checkpoints),
      checkpointCount: this.checkpoints.size,
      collectibles: Array.from(this.collected),
      collectedCount: this.collected.size,
      failures: { ...this.missionFailures },
      circuit: { ...this.circuit },
      rewards: Array.from(this.rewards),
      quality: this.quality,
      renderer: this.renderer
        ? {
            calls: this.renderer.info.render.calls,
            triangles: this.renderer.info.render.triangles,
          }
        : { calls: 0, triangles: 0 },
    };
  }
}

installSmartCityLayer();

function bootPortfolioWorld() {
  const data = readJsonData();
  const dom = getDomContract();
  const world = new PortfolioWorld(data, dom);
  window.portfolioWorld = world;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPortfolioWorld, { once: true });
} else {
  bootPortfolioWorld();
}
