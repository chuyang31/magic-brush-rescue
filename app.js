const STORAGE_KEY = "miaobi-save-v2";
const DAILY_TARGET = 9;

const levels = [
  {
    id: "rain",
    image: "assets/levels/rain-umbrella.png",
    title: "她被雨困住了",
    prompt: "补出能挡住雨的那一笔。",
    success: "伞撑起来，雨声立刻变小。",
    chapter: "暖心救场",
    difficulty: "轻松",
    inkColor: "#ff5f7e",
    type: "umbrella",
    target: { x: 0.35, y: 0.39, w: 0.43, h: 0.17 },
    minPoints: 12,
    minRatio: 0.32,
    ink: { three: 0.52, two: 0.75, limit: 0.92 },
  },
  {
    id: "cat",
    image: "assets/levels/cat-bridge.png",
    title: "小猫过不了河",
    prompt: "让两边连起来。",
    success: "桥搭好了，小猫终于敢往前走。",
    chapter: "暖心救场",
    difficulty: "轻松",
    inkColor: "#8a5a2b",
    type: "bridge",
    target: { x: 0.16, y: 0.55, w: 0.62, h: 0.16 },
    zones: [
      { x: 0.18, y: 0.58, w: 0.16, h: 0.11 },
      { x: 0.62, y: 0.56, w: 0.16, h: 0.12 },
    ],
    minPoints: 14,
    minRatio: 0.28,
    ink: { three: 0.55, two: 0.78, limit: 1.0 },
  },
  {
    id: "dress",
    image: "assets/levels/dress-flower.png",
    title: "礼服破了一个洞",
    prompt: "把尴尬变成装饰。",
    success: "破洞被花朵遮住，整条裙子更漂亮了。",
    chapter: "变美时刻",
    difficulty: "轻松",
    inkColor: "#ff7da5",
    type: "flower",
    target: { x: 0.39, y: 0.68, w: 0.22, h: 0.16 },
    minPoints: 10,
    minRatio: 0.5,
    ink: { three: 0.36, two: 0.58, limit: 0.78 },
  },
  {
    id: "door",
    image: "assets/levels/door-lock.png",
    title: "门上少了锁",
    prompt: "让家门安心一点。",
    success: "锁扣合上，奶奶终于放心了。",
    chapter: "生活修复",
    difficulty: "普通",
    inkColor: "#4f8cff",
    type: "lock",
    target: { x: 0.6, y: 0.49, w: 0.1, h: 0.12 },
    minPoints: 8,
    minRatio: 0.55,
    ink: { three: 0.3, two: 0.5, limit: 0.68 },
  },
  {
    id: "kite",
    image: "assets/levels/kite-string.png",
    title: "风筝线断了",
    prompt: "把断开的线接回去。",
    success: "线接上了，风筝又稳稳飞起来。",
    chapter: "连接谜题",
    difficulty: "普通",
    inkColor: "#ffffff",
    type: "string",
    target: { x: 0.28, y: 0.24, w: 0.42, h: 0.5 },
    zones: [
      { x: 0.27, y: 0.69, w: 0.17, h: 0.1 },
      { x: 0.58, y: 0.2, w: 0.14, h: 0.14 },
    ],
    minPoints: 16,
    minRatio: 0.14,
    ink: { three: 0.7, two: 0.98, limit: 1.22 },
  },
  {
    id: "cake",
    image: "assets/levels/cake-candle.png",
    title: "蛋糕少了生日蜡烛",
    prompt: "让愿望有地方点亮。",
    success: "蜡烛亮起来，生日就完整了。",
    chapter: "生活修复",
    difficulty: "轻松",
    inkColor: "#ffbd3d",
    type: "candle",
    target: { x: 0.43, y: 0.57, w: 0.18, h: 0.14 },
    minPoints: 8,
    minRatio: 0.35,
    ink: { three: 0.28, two: 0.46, limit: 0.64 },
  },
  {
    id: "lantern",
    image: "assets/levels/lantern-light.png",
    title: "灯笼黑着一块",
    prompt: "把夜路点亮。",
    success: "暖光亮起，回家的路清楚了。",
    chapter: "一眼反转",
    difficulty: "普通",
    inkColor: "#ffbd3d",
    type: "light",
    target: { x: 0.39, y: 0.2, w: 0.26, h: 0.19 },
    minPoints: 10,
    minRatio: 0.45,
    ink: { three: 0.34, two: 0.55, limit: 0.75 },
  },
  {
    id: "shoelace",
    image: "assets/levels/shoelace-bow.png",
    title: "鞋带散开了",
    prompt: "系成一个漂亮的结。",
    success: "蝴蝶结一打好，赶路也不怕摔了。",
    chapter: "生活修复",
    difficulty: "普通",
    inkColor: "#ffffff",
    type: "bow",
    target: { x: 0.2, y: 0.79, w: 0.27, h: 0.12 },
    minPoints: 10,
    minRatio: 0.34,
    ink: { three: 0.45, two: 0.67, limit: 0.86 },
  },
  {
    id: "boat",
    image: "assets/levels/boat-oar.png",
    title: "小船没有桨",
    prompt: "给她一支能划水的工具。",
    success: "船桨搭上，她终于能离开荷塘。",
    chapter: "道具补全",
    difficulty: "普通",
    inkColor: "#8a5a2b",
    type: "oar",
    target: { x: 0.25, y: 0.58, w: 0.56, h: 0.22 },
    minPoints: 13,
    minRatio: 0.28,
    ink: { three: 0.6, two: 0.86, limit: 1.08 },
  },
  {
    id: "clothesline",
    image: "assets/levels/clothesline.png",
    title: "衣服没地方晾",
    prompt: "把两根竹竿连起来。",
    success: "绳子拉好，湿衣服终于不用躺地上。",
    chapter: "连接谜题",
    difficulty: "进阶",
    inkColor: "#f6d08a",
    type: "clothesline",
    target: { x: 0.23, y: 0.28, w: 0.55, h: 0.14 },
    zones: [
      { x: 0.2, y: 0.29, w: 0.12, h: 0.14 },
      { x: 0.71, y: 0.29, w: 0.12, h: 0.14 },
    ],
    minPoints: 14,
    minRatio: 0.24,
    ink: { three: 0.56, two: 0.78, limit: 0.98 },
  },
  {
    id: "watering",
    image: "assets/levels/watering-spout.png",
    title: "水壶少了壶嘴",
    prompt: "让水能流到花盆里。",
    success: "壶嘴接上，蔫掉的小花喝到水了。",
    chapter: "道具补全",
    difficulty: "进阶",
    inkColor: "#4f8cff",
    type: "spout",
    target: { x: 0.3, y: 0.62, w: 0.24, h: 0.14 },
    minPoints: 11,
    minRatio: 0.32,
    ink: { three: 0.46, two: 0.68, limit: 0.86 },
  },
  {
    id: "glasses",
    image: "assets/levels/glasses-lens.png",
    title: "眼镜少了一片",
    prompt: "把模糊的一边补清楚。",
    success: "镜片补上，菜谱终于看清了。",
    chapter: "一眼反转",
    difficulty: "进阶",
    inkColor: "#d6ecff",
    type: "lens",
    target: { x: 0.54, y: 0.31, w: 0.2, h: 0.15 },
    minPoints: 10,
    minRatio: 0.5,
    ink: { three: 0.34, two: 0.56, limit: 0.74 },
  },
  {
    id: "swing",
    image: "assets/levels/swing-seat.png",
    title: "秋千少了座板",
    prompt: "让等待变成开心。",
    success: "座板装好，小朋友马上能荡起来。",
    chapter: "道具补全",
    difficulty: "普通",
    inkColor: "#8a5a2b",
    type: "seat",
    target: { x: 0.41, y: 0.64, w: 0.28, h: 0.1 },
    zones: [
      { x: 0.38, y: 0.6, w: 0.12, h: 0.16 },
      { x: 0.61, y: 0.6, w: 0.12, h: 0.16 },
    ],
    minPoints: 10,
    minRatio: 0.35,
    ink: { three: 0.4, two: 0.62, limit: 0.82 },
  },
  {
    id: "dog",
    image: "assets/levels/dog-scarf.png",
    title: "小狗冻得发抖",
    prompt: "给它围上一圈暖意。",
    success: "围巾绕上，小狗的耳朵都放松了。",
    chapter: "暖心救场",
    difficulty: "进阶",
    inkColor: "#ff5f7e",
    type: "scarf",
    target: { x: 0.18, y: 0.6, w: 0.3, h: 0.14 },
    minPoints: 12,
    minRatio: 0.42,
    ink: { three: 0.46, two: 0.7, limit: 0.92 },
  },
];

const stage = document.querySelector(".stage");
const shell = document.querySelector(".game-shell");
const levelImage = document.querySelector("#levelImage");
const drawCanvas = document.querySelector("#drawCanvas");
const fxCanvas = document.querySelector("#fxCanvas");
const targetPing = document.querySelector("#targetPing");
const toast = document.querySelector("#toast");
const levelBadge = document.querySelector("#levelBadge");
const coinBadge = document.querySelector("#coinBadge");
const comboText = document.querySelector("#comboText");
const goalBadge = document.querySelector("#goalBadge");
const inkText = document.querySelector("#inkText");
const inkFill = document.querySelector("#inkFill");
const starPreview = document.querySelector("#starPreview");
const chapterTag = document.querySelector("#chapterTag");
const difficultyTag = document.querySelector("#difficultyTag");
const levelTitle = document.querySelector("#levelTitle");
const levelPrompt = document.querySelector("#levelPrompt");
const resultPanel = document.querySelector("#resultPanel");
const resultCopy = document.querySelector("#resultCopy");
const resultMeta = document.querySelector("#resultMeta");
const resultStars = document.querySelector("#resultStars");
const nextBtn = document.querySelector("#nextBtn");
const bookBtn = document.querySelector("#bookBtn");
const undoBtn = document.querySelector("#undoBtn");
const hintBtn = document.querySelector("#hintBtn");
const restartBtn = document.querySelector("#restartBtn");
const shareBtn = document.querySelector("#shareBtn");
const bookOverlay = document.querySelector("#bookOverlay");
const bookCloseBtn = document.querySelector("#bookCloseBtn");
const bookStats = document.querySelector("#bookStats");
const bookGrid = document.querySelector("#bookGrid");
const adOverlay = document.querySelector("#adOverlay");
const adCloseBtn = document.querySelector("#adCloseBtn");
const adTitle = document.querySelector("#adTitle");
const adCopy = document.querySelector("#adCopy");

const drawCtx = drawCanvas.getContext("2d");
const fxCtx = fxCanvas.getContext("2d");

let state = loadState();
let levelIndex = Math.min(state.lastLevel || 0, levels.length - 1);
let coins = state.coins || 0;
let combo = 0;
let failCount = 0;
let strokes = [];
let currentStroke = null;
let solved = false;
let hintUsed = false;
let overInkWarned = false;
let toastTimer = 0;
let confetti = [];
let rafId = 0;

const platform = {
  shareLevel(level) {
    if (window.tt && typeof window.tt.shareAppMessage === "function") {
      window.tt.shareAppMessage({
        title: `妙笔救场：${level.title}`,
        query: `level=${level.id}`,
      });
      return;
    }
    showToast("这一关很适合录成短视频");
  },
};

levels.forEach((level) => {
  const img = new Image();
  img.src = level.image;
});

function getLevel() {
  return levels[levelIndex];
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      coins: Number(parsed.coins) || 0,
      lastLevel: Number(parsed.lastLevel) || 0,
      bestStars: parsed.bestStars || {},
      daily: parsed.daily || { date: todayKey(), stars: 0 },
    };
  } catch {
    return { coins: 0, lastLevel: 0, bestStars: {}, daily: { date: todayKey(), stars: 0 } };
  }
}

function saveState() {
  state.coins = coins;
  state.lastLevel = levelIndex;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function normalizeDaily() {
  const today = todayKey();
  if (!state.daily || state.daily.date !== today) {
    state.daily = { date: today, stars: 0 };
  }
}

function resizeCanvases() {
  const rect = stage.getBoundingClientRect();
  const ratio = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));

  [drawCanvas, fxCanvas].forEach((canvas) => {
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  });

  redrawStrokes();
  drawFxFrame();
}

function loadLevel(nextIndex) {
  levelIndex = (nextIndex + levels.length) % levels.length;
  const level = getLevel();
  strokes = [];
  currentStroke = null;
  failCount = 0;
  solved = false;
  hintUsed = false;
  overInkWarned = false;
  confetti = [];

  levelImage.src = level.image;
  levelImage.alt = level.title;
  levelTitle.textContent = level.title;
  levelPrompt.textContent = level.prompt;
  chapterTag.textContent = level.chapter;
  difficultyTag.textContent = level.difficulty;
  levelBadge.textContent = `第 ${levelIndex + 1} / ${levels.length} 关`;
  resultCopy.textContent = level.success;
  nextBtn.querySelector("span").textContent = levelIndex === levels.length - 1 ? "再玩一轮" : "下一关";
  shell.classList.remove("is-solved");
  resultPanel.classList.remove("is-visible");
  targetPing.classList.remove("is-visible");
  updateHud();
  updateInkMeter();
  positionTargetPing(level);
  clearCanvas(drawCtx);
  clearCanvas(fxCtx);
  saveState();
}

function updateHud() {
  normalizeDaily();
  coinBadge.textContent = coins;
  comboText.textContent = `连胜 ${combo}`;
  goalBadge.textContent = `今日 ${Math.min(state.daily.stars, DAILY_TARGET)}/${DAILY_TARGET}`;
}

function positionTargetPing(level) {
  const target = level.target;
  targetPing.style.left = `${target.x * 100}%`;
  targetPing.style.top = `${target.y * 100}%`;
  targetPing.style.width = `${target.w * 100}%`;
  targetPing.style.height = `${target.h * 100}%`;
}

function canvasPoint(event) {
  const rect = stage.getBoundingClientRect();
  return {
    x: clamp((event.clientX - rect.left) / rect.width, 0, 1),
    y: clamp((event.clientY - rect.top) / rect.height, 0, 1),
    t: performance.now(),
  };
}

function pointerDown(event) {
  if (solved) return;
  event.preventDefault();
  drawCanvas.setPointerCapture(event.pointerId);
  targetPing.classList.remove("is-visible");
  currentStroke = [canvasPoint(event)];
}

function pointerMove(event) {
  if (!currentStroke || solved) return;
  event.preventDefault();
  const point = canvasPoint(event);
  const prev = currentStroke[currentStroke.length - 1];
  currentStroke.push(point);
  drawSegment(prev, point, getLevel().inkColor);
  updateInkMeter();

  if (!overInkWarned && currentInkUsed() > getLevel().ink.limit) {
    overInkWarned = true;
    showToast("墨水超标，通关还行，三星会难一点");
  }
}

function pointerUp(event) {
  if (!currentStroke || solved) return;
  event.preventDefault();
  const stroke = simplifyStroke(currentStroke);
  currentStroke = null;

  if (stroke.length < 2) return;

  strokes.push(stroke);
  const level = getLevel();
  const score = evaluateStroke(stroke, level);
  updateInkMeter();

  if (score.ok) {
    completeLevel();
    return;
  }

  failCount += 1;
  if (failCount >= 2) {
    targetPing.classList.add("is-visible");
  }
  const messages = ["差一点，关键处还没补上", "再贴近问题的位置", "这一笔还没改变局面"];
  showToast(messages[Math.min(failCount - 1, messages.length - 1)]);
}

function simplifyStroke(points) {
  const result = [];
  for (const point of points) {
    const last = result[result.length - 1];
    if (!last || distance(last, point) > 0.006) {
      result.push(point);
    }
  }
  return result;
}

function evaluateStroke(points, level) {
  const targetHits = points.filter((point) => inRect(point, level.target)).length;
  const ratio = targetHits / points.length;
  const bounds = getBounds(points);
  const zonesOk = !level.zones || level.zones.every((zone) => points.some((point) => inRect(point, zone)));
  const longEnough = pathLength(points) > 0.08;
  let shapeOk = false;

  if (level.type === "umbrella") {
    shapeOk = bounds.w > 0.18 && bounds.h > 0.04 && bounds.y < 0.56;
  } else if (level.type === "bridge") {
    shapeOk = zonesOk && bounds.w > 0.38 && bounds.h < 0.24;
  } else if (level.type === "flower") {
    shapeOk = bounds.w > 0.05 && bounds.h > 0.05;
  } else if (level.type === "lock") {
    shapeOk = bounds.w > 0.035 && bounds.h > 0.055;
  } else if (level.type === "string") {
    shapeOk = zonesOk && bounds.h > 0.28 && bounds.w > 0.2;
  } else if (level.type === "candle") {
    shapeOk = bounds.h > 0.07 && bounds.w < 0.2;
  } else if (level.type === "light") {
    shapeOk = bounds.w > 0.06 && bounds.h > 0.06;
  } else if (level.type === "bow") {
    shapeOk = bounds.w > 0.09 && bounds.h > 0.04;
  } else if (level.type === "oar") {
    shapeOk = bounds.w > 0.24 && bounds.h > 0.08;
  } else if (level.type === "clothesline") {
    shapeOk = zonesOk && bounds.w > 0.4 && bounds.h < 0.18;
  } else if (level.type === "spout") {
    shapeOk = bounds.w > 0.12 && bounds.h > 0.04;
  } else if (level.type === "lens") {
    shapeOk = bounds.w > 0.05 && bounds.h > 0.05 && Math.abs(bounds.w - bounds.h) < 0.16;
  } else if (level.type === "seat") {
    shapeOk = zonesOk && bounds.w > 0.16 && bounds.h < 0.14;
  } else if (level.type === "scarf") {
    shapeOk = bounds.w > 0.1 && bounds.h > 0.035;
  }

  return {
    ok: targetHits >= level.minPoints && ratio >= level.minRatio && longEnough && shapeOk,
    ratio,
  };
}

function completeLevel() {
  solved = true;
  combo += 1;
  const level = getLevel();
  const stars = calculateStars(level);
  const reward = 20 + stars * 15 + Math.min(combo, 5) * 5;
  const previousBest = state.bestStars[level.id] || 0;
  const dailyGain = Math.max(0, stars - previousBest);

  coins += reward;
  state.bestStars[level.id] = Math.max(previousBest, stars);
  normalizeDaily();
  state.daily.stars += dailyGain;
  updateHud();
  saveState();
  renderBook();

  targetPing.classList.remove("is-visible");
  resultCopy.textContent = level.success;
  resultMeta.textContent = `获得 ${reward} 金币 · 墨水 ${Math.round((totalInkUsed() / level.ink.limit) * 100)}%`;
  resultStars.textContent = starsText(stars);
  shell.classList.add("is-solved");
  resultPanel.classList.add("is-visible");
  spawnConfetti();
  showToast(stars === 3 ? "神来一笔，三星到手" : "救场成功");
  drawFxFrame();
}

function calculateStars(level) {
  const used = totalInkUsed();
  let stars = 3;
  if (used > level.ink.two) {
    stars = 1;
  } else if (used > level.ink.three) {
    stars = 2;
  }
  if (failCount > 0 || hintUsed || strokes.length > 1) {
    stars = Math.min(stars, 2);
  }
  return Math.max(1, stars);
}

function previewStars() {
  if (solved) {
    return countStars(resultStars.textContent);
  }
  return calculateStars(getLevel());
}

function starsText(stars) {
  return `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
}

function countStars(text) {
  return (text.match(/★/g) || []).length;
}

function nextLevel() {
  const completedNumber = levelIndex + 1;
  const goNext = () => loadLevel(levelIndex + 1);

  if (completedNumber % 4 === 0) {
    showAdBreak({
      title: "灵感补给中",
      copy: "看完可获得 60 金币。",
      reward: 60,
      done: goNext,
    });
    return;
  }
  goNext();
}

function showAdBreak({ title, copy, reward, done }) {
  adTitle.textContent = title;
  adCopy.textContent = copy;
  adOverlay.classList.add("is-visible");
  adCloseBtn.disabled = true;
  adCloseBtn.textContent = "3";

  let remaining = 3;
  const timer = window.setInterval(() => {
    remaining -= 1;
    if (remaining > 0) {
      adCloseBtn.textContent = `${remaining}`;
      return;
    }

    window.clearInterval(timer);
    adCloseBtn.disabled = false;
    adCloseBtn.textContent = "继续";
    coins += reward;
    updateHud();
    saveState();
  }, 700);

  adCloseBtn.onclick = () => {
    if (adCloseBtn.disabled) return;
    adOverlay.classList.remove("is-visible");
    done();
  };
}

function undoStroke() {
  if (solved) return;
  strokes.pop();
  redrawStrokes();
  updateInkMeter();
}

function restartLevel() {
  strokes = [];
  currentStroke = null;
  failCount = 0;
  solved = false;
  hintUsed = false;
  overInkWarned = false;
  confetti = [];
  shell.classList.remove("is-solved");
  targetPing.classList.remove("is-visible");
  resultPanel.classList.remove("is-visible");
  clearCanvas(drawCtx);
  clearCanvas(fxCtx);
  updateInkMeter();
}

function useHint() {
  if (solved) return;
  hintUsed = true;
  targetPing.classList.add("is-visible");
  updateInkMeter();
  showToast("提示已打开，三星会更难一点");
}

function redrawStrokes() {
  clearCanvas(drawCtx);
  const level = getLevel();
  strokes.forEach((stroke) => drawStroke(stroke, level.inkColor));
}

function drawSegment(a, b, color) {
  const rect = stage.getBoundingClientRect();
  drawCtx.save();
  drawCtx.lineCap = "round";
  drawCtx.lineJoin = "round";
  drawCtx.strokeStyle = color;
  drawCtx.lineWidth = 9;
  drawCtx.shadowColor = "rgba(255,255,255,0.72)";
  drawCtx.shadowBlur = 4;
  drawCtx.beginPath();
  drawCtx.moveTo(a.x * rect.width, a.y * rect.height);
  drawCtx.lineTo(b.x * rect.width, b.y * rect.height);
  drawCtx.stroke();
  drawCtx.restore();
}

function drawStroke(points, color) {
  for (let i = 1; i < points.length; i += 1) {
    drawSegment(points[i - 1], points[i], color);
  }
}

function drawFxFrame() {
  cancelAnimationFrame(rafId);
  const rect = stage.getBoundingClientRect();
  clearCanvas(fxCtx);

  if (solved) {
    drawSolution(fxCtx, rect.width, rect.height, getLevel().type);
  }

  if (confetti.length > 0) {
    updateConfetti(fxCtx, rect.width, rect.height);
    rafId = requestAnimationFrame(drawFxFrame);
  }
}

function drawSolution(ctx, w, h, type) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(255, 255, 255, 0.72)";
  ctx.shadowBlur = 8;

  const map = {
    umbrella: drawUmbrella,
    bridge: drawBridge,
    flower: drawFlowerPatch,
    lock: drawLock,
    string: drawKiteString,
    candle: drawCandle,
    light: drawLanternLight,
    bow: drawShoelaceBow,
    oar: drawOar,
    clothesline: drawClothesline,
    spout: drawSpout,
    lens: drawLens,
    seat: drawSwingSeat,
    scarf: drawDogScarf,
  };
  map[type]?.(ctx, w, h);

  ctx.restore();
}

function drawUmbrella(ctx, w, h) {
  const cx = 0.565 * w;
  const cy = 0.47 * h;
  ctx.fillStyle = "rgba(255, 95, 126, 0.95)";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 0.23 * w, 0.085 * h, 0, Math.PI, 0);
  ctx.lineTo(cx + 0.21 * w, cy);
  ctx.quadraticCurveTo(cx + 0.1 * w, cy + 0.045 * h, cx, cy);
  ctx.quadraticCurveTo(cx - 0.1 * w, cy + 0.045 * h, cx - 0.21 * w, cy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  for (const offset of [-0.14, 0, 0.14]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + offset * w, cy - 0.075 * h);
    ctx.stroke();
  }

  ctx.strokeStyle = "#7b4b45";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 0.005 * h);
  ctx.lineTo(cx, cy + 0.14 * h);
  ctx.quadraticCurveTo(cx + 0.04 * w, cy + 0.16 * h, cx + 0.065 * w, cy + 0.12 * h);
  ctx.stroke();
}

function drawBridge(ctx, w, h) {
  const left = { x: 0.18 * w, y: 0.655 * h };
  const right = { x: 0.76 * w, y: 0.635 * h };
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.quadraticCurveTo(0.46 * w, 0.56 * h, right.x, right.y);
  ctx.stroke();

  ctx.strokeStyle = "#f6d08a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(left.x, left.y - 2);
  ctx.quadraticCurveTo(0.46 * w, 0.565 * h, right.x, right.y - 2);
  ctx.stroke();
}

function drawFlowerPatch(ctx, w, h) {
  const cx = 0.495 * w;
  const cy = 0.765 * h;
  ctx.fillStyle = "rgba(255, 245, 250, 0.94)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 0.095 * w, 0.08 * h, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ff7da5";
  for (let i = 0; i < 7; i += 1) {
    const angle = (Math.PI * 2 * i) / 7;
    const px = cx + Math.cos(angle) * 0.042 * w;
    const py = cy + Math.sin(angle) * 0.032 * h;
    ctx.beginPath();
    ctx.ellipse(px, py, 0.03 * w, 0.019 * h, angle, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#ffd85c";
  ctx.beginPath();
  ctx.arc(cx, cy, 0.026 * w, 0, Math.PI * 2);
  ctx.fill();
}

function drawLock(ctx, w, h) {
  const x = 0.635 * w;
  const y = 0.535 * h;
  ctx.strokeStyle = "#d6ecff";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 0.026 * w, y, 0.035 * w, Math.PI, 0);
  ctx.stroke();

  ctx.fillStyle = "#4f8cff";
  roundRect(ctx, x, y, 0.055 * w, 0.052 * h, 8);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x + 0.028 * w, y + 0.025 * h, 0.008 * w, 0, Math.PI * 2);
  ctx.fill();
}

function drawKiteString(ctx, w, h) {
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0.335 * w, 0.725 * h);
  ctx.bezierCurveTo(0.42 * w, 0.56 * h, 0.48 * w, 0.38 * h, 0.63 * w, 0.285 * h);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 95, 126, 0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0.335 * w, 0.725 * h);
  ctx.bezierCurveTo(0.42 * w, 0.56 * h, 0.48 * w, 0.38 * h, 0.63 * w, 0.285 * h);
  ctx.stroke();
}

function drawCandle(ctx, w, h) {
  const x = 0.52 * w;
  const y = 0.615 * h;
  ctx.fillStyle = "#fff2bd";
  roundRect(ctx, x - 0.016 * w, y, 0.032 * w, 0.085 * h, 6);
  ctx.fill();
  ctx.strokeStyle = "#ff7da5";
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x - 0.012 * w, y + (0.02 + i * 0.02) * h);
    ctx.lineTo(x + 0.012 * w, y + (0.01 + i * 0.02) * h);
    ctx.stroke();
  }

  ctx.fillStyle = "#ffbd3d";
  ctx.beginPath();
  ctx.moveTo(x, y - 0.045 * h);
  ctx.bezierCurveTo(x + 0.032 * w, y - 0.01 * h, x + 0.012 * w, y + 0.015 * h, x, y + 0.02 * h);
  ctx.bezierCurveTo(x - 0.02 * w, y + 0.005 * h, x - 0.014 * w, y - 0.02 * h, x, y - 0.045 * h);
  ctx.fill();
}

function drawLanternLight(ctx, w, h) {
  const cx = 0.515 * w;
  const cy = 0.29 * h;
  const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 0.15 * w);
  glow.addColorStop(0, "rgba(255, 236, 145, 0.95)");
  glow.addColorStop(1, "rgba(255, 189, 61, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 0.16 * w, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff2bd";
  ctx.strokeStyle = "#ffbd3d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 0.062 * w, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawShoelaceBow(ctx, w, h) {
  const cx = 0.32 * w;
  const cy = 0.845 * h;
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  ctx.strokeStyle = "#ff7da5";
  ctx.lineWidth = 3;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + side * 0.04 * w, cy, 0.045 * w, 0.024 * h, side * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 0.014 * w, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawOar(ctx, w, h) {
  ctx.strokeStyle = "#7b4b2a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0.35 * w, 0.74 * h);
  ctx.lineTo(0.78 * w, 0.62 * h);
  ctx.stroke();

  ctx.fillStyle = "#b97942";
  ctx.strokeStyle = "#70431e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0.82 * w, 0.61 * h, 0.07 * w, 0.026 * h, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawClothesline(ctx, w, h) {
  ctx.strokeStyle = "#f6d08a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0.25 * w, 0.36 * h);
  ctx.quadraticCurveTo(0.5 * w, 0.39 * h, 0.78 * w, 0.35 * h);
  ctx.stroke();

  const clothes = [
    { x: 0.37, c: "#ff9fbd" },
    { x: 0.51, c: "#d6ecff" },
    { x: 0.65, c: "#ffe583" },
  ];
  clothes.forEach((item, index) => {
    ctx.fillStyle = item.c;
    roundRect(ctx, item.x * w, (0.37 + index * 0.008) * h, 0.085 * w, 0.06 * h, 6);
    ctx.fill();
  });
}

function drawSpout(ctx, w, h) {
  ctx.strokeStyle = "#e2b45c";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(0.42 * w, 0.68 * h);
  ctx.bezierCurveTo(0.32 * w, 0.64 * h, 0.27 * w, 0.69 * h, 0.24 * w, 0.73 * h);
  ctx.stroke();

  ctx.strokeStyle = "rgba(79, 140, 255, 0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0.24 * w, 0.73 * h);
  ctx.quadraticCurveTo(0.21 * w, 0.77 * h, 0.19 * w, 0.8 * h);
  ctx.stroke();
}

function drawLens(ctx, w, h) {
  const cx = 0.64 * w;
  const cy = 0.375 * h;
  ctx.fillStyle = "rgba(214, 236, 255, 0.28)";
  ctx.strokeStyle = "#d6ecff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 0.078 * w, 0.052 * h, 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.86)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 0.03 * w, cy - 0.02 * h);
  ctx.lineTo(cx + 0.018 * w, cy - 0.038 * h);
  ctx.stroke();
}

function drawSwingSeat(ctx, w, h) {
  ctx.fillStyle = "#8a5a2b";
  ctx.strokeStyle = "#f6d08a";
  ctx.lineWidth = 4;
  roundRect(ctx, 0.41 * w, 0.675 * h, 0.28 * w, 0.045 * h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#70431e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0.43 * w, 0.675 * h);
  ctx.lineTo(0.43 * w, 0.63 * h);
  ctx.moveTo(0.67 * w, 0.675 * h);
  ctx.lineTo(0.67 * w, 0.63 * h);
  ctx.stroke();
}

function drawDogScarf(ctx, w, h) {
  const cx = 0.32 * w;
  const cy = 0.68 * h;
  ctx.fillStyle = "#ff5f7e";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 0.12 * w, 0.04 * h, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  roundRect(ctx, cx + 0.07 * w, cy + 0.015 * h, 0.055 * w, 0.085 * h, 6);
  ctx.fill();
  ctx.stroke();
}

function currentInkUsed() {
  return totalInkUsed() + (currentStroke ? pathLength(currentStroke) : 0);
}

function totalInkUsed() {
  return strokes.reduce((sum, stroke) => sum + pathLength(stroke), 0);
}

function updateInkMeter() {
  const level = getLevel();
  const used = currentInkUsed();
  const percent = Math.round((used / level.ink.limit) * 100);
  inkText.textContent = `墨水 ${Math.min(percent, 999)}%`;
  inkFill.style.width = `${Math.min(percent, 100)}%`;
  starPreview.textContent = starsText(previewStars());
}

function renderBook() {
  const completed = levels.filter((level) => state.bestStars[level.id]).length;
  const totalStars = levels.reduce((sum, level) => sum + (state.bestStars[level.id] || 0), 0);
  bookStats.textContent = `已完成 ${completed} / ${levels.length} · 累计 ${totalStars} 星`;
  bookGrid.replaceChildren();

  levels.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `level-card${index === levelIndex ? " is-current" : ""}`;
    button.innerHTML = `
      <strong>${index + 1}. ${level.title}</strong>
      <span>${starsText(state.bestStars[level.id] || 0)}</span>
      <small>${level.chapter} · ${level.difficulty}</small>
    `;
    button.addEventListener("click", () => {
      closeBook();
      loadLevel(index);
    });
    bookGrid.appendChild(button);
  });
}

function openBook() {
  renderBook();
  bookOverlay.classList.add("is-visible");
}

function closeBook() {
  bookOverlay.classList.remove("is-visible");
}

function spawnConfetti() {
  const colors = ["#ff5f7e", "#ffbd3d", "#12a6a6", "#4f8cff", "#ffffff"];
  confetti = Array.from({ length: 52 }, () => ({
    x: 0.5 + (Math.random() - 0.5) * 0.38,
    y: 0.48 + (Math.random() - 0.5) * 0.22,
    vx: (Math.random() - 0.5) * 0.01,
    vy: -0.012 - Math.random() * 0.012,
    life: 1,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

function updateConfetti(ctx, w, h) {
  confetti = confetti
    .map((dot) => ({
      ...dot,
      x: dot.x + dot.vx,
      y: dot.y + dot.vy,
      vy: dot.vy + 0.0007,
      life: dot.life - 0.022,
    }))
    .filter((dot) => dot.life > 0);

  confetti.forEach((dot) => {
    ctx.globalAlpha = Math.max(0, dot.life);
    ctx.fillStyle = dot.color;
    ctx.beginPath();
    ctx.arc(dot.x * w, dot.y * h, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1300);
}

function clearCanvas(ctx) {
  const rect = stage.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
}

function getBounds(points) {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  return { x, y, w: maxX - x, h: maxY - y };
}

function pathLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += distance(points[i - 1], points[i]);
  }
  return total;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function inRect(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function roundRect(ctx, x, y, w, h, radius) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

drawCanvas.addEventListener("pointerdown", pointerDown);
drawCanvas.addEventListener("pointermove", pointerMove);
drawCanvas.addEventListener("pointerup", pointerUp);
drawCanvas.addEventListener("pointercancel", pointerUp);
nextBtn.addEventListener("click", nextLevel);
bookBtn.addEventListener("click", openBook);
bookCloseBtn.addEventListener("click", closeBook);
bookOverlay.addEventListener("click", (event) => {
  if (event.target === bookOverlay) closeBook();
});
undoBtn.addEventListener("click", undoStroke);
hintBtn.addEventListener("click", useHint);
restartBtn.addEventListener("click", restartLevel);
shareBtn.addEventListener("click", () => platform.shareLevel(getLevel()));
window.addEventListener("resize", resizeCanvases);
levelImage.addEventListener("load", resizeCanvases);

normalizeDaily();
renderBook();
loadLevel(levelIndex);
resizeCanvases();
