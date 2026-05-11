const STORAGE_KEY = "miaobi-save-v4";
const DAILY_TARGET = 12;

const baseInk = { three: 0.48, two: 0.72, limit: 0.96 };

const levels = [
  level("rain", "assets/levels/rain-umbrella.png", "她被雨困住了", "补出能挡住雨的那一笔。", "伞撑起来，雨声立刻变小。", "暖心救场", "轻松", "小满", "雨越下越急，小满第一次发现：画笔也能替人撑起一点安稳。", "她把雨声画成了伞面上的亮光。", "雨巷初遇", "#ff5f7e", "umbrella", { x: 0.35, y: 0.39, w: 0.43, h: 0.17 }, null, 12, 0.32, { three: 0.52, two: 0.75, limit: 0.92 }),
  level("cat", "assets/levels/cat-bridge.png", "小猫过不了河", "让两边连起来。", "桥搭好了，小猫终于敢往前走。", "暖心救场", "轻松", "阿婆", "河对岸的猫不敢跳，阿婆说它已经叫了半个下午。", "小满第一次听见阿婆笑得这么轻。", "一座小桥", "#8a5a2b", "bridge", { x: 0.16, y: 0.55, w: 0.62, h: 0.16 }, [{ x: 0.18, y: 0.58, w: 0.16, h: 0.11 }, { x: 0.62, y: 0.56, w: 0.16, h: 0.12 }], 14, 0.28, { three: 0.55, two: 0.78, limit: 1 }),
  level("dress", "assets/levels/dress-flower.png", "礼服破了一个洞", "把尴尬变成装饰。", "破洞被花朵遮住，整条裙子更漂亮了。", "变美时刻", "轻松", "云娘", "登台前的礼服破了，云娘不想让观众看见她慌张。", "她说这朵花比原来的刺绣还像她。", "裙上花", "#ff7da5", "flower", { x: 0.39, y: 0.68, w: 0.22, h: 0.16 }, null, 10, 0.5, { three: 0.36, two: 0.58, limit: 0.78 }),
  level("door", "assets/levels/door-lock.png", "门上少了锁", "让家门安心一点。", "锁扣合上，奶奶终于放心了。", "生活修复", "普通", "阿婆", "黄昏以后，阿婆总要反复确认门有没有关好。", "这一次，她终于能安心煮一碗热汤。", "晚灯门锁", "#4f8cff", "lock", { x: 0.6, y: 0.49, w: 0.1, h: 0.12 }, null, 8, 0.55, { three: 0.3, two: 0.5, limit: 0.68 }),
  level("kite", "assets/levels/kite-string.png", "风筝线断了", "把断开的线接回去。", "线接上了，风筝又稳稳飞起来。", "连接谜题", "普通", "阿澈", "阿澈说风筝是给妹妹的，不能让它就这么飞走。", "风筝在天上抖了抖，像是在说谢谢。", "不断的线", "#ffffff", "string", { x: 0.28, y: 0.24, w: 0.42, h: 0.5 }, [{ x: 0.27, y: 0.69, w: 0.17, h: 0.1 }, { x: 0.58, y: 0.2, w: 0.14, h: 0.14 }], 16, 0.14, { three: 0.7, two: 0.98, limit: 1.22 }),
  level("cake", "assets/levels/cake-candle.png", "蛋糕少了生日蜡烛", "让愿望有地方点亮。", "蜡烛亮起来，生日就完整了。", "生活修复", "轻松", "小满", "厨房里只差最后一点仪式感。", "小满悄悄许愿：明天也能帮上忙。", "一根愿望", "#ffbd3d", "candle", { x: 0.43, y: 0.57, w: 0.18, h: 0.14 }, null, 8, 0.35, { three: 0.28, two: 0.46, limit: 0.64 }),
  level("lantern", "assets/levels/lantern-light.png", "灯笼黑着一块", "把夜路点亮。", "暖光亮起，回家的路清楚了。", "一眼反转", "普通", "小满", "桃溪巷的灯笼灭了，夜色一下子变得很长。", "灯芯亮起时，小满看见每扇窗都多了一点暖意。", "巷口灯芯", "#ffbd3d", "light", { x: 0.39, y: 0.2, w: 0.26, h: 0.19 }, null, 10, 0.45, { three: 0.34, two: 0.55, limit: 0.75 }),
  level("shoelace", "assets/levels/shoelace-bow.png", "鞋带散开了", "系成一个漂亮的结。", "蝴蝶结一打好，赶路也不怕摔了。", "生活修复", "普通", "莉莉", "莉莉急着进校门，却被鞋带绊住了脚步。", "她抬头笑了一下，好像今天也没那么难。", "校门前的结", "#ffffff", "bow", { x: 0.2, y: 0.79, w: 0.27, h: 0.12 }, null, 10, 0.34, { three: 0.45, two: 0.67, limit: 0.86 }),
  level("boat", "assets/levels/boat-oar.png", "小船没有桨", "给她一支能划水的工具。", "船桨搭上，她终于能离开荷塘。", "道具补全", "普通", "云娘", "荷塘很美，但被困住的时候，美也会让人着急。", "云娘说，下次要请小满听一支新曲。", "荷塘船桨", "#8a5a2b", "oar", { x: 0.25, y: 0.58, w: 0.56, h: 0.22 }, null, 13, 0.28, { three: 0.6, two: 0.86, limit: 1.08 }),
  level("clothesline", "assets/levels/clothesline.png", "衣服没地方晾", "把两根竹竿连起来。", "绳子拉好，湿衣服终于不用躺地上。", "连接谜题", "进阶", "阿婆", "雨停了，院子里却乱成一团。", "阿婆说，小满画的这根绳，比晴天还及时。", "院中晾绳", "#f6d08a", "clothesline", { x: 0.23, y: 0.28, w: 0.55, h: 0.14 }, [{ x: 0.2, y: 0.29, w: 0.12, h: 0.14 }, { x: 0.71, y: 0.29, w: 0.12, h: 0.14 }], 14, 0.24, { three: 0.56, two: 0.78, limit: 0.98 }),
  level("watering", "assets/levels/watering-spout.png", "水壶少了壶嘴", "让水能流到花盆里。", "壶嘴接上，蔫掉的小花喝到水了。", "道具补全", "进阶", "小满", "小满发现，救场有时候不是救人，是救一盆快放弃的小花。", "叶子重新抬起来，她也跟着松了口气。", "阳台花盆", "#4f8cff", "spout", { x: 0.3, y: 0.62, w: 0.24, h: 0.14 }, null, 11, 0.32, { three: 0.46, two: 0.68, limit: 0.86 }),
  level("glasses", "assets/levels/glasses-lens.png", "眼镜少了一片", "把模糊的一边补清楚。", "镜片补上，菜谱终于看清了。", "一眼反转", "进阶", "云娘", "云娘想学一道菜，可少了镜片，菜谱全成了雾。", "她眨眨眼，说世界又有边缘了。", "一片清楚", "#d6ecff", "lens", { x: 0.54, y: 0.31, w: 0.2, h: 0.15 }, null, 10, 0.5, { three: 0.34, two: 0.56, limit: 0.74 }),
  level("swing", "assets/levels/swing-seat.png", "秋千少了座板", "让等待变成开心。", "座板装好，小朋友马上能荡起来。", "道具补全", "普通", "莉莉", "莉莉站在秋千旁，不说话，只偷偷看那两根空绳。", "她坐上去的那一刻，院子像被风推亮了。", "空绳秋千", "#8a5a2b", "seat", { x: 0.41, y: 0.64, w: 0.28, h: 0.1 }, [{ x: 0.38, y: 0.6, w: 0.12, h: 0.16 }, { x: 0.61, y: 0.6, w: 0.12, h: 0.16 }], 10, 0.35, { three: 0.4, two: 0.62, limit: 0.82 }),
  level("dog", "assets/levels/dog-scarf.png", "小狗冻得发抖", "给它围上一圈暖意。", "围巾绕上，小狗的耳朵都放松了。", "暖心救场", "进阶", "小满", "雪落下来，小狗却只会把脖子缩得更低。", "小满觉得，温暖也可以被画出来。", "雪地围巾", "#ff5f7e", "scarf", { x: 0.18, y: 0.6, w: 0.3, h: 0.14 }, null, 12, 0.42, { three: 0.46, two: 0.7, limit: 0.92 }),
  level("phone", "assets/levels/phone-cable.png", "手机没电了", "把消息接回世界。", "充电线接上，屏幕终于亮了。", "桃溪奇遇", "普通", "小满", "阿澈说，重要消息还没发出去，手机却先黑了。", "消息发出后，小满多了一个爱催更的朋友。", "第一条消息", "#4f8cff", "cable", { x: 0.32, y: 0.54, w: 0.46, h: 0.22 }, [{ x: 0.31, y: 0.63, w: 0.16, h: 0.12 }, { x: 0.64, y: 0.52, w: 0.16, h: 0.12 }], 14, 0.22, { three: 0.58, two: 0.84, limit: 1.08 }),
  level("medicine", "assets/levels/medicine-lid.png", "药罐少了盖", "别让药香跑光。", "盖子扣上，药香慢慢沉回罐里。", "桃溪奇遇", "轻松", "阿婆", "阿婆的药还没熬好，热气却从罐口跑个不停。", "阿婆说，这是小满画过最有药香的一笔。", "药罐热气", "#8a5a2b", "lid", { x: 0.39, y: 0.61, w: 0.22, h: 0.13 }, null, 9, 0.42, { three: 0.32, two: 0.52, limit: 0.72 }),
  level("cart", "assets/levels/cart-wheel.png", "推车少了一个轮", "让阿澈赶上送货。", "车轮一转，整条街都跟着热闹起来。", "桃溪奇遇", "普通", "阿澈", "阿澈跑得快，可少了轮子的车一点也不配合。", "他拍着车把，说以后小满就是桃溪最快外援。", "会跑的车轮", "#8a5a2b", "wheel", { x: 0.58, y: 0.72, w: 0.22, h: 0.14 }, null, 10, 0.45, { three: 0.34, two: 0.56, limit: 0.76 }),
  level("fan", "assets/levels/fan-rib.png", "团扇塌了一边", "补上那根撑住舞步的骨。", "扇骨撑开，云娘的开场又稳了。", "桃溪奇遇", "进阶", "云娘", "灯会开场前，云娘的团扇忽然塌了一角。", "她把扇子轻轻一转，说这根骨像新月。", "灯会扇骨", "#ffbd3d", "rib", { x: 0.42, y: 0.48, w: 0.3, h: 0.2 }, null, 11, 0.3, { three: 0.48, two: 0.7, limit: 0.9 }),
  level("crane", "assets/levels/paper-crane-wing.png", "纸鹤缺了翅膀", "让它飞完整。", "纸翼展开，莉莉终于敢把作品交出去。", "桃溪奇遇", "普通", "莉莉", "莉莉说，缺了一边翅膀的纸鹤飞不到心愿那里。", "她把纸鹤捧起来，像捧着一点勇气。", "半只纸翼", "#d6ecff", "wing", { x: 0.46, y: 0.63, w: 0.24, h: 0.17 }, null, 10, 0.34, { three: 0.42, two: 0.62, limit: 0.82 }),
  level("wish", "assets/levels/wish-moon.png", "愿望牌少了月亮", "给桃溪画上今晚的月。", "月牙挂上去，大家的愿望都有了归处。", "桃溪奇遇", "进阶", "小满", "大家把愿望挂在一起，只差画册里最亮的一笔。", "小满忽然明白，救场不是一个人的事。", "桃溪月", "#fff2bd", "moon", { x: 0.38, y: 0.18, w: 0.25, h: 0.18 }, null, 10, 0.36, { three: 0.38, two: 0.6, limit: 0.82 }),
];

function level(id, image, title, prompt, success, chapter, difficulty, character, before, after, memory, inkColor, type, target, zones, minPoints, minRatio, ink = baseInk) {
  return { id, image, title, prompt, success, chapter, difficulty, character, before, after, memory, inkColor, type, target, zones, minPoints, minRatio, ink };
}

const $ = (selector) => document.querySelector(selector);
const stage = $(".stage");
const shell = $(".game-shell");
const levelImage = $("#levelImage");
const drawCanvas = $("#drawCanvas");
const fxCanvas = $("#fxCanvas");
const targetPing = $("#targetPing");
const toast = $("#toast");
const levelBadge = $("#levelBadge");
const coinBadge = $("#coinBadge");
const comboText = $("#comboText");
const goalBadge = $("#goalBadge");
const bondBadge = $("#bondBadge");
const inkText = $("#inkText");
const inkFill = $("#inkFill");
const starPreview = $("#starPreview");
const storyAvatar = $("#storyAvatar");
const storySpeaker = $("#storySpeaker");
const storyText = $("#storyText");
const chapterTag = $("#chapterTag");
const difficultyTag = $("#difficultyTag");
const levelTitle = $("#levelTitle");
const levelPrompt = $("#levelPrompt");
const resultPanel = $("#resultPanel");
const resultCopy = $("#resultCopy");
const resultStory = $("#resultStory");
const resultMeta = $("#resultMeta");
const resultStars = $("#resultStars");
const nextBtn = $("#nextBtn");
const bookBtn = $("#bookBtn");
const undoBtn = $("#undoBtn");
const hintBtn = $("#hintBtn");
const restartBtn = $("#restartBtn");
const shareBtn = $("#shareBtn");
const bookOverlay = $("#bookOverlay");
const bookCloseBtn = $("#bookCloseBtn");
const bookStats = $("#bookStats");
const memoryShelf = $("#memoryShelf");
const bookGrid = $("#bookGrid");
const adOverlay = $("#adOverlay");
const adCloseBtn = $("#adCloseBtn");
const adTitle = $("#adTitle");
const adCopy = $("#adCopy");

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

levels.forEach((item) => {
  const img = new Image();
  img.src = item.image;
});

const platform = {
  shareLevel(item) {
    if (window.tt && typeof window.tt.shareAppMessage === "function") {
      window.tt.shareAppMessage({ title: `妙笔救场：${item.title}`, query: `level=${item.id}` });
      return;
    }
    showToast("这一关很适合录成短视频");
  },
};

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      coins: Number(parsed.coins) || 0,
      bond: Number(parsed.bond) || 0,
      lastLevel: Number(parsed.lastLevel) || 0,
      bestStars: parsed.bestStars || {},
      daily: parsed.daily || { date: todayKey(), stars: 0 },
      memories: parsed.memories || {},
    };
  } catch {
    return { coins: 0, bond: 0, lastLevel: 0, bestStars: {}, daily: { date: todayKey(), stars: 0 }, memories: {} };
  }
}

function saveState() {
  state.coins = coins;
  state.lastLevel = levelIndex;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function normalizeDaily() {
  if (!state.daily || state.daily.date !== todayKey()) state.daily = { date: todayKey(), stars: 0 };
}

function getLevel() {
  return levels[levelIndex];
}

function loadLevel(nextIndex) {
  levelIndex = (nextIndex + levels.length) % levels.length;
  const item = getLevel();
  strokes = [];
  currentStroke = null;
  failCount = 0;
  solved = false;
  hintUsed = false;
  overInkWarned = false;
  confetti = [];

  levelImage.src = item.image;
  levelImage.alt = item.title;
  storyAvatar.textContent = item.character.slice(0, 1);
  storySpeaker.textContent = item.character;
  storyText.textContent = item.before;
  chapterTag.textContent = item.chapter;
  difficultyTag.textContent = item.difficulty;
  levelTitle.textContent = item.title;
  levelPrompt.textContent = item.prompt;
  levelBadge.textContent = `第 ${levelIndex + 1} / ${levels.length} 关`;
  resultCopy.textContent = item.success;
  resultStory.textContent = item.after;
  nextBtn.querySelector("span").textContent = levelIndex === levels.length - 1 ? "再玩一轮" : "下一关";
  shell.classList.remove("is-solved");
  resultPanel.classList.remove("is-visible");
  targetPing.classList.remove("is-visible");
  positionTargetPing(item);
  clearCanvas(drawCtx);
  clearCanvas(fxCtx);
  updateHud();
  updateInkMeter();
  saveState();
}

function updateHud() {
  normalizeDaily();
  coinBadge.textContent = coins;
  comboText.textContent = `连胜 ${combo}`;
  goalBadge.textContent = `今日 ${Math.min(state.daily.stars, DAILY_TARGET)}/${DAILY_TARGET}`;
  bondBadge.textContent = `羁绊 ${state.bond || 0}`;
}

function positionTargetPing(item) {
  targetPing.style.left = `${item.target.x * 100}%`;
  targetPing.style.top = `${item.target.y * 100}%`;
  targetPing.style.width = `${item.target.w * 100}%`;
  targetPing.style.height = `${item.target.h * 100}%`;
}

function resizeCanvases() {
  const rect = stage.getBoundingClientRect();
  const ratio = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  [drawCanvas, fxCanvas].forEach((canvas) => {
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    canvas.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0);
  });
  redrawStrokes();
  drawFxFrame();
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
    showToast("墨水超标，三星会难一点");
  }
}

function pointerUp(event) {
  if (!currentStroke || solved) return;
  event.preventDefault();
  const stroke = simplifyStroke(currentStroke);
  currentStroke = null;
  if (stroke.length < 2) return;
  strokes.push(stroke);
  updateInkMeter();

  if (evaluateStroke(stroke, getLevel()).ok) {
    completeLevel();
    return;
  }

  failCount += 1;
  if (failCount >= 2) targetPing.classList.add("is-visible");
  showToast(["差一点，关键处还没补上", "再贴近问题的位置", "这一笔还没改变局面"][Math.min(failCount - 1, 2)]);
}

function simplifyStroke(points) {
  const result = [];
  points.forEach((point) => {
    const last = result[result.length - 1];
    if (!last || distance(last, point) > 0.006) result.push(point);
  });
  return result;
}

function evaluateStroke(points, item) {
  const targetHits = points.filter((point) => inRect(point, item.target)).length;
  const ratio = targetHits / points.length;
  const bounds = getBounds(points);
  const zonesOk = !item.zones || item.zones.every((zone) => points.some((point) => inRect(point, zone)));
  const longEnough = pathLength(points) > 0.08;
  const mostly = targetHits >= item.minPoints && ratio >= item.minRatio && longEnough;
  let shapeOk = false;

  if (["flower", "light", "lid", "wheel", "lens", "moon"].includes(item.type)) shapeOk = bounds.w > 0.045 && bounds.h > 0.045;
  if (item.type === "umbrella") shapeOk = bounds.w > 0.18 && bounds.h > 0.04 && bounds.y < 0.56;
  if (["bridge", "clothesline", "seat"].includes(item.type)) shapeOk = zonesOk && bounds.w > 0.16 && bounds.h < 0.24;
  if (["string", "cable"].includes(item.type)) shapeOk = zonesOk && bounds.w > 0.2 && bounds.h > 0.1;
  if (item.type === "lock") shapeOk = bounds.w > 0.035 && bounds.h > 0.055;
  if (item.type === "candle") shapeOk = bounds.h > 0.07 && bounds.w < 0.2;
  if (item.type === "bow") shapeOk = bounds.w > 0.09 && bounds.h > 0.04;
  if (item.type === "oar") shapeOk = bounds.w > 0.24 && bounds.h > 0.08;
  if (["spout", "rib", "wing", "scarf"].includes(item.type)) shapeOk = bounds.w > 0.09 && bounds.h > 0.035;

  return { ok: mostly && shapeOk, ratio };
}

function completeLevel() {
  solved = true;
  combo += 1;
  const item = getLevel();
  const stars = calculateStars(item);
  const reward = 20 + stars * 15 + Math.min(combo, 5) * 5;
  const previousBest = state.bestStars[item.id] || 0;
  const dailyGain = Math.max(0, stars - previousBest);
  const bondGain = previousBest ? 0 : 1 + (item.chapter === "桃溪奇遇" ? 1 : 0);

  coins += reward;
  state.bestStars[item.id] = Math.max(previousBest, stars);
  state.memories[item.id] = item.memory;
  state.bond = (state.bond || 0) + bondGain;
  normalizeDaily();
  state.daily.stars += dailyGain;
  updateHud();
  saveState();
  renderBook();

  targetPing.classList.remove("is-visible");
  resultCopy.textContent = item.success;
  resultStory.textContent = item.after;
  resultMeta.textContent = `获得 ${reward} 金币 · 羁绊 +${bondGain} · 墨水 ${Math.round((totalInkUsed() / item.ink.limit) * 100)}%`;
  resultStars.textContent = starsText(stars);
  storyText.textContent = item.after;
  shell.classList.add("is-solved");
  resultPanel.classList.add("is-visible");
  spawnConfetti();
  showToast(stars === 3 ? "神来一笔，三星到手" : "救场成功");
  drawFxFrame();
}

function calculateStars(item, used = totalInkUsed()) {
  let stars = 3;
  if (used > item.ink.two) stars = 1;
  else if (used > item.ink.three) stars = 2;
  if (failCount > 0 || hintUsed || strokes.length > 1) stars = Math.min(stars, 2);
  return Math.max(1, stars);
}

function previewStars() {
  return solved ? countStars(resultStars.textContent) : calculateStars(getLevel(), currentInkUsed());
}

function nextLevel() {
  const completedNumber = levelIndex + 1;
  const goNext = () => loadLevel(levelIndex + 1);
  if (completedNumber % 5 === 0) {
    showAdBreak({ title: "灵感补给中", copy: "看完可获得 60 金币。", reward: 60, done: goNext });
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

function useHint() {
  if (solved) return;
  hintUsed = true;
  targetPing.classList.add("is-visible");
  updateInkMeter();
  showToast("提示已打开，三星会更难一点");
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
  storyText.textContent = getLevel().before;
  clearCanvas(drawCtx);
  clearCanvas(fxCtx);
  updateInkMeter();
}

function renderBook() {
  const completed = levels.filter((item) => state.bestStars[item.id]).length;
  const totalStars = levels.reduce((sum, item) => sum + (state.bestStars[item.id] || 0), 0);
  bookStats.textContent = `已完成 ${completed} / ${levels.length} · 累计 ${totalStars} 星 · 羁绊 ${state.bond || 0}`;
  memoryShelf.replaceChildren();
  levels.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = `memory-chip${state.memories[item.id] ? "" : " is-locked"}`;
    chip.textContent = state.memories[item.id] || "未解锁回忆";
    memoryShelf.appendChild(chip);
  });

  bookGrid.replaceChildren();
  levels.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `level-card${index === levelIndex ? " is-current" : ""}`;
    button.innerHTML = `
      <strong>${index + 1}. ${item.title}</strong>
      <span>${starsText(state.bestStars[item.id] || 0)}</span>
      <small>${item.chapter} · ${item.difficulty}</small>
      <em>${item.character}</em>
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

function redrawStrokes() {
  clearCanvas(drawCtx);
  strokes.forEach((stroke) => drawStroke(stroke, getLevel().inkColor));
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
  for (let i = 1; i < points.length; i += 1) drawSegment(points[i - 1], points[i], color);
}

function drawFxFrame() {
  cancelAnimationFrame(rafId);
  const rect = stage.getBoundingClientRect();
  clearCanvas(fxCtx);
  if (solved) drawSolution(fxCtx, rect.width, rect.height, getLevel().type);
  if (confetti.length > 0) {
    updateConfetti(fxCtx, rect.width, rect.height);
    rafId = requestAnimationFrame(drawFxFrame);
  }
}

function drawSolution(ctx, w, h, type) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(255,255,255,0.75)";
  ctx.shadowBlur = 8;
  solutionMap[type]?.(ctx, w, h);
  ctx.restore();
}

const solutionMap = {
  umbrella: (ctx, w, h) => {
    const cx = 0.565 * w, cy = 0.47 * h;
    ctx.fillStyle = "rgba(255,95,126,0.95)";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 0.23 * w, 0.085 * h, 0, Math.PI, 0);
    ctx.quadraticCurveTo(cx + 0.1 * w, cy + 0.045 * h, cx, cy);
    ctx.quadraticCurveTo(cx - 0.1 * w, cy + 0.045 * h, cx - 0.21 * w, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#7b4b45";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy + 0.14 * h);
    ctx.quadraticCurveTo(cx + 0.04 * w, cy + 0.16 * h, cx + 0.065 * w, cy + 0.12 * h);
    ctx.stroke();
  },
  bridge: (ctx, w, h) => drawCurve(ctx, "#8a5a2b", 18, [0.18, 0.655, 0.46, 0.56, 0.76, 0.635], w, h),
  flower: (ctx, w, h) => drawFlower(ctx, 0.495 * w, 0.765 * h, w, h),
  lock: (ctx, w, h) => drawLock(ctx, 0.635 * w, 0.535 * h, w, h),
  string: (ctx, w, h) => drawCurve(ctx, "#fff", 5, [0.335, 0.725, 0.46, 0.48, 0.63, 0.285], w, h),
  candle: (ctx, w, h) => drawCandle(ctx, 0.52 * w, 0.615 * h, w, h),
  light: (ctx, w, h) => drawLight(ctx, 0.515 * w, 0.29 * h, w),
  bow: (ctx, w, h) => drawBow(ctx, 0.32 * w, 0.845 * h, w, h),
  oar: (ctx, w, h) => {
    drawLine(ctx, "#7b4b2a", 8, [0.35, 0.74, 0.78, 0.62], w, h);
    ctx.fillStyle = "#b97942";
    ctx.beginPath();
    ctx.ellipse(0.82 * w, 0.61 * h, 0.07 * w, 0.026 * h, -0.35, 0, Math.PI * 2);
    ctx.fill();
  },
  clothesline: (ctx, w, h) => drawCurve(ctx, "#f6d08a", 5, [0.25, 0.36, 0.5, 0.39, 0.78, 0.35], w, h),
  spout: (ctx, w, h) => drawCurve(ctx, "#e2b45c", 9, [0.42, 0.68, 0.32, 0.64, 0.24, 0.73], w, h),
  lens: (ctx, w, h) => drawEllipse(ctx, 0.64 * w, 0.375 * h, 0.078 * w, 0.052 * h, "#d6ecff"),
  seat: (ctx, w, h) => drawRect(ctx, 0.41 * w, 0.675 * h, 0.28 * w, 0.045 * h, "#8a5a2b"),
  scarf: (ctx, w, h) => drawEllipse(ctx, 0.32 * w, 0.68 * h, 0.12 * w, 0.04 * h, "#ff5f7e"),
  cable: (ctx, w, h) => drawCurve(ctx, "#4f8cff", 6, [0.35, 0.66, 0.48, 0.56, 0.71, 0.58], w, h),
  lid: (ctx, w, h) => drawEllipse(ctx, 0.5 * w, 0.67 * h, 0.11 * w, 0.035 * h, "#8a5a2b"),
  wheel: (ctx, w, h) => drawWheel(ctx, 0.69 * w, 0.78 * h, 0.055 * w),
  rib: (ctx, w, h) => drawCurve(ctx, "#ffbd3d", 5, [0.45, 0.57, 0.56, 0.48, 0.69, 0.55], w, h),
  wing: (ctx, w, h) => drawWing(ctx, w, h),
  moon: (ctx, w, h) => drawMoon(ctx, 0.505 * w, 0.245 * h, 0.065 * w),
};

function drawLine(ctx, color, width, p, w, h) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(p[0] * w, p[1] * h);
  ctx.lineTo(p[2] * w, p[3] * h);
  ctx.stroke();
}

function drawCurve(ctx, color, width, p, w, h) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(p[0] * w, p[1] * h);
  ctx.quadraticCurveTo(p[2] * w, p[3] * h, p[4] * w, p[5] * h);
  ctx.stroke();
}

function drawEllipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = "#f6d08a";
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
}

function drawFlower(ctx, cx, cy, w, h) {
  ctx.fillStyle = "rgba(255,245,250,0.94)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 0.095 * w, 0.08 * h, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff7da5";
  for (let i = 0; i < 7; i += 1) {
    const a = (Math.PI * 2 * i) / 7;
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 0.042 * w, cy + Math.sin(a) * 0.032 * h, 0.03 * w, 0.019 * h, a, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLock(ctx, x, y, w, h) {
  ctx.strokeStyle = "#d6ecff";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 0.026 * w, y, 0.035 * w, Math.PI, 0);
  ctx.stroke();
  drawRect(ctx, x, y, 0.055 * w, 0.052 * h, "#4f8cff");
}

function drawCandle(ctx, x, y, w, h) {
  drawRect(ctx, x - 0.016 * w, y, 0.032 * w, 0.085 * h, "#fff2bd");
  ctx.fillStyle = "#ffbd3d";
  ctx.beginPath();
  ctx.moveTo(x, y - 0.045 * h);
  ctx.bezierCurveTo(x + 0.032 * w, y - 0.01 * h, x + 0.012 * w, y + 0.015 * h, x, y + 0.02 * h);
  ctx.bezierCurveTo(x - 0.02 * w, y + 0.005 * h, x - 0.014 * w, y - 0.02 * h, x, y - 0.045 * h);
  ctx.fill();
}

function drawLight(ctx, cx, cy, w) {
  const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 0.16 * w);
  glow.addColorStop(0, "rgba(255,236,145,0.95)");
  glow.addColorStop(1, "rgba(255,189,61,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 0.16 * w, 0, Math.PI * 2);
  ctx.fill();
  drawEllipse(ctx, cx, cy, 0.062 * w, 0.062 * w, "#fff2bd");
}

function drawBow(ctx, cx, cy, w, h) {
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#ff7da5";
  ctx.lineWidth = 3;
  [-1, 1].forEach((side) => {
    ctx.beginPath();
    ctx.ellipse(cx + side * 0.04 * w, cy, 0.045 * w, 0.024 * h, side * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}

function drawWheel(ctx, cx, cy, r) {
  ctx.fillStyle = "#8a5a2b";
  ctx.strokeStyle = "#f6d08a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
  ctx.stroke();
}

function drawWing(ctx, w, h) {
  ctx.fillStyle = "#d6ecff";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0.53 * w, 0.68 * h);
  ctx.lineTo(0.68 * w, 0.62 * h);
  ctx.lineTo(0.62 * w, 0.76 * h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawMoon(ctx, cx, cy, r) {
  ctx.fillStyle = "#fff2bd";
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.5 * Math.PI, 1.5 * Math.PI);
  ctx.arc(cx + r * 0.45, cy, r * 0.82, 1.5 * Math.PI, 0.5 * Math.PI, true);
  ctx.closePath();
  ctx.fill();
}

function currentInkUsed() {
  return totalInkUsed() + (currentStroke ? pathLength(currentStroke) : 0);
}

function totalInkUsed() {
  return strokes.reduce((sum, stroke) => sum + pathLength(stroke), 0);
}

function updateInkMeter() {
  const item = getLevel();
  const percent = Math.round((currentInkUsed() / item.ink.limit) * 100);
  inkText.textContent = `墨水 ${Math.min(percent, 999)}%`;
  inkFill.style.width = `${Math.min(percent, 100)}%`;
  starPreview.textContent = starsText(previewStars());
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
    .map((dot) => ({ ...dot, x: dot.x + dot.vx, y: dot.y + dot.vy, vy: dot.vy + 0.0007, life: dot.life - 0.022 }))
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
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

function pathLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) total += distance(points[i - 1], points[i]);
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

function starsText(stars) {
  return `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
}

function countStars(text) {
  return (text.match(/★/g) || []).length;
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
