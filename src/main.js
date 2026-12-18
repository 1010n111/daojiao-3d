import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ============================================================
   数据
   ============================================================ */
const LAYERS = [
  {
    code: '第一层',
    name: '大罗天',
    title: '大罗天 · 无上本源之天',
    subtitle: '三十六天之首 · 无境无象',
    accent: '#f0d18a',
    blurb: '三十六天之首，无境无象；三清圣境居于此。',
    desc: '大罗天为三十六天之首，无境无象。大罗境内有三清圣境，三清居此，不属三界，不掌俗务。',
    sections: [
      {
        title: '三清圣境',
        note: '大罗境内三境，三清居此，不属三界，不掌俗务',
        items: [
          { name: '清微天 · 玉清境', desc: '元始天尊 · 主先天道本、开天布道' },
          { name: '禹余天 · 上清境', desc: '灵宝天尊 · 主传经授箓、度化仙真' },
          { name: '大赤天 · 太清境', desc: '道德天尊（太上老君） · 主丹道、造化、化形' }
        ]
      }
    ],
    labelPos: [13.0, 60.34, 0],
    ring: { y: -1.8, r: 9.2 }
  },
  {
    code: '第二层',
    name: '四梵天',
    title: '四梵天 · 四种民天',
    subtitle: '出离三界 · 不退转仙圣居所',
    accent: '#b9a7f0',
    blurb: '四种民天，出离三界，为不退转仙圣居所。',
    desc: '四梵天又称四种民天。修至此处，跳出轮回，不受生灭，为高阶仙圣居所。',
    sections: [
      {
        title: '四种民天',
        note: '出离三界 · 不退转仙圣居所',
        chips: ['常融天', '玉隆天', '梵度天', '贾奕天']
      }
    ],
    labelPos: [15.6, 45.28, 0],
    ring: { y: -1.6, r: 10.4 }
  },
  {
    code: '第三层',
    name: '三界二十八天',
    title: '三界二十八天',
    subtitle: '欲界 · 色界 · 无色界，凡圣混居，有轮回',
    accent: '#7cc4e8',
    blurb: '无色界四天、色界十八天、欲界六天，凡圣混居。',
    desc: '三界二十八天由无色界四天、色界十八天、欲界六天组成。凡圣混居，仍在轮回之中。',
    sections: [
      {
        title: '无色界四天',
        note: '无形无质，纯是神识，无身形色相',
        chips: ['皓庭霄度天', '渊通元洞天', '翰宠妙成天', '秀乐禁上天']
      },
      {
        title: '色界十八天',
        note: '有色身，无男女情欲，仍有形体光明',
        chips: [
          '虚无越衡天', '太极蒙翳天', '赤明和阳天', '玄明恭华天', '耀明宗飘天', '竺落皇笳天',
          '虚明堂曜天', '观明端靖天', '玄恭庆甲天', '太焕极瑶天', '元载孔升天', '太安皇崖天',
          '显定极风天', '始黄孝芒天', '太黄翁重天', '无思江由天', '上揲阮乐天', '无极昙誓天'
        ]
      },
      {
        title: '欲界六天',
        note: '有男女、饮食情欲，神仙天人，仍在轮回范畴',
        chips: ['太皇黄曾天', '太明玉完天', '清明何童天', '玄胎平育天', '元明文举天', '七曜摩夷天']
      }
    ],
    labelPos: [21.32, 28.64, 0],
    ring: { y: -1.1, r: 13.0 }
  },
  {
    code: '第四层',
    name: '凌霄天庭',
    title: '凌霄天庭 · 玉皇皇城',
    subtitle: '三界行政中枢，位于欲界之下、诸天之间',
    accent: '#f0a878',
    blurb: '四门、朝堂、内宫、诸司与近郊仙宫，三界行政中枢。',
    desc: '凌霄天庭为三界行政中枢，位于欲界之下、诸天之间。外围四门、外朝朝堂、内宫仙苑、中央诸司与近郊仙宫各司其职。',
    sections: [
      {
        title: '外围四门 · 天关要塞',
        items: [
          { name: '南天门', desc: '主正门，四大天王镇守，仙神朝贡、出入主通道' },
          { name: '东天门', desc: '东华帝君辖，东仙往来之门' },
          { name: '西天门', desc: '西昆仑通路，王母瑶池方向' },
          { name: '北天门', desc: '真武大帝镇守，镇北幽阴之气' }
        ]
      },
      {
        title: '外朝朝堂区域',
        items: [
          { name: '凌霄宝殿', desc: '玉帝大朝，百官排班，决断三界大事' },
          { name: '通明殿', desc: '玉帝日常理事、近臣奏对，次于凌霄' },
          { name: '灵官殿', desc: '王灵官为首，天庭纠察、门禁巡察、弹劾仙官' },
          { name: '朝廊、值房、奏事阁', desc: '各路仙官等候传旨、递交文牒' },
          { name: '点将台、校仙场', desc: '天兵操练、点兵出征' }
        ]
      },
      {
        title: '内宫仙苑',
        items: [
          { name: '披香殿', desc: '御宴、小宴、内廷议事' },
          { name: '瑶池仙阙', desc: '西王母居所，蟠桃盛会之地，女仙总领' },
          { name: '七仙阁', desc: '七仙女居所' },
          { name: '御园蟠桃园', desc: '分前、中、后三园，不同成熟周期蟠桃' },
          { name: '灵沼、琼林、瑶台、流霞池' }
        ]
      },
      {
        title: '中央诸司府衙',
        items: [
          { name: '雷部', desc: '九天应元雷声普化天尊，雷公、电母、雷将、五雷判官，主司雷雨、赏善罚恶、诛邪' },
          { name: '斗部', desc: '斗姆元君为母，北斗星君（主寿禄、生死）、南斗星君（主生籍）、二十八宿、诸曜星君' },
          { name: '水部、火部、风部、雨部', desc: '各司行云布雨、水火调候' },
          { name: '三官署', desc: '天官、地官、水官，考校三界善恶罪福' },
          { name: '天曹功过司、司命府', desc: '记录世人、仙官功过，定福祸寿夭' },
          { name: '禄籍司、财库司、寿星府、月老殿' },
          { name: '文书台、传旨阁', desc: '太白金星所辖，宣诏、出使、外交' }
        ]
      },
      {
        title: '近郊独立仙宫',
        items: [
          { name: '斗牛宫', desc: '二十八宿常驻宫阙' },
          { name: '广寒月宫', desc: '太阴星君、嫦娥' },
          { name: '太阳宫', desc: '太阳星君' },
          { name: '其他星府、仙府、真人别馆' }
        ]
      }
    ],
    labelPos: [0, 19.0, 0],
    ring: { y: -1.9, r: 33.0 }
  },
  {
    code: '第五层',
    name: '三界属地',
    title: '诸天外围 · 三界下辖属地',
    subtitle: '诸天星辰 · 山川四海 · 幽冥地界 · 凡界基层',
    accent: '#86d2b4',
    blurb: '星辰、山川、幽冥与凡界基层，拱卫三界。',
    desc: '三界诸天外围与下辖属地，涵盖星斗、山川、幽冥与凡界基层神祇。',
    sections: [
      {
        title: '诸天星辰',
        items: [
          { name: '五星', desc: '金、木、水、火、土五星，分主五行与人间命籍' },
          { name: '群星', desc: '周天星斗、二十八宿与星河星官' },
          { name: '诸天小星官', desc: '星府属官、值日星官，分掌星籍与天象' }
        ]
      },
      {
        title: '山川四海',
        items: [
          { name: '四海龙王', desc: '东海敖广、南海敖钦、西海敖闰、北海敖顺，掌四海风雨潮汐' },
          { name: '五岳大帝', desc: '东岳泰山、西岳华山、南岳衡山、北岳恒山、中岳嵩山，分镇五方山川' },
          { name: '山神', desc: '护佑山林、地脉与一方生灵' },
          { name: '河伯', desc: '黄河水神，主河道水脉' },
          { name: '湖神', desc: '江河湖泊之神，主水域安澜' }
        ]
      },
      {
        title: '幽冥地界',
        items: [
          { name: '东岳大帝', desc: '泰山神，执掌幽冥地府、考校生死善恶' },
          { name: '十殿阎罗', desc: '秦广王、楚江王、宋帝王、五官王、阎罗王、卞城王、泰山王、都市王、平等王、转轮王' },
          { name: '判官', desc: '掌生死簿与文牍案卷，辅佐阎君断案' },
          { name: '阴兵', desc: '冥府兵卒，巡守幽冥、拘摄亡魂' }
        ]
      },
      {
        title: '凡界基层',
        items: [
          { name: '城隍', desc: '守城池、察善恶、护佑一方' },
          { name: '土地', desc: '司乡土、护宅舍、报吉凶' },
          { name: '灶君', desc: '司饮食、察家宅，上天言事' },
          { name: '各路地方小神', desc: '山神、水神、路神、桥神、井神等乡土守护神' }
        ]
      }
    ],
    labelPos: [21.06, -17.94, 0],
    ring: { y: -5.2, r: 14.2 }
  },
  {
    code: '下界',
    name: '幽冥地府',
    title: '幽冥地府 · 阴阳审判与轮回',
    subtitle: '五层幽冥 · 十殿阎罗 · 六道轮回',
    accent: '#b79cff',
    blurb: '东岳统摄、地藏度化，五层幽冥掌亡魂审判与轮回。',
    desc: '幽冥地府位于三界之下，东岳大帝统摄阴司、地藏王菩萨幽冥度化。亡魂自幽冥入口入酆都城，经鬼门关、望乡台与孟婆庄，历十殿审判、判官曹司核案、地狱刑狱业报，最终于轮回转生台发往六道。',
    sections: [
      {
        title: '第一层 · 幽冥入口 · 阴阳交界',
        note: '阳间入幽冥，亡魂始入阴司',
        items: [
          { name: '酆都城外郭', desc: '阳间进入幽冥的第一道关隘' },
          { name: '鬼门关', desc: '生人勿入，亡魂始入阴司' },
          { name: '望乡台', desc: '亡魂回望阳间、最后一次见故乡' },
          { name: '孟婆庄 / 孟婆亭', desc: '饮孟婆汤，忘前世，消阴籍' }
        ]
      },
      {
        title: '第二层 · 十殿阎罗 · 阴司审判中枢',
        note: '十殿分掌，各判其罪',
        items: [
          { name: '秦广王殿', desc: '掌寿夭生死、初判来龙去脉' },
          { name: '楚江王殿', desc: '掌活地狱刑、欺罔杀害之罪' },
          { name: '宋帝王殿', desc: '掌不义、悖逆、离叛之罪' },
          { name: '五官王殿', desc: '掌欺诈、贪盗、妄取之罪' },
          { name: '阎罗王殿', desc: '掌重大业报、善恶折辨' },
          { name: '卞城王殿', desc: '掌忤逆、不孝、怨天尤人之罪' },
          { name: '泰山王殿', desc: '掌毁谤、谋夺、邪术之罪' },
          { name: '都市王殿', desc: '掌不孝、不睦、不义、内乱之罪' },
          { name: '平等王殿', desc: '掌杀人放火、奸盗诈伪之罪' },
          { name: '转轮王殿', desc: '掌最终核定、发往六道轮回' }
        ]
      },
      {
        title: '第三层 · 判官曹司 · 文籍与业账',
        note: '掌生死簿、善恶簿与文牒案卷',
        items: [
          { name: '崔判官府', desc: '掌生死簿、善恶簿、注寿注禄' },
          { name: '赏善司', desc: '记录阳间功德、善行、孝信' },
          { name: '罚恶司', desc: '记录过恶、罪孽、奸盗诈伪' },
          { name: '察查司', desc: '稽查亡魂在阳间的言行功过' },
          { name: '阴律司', desc: '按阴律判定刑罚轻重' },
          { name: '文牒阁', desc: '保管生死文书、轮回批票、阴司档案' }
        ]
      },
      {
        title: '第四层 · 地狱刑狱 · 业报执行区',
        note: '依罪业轻重，各受其报',
        items: [
          { name: '八重寒地狱', desc: '寒冰、冻裂、苦毒之地' },
          { name: '八重热地狱', desc: '火坑、镬汤、烧炙之苦' },
          { name: '八黑地狱', desc: '幽暗、冥顽、不见光明' },
          { name: '阿鼻地狱', desc: '极重罪业所堕，苦痛无间' },
          { name: '刀山地狱', desc: '伤人害命、杀生之罪' },
          { name: '剑树地狱', desc: '嗔恨、争斗、谋害之罪' },
          { name: '铜柱地狱', desc: '邪淫、欺诳、坏伦之罪' },
          { name: '拔舌地狱', desc: '诽谤、妄语、恶口之罪' },
          { name: '秤量地狱', desc: '贪盗、侵占、枉取之罪' },
          { name: '各等小地狱', desc: '依罪业轻重分受诸苦' }
        ]
      },
      {
        title: '六道轮回台',
        note: '按业力牵引，发往六道',
        items: [
          { name: '天道', desc: '生前功德圆满、修善积福' },
          { name: '人道', desc: '持中守正、善恶兼半' },
          { name: '阿修罗道', desc: '嗔恨、争斗、福报未尽' },
          { name: '畜生道', desc: '愚痴、杀生、欠债未还' },
          { name: '饿鬼道', desc: '贪吝、欺诈、抢夺不足' },
          { name: '地狱道', desc: '极恶重罪、业报牵引' }
        ]
      },
      {
        title: '第五层 · 轮回转生 · 出离幽冥',
        items: [
          { name: '奈何桥', desc: '亡魂过桥，分定阴阳去路' },
          { name: '三生石', desc: '照见前世、今生、来世因缘' },
          { name: '轮回司', desc: '转轮王麾下，核发转世批文' },
          { name: '超生阁', desc: '超拔、赦罪、投生吉地之门' }
        ]
      },
      {
        title: '外围 · 地府统辖体系',
        note: '东岳统摄、地藏度化，诸司执事',
        items: [
          { name: '东岳大帝', desc: '统领阴司、镇幽冥气运' },
          { name: '地藏王菩萨', desc: '幽冥度化、地狱不空誓不成佛' },
          { name: '十殿阎罗', desc: '具体审判与执行' },
          { name: '四大判官', desc: '赏善、罚恶、察查、阴律' },
          { name: '黑白无常', desc: '勾魂、拘魂、押送亡魂' },
          { name: '牛头马面', desc: '牢狱看守、押解刑徒' },
          { name: '阴兵鬼卒', desc: '维持幽冥秩序' },
          { name: '城隍、土地', desc: '阳间地方神，连通阴阳信息' }
        ]
      }
    ],
    labelPos: [0, -37.4, 0],
    ring: { y: -7.6, r: 23.4 }
  }
];

const VIEWS = {
  overview: { target: [0, 21.5, 0], pos: [43.9, 39.0, 131.8] },
  0: { target: [0, 60.86, 0], pos: [18.2, 68.14, 22.75] },
  1: { target: [0, 46.32, 0], pos: [20.8, 55.16, 26.65] },
  2: { target: [0, 29.42, 0], pos: [22.1, 43.2, 31.2] },
  3: { target: [0, 8.86, 0], pos: [20, 22, 34], fitRadius: 54.0 },
  4: { target: [0, -18.46, 0], pos: [20.8, 0.0, 32.5] },
  5: { target: [0, -43.2, 0], pos: [22, -17.2, 36], fitRadius: 54.0 }
};

const Y = { l0: 58.0, l1: 44.5, l2: 25.0, l3: 6.0, l4: -19.5, l5: -45.0 };

/* ============================================================
   DOM / 状态
   ============================================================ */
const dom = {
  stage: document.getElementById('stage'),
  canvasWrap: document.getElementById('canvas-wrap'),
  labelLayer: document.getElementById('label-layer'),
  nav: document.getElementById('layerNav'),
  panel: document.getElementById('panel'),
  panelEyebrow: document.getElementById('panelEyebrow'),
  panelTitle: document.getElementById('panelTitle'),
  panelSubtitle: document.getElementById('panelSubtitle'),
  panelBody: document.getElementById('panelBody'),
  tooltip: document.getElementById('tooltip'),
  btnPanUp: document.getElementById('btnPanUp'),
  btnPanDown: document.getElementById('btnPanDown'),
  btnZoomIn: document.getElementById('btnZoomIn'),
  btnZoomOut: document.getElementById('btnZoomOut'),
  loader: document.getElementById('loader'),
  btnOverview: document.getElementById('btnOverview'),
  btnRotate: document.getElementById('btnRotate')
};

let scene, camera, renderer, controls, labelRenderer;
let softTex;
let cloudTex;
let roofTex, windowTex, doorTex, petalTex, stoneTex, wallTex;
let M = {};
const basicMats = new Map();
const doorMatCache = new Map();
const plaqueMatCache = new Map();
let layerGroups = [];
let ringRefs = [];
let labelEls = [];
let selectedLayer = null;
let detailLayer = null;
let autoRotateOn = false;
let camTween = null;
let elapsed = 0;
let lastFrame = 0;
let cloudDrifts = [];
let spinners = [];
let floaters = [];
let motesState = null;
let petalState = null;
let craneState = null;
let starBrightMat = null;
let pointerDownInfo = null;
let hoverRaf = 0;
let lastMove = null;
let initialized = false;

/* ============================================================
   贴图 / 材质 / 基础几何
   ============================================================ */
function basicMat(color) {
  if (!basicMats.has(color)) basicMats.set(color, new THREE.MeshBasicMaterial({ color }));
  return basicMats.get(color);
}

function makeSoftTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,.95)');
  g.addColorStop(.28, 'rgba(255,255,255,.55)');
  g.addColorStop(.6, 'rgba(255,255,255,.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCloudTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  const blobs = [
    [80, 70, 50, .8], [130, 55, 60, .9], [180, 75, 45, .7],
    [55, 85, 35, .55], [210, 90, 30, .5], [120, 85, 50, .65],
    [160, 95, 38, .5]
  ];
  for (const [x, y, r, a] of blobs) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    g.addColorStop(.55, 'rgba(255,255,255,' + a * .45 + ')');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlaqueTexture(text, w = 480, h = 126) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(24,16,10,.94)';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#d9b35f';
  ctx.lineWidth = Math.max(3, h * .06);
  ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.strokeStyle = 'rgba(255,230,170,.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(11, 11, w - 22, h - 22);
  ctx.fillStyle = '#f6e0a0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.floor(h * .55)}px "Noto Serif SC","Songti SC","STSong",serif`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
  ctx.fillText(text, w / 2 + 3, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeRoofTileTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) {
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.fillRect(x, 0, 3, 128);
    ctx.fillStyle = 'rgba(255,255,255,.2)';
    ctx.fillRect(x + 3, 0, 2, 128);
  }
  for (let y = 0; y < 128; y += 22) {
    ctx.fillStyle = 'rgba(0,0,0,.2)';
    ctx.fillRect(0, y, 128, 2.5);
    ctx.fillStyle = 'rgba(255,255,255,.16)';
    ctx.fillRect(0, y + 2.5, 128, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makePetalTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.save();
  ctx.translate(32, 32);
  ctx.rotate(-.55);
  const g = ctx.createRadialGradient(-5, -8, 2, 0, 0, 28);
  g.addColorStop(0, 'rgba(255,252,252,1)');
  g.addColorStop(.45, 'rgba(255,214,228,.95)');
  g.addColorStop(.85, 'rgba(255,176,205,.55)');
  g.addColorStop(1, 'rgba(255,160,195,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, 10.5, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, -17);
  ctx.quadraticCurveTo(2, 0, 0, 14);
  ctx.stroke();
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * 128, y = Math.random() * 128, r = 8 + Math.random() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(135,145,160,.07)');
    g.addColorStop(1, 'rgba(135,145,160,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  ctx.strokeStyle = 'rgba(115,125,145,.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    let x = Math.random() * 128, y = Math.random() * 128;
    ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += (Math.random() - .5) * 36;
      y += (Math.random() - .5) * 36;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(100,110,128,.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 126, 126);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeWallTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(0,0,0,.12)';
  ctx.fillRect(0, 0, 128, 7);
  ctx.fillRect(0, 121, 128, 7);
  ctx.strokeStyle = 'rgba(0,0,0,.16)';
  ctx.lineWidth = 2;
  for (const x of [31, 64, 97]) {
    ctx.beginPath();
    ctx.moveTo(x, 7);
    ctx.lineTo(x, 121);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,.07)';
  ctx.lineWidth = 1;
  for (let y = 24; y < 121; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 144;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#10182a';
  ctx.fillRect(0, 0, 96, 144);
  const g = ctx.createLinearGradient(0, 0, 0, 144);
  g.addColorStop(0, 'rgba(255,196,110,.28)');
  g.addColorStop(1, 'rgba(255,196,110,.04)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 144);
  ctx.strokeStyle = '#d2a654';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 88, 136);
  ctx.strokeStyle = 'rgba(232,196,122,.85)';
  ctx.lineWidth = 2.2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 24, 4);
    ctx.lineTo(i * 24, 140);
    ctx.stroke();
  }
  for (let j = 1; j < 6; j++) {
    ctx.beginPath();
    ctx.moveTo(4, j * 24);
    ctx.lineTo(92, j * 24);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,196,122,.32)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 6; j++) {
      ctx.beginPath();
      ctx.moveTo(i * 24 + 4, j * 24 + 4);
      ctx.lineTo(i * 24 + 20, j * 24 + 20);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeDoorTexture() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 144;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2a150f';
  ctx.fillRect(0, 0, 96, 144);
  const g = ctx.createLinearGradient(0, 0, 0, 144);
  g.addColorStop(0, 'rgba(255,170,80,.3)');
  g.addColorStop(1, 'rgba(255,170,80,.05)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 144);
  ctx.strokeStyle = '#d2a654';
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, 90, 138);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, 4);
  ctx.lineTo(48, 140);
  ctx.stroke();
  ctx.fillStyle = '#e9c878';
  for (const x of [18, 34, 62, 78]) {
    for (let row = 0; row < 5; row++) {
      const y = 18 + row * 26;
      ctx.beginPath();
      ctx.arc(x, y, 3.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(210,166,84,.55)';
  ctx.fillRect(5, 58, 86, 3);
  ctx.fillRect(5, 88, 86, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function doorMaterial(color = 0xffc36b) {
  const key = color || 0xffffff;
  if (!doorMatCache.has(key)) {
    doorMatCache.set(key, new THREE.MeshStandardMaterial({ map: doorTex, emissiveMap: doorTex, emissive: 0xffffff, emissiveIntensity: .28, color: key, roughness: .45, metalness: .12 }));
  }
  return doorMatCache.get(key);
}

function plaqueMaterial(text) {
  if (!plaqueMatCache.has(text)) {
    const tex = makePlaqueTexture(text);
    plaqueMatCache.set(text, new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: .32, transparent: true, roughness: .45, metalness: .2 }));
  }
  return plaqueMatCache.get(text);
}

function makeEnvironmentTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#fff2d2');
  g.addColorStop(.18, '#c99d64');
  g.addColorStop(.42, '#34436f');
  g.addColorStop(.68, '#0b1226');
  g.addColorStop(1, '#03050c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  const glow = (x, y, r, c0, c1) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, c0);
    rg.addColorStop(.35, c1);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 1024, 512);
  };
  glow(240, 70, 280, 'rgba(255,244,208,.95)', 'rgba(255,200,120,.45)');
  glow(120, 330, 280, 'rgba(90,180,255,.38)', 'rgba(60,120,220,.13)');
  glow(820, 220, 340, 'rgba(180,120,255,.38)', 'rgba(110,70,200,.12)');
  glow(560, 430, 300, 'rgba(255,170,90,.18)', 'rgba(255,120,50,.06)');
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMaterials() {
  const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: .55, metalness: .15, ...opts });
  const phys = (color, opts = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .5, metalness: .1, ...opts });
  const roof = (color, opts = {}) => new THREE.MeshPhysicalMaterial({
    color, roughness: .28, metalness: .2, map: roofTex, bumpMap: roofTex, bumpScale: .045,
    clearcoat: .78, clearcoatRoughness: .17, envMapIntensity: 1.15, side: THREE.DoubleSide, ...opts
  });
  M = {
    marble: std(0xe9e1cf, { roughness: .6, metalness: .06, map: stoneTex }),
    marbleDim: std(0xb9b1a2, { roughness: .7 }),
    gold: phys(0xd7aa52, { roughness: .22, metalness: .92, emissive: 0x51350a, emissiveIntensity: .32, clearcoat: .28, clearcoatRoughness: .22, envMapIntensity: 1.3 }),
    goldBright: phys(0xffe6a8, { roughness: .17, metalness: .8, emissive: 0xb2771a, emissiveIntensity: 1.1, clearcoat: .35, clearcoatRoughness: .18, envMapIntensity: 1.4 }),
    goldRoof: roof(0xc28b32, { emissive: 0x3b2606, emissiveIntensity: .4 }),
    jadeRoof: roof(0x2b8d82, { emissive: 0x0a302c, emissiveIntensity: .5 }),
    violetRoof: roof(0x7e6cc9, { emissive: 0x2a1a62, emissiveIntensity: .55 }),
    cyanRoof: roof(0x58a9c8, { emissive: 0x0f3348, emissiveIntensity: .5 }),
    redRoof: roof(0x9f3a2c, { emissive: 0x2e0a06, emissiveIntensity: .4 }),
    orangeRoof: roof(0xd47a2c, { emissive: 0x3a1c05, emissiveIntensity: .4 }),
    pinkRoof: roof(0xc77a9a, { emissive: 0x3a1828, emissiveIntensity: .35 }),
    blueRoof: roof(0x3f6fae, { emissive: 0x0b1c3a, emissiveIntensity: .4 }),
    tealRoof: roof(0x2f7f8e, { emissive: 0x08262e, emissiveIntensity: .4 }),
    lightRoof: roof(0xcfeaff, { roughness: .24, metalness: .18, emissive: 0x6bb7e0, emissiveIntensity: .85, transparent: true, opacity: .82, clearcoat: .7 }),
    redWall: std(0x9e352c, { roughness: .56, metalness: .06, map: wallTex }),
    darkRed: std(0x5c1f1a, { roughness: .6, metalness: .06 }),
    redColumn: phys(0xa7382c, { roughness: .36, metalness: .15, clearcoat: .45, clearcoatRoughness: .25, emissive: 0x240705, emissiveIntensity: .25 }),
    darkWall: std(0x1b2030, { roughness: .72, metalness: .08 }),
    rock: std(0x2b2f3c, { roughness: .95, metalness: .02, flatShading: true }),
    rockDark: std(0x161922, { roughness: .95, metalness: .02, flatShading: true }),
    earthTop: std(0x1c352d, { roughness: .9, metalness: .02 }),
    ghostBody: phys(0xbfe5ff, { roughness: .22, metalness: .2, emissive: 0x4c9fd4, emissiveIntensity: .8, transparent: true, opacity: .62, clearcoat: .3 }),
    trunk: std(0x3a2a21, { roughness: .9 }),
    darkRoof: roof(0x3a3348, { roughness: .42, metalness: .3, emissive: 0x1a1030, emissiveIntensity: .45, clearcoat: .4 }),
    mountain: std(0x3e5950, { roughness: .95, flatShading: true }),
    mountainDark: std(0x2a3440, { roughness: .95, flatShading: true }),
    water: new THREE.MeshBasicMaterial({ color: 0x2b7f9e, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }),
    window: new THREE.MeshStandardMaterial({ map: windowTex, emissiveMap: windowTex, emissive: 0xffffff, emissiveIntensity: .32, roughness: .38, metalness: .1 }),
    shadow: new THREE.MeshBasicMaterial({ map: softTex, color: 0x000000, transparent: true, opacity: .34, depthWrite: false })
  };
}

function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
}

function glowSprite(color, sx, sy = null, opacity = .6) {
  if (sy === null) sy = sx;
  const mat = new THREE.SpriteMaterial({
    map: softTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(sx, sy, 1);
  s.raycast = () => {};
  return s;
}

function cloudSprite(color, sx, sy, opacity, x, y, z, drift = null) {
  const mat = new THREE.SpriteMaterial({
    map: cloudTex, color, transparent: true, opacity: Math.min(.9, opacity * 1.7), depthWrite: false
  });
  const s = new THREE.Sprite(mat);
  s.position.set(x, y, z);
  s.scale.set(sx, sy, 1);
  s.raycast = () => {};
  if (drift) cloudDrifts.push({ sprite: s, baseX: x, baseY: y, ...drift });
  return s;
}

function addCloud(parent, color, sx, sy, opacity, x, y, z, drift = null) {
  const s = cloudSprite(color, sx, sy, opacity, x, y, z, drift);
  parent.add(s);
  return s;
}

function addFlatRing(parent, rIn, rOut, y, color, opacity = .3) {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(rIn, rOut, 96),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.raycast = () => {};
  parent.add(m);
  return m;
}

/* ============================================================
   中式建筑几何
   ============================================================ */
function makeHipRoofGeometry(hw, hd, h, ridgeRatio = .45, seg = 5) {
  const positions = [];
  const indices = [];
  const uvs = [];
  const profile = (t) => ({
    y: h * t,
    x: hw * (1 - (1 - ridgeRatio) * t),
    z: hd * (1 - Math.pow(t, 1.65))
  });

  function surface(pointAt, cols = 4) {
    const base = positions.length / 3;
    for (let i = 0; i <= seg; i++) {
      const { y, x, z } = profile(i / seg);
      for (let j = 0; j <= cols; j++) {
        const s = j / cols;
        const p = pointAt(s, x, z, y);
        positions.push(p[0], p[1], p[2]);
        uvs.push(s, i / seg);
      }
    }
    for (let i = 0; i < seg; i++) {
      for (let j = 0; j < cols; j++) {
        const a = base + i * (cols + 1) + j;
        const b = a + 1;
        const c = a + (cols + 1);
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  surface((s, x, z, y) => [-x + 2 * x * s, y, z]);
  surface((s, x, z, y) => [x - 2 * x * s, y, -z]);
  surface((s, x, z, y) => [-x, y, -z + 2 * z * s]);
  surface((s, x, z, y) => [x, y, z - 2 * z * s]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

let BRACKET_GEO = null;
function getBracketGeo() {
  if (!BRACKET_GEO) {
    const block = new THREE.BoxGeometry(.2, .14, .2); block.translate(0, .07, 0);
    const cap = new THREE.BoxGeometry(.27, .055, .27); cap.translate(0, .2, 0);
    const armX = new THREE.BoxGeometry(.56, .07, .12); armX.translate(0, .15, 0);
    const armZ = new THREE.BoxGeometry(.12, .07, .44); armZ.translate(0, .155, 0);
    BRACKET_GEO = {
      base: mergeGeometries([block, cap]),
      arms: mergeGeometries([armX, armZ])
    };
  }
  return BRACKET_GEO;
}

function addBrackets(parent, { xHalf, zFront, zHalf = 0, xSide = 0, topY, frontCount = 4, sideCount = 0, scale = 1 } = {}) {
  const positions = [];
  for (let i = 0; i < frontCount; i++) {
    const x = frontCount === 1 ? 0 : -xHalf + i * (2 * xHalf / (frontCount - 1));
    positions.push([x, zFront, 0], [x, -zFront, Math.PI]);
  }
  for (let i = 0; i < sideCount; i++) {
    const z = sideCount === 1 ? 0 : -zHalf + i * (2 * zHalf / (sideCount - 1));
    positions.push([xSide, z, Math.PI / 2], [-xSide, z, -Math.PI / 2]);
  }
  if (!positions.length) return;
  const geo = getBracketGeo();
  const baseInst = new THREE.InstancedMesh(geo.base, M.tealRoof, positions.length);
  const armInst = new THREE.InstancedMesh(geo.arms, M.goldBright, positions.length);
  const dummy = new THREE.Object3D();
  positions.forEach(([x, z, ry], i) => {
    dummy.position.set(x, topY - .228 * scale, z);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    baseInst.setMatrixAt(i, dummy.matrix);
    armInst.setMatrixAt(i, dummy.matrix);
  });
  baseInst.instanceMatrix.needsUpdate = true;
  armInst.instanceMatrix.needsUpdate = true;
  parent.add(baseInst);
  parent.add(armInst);
}

function addBalustrade(parent, { halfW, halfD, y, gap = 0, postH = .24, postT = .04, railT = .045, detailed = false } = {}) {
  const buildRails = (railY, thick) => {
    const geos = [];
    const runX = (x1, x2, z) => {
      const len = x2 - x1;
      if (len <= .02) return;
      const b = new THREE.BoxGeometry(len, thick, thick);
      b.translate((x1 + x2) / 2, railY, z);
      geos.push(b);
    };
    const runZ = (z1, z2, x) => {
      const len = z2 - z1;
      if (len <= .02) return;
      const b = new THREE.BoxGeometry(thick, thick, len);
      b.translate(x, railY, (z1 + z2) / 2);
      geos.push(b);
    };
    runZ(-halfD, halfD, -halfW);
    runZ(-halfD, halfD, halfW);
    runX(-halfW, halfW, -halfD);
    if (gap > 0) {
      runX(-halfW, -gap, halfD);
      runX(gap, halfW, halfD);
    } else {
      runX(-halfW, halfW, halfD);
    }
    return geos.length ? new THREE.Mesh(mergeGeometries(geos), M.gold) : null;
  };

  const topRail = buildRails(y + postH, railT);
  if (topRail) parent.add(topRail);
  if (detailed) {
    const lowRail = buildRails(y + postH * .55, railT * .72);
    if (lowRail) parent.add(lowRail);
  }

  const posts = [];
  const zPosts = detailed ? 4 : 3;
  for (let i = 0; i < zPosts; i++) {
    const z = zPosts === 1 ? 0 : -halfD + i * (2 * halfD / (zPosts - 1));
    posts.push([-halfW, z], [halfW, z]);
  }
  const xPosts = detailed ? 6 : 4;
  for (let i = 0; i < xPosts; i++) {
    const x = xPosts === 1 ? 0 : -halfW + i * (2 * halfW / (xPosts - 1));
    posts.push([x, -halfD]);
    if (gap > 0) {
      if (x <= -gap - .01 || x >= gap + .01) posts.push([x, halfD]);
    } else {
      posts.push([x, halfD]);
    }
  }
  if (gap > 0) posts.push([-gap, halfD], [gap, halfD]);

  const postGeo = new THREE.BoxGeometry(postT, postH + .03, postT);
  const inst = new THREE.InstancedMesh(postGeo, M.gold, posts.length);
  const dummy = new THREE.Object3D();
  posts.forEach(([x, z], i) => {
    dummy.position.set(x, y + (postH + .03) / 2, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  });
  inst.instanceMatrix.needsUpdate = true;
  parent.add(inst);
}

function createRoof({ hw, hd, h, mat, ridgeRatio = .45, detailed = false, seg = 5 }) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(makeHipRoofGeometry(hw, hd, h, ridgeRatio, seg), mat));

  // 檐底木望板
  const soffit = mesh(new THREE.BoxGeometry(hw * 1.72, .035, hd * 1.72), M.darkRed, 0, -.022, 0);
  soffit.raycast = () => {};
  g.add(soffit);

  // 檐口金边 + 四角起翘飞檐（合并为一个网格）
  const goldGeos = [];
  const t = detailed ? .085 : .06;
  let b = new THREE.BoxGeometry(hw * 2 + .18, t, t); b.translate(0, .02, hd); goldGeos.push(b);
  b = new THREE.BoxGeometry(hw * 2 + .18, t, t); b.translate(0, .02, -hd); goldGeos.push(b);
  b = new THREE.BoxGeometry(t, t, hd * 2 + .18); b.translate(hw, .02, 0); goldGeos.push(b);
  b = new THREE.BoxGeometry(t, t, hd * 2 + .18); b.translate(-hw, .02, 0); goldGeos.push(b);

  const hornS = detailed ? 1.15 : .88;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(sx * hw, .02, sz * hd),
        new THREE.Vector3(sx * (hw + .12 * hornS), .02, sz * (hd + .12 * hornS)),
        new THREE.Vector3(sx * (hw + .5 * hornS), .46 * hornS, sz * (hd + .5 * hornS))
      );
      goldGeos.push(new THREE.TubeGeometry(curve, detailed ? 8 : 6, detailed ? .056 : .04, 6, false));
    }
  }
  g.add(new THREE.Mesh(mergeGeometries(goldGeos), M.gold));

  // 琉璃瓦垄
  {
    const ribGeos = [];
    const rr = ridgeRatio;
    const ribR = Math.max(.012, Math.min(.03, hw * .011));
    const nR = detailed ? Math.max(4, Math.round(hw * 1.7)) : Math.max(3, Math.round(hw * 1.35));
    for (const zs of [1, -1]) {
      for (let i = 1; i < nR; i++) {
        const u = -1 + 2 * i / nR;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const t = k / 6;
          const xw = hw * (1 - (1 - rr) * t);
          const zw = hd * (1 - Math.pow(t, 1.65));
          pts.push(new THREE.Vector3(xw * u, h * t + .016, zs * (zw + .014)));
        }
        ribGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, ribR, 4, false));
      }
    }
    const nS = detailed ? Math.max(3, Math.round(hd * 1.7)) : Math.max(2, Math.round(hd * 1.3));
    for (const xs of [1, -1]) {
      for (let i = 1; i < nS; i++) {
        const u = -1 + 2 * i / nS;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const t = k / 6;
          const xw = hw * (1 - (1 - rr) * t);
          const zw = hd * (1 - Math.pow(t, 1.65));
          pts.push(new THREE.Vector3(xs * (xw + .014), h * t + .016, zw * u));
        }
        ribGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, ribR, 4, false));
      }
    }
    if (ribGeos.length) g.add(new THREE.Mesh(mergeGeometries(ribGeos), mat));
  }

  // 屋脊、吻兽与脊兽
  const brightGeos = [];
  const ridgeW = hw * ridgeRatio * 2 + (detailed ? .24 : .14);
  b = new THREE.BoxGeometry(ridgeW, detailed ? .16 : .12, detailed ? .16 : .12);
  b.translate(0, h + .04, 0);
  brightGeos.push(b);
  for (const sx of [-1, 1]) {
    const rx = sx * (hw * ridgeRatio + .02);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(rx, h + .08, 0),
      new THREE.Vector3(rx + sx * .18, h + .14, 0),
      new THREE.Vector3(rx + sx * .3, h + .38, 0)
    );
    brightGeos.push(new THREE.TubeGeometry(curve, 6, detailed ? .052 : .032, 6, false));
  }
  const beastT = detailed ? [.12, .23, .34, .45] : [.2, .36];
  const beastS = Math.max(.038, h * (detailed ? .082 : .058));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const t of beastT) {
        const xw = hw * (1 - (1 - ridgeRatio) * t);
        const zw = hd * (1 - Math.pow(t, 1.65));
        const cone = new THREE.ConeGeometry(beastS * .6, beastS * 2.2, 5);
        cone.translate(sx * xw, h * t + beastS * 1.1, sz * zw);
        brightGeos.push(cone);
        const head = new THREE.SphereGeometry(beastS * .42, 6, 5);
        head.translate(sx * xw + sx * beastS * .08, h * t + beastS * 2.35, sz * zw + sz * beastS * .08);
        brightGeos.push(head);
      }
    }
  }
  g.add(new THREE.Mesh(mergeGeometries(brightGeos), M.goldBright));
  return g;
}

function createPavilion({
  w = 1.4, h = 1.1, roofH = .8, roofMat = M.goldRoof, bodyMat = M.redWall,
  baseMat = M.marble, detailed = false, tiers = 1, doorColor = 0xffc36b, columnMat = M.gold, plaque = null, palaceName = null
} = {}) {
  const g = new THREE.Group();
  const baseTop = .22;

  // 接触阴影
  const shadow = mesh(new THREE.PlaneGeometry(w * 2.35, w * 1.85), M.shadow, 0, .006, w * .04);
  shadow.rotation.x = -Math.PI / 2;
  shadow.raycast = () => {};
  g.add(shadow);

  // 双层汉白玉台基 + 踏跺台阶
  const baseGeos = [];
  let b = new THREE.BoxGeometry(w * 1.62, .12, w * 1.32); b.translate(0, .06, 0); baseGeos.push(b);
  b = new THREE.BoxGeometry(w * 1.36, .10, w * 1.08); b.translate(0, .17, 0); baseGeos.push(b);
  const stepCount = detailed ? 4 : 3;
  const stepH = (baseTop - .02) / stepCount;
  const stepW = w * .42;
  const stepD = w * .12;
  for (let i = 0; i < stepCount; i++) {
    b = new THREE.BoxGeometry(stepW, stepH, stepD);
    b.translate(0, baseTop - .02 - stepH * (i + .5), w * .54 + stepD * (i + .5));
    baseGeos.push(b);
  }
  g.add(new THREE.Mesh(mergeGeometries(baseGeos), baseMat));

  // 台基栏杆（栏板、望柱）
  addBalustrade(g, {
    halfW: w * .68, halfD: w * .54, y: baseTop, gap: w * .24,
    postH: Math.max(.17, w * (detailed ? .15 : .12)),
    postT: Math.max(.032, w * .026),
    railT: Math.max(.038, w * .03),
    detailed
  });

  let y = baseTop;
  let bw = w, bh = h, rh = roofH;
  const goldGeos = [];

  for (let tier = 0; tier < tiers; tier++) {
    g.add(mesh(new THREE.BoxGeometry(bw, bh, bw * .78), bodyMat, 0, y + bh / 2, 0));

    // 殿身上下金线
    b = new THREE.BoxGeometry(bw * 1.015, .06, bw * .795); b.translate(0, y + bh - .03, 0); goldGeos.push(b);
    b = new THREE.BoxGeometry(bw * 1.015, .04, bw * .795); b.translate(0, y + .02, 0); goldGeos.push(b);

    // 檐柱（实例化）
    const colGeo = new THREE.CylinderGeometry(bw * .041, bw * .046, bh, 8);
    const colInst = new THREE.InstancedMesh(colGeo, columnMat || M.gold, 4);
    const cd = new THREE.Object3D();
    const xOff = bw * .44, zFrontCol = bw * .39;
    [[-xOff, zFrontCol], [xOff, zFrontCol], [-xOff, -zFrontCol], [xOff, -zFrontCol]].forEach(([cx, cz], i) => {
      cd.position.set(cx, y + bh / 2, cz);
      cd.updateMatrix();
      colInst.setMatrixAt(i, cd.matrix);
    });
    colInst.instanceMatrix.needsUpdate = true;
    g.add(colInst);

    // 门窗与窗框
    const winGeos = [];
    const frontZ = bw * .39 + .012;
    const winH = Math.min(bw * .30, bh * .4);
    const winW = winH * 2 / 3;
    const winY = y + bh * .58;

    if (tier === 0) {
      const doorH = Math.min(bw * .42, bh * .66);
      const doorW = doorH * 2 / 3;
      const doorBase = y + bh * .08;
      g.add(mesh(new THREE.PlaneGeometry(doorW, doorH), doorMaterial(doorColor), 0, doorBase + doorH / 2, frontZ));

      // 门框：上楣、左右门柱、门槛
      b = new THREE.BoxGeometry(doorW + .16, .06, .06); b.translate(0, doorBase + doorH + .03, frontZ + .02); goldGeos.push(b);
      b = new THREE.BoxGeometry(.055, doorH + .06, .06); b.translate(-(doorW / 2 + .04), doorBase + doorH / 2, frontZ + .02); goldGeos.push(b);
      b = new THREE.BoxGeometry(.055, doorH + .06, .06); b.translate(doorW / 2 + .04, doorBase + doorH / 2, frontZ + .02); goldGeos.push(b);
      b = new THREE.BoxGeometry(doorW + .16, .045, .08); b.translate(0, doorBase - .015, frontZ + .03); goldGeos.push(b);

      if (plaque) {
        const pw = Math.min(bw * .56, 2.0), ph = pw * 84 / 320;
        g.add(mesh(new THREE.PlaneGeometry(pw, ph), plaqueMaterial(plaque), 0, y + bh - .23, frontZ + .03));
      }
    }

    // 正面格栅窗 + 窗框
    for (const sx of [-1, 1]) {
      const wx = sx * bw * .30;
      const p = new THREE.PlaneGeometry(winW, winH);
      p.translate(wx, winY, frontZ);
      winGeos.push(p);
      b = new THREE.BoxGeometry(winW + .14, .05, .05); b.translate(wx, winY + winH / 2 + .025, frontZ + .02); goldGeos.push(b);
      b = new THREE.BoxGeometry(winW + .14, .05, .06); b.translate(wx, winY - winH / 2 - .025, frontZ + .025); goldGeos.push(b);
      b = new THREE.BoxGeometry(.045, winH + .1, .05); b.translate(wx - winW / 2 - .0225, winY, frontZ + .02); goldGeos.push(b);
      b = new THREE.BoxGeometry(.045, winH + .1, .05); b.translate(wx + winW / 2 + .0225, winY, frontZ + .02); goldGeos.push(b);
    }
    if (detailed) {
      for (const sx of [-1, 1]) {
        const p = new THREE.PlaneGeometry(winW, winH);
        p.rotateY(sx * Math.PI / 2);
        p.translate(sx * (bw / 2 + .012), y + bh * .55, 0);
        winGeos.push(p);
      }
    }
    if (winGeos.length) g.add(new THREE.Mesh(mergeGeometries(winGeos), M.window));

    // 斗拱
    const sc = Math.max(.62, bw * .62);
    addBrackets(g, {
      xHalf: bw * .42, zFront: bw * .39 + .045, zHalf: bw * .32, xSide: bw * .5 + .045,
      topY: y + bh, frontCount: detailed ? 5 : 4, sideCount: detailed ? 3 : 0, scale: sc
    });

    y += bh;
    const roof = createRoof({
      hw: bw * .86, hd: bw * .68, h: rh, mat: roofMat, ridgeRatio: .42,
      detailed, seg: detailed ? 6 : 4
    });
    roof.position.y = y;
    g.add(roof);

    y += rh;
    if (tier < tiers - 1) y -= rh * .32;
    bw *= .78; bh *= .82; rh *= .82;
  }

  if (goldGeos.length) g.add(new THREE.Mesh(mergeGeometries(goldGeos), M.gold));
  g.add(mesh(new THREE.SphereGeometry(Math.max(.07, w * .055), 10, 8), M.goldBright, 0, y + .02, 0));

  if (plaque || palaceName) g.userData.palaceName = palaceName || plaque;
  return g;
}

function createGate({ scale = 1, plaque = null, roofMat = M.goldRoof, bodyMat = M.redWall, portalColor = 0xffd38a } = {}) {
  const g = new THREE.Group();

  // 接触阴影
  const shadow = mesh(new THREE.PlaneGeometry(6.4, 3.2), M.shadow, 0, .006, 0);
  shadow.rotation.x = -Math.PI / 2;
  shadow.raycast = () => {};
  g.add(shadow);

  // 台基与台阶合并
  const baseGeos = [];
  let b = new THREE.BoxGeometry(4.8, .32, 2.0); b.translate(0, .16, 0); baseGeos.push(b);
  for (let i = 0; i < 3; i++) {
    b = new THREE.BoxGeometry(2.5 - i * .15, .12, .34);
    b.translate(0, .27 - i * .1, 1.2 + i * .3);
    baseGeos.push(b);
  }
  g.add(new THREE.Mesh(mergeGeometries(baseGeos), M.marble));

  // 台基栏杆
  addBalustrade(g, { halfW: 2.35, halfD: .95, y: .32, gap: .95, postH: .28, postT: .05, railT: .055, detailed: true });

  // 檐柱
  const colGeo = new THREE.CylinderGeometry(.14, .16, 2.4, 8);
  for (const x of [-1.75, -1.0, 1.0, 1.75]) {
    for (const z of [-.48, .48]) {
      g.add(mesh(colGeo, M.redColumn, x, 1.52, z));
    }
  }

  // 两侧墙、窗
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.BoxGeometry(.55, 2.1, .38), bodyMat, sx * 1.4, 1.37, 0));
    g.add(mesh(new THREE.PlaneGeometry(.27, .41), M.window, sx * 1.4, 1.58, .195));
  }
  g.add(mesh(new THREE.BoxGeometry(4.2, .28, .55), M.gold, 0, 2.78, 0));
  g.add(mesh(new THREE.BoxGeometry(4.0, .16, .8), bodyMat, 0, 2.98, 0));

  // 门洞金框
  const frameGeos = [];
  b = new THREE.BoxGeometry(2.0, .12, .12); b.translate(0, 2.68, .12); frameGeos.push(b);
  b = new THREE.BoxGeometry(.12, 2.44, .12); b.translate(-.94, 1.45, .12); frameGeos.push(b);
  b = new THREE.BoxGeometry(.12, 2.44, .12); b.translate(.94, 1.45, .12); frameGeos.push(b);
  g.add(new THREE.Mesh(mergeGeometries(frameGeos), M.gold));

  // 门洞光幕
  const portalMat = new THREE.MeshBasicMaterial({
    color: portalColor, transparent: true, opacity: .38, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const portal = mesh(new THREE.PlaneGeometry(1.7, 2.3), portalMat, 0, 1.42, .04);
  portal.raycast = () => {};
  g.add(portal);
  const glow = glowSprite(portalColor, 3.8, 3.2, .42);
  glow.position.set(0, 1.45, .2);
  g.add(glow);

  // 下檐斗拱 + 屋顶
  addBrackets(g, { xHalf: 1.95, zFront: .56, zHalf: .36, xSide: 1.78, topY: 3.06, frontCount: 7, sideCount: 2, scale: .9 });
  const lowerRoof = createRoof({ hw: 2.55, hd: 1.25, h: 1.05, mat: roofMat, ridgeRatio: .55, detailed: true, seg: 5 });
  lowerRoof.position.y = 3.06;
  g.add(lowerRoof);

  // 上层楼身（重檐）
  g.add(mesh(new THREE.BoxGeometry(2.3, .55, .9), bodyMat, 0, 4.06, 0));
  g.add(mesh(new THREE.BoxGeometry(2.42, .06, 1.0), M.gold, 0, 4.335, 0));
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.PlaneGeometry(.32, .48), M.window, sx * .58, 4.06, .46));
  }
  addBrackets(g, { xHalf: 1.05, zFront: .5, zHalf: .2, xSide: .95, topY: 4.39, frontCount: 5, sideCount: 0, scale: .6 });
  const upperRoof = createRoof({ hw: 1.75, hd: 1.0, h: .78, mat: roofMat, ridgeRatio: .58, detailed: true, seg: 5 });
  upperRoof.position.y = 4.39;
  g.add(upperRoof);
  g.add(mesh(new THREE.SphereGeometry(.14, 10, 10), M.goldBright, 0, 5.25, 0));

  if (plaque) {
    g.add(mesh(new THREE.PlaneGeometry(1.3, .34), plaqueMaterial(plaque), 0, 2.89, .7));
  }

  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.CylinderGeometry(.045, .055, 1.55, 6), M.gold, sx * 2.15, .78, .72));
    g.add(mesh(new THREE.SphereGeometry(.15, 10, 10), basicMat(0xffd07a), sx * 2.15, 1.63, .72));
    const gl = glowSprite(0xffc06a, 1.7, 1.7, .5);
    gl.position.set(sx * 2.15, 1.63, .72);
    g.add(gl);
  }

  g.scale.setScalar(scale);
  if (plaque) g.userData.palaceName = plaque;
  return g;
}

function createLantern(scale = 1) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.09, .12, .2, 8), M.marble, 0, .1, 0));
  g.add(mesh(new THREE.CylinderGeometry(.035, .05, 1.75, 6), M.gold, 0, 1.07, 0));
  g.add(mesh(new THREE.CylinderGeometry(.16, .16, .04, 8), M.gold, 0, 1.9, 0));
  g.add(mesh(new THREE.SphereGeometry(.16, 12, 12), basicMat(0xffd07a), 0, 2.07, 0));
  g.add(mesh(new THREE.ConeGeometry(.2, .16, 6), M.gold, 0, 2.28, 0));
  const gl = glowSprite(0xffc06a, 1.8, 1.8, .55);
  gl.position.set(0, 2.07, 0);
  g.add(gl);
  g.scale.setScalar(scale);
  return g;
}

function createCorridor(len = 3.2) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(len + .4, .14, 1.1), M.marble, 0, .07, 0));
  g.add(mesh(new THREE.BoxGeometry(len + .42, .025, 1.12), M.gold, 0, .145, 0));
  const colGeo = new THREE.CylinderGeometry(.055, .065, .85, 6);
  for (let i = 0; i < 5; i++) {
    const x = -len / 2 + i * len / 4;
    for (const z of [-.32, .32]) {
      g.add(mesh(colGeo, M.redColumn, x, .14 + .425, z));
    }
  }
  g.add(mesh(new THREE.BoxGeometry(len, .08, .7), M.darkRed, 0, .14 + .72, 0));
  const roof = createRoof({
    hw: len / 2 + .36, hd: .74, h: .55, mat: M.goldRoof, ridgeRatio: .8, detailed: true, seg: 4
  });
  addBrackets(g, {
    xHalf: len / 2 - .1, zFront: .34, zHalf: .22, xSide: len / 2 - .04, topY: .95,
    frontCount: 5, sideCount: 2, scale: .55
  });
  const corridorShadow = mesh(new THREE.PlaneGeometry(len + 1.2, 2.0), M.shadow, 0, .008, 0);
  corridorShadow.rotation.x = -Math.PI / 2;
  corridorShadow.raycast = () => {};
  g.add(corridorShadow);
  roof.position.y = .95;
  g.add(roof);
  g.userData.palaceName = '朝廊';
  return g;
}

function createGrandHall() {
  const g = new THREE.Group();

  g.add(mesh(new THREE.BoxGeometry(11.5, .45, 8.4), M.marble, 0, .225, 0));
  g.add(mesh(new THREE.BoxGeometry(10.2, .35, 7.2), M.marble, 0, .625, 0));
  g.add(mesh(new THREE.BoxGeometry(9.0, .3, 6.2), M.marble, 0, .95, 0));
  g.add(mesh(new THREE.BoxGeometry(11.54, .045, 8.44), M.gold, 0, .45, 0));
  g.add(mesh(new THREE.BoxGeometry(10.24, .045, 7.24), M.gold, 0, .8, 0));
  g.add(mesh(new THREE.BoxGeometry(9.04, .04, 6.24), M.gold, 0, 1.1, 0));

  for (let i = 0; i < 6; i++) {
    g.add(mesh(new THREE.BoxGeometry(3.8, .15, .42), M.marble, 0, .85 - i * .16, 4.1 + i * .36));
  }
  for (const sx of [-1, 1]) {
    const rail = mesh(new THREE.BoxGeometry(.16, .16, 2.5), M.marble, sx * 1.95, .9, 5.0);
    rail.rotation.x = -0.48;
    g.add(rail);
  }

  // 第一层台基栏杆
  addBalustrade(g, {
    halfW: 5.6, halfD: 4.05, y: .45, gap: 2.0,
    postH: .3, postT: .055, railT: .06, detailed: true
  });

  // 檐下木望板（殿身下投影）
  const hallShadow = mesh(new THREE.PlaneGeometry(13.5, 10.2), M.shadow, 0, .008, .1);
  hallShadow.rotation.x = -Math.PI / 2;
  hallShadow.raycast = () => {};
  g.add(hallShadow);

  // 第二层台基栏杆
  const postGeo = new THREE.CylinderGeometry(.045, .055, .42, 6);
  const posts = [];
  for (let i = 0; i < 8; i++) {
    const z = -3.4 + i * (6.8 / 7);
    posts.push([-4.95, z], [4.95, z]);
  }
  for (let i = 0; i < 8; i++) {
    posts.push([-4.95 + i * (9.9 / 7), -3.45]);
  }
  const postMesh = new THREE.InstancedMesh(postGeo, M.gold, posts.length);
  const pd = new THREE.Object3D();
  posts.forEach(([x, z], i) => {
    pd.position.set(x, 1.01, z);
    pd.updateMatrix();
    postMesh.setMatrixAt(i, pd.matrix);
  });
  postMesh.instanceMatrix.needsUpdate = true;
  g.add(postMesh);
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.BoxGeometry(.05, .06, 6.8), M.gold, sx * 4.95, 1.24, 0));
  }
  g.add(mesh(new THREE.BoxGeometry(9.9, .06, .05), M.gold, 0, 1.24, -3.45));

  const bodyY = 1.1;
  g.add(mesh(new THREE.BoxGeometry(7.6, 3.0, 4.8), M.redWall, 0, bodyY + 1.5, 0));
  g.add(mesh(new THREE.BoxGeometry(7.75, .2, 4.95), M.gold, 0, bodyY + 2.92, 0));
  g.add(mesh(new THREE.BoxGeometry(7.66, .08, 4.86), M.gold, 0, bodyY + .06, 0));

  // 鎏金大门（双扇门扇 + 铜钉）
  for (const x of [-1.9, 0, 1.9]) {
    g.add(mesh(new THREE.PlaneGeometry(1.02, 1.6), doorMaterial(0xffd08a), x, bodyY + .12 + .8, 2.415));
  }
  // 正面窗
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.PlaneGeometry(.68, 1.02), M.window, sx * 3.02, bodyY + 1.62, 2.415));
  }

  // 门窗金框
  const frameGeos = [];
  const addDoorFrame = (x) => {
    const z = 2.445;
    let f = new THREE.BoxGeometry(1.16, .065, .06); f.translate(x, bodyY + 1.755, z); frameGeos.push(f);
    f = new THREE.BoxGeometry(.06, 1.66, .06); f.translate(x - .545, bodyY + .92, z); frameGeos.push(f);
    f = new THREE.BoxGeometry(.06, 1.66, .06); f.translate(x + .545, bodyY + .92, z); frameGeos.push(f);
    f = new THREE.BoxGeometry(1.16, .05, .08); f.translate(x, bodyY + .105, z + .01); frameGeos.push(f);
  };
  for (const x of [-1.9, 0, 1.9]) addDoorFrame(x);
  for (const sx of [-1, 1]) {
    const cx = sx * 3.02, cy = bodyY + 1.62, z = 2.445;
    let f = new THREE.BoxGeometry(.82, .05, .055); f.translate(cx, cy + .535, z); frameGeos.push(f);
    f = new THREE.BoxGeometry(.82, .05, .06); f.translate(cx, cy - .535, z + .005); frameGeos.push(f);
    f = new THREE.BoxGeometry(.05, 1.12, .055); f.translate(cx - .365, cy, z); frameGeos.push(f);
    f = new THREE.BoxGeometry(.05, 1.12, .06); f.translate(cx + .365, cy, z + .005); frameGeos.push(f);
  }
  g.add(new THREE.Mesh(mergeGeometries(frameGeos), M.gold));
  // 侧面窗
  for (const sx of [-1, 1]) {
    for (const z of [-1.2, 1.2]) {
      const wMesh = mesh(new THREE.PlaneGeometry(.68, 1.02), M.window, sx * 3.812, bodyY + 1.62, z);
      wMesh.rotation.y = sx * Math.PI / 2;
      g.add(wMesh);
    }
  }

  const colGeo = new THREE.CylinderGeometry(.14, .16, 3.0, 8);
  for (let i = 0; i < 6; i++) {
    g.add(mesh(colGeo, M.redColumn, -3.3 + i * 1.32, bodyY + 1.5, 2.58));
  }
  for (const sx of [-1, 1]) {
    for (const z of [-1.4, 1.4]) {
      g.add(mesh(colGeo, M.redColumn, sx * 3.75, bodyY + 1.5, z));
    }
  }

  // 下檐斗拱
  addBrackets(g, {
    xHalf: 3.65, zFront: 2.6, zHalf: 1.95, xSide: 3.86, topY: bodyY + 3.0,
    frontCount: 11, sideCount: 6, scale: 1.0
  });

  const lowerRoof = createRoof({
    hw: 5.25, hd: 3.55, h: 1.55, mat: M.goldRoof, ridgeRatio: .55, detailed: true, seg: 6
  });
  lowerRoof.position.y = bodyY + 3.0;
  g.add(lowerRoof);

  g.add(mesh(new THREE.BoxGeometry(4.7, 1.2, 2.9), M.redWall, 0, bodyY + 4.95, 0));
  g.add(mesh(new THREE.BoxGeometry(4.85, .16, 3.05), M.gold, 0, bodyY + 5.5, 0));
  for (const x of [-1.3, 0, 1.3]) {
    g.add(mesh(new THREE.PlaneGeometry(.36, .54), M.window, x, bodyY + 4.95, 1.46));
  }

  // 上檐斗拱
  addBrackets(g, {
    xHalf: 2.15, zFront: 1.47, zHalf: 1.1, xSide: 2.36, topY: bodyY + 5.58,
    frontCount: 7, sideCount: 4, scale: .65
  });

  const upperRoof = createRoof({
    hw: 3.8, hd: 2.55, h: 1.55, mat: M.goldRoof, ridgeRatio: .55, detailed: true, seg: 6
  });
  upperRoof.position.y = bodyY + 5.58;
  g.add(upperRoof);

  g.add(mesh(new THREE.SphereGeometry(.2, 12, 12), M.goldBright, 0, bodyY + 7.25, 0));
  g.add(mesh(new THREE.PlaneGeometry(2.6, .6825), plaqueMaterial('凌霄宝殿'), 0, bodyY + 2.55, 2.78));
  g.userData.palaceName = '凌霄宝殿';

  return g;
}

function createPeachTree(scale = 1, color = 0xf0a6b5) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.06, .1, .95, 6), M.trunk, 0, .475, 0));
  const c = new THREE.Color(color);
  const crownMat = new THREE.MeshStandardMaterial({
    color, roughness: .8, metalness: 0, emissive: c.clone().multiplyScalar(.28), emissiveIntensity: .4, flatShading: true
  });
  for (const [x, y, z, r] of [[0, 1.25, 0, .55], [.38, 1.05, .15, .42], [-.35, 1.1, -.12, .44]]) {
    g.add(mesh(new THREE.SphereGeometry(r, 8, 6), crownMat, x, y, z));
  }
  g.scale.setScalar(scale);
  return g;
}

function createHouse(scale = 1) {
  const g = new THREE.Group();
  const sh = mesh(new THREE.PlaneGeometry(1.7, 1.3), M.shadow, 0, .008, 0);
  sh.rotation.x = -Math.PI / 2;
  sh.raycast = () => {};
  g.add(sh);
  g.add(mesh(new THREE.BoxGeometry(1.1, .55, .8), M.marble, 0, .28, 0));
  g.add(mesh(new THREE.BoxGeometry(1.18, .06, .88), M.gold, 0, .52, 0));
  const roof = createRoof({ hw: .75, hd: .56, h: .38, mat: M.jadeRoof, ridgeRatio: .45, detailed: false, seg: 3 });
  roof.position.y = .55;
  g.add(roof);
  g.add(mesh(new THREE.PlaneGeometry(.22, .33), doorMaterial(0xffc36b), 0, .28, .41));
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.PlaneGeometry(.18, .22), M.window, sx * .37, .33, .412));
  }
  g.scale.setScalar(scale);
  return g;
}

function sideColor(kind) {
  return kind === 'stars' ? 0xb9a7f0 : kind === 'moon' ? 0xbfe0ff : kind === 'sun' ? 0xffb45e : 0x86d2b4;
}

function createSidePalace(kind, plaque = null) {
  const g = new THREE.Group();
  if (plaque) g.userData.palaceName = plaque;

  const rock = mesh(new THREE.CylinderGeometry(2.2, .45, 1.5, 9, 1), M.rock, 0, -.75, 0);
  rock.rotation.y = kind.length * .7;
  g.add(rock);
  g.add(mesh(new THREE.CylinderGeometry(2.35, 2.2, .22, 20), M.earthTop, 0, .11, 0));
  addFlatRing(g, 2.0, 2.32, .24, sideColor(kind), .3);

  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xdfe7ff, roughness: 1, metalness: 0, transparent: true, opacity: .12, flatShading: true, depthWrite: false
  });
  for (const [dx, dy, dz, s] of [[1.9, -.2, .5, 1.1], [-1.8, -.25, .8, 1.2], [.4, -.45, -1.7, 1.25], [-1.4, -.55, -1.0, 1.0]]) {
    const b = mesh(new THREE.SphereGeometry(1, 7, 5), cloudMat, dx, dy, dz);
    b.scale.set(s * 1.6, s * .55, s * 1.15);
    g.add(b);
  }

  const roofMat = kind === 'moon' ? M.lightRoof : kind === 'sun' ? M.goldRoof : kind === 'stars' ? M.violetRoof : M.jadeRoof;
  const p = createPavilion({
    w: 1.8, h: 1.55, roofH: 1.1, roofMat, bodyMat: M.marble, detailed: true,
    tiers: kind === 'sun' ? 1 : 2, columnMat: M.gold, doorColor: 0xffe0a0, plaque
  });
  p.position.y = .22;
  p.scale.setScalar(.82);
  g.add(p);

  if (kind === 'moon') {
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0xe7f2ff, roughness: .4, metalness: .1, emissive: 0x9cc9ff, emissiveIntensity: .9
    });
    const moon = mesh(new THREE.SphereGeometry(.95, 24, 24), moonMat, 1.75, 2.7, -.85);
    g.add(moon);
    const gl = glowSprite(0x9cc9ff, 5.5, 5.5, .6);
    gl.position.copy(moon.position);
    g.add(gl);
  } else if (kind === 'sun') {
    const sunMat = new THREE.MeshStandardMaterial({
      color: 0xffc46a, roughness: .35, metalness: .1, emissive: 0xff8a2a, emissiveIntensity: 1.4
    });
    const sun = mesh(new THREE.SphereGeometry(.8, 24, 24), sunMat, 1.7, 2.6, -.9);
    g.add(sun);
    const gl = glowSprite(0xffb04a, 6.5, 6.5, .65);
    gl.position.copy(sun.position);
    g.add(gl);
  } else if (kind === 'stars') {
    const starMat = new THREE.MeshBasicMaterial({ color: 0xd7e4ff });
    const pts = [[1.6, 2.6, -.8], [.9, 3.3, -.4], [.2, 2.9, -1.1], [-1.1, 3.0, -.5], [-1.5, 2.3, -1.0], [.6, 2.1, -1.3]];
    for (const [x, y, z] of pts) {
      g.add(mesh(new THREE.SphereGeometry(.11, 8, 8), starMat, x, y, z));
      const gl = glowSprite(0xbfd4ff, 1.7, 1.7, .6);
      gl.position.set(x, y, z);
      g.add(gl);
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p)));
    const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x9cb6ff, transparent: true, opacity: .35 }));
    line.raycast = () => {};
    g.add(line);
  } else {
    const extra = createPavilion({
      w: 1.2, h: 1.1, roofH: .8, roofMat: M.goldRoof, bodyMat: M.marble, detailed: false, columnMat: M.gold
    });
    extra.position.set(1.6, .22, -1.0);
    extra.rotation.y = .5;
    g.add(extra);
  }

  const gl = glowSprite(sideColor(kind), 6, 2.8, .28);
  gl.position.set(0, .8, 0);
  g.add(gl);
  return g;
}

/* ============================================================
   五层场景
   ============================================================ */
function buildDaluo() {
  const g = new THREE.Group();

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x2a2414, roughness: .35, metalness: .65, emissive: 0x6b4c14, emissiveIntensity: .65
  });
  g.add(mesh(new THREE.CylinderGeometry(6.9, 5.9, .55, 72), baseMat, 0, -.28, 0));
  addFlatRing(g, 5.8, 6.72, .012, 0xffe2a0, .42);
  addFlatRing(g, 2.6, 2.75, .016, 0xffe2a0, .3);

  const underGlow = glowSprite(0xffd98a, 16, 8, .26);
  underGlow.position.set(0, 1.2, 0);
  g.add(underGlow);

  addCloud(g, 0xffe4b0, 22, 6, .1, 0, -.4, 0, { speed: .06, amp: 1.6, phase: .5 });
  addCloud(g, 0xffe8c0, 16, 4.5, .12, 4.5, .6, 3.5, { speed: .05, amp: 1.4, phase: 2.3 });
  addCloud(g, 0xd9c0ff, 18, 5, .1, -4.5, 1.2, -3, { speed: .045, amp: 1.5, phase: 3.6 });
  addCloud(g, 0xfff0cf, 12, 3.5, .16, 5.4, .1, 6.0, { speed: .045, amp: 1.3, phase: 4.4 });
  addCloud(g, 0xffe6b8, 11, 3.2, .14, -5.6, .2, 5.2, { speed: .04, amp: 1.2, phase: 5.1 });

  // 莲台
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xf6e0a8, roughness: .32, metalness: .2, emissive: 0xa97828, emissiveIntensity: .85
  });
  const petals = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), petalMat, 18);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 2.25, .42, Math.cos(a) * 2.25);
    dummy.rotation.set(-.38, a, 0);
    dummy.scale.set(.3, .075, .74);
    dummy.updateMatrix();
    petals.setMatrixAt(i, dummy.matrix);
  }
  petals.instanceMatrix.needsUpdate = true;
  petals.raycast = () => {};
  g.add(petals);

  // 三清宫殿
  const bodyMats = [
    M.marble,
    new THREE.MeshStandardMaterial({ color: 0x7cc8b5, roughness: .4, metalness: .2, emissive: 0x0c3a31, emissiveIntensity: .5 }),
    new THREE.MeshStandardMaterial({ color: 0xe6c98f, roughness: .45, metalness: .3, emissive: 0x3a2a0d, emissiveIntensity: .4 })
  ];
  const angles = [.55, 2.65, 4.75];
  angles.forEach((a, i) => {
    const p = createPavilion({
      w: 2.0, h: 2.2, roofH: 1.4, roofMat: M.goldRoof, bodyMat: bodyMats[i],
      detailed: true, tiers: 1, columnMat: M.gold, doorColor: 0xffe0a0,
      plaque: ['玉清殿', '上清殿', '太清殿'][i],
      palaceName: ['清微天 · 玉清境', '禹余天 · 上清境', '大赤天 · 太清境'][i]
    });
    p.position.set(Math.sin(a) * 4.6, .08, Math.cos(a) * 4.6);
    p.rotation.y = a;
    g.add(p);

    const gl = glowSprite(0xffe2a0, 4.4, 2.4, .32);
    gl.position.set(p.position.x, .9, p.position.z);
    g.add(gl);
  });

  // 中央光柱
  const stemMat = new THREE.MeshBasicMaterial({
    color: 0xffe2a0, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const stem = mesh(new THREE.CylinderGeometry(.07, .16, 3.9, 10), stemMat, 0, 2.35, 0);
  stem.raycast = () => {};
  g.add(stem);

  // 大罗宝珠
  const orbY = 4.55;
  g.add(mesh(new THREE.SphereGeometry(.78, 24, 24), M.goldBright, 0, orbY, 0));
  const orbGlow = glowSprite(0xffe3a4, 10, 10, .7);
  orbGlow.position.set(0, orbY, 0);
  g.add(orbGlow);
  const orbGlow2 = glowSprite(0xffefc4, 4.5, 4.5, .85);
  orbGlow2.position.set(0, orbY, 0);
  g.add(orbGlow2);

  // 浑天仪金环
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xffe2a0, transparent: true, opacity: .65, blending: THREE.AdditiveBlending, depthWrite: false
  });
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.position.y = orbY;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35 + i * .38, .035, 8, 96), haloMat);
    ring.rotation.x = i === 0 ? Math.PI / 2 : .45 + i * .35;
    ring.rotation.y = i * .8;
    ring.raycast = () => {};
    pivot.add(ring);
    g.add(pivot);
    spinners.push({ obj: pivot, axis: 'y', speed: [.18, -.14, .11][i] });
  }

  // 顶天光柱
  const topBeam = mesh(new THREE.CylinderGeometry(.035, .035, 2.6, 6), stemMat, 0, orbY + 1.65, 0);
  topBeam.raycast = () => {};
  g.add(topBeam);

  addCloud(g, 0xd9c28c, 26, 7, .1, 0, -1.2, 0, { speed: .07, amp: 2.4, phase: .4 });
  addCloud(g, 0x8f7cc9, 20, 6, .07, 3, -1.8, -4, { speed: .05, amp: 1.5, phase: 1.8 });
  return g;
}

function buildSifan() {
  const g = new THREE.Group();

  addFlatRing(g, 9.3, 9.48, -1.0, 0xb9a7f0, .16);

  const islands = [[.75, 1.05], [2.35, 1.25], [3.95, .95], [5.55, 1.15]];
  islands.forEach(([angle, yUp], idx) => {
    const ig = new THREE.Group();
    ig.position.set(Math.sin(angle) * 7.9, yUp, Math.cos(angle) * 7.9);
    ig.rotation.y = angle;
    g.add(ig);

    const discMat = new THREE.MeshStandardMaterial({
      color: 0x5b5580, roughness: .75, metalness: .15, emissive: 0x241a45, emissiveIntensity: .4
    });
    ig.add(mesh(new THREE.CylinderGeometry(2.25, 1.2, .5, 10), discMat, 0, -.25, 0));
    addFlatRing(ig, 2.15, 2.38, .02, 0xb9a7f0, .4);

    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xd8d2ff, roughness: 1, metalness: 0, transparent: true, opacity: .16, flatShading: true, depthWrite: false
    });
    for (const [dx, dy, dz, s] of [[1.8, -.1, .6, 1.1], [-1.7, -.05, .7, 1.2], [.5, -.2, -1.5, 1.3], [-1.2, -.3, -1.1, 1.0], [2.2, -.35, -.6, .9]]) {
      const blob = mesh(new THREE.SphereGeometry(1, 7, 5), cloudMat, dx, dy, dz);
      blob.scale.set(s * 1.7, s * .55, s * 1.2);
      ig.add(blob);
    }

    const pav = createPavilion({
      w: 1.75, h: 1.5, roofH: 1.0, roofMat: idx % 2 ? M.violetRoof : M.goldRoof,
      bodyMat: M.marble, detailed: true, tiers: idx === 1 ? 2 : 1, columnMat: M.gold, doorColor: 0xd9c8ff,
      plaque: ['常融天', '玉隆天', '梵度天', '贾奕天'][idx]
    });
    pav.position.y = .25;
    ig.add(pav);

    const gl = glowSprite(0xb9a7f0, 5.2, 2.6, .35);
    gl.position.set(0, .7, 0);
    ig.add(gl);
    ig.add(cloudSprite(0xcdc4ff, 6.5, 2.6, .12, 0, -.4, 0));
  });

  // 中央悬浮明灯
  const centerY = 2.25;
  g.add(mesh(new THREE.SphereGeometry(.3, 16, 16), M.goldBright, 0, centerY, 0));
  const cg = glowSprite(0xcbb8ff, 5.5, 5.5, .55);
  cg.position.set(0, centerY, 0);
  g.add(cg);
  const pivot = new THREE.Group();
  pivot.position.y = centerY;
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xd1c2ff, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1.0, .03, 6, 64), haloMat);
  ringMesh.rotation.x = Math.PI / 2.6;
  ringMesh.raycast = () => {};
  pivot.add(ringMesh);
  g.add(pivot);
  spinners.push({ obj: pivot, axis: 'y', speed: .16 });

  addCloud(g, 0x6d7fc0, 28, 8, .13, 0, -1.6, 0, { speed: .07, amp: 2.2, phase: 1.2 });
  addCloud(g, 0x9c8be0, 20, 5.5, .09, -3, -2.0, 5, { speed: .05, amp: 1.5, phase: 2.6 });
  addCloud(g, 0xb7a4f0, 20, 5, .09, 4, .2, -4, { speed: .05, amp: 1.6, phase: 4.1 });
  addCloud(g, 0x8f84d6, 18, 5, .09, 2, 1.8, 5, { speed: .04, amp: 1.3, phase: 5.3 });
  addCloud(g, 0xd8cbff, 12, 3.5, .14, -5.0, .6, 6.2, { speed: .05, amp: 1.2, phase: 4.7 });
  addCloud(g, 0xc2b4f5, 11, 3.2, .12, 6.2, .8, 5.0, { speed: .045, amp: 1.1, phase: 5.8 });
  return g;
}

function buildSanjie() {
  const g = new THREE.Group();

  const levels = [
    { y: 0, radius: 7.8, count: 6, w: 1.55, h: 1.25, roofH: .85, roofMat: M.goldRoof, bodyMat: M.marble, accent: 0xf0a6a6, phase: 0,
      names: ['太皇黄曾天', '太明玉完天', '清明何童天', '玄胎平育天', '元明文举天', '七曜摩夷天'] },
    { y: 2.45, radius: 10.4, count: 18, w: 1.15, h: .95, roofH: .68, roofMat: M.cyanRoof, bodyMat: M.marble, accent: 0x7cc4e8, phase: .1,
      names: ['虚无越衡天', '太极蒙翳天', '赤明和阳天', '玄明恭华天', '耀明宗飘天', '竺落皇笳天', '虚明堂曜天', '观明端靖天', '玄恭庆甲天', '太焕极瑶天', '元载孔升天', '太安皇崖天', '显定极风天', '始黄孝芒天', '太黄翁重天', '无思江由天', '上揲阮乐天', '无极昙誓天'] },
    { y: 4.9, radius: 6.2, count: 4, w: 1.3, h: 1.65, roofH: .95, roofMat: M.lightRoof, bodyMat: M.ghostBody, accent: 0xbfe6fa, phase: .3,
      names: ['皓庭霄度天', '渊通元洞天', '翰宠妙成天', '秀乐禁上天'] }
  ];

  levels.forEach((lv, li) => {
    const ringMat = new THREE.MeshBasicMaterial({
      color: lv.accent, transparent: true, opacity: .35, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide
    });
    const flat = mesh(new THREE.RingGeometry(lv.radius - 1.4, lv.radius + 1.25, 96), ringMat, 0, lv.y - .5, 0);
    flat.rotation.x = -Math.PI / 2;
    flat.raycast = () => {};
    g.add(flat);

    const torus = mesh(new THREE.TorusGeometry(lv.radius + 1.1, .035, 6, 128), ringMat, 0, lv.y - .45, 0);
    torus.rotation.x = Math.PI / 2;
    torus.raycast = () => {};
    g.add(torus);

    for (let i = 0; i < lv.count; i++) {
      const a = i / lv.count * Math.PI * 2 + lv.phase;
      const p = createPavilion({
        w: lv.w, h: lv.h, roofH: lv.roofH, roofMat: lv.roofMat, bodyMat: lv.bodyMat,
        detailed: false, columnMat: M.gold, doorColor: 0xffd08a
      });
      p.position.set(Math.sin(a) * lv.radius, lv.y, Math.cos(a) * lv.radius);
      p.rotation.y = a;
      p.userData.palaceName = lv.names[i];
      g.add(p);
    }

    addCloud(g, 0x6fa8d6, lv.radius * 3.4, 2.8, .11, 0, lv.y - .9, 0, {
      speed: .045, amp: 1.6, phase: li * 1.7
    });
    addCloud(g, lv.accent, lv.radius * 2.6, 2.2, .085, lv.radius * .55, lv.y + .6, -lv.radius * .55, {
      speed: .05, amp: 1.4, phase: li * 2.3 + 1.1
    });
    addCloud(g, 0xd8ecff, lv.radius * 2.2, 2.0, .1, -lv.radius * .45, lv.y + .2, lv.radius * .55, {
      speed: .045, amp: 1.3, phase: li * 1.9 + .7
    });
  });

  const centerGlow = glowSprite(0x7cc4e8, 14, 9, .12);
  centerGlow.position.set(0, 2.4, 0);
  g.add(centerGlow);

  return g;
}

function createGardenPond({ name, radius = 1.8, color = 0x2a8fb0, accent = 0x7cc4e8, glow = 0x5fc8e8, lilies = 5 } = {}) {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  const waterMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false });
  const water = mesh(new THREE.CylinderGeometry(radius, radius, .06, 36), waterMat, 0, .03, 0);
  water.raycast = () => {};
  g.add(water);
  const rim = mesh(new THREE.TorusGeometry(radius + .08, .07, 6, 56), M.gold, 0, .06, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  const gl = glowSprite(glow, radius * 3.2, radius * 1.6, .22);
  gl.position.set(0, .22, 0);
  g.add(gl);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e7a63, roughness: .8 });
  const blossomA = new THREE.MeshStandardMaterial({ color: 0xf2a8b8, roughness: .7, emissive: 0x4a202a, emissiveIntensity: .35 });
  const blossomB = new THREE.MeshStandardMaterial({ color: 0xd8b0ff, roughness: .7, emissive: 0x30204a, emissiveIntensity: .35 });
  for (let i = 0; i < lilies; i++) {
    const a = i / lilies * Math.PI * 2 + .4;
    const rr = radius * (.35 + (i % 3) * .16);
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    g.add(mesh(new THREE.CylinderGeometry(.26, .26, .025, 8), leafMat, x, .075, z));
    g.add(mesh(new THREE.SphereGeometry(.1, 8, 6), i % 2 ? blossomB : blossomA, x, .16, z));
  }
  return g;
}

function createJadeForest(name = '琼林') {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  const pav = createPavilion({
    w: 1.25, h: 1.0, roofH: .78, roofMat: M.jadeRoof, bodyMat: M.marble,
    detailed: false, columnMat: M.gold, plaque: name
  });
  pav.position.y = .06;
  g.add(pav);
  const colors = [0x6fcfb5, 0x8fe0c4, 0xd9e6a8, 0xf0d18a, 0xa7e0cf];
  const trees = [[-2.0, .4, .95], [1.9, .6, .9], [-1.6, -1.5, .9], [1.5, -1.6, 1.0], [.3, 2.1, .85], [2.3, -.7, .8], [-2.4, -.8, .8]];
  trees.forEach(([x, z, sc], i) => {
    const tree = createPeachTree(sc, colors[i % colors.length]);
    tree.position.set(x, .02, z);
    tree.rotation.y = i * 1.1;
    g.add(tree);
  });
  const gl = glowSprite(0x86d2b4, 7, 3, .25);
  gl.position.set(0, .8, 0);
  g.add(gl);
  return g;
}

function createRitualTerrace(name = '瑶台') {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  g.add(mesh(new THREE.CylinderGeometry(2.5, 2.75, .28, 36), M.marble, 0, .14, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.85, 2.0, .28, 36), M.marble, 0, .42, 0));
  addFlatRing(g, 2.3, 2.5, .3, 0xf0d18a, .35);
  addFlatRing(g, 1.7, 1.87, .58, 0xf0d18a, .3);
  const rail = mesh(new THREE.TorusGeometry(2.42, .035, 6, 64), M.gold, 0, .78, 0);
  rail.rotation.x = Math.PI / 2;
  g.add(rail);
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.04, .05, .62, 6), M.gold, 16);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 2.42, .47, Math.sin(a) * 2.42);
    dummy.updateMatrix();
    posts.setMatrixAt(i, dummy.matrix);
  }
  posts.instanceMatrix.needsUpdate = true;
  g.add(posts);
  for (let st = 0; st < 4; st++) {
    g.add(mesh(new THREE.BoxGeometry(1.2, .07, .34), M.marble, 0, .28 - st * .06, 2.5 + st * .28));
  }
  g.add(mesh(new THREE.CylinderGeometry(.36, .48, .28, 16), M.gold, 0, .7, 0));
  g.add(mesh(new THREE.SphereGeometry(.3, 18, 18), M.goldBright, 0, 1.13, 0));
  const gl = glowSprite(0xb7f0e0, 5.0, 5.0, .55);
  gl.position.set(0, 1.15, 0);
  g.add(gl);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0xb7f0e0, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false });
  const halo = mesh(new THREE.TorusGeometry(.65, .025, 6, 48), haloMat, 0, 1.15, 0);
  halo.rotation.x = Math.PI / 2.7;
  halo.raycast = () => {};
  g.add(halo);
  return g;
}

function createTrainingGround(name = '校仙场') {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  g.add(mesh(new THREE.CylinderGeometry(2.35, 2.5, .14, 32), M.marble, 0, .07, 0));
  addFlatRing(g, 2.05, 2.3, .15, 0xf0a878, .28);
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.04, .05, .55, 6), M.gold, 16);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 2.35, .27, Math.sin(a) * 2.35);
    dummy.updateMatrix();
    posts.setMatrixAt(i, dummy.matrix);
  }
  posts.instanceMatrix.needsUpdate = true;
  g.add(posts);
  const rail = mesh(new THREE.TorusGeometry(2.35, .03, 6, 56), M.gold, 0, .55, 0);
  rail.rotation.x = Math.PI / 2;
  g.add(rail);

  const rackPositions = [-1.0, 1.0];
  for (const rx of rackPositions) {
    const rg = new THREE.Group();
    rg.position.set(rx, .14, -1.55);
    rg.add(mesh(new THREE.BoxGeometry(.06, .95, .06), M.darkRed, -.55, .48, 0));
    rg.add(mesh(new THREE.BoxGeometry(.06, .95, .06), M.darkRed, .55, .48, 0));
    rg.add(mesh(new THREE.BoxGeometry(1.25, .07, .07), M.gold, 0, .82, 0));
    for (let i = 0; i < 3; i++) {
      const sx = -.35 + i * .35;
      rg.add(mesh(new THREE.CylinderGeometry(.02, .02, 1.55, 5), M.gold, sx, .78, .05));
      rg.add(mesh(new THREE.ConeGeometry(.045, .22, 6), M.goldBright, sx, 1.65, .05));
    }
    g.add(rg);
  }

  const flagMat = new THREE.MeshStandardMaterial({ color: 0xa3261e, roughness: .7, metalness: 0, emissive: 0x3a0805, emissiveIntensity: .35, side: THREE.DoubleSide });
  for (const [fx, fz] of [[-1.9, .8], [1.9, .8]]) {
    g.add(mesh(new THREE.CylinderGeometry(.03, .04, 2.2, 5), M.gold, fx, 1.24, fz));
    const flag = mesh(new THREE.PlaneGeometry(.55, .36), flagMat, fx + .3, 2.05, fz);
    flag.rotation.y = .3;
    g.add(flag);
    g.add(mesh(new THREE.SphereGeometry(.055, 8, 8), M.goldBright, fx, 2.36, fz));
  }
  const gl = glowSprite(0xf0a878, 5.2, 2.6, .22);
  gl.position.set(0, .8, 0);
  g.add(gl);
  return g;
}

function createCommandPlatform(name = '点将台') {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  g.add(mesh(new THREE.CylinderGeometry(2.05, 2.25, .3, 28), M.marble, 0, .15, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.55, 1.7, .3, 28), M.marble, 0, .45, 0));
  addFlatRing(g, 1.85, 2.05, .31, 0xf0a878, .32);
  addFlatRing(g, 1.4, 1.58, .61, 0xf0a878, .3);
  const rail = mesh(new THREE.TorusGeometry(1.98, .03, 6, 48), M.gold, 0, .8, 0);
  rail.rotation.x = Math.PI / 2;
  g.add(rail);
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.035, .045, .62, 6), M.gold, 12);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 1.98, .5, Math.sin(a) * 1.98);
    dummy.updateMatrix();
    posts.setMatrixAt(i, dummy.matrix);
  }
  posts.instanceMatrix.needsUpdate = true;
  g.add(posts);
  for (let st = 0; st < 4; st++) {
    g.add(mesh(new THREE.BoxGeometry(1.0, .07, .32), M.marble, 0, .3 - st * .065, 2.15 + st * .28));
  }
  const drum = mesh(new THREE.CylinderGeometry(.46, .46, .32, 20), M.redWall, 0, 1.2, 0);
  drum.rotation.x = Math.PI / 2;
  g.add(drum);
  for (const z of [-.17, .17]) {
    g.add(mesh(new THREE.TorusGeometry(.46, .04, 6, 28), M.gold, 0, 1.2, z));
  }
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.BoxGeometry(.07, .62, .07), M.darkRed, sx * .55, .9, 0));
  }
  const flagMat = new THREE.MeshStandardMaterial({ color: 0xa3261e, roughness: .7, metalness: 0, emissive: 0x3a0805, emissiveIntensity: .35, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    const x = Math.cos(a) * 1.72;
    const z = Math.sin(a) * 1.72;
    g.add(mesh(new THREE.CylinderGeometry(.028, .035, 2.2, 5), M.gold, x, 1.1, z));
    const flag = mesh(new THREE.PlaneGeometry(.5, .36), flagMat, x + .26, 1.85, z);
    flag.rotation.y = i * 1.2;
    g.add(flag);
    g.add(mesh(new THREE.SphereGeometry(.06, 8, 8), M.goldBright, x, 2.24, z));
  }
  const gl = glowSprite(0xffc08a, 6, 3, .24);
  gl.position.set(0, 1.2, 0);
  g.add(gl);
  return g;
}

function createMinistry(name, { roofMat = M.goldRoof, bodyMat = M.marble, accent = 0xffd27a, detailed = false } = {}) {
  const g = new THREE.Group();
  g.userData.palaceName = name;
  g.add(mesh(new THREE.CylinderGeometry(2.5, .5, 1.3, 9, 1), M.rock, 0, -.85, 0));
  g.add(mesh(new THREE.CylinderGeometry(2.6, 2.45, .24, 20), M.earthTop, 0, .12, 0));
  addFlatRing(g, 2.35, 2.6, .25, accent, .4);
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xdfe7ff, roughness: 1, metalness: 0, transparent: true, opacity: .14, flatShading: true, depthWrite: false });
  for (const [dx, dy, dz, sc] of [[1.8, -.2, .6, 1.0], [-1.7, -.3, .7, 1.1], [.4, -.5, -1.6, 1.15]]) {
    const b = mesh(new THREE.SphereGeometry(1, 7, 5), cloudMat, dx, dy, dz);
    b.scale.set(sc * 1.5, sc * .5, sc * 1.1);
    g.add(b);
  }
  const p = createPavilion({
    w: 2.3, h: 1.55, roofH: 1.05, roofMat, bodyMat, detailed, tiers: 1,
    columnMat: M.gold, doorColor: 0xffe0a0, plaque: name
  });
  p.position.y = .24;
  g.add(p);
  const gl = glowSprite(accent, 5.4, 2.5, .28);
  gl.position.set(0, .85, 0);
  g.add(gl);
  g.add(cloudSprite(0xdfe7ff, 6.5, 2.6, .1, 0, -.5, 0));
  return g;
}

function buildTianting() {
  const g = new THREE.Group();

  // 浮空仙城基座
  const under = mesh(new THREE.CylinderGeometry(15.4, 4.2, 4.8, 28, 2), M.rock, 0, -2.8, 0);
  under.rotation.y = .3;
  g.add(under);
  g.add(mesh(new THREE.CylinderGeometry(16.0, 16.6, .8, 96, 1), M.marble, 0, -.4, 0));

  addFlatRing(g, 15.35, 15.85, .012, 0xd8b56b, .38);
  addFlatRing(g, 14.2, 14.6, .014, 0xd8b56b, .2);
  addFlatRing(g, 6.0, 6.2, .014, 0xd8b56b, .24);

  // 回廊栏杆
  const rail = mesh(new THREE.TorusGeometry(15.55, .055, 6, 180), M.gold, 0, .72, 0);
  rail.rotation.x = Math.PI / 2;
  g.add(rail);
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.07, .09, .72, 6), M.gold, 44);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 44; i++) {
    const a = i / 44 * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 15.55, .36, Math.sin(a) * 15.55);
    dummy.updateMatrix();
    posts.setMatrixAt(i, dummy.matrix);
  }
  posts.instanceMatrix.needsUpdate = true;
  g.add(posts);

  // 御道红毯
  const carpetMat = new THREE.MeshStandardMaterial({ color: 0x6f1d1a, roughness: .92 });
  const carpet = mesh(new THREE.PlaneGeometry(2.5, 5.6), carpetMat, 0, .024, 9.4);
  carpet.rotation.x = -Math.PI / 2;
  carpet.raycast = () => {};
  g.add(carpet);
  for (const sx of [-1, 1]) {
    g.add(mesh(new THREE.BoxGeometry(.06, .01, 5.6), M.gold, sx * 1.25, .03, 9.4));
  }

  // 四门
  const gateS = createGate({ scale: 1.15, plaque: '南天门' });
  gateS.position.set(0, 0, 14.2);
  g.add(gateS);
  const gateN = createGate({ scale: .98, plaque: '北天门' });
  gateN.position.set(0, 0, -14.2);
  gateN.rotation.y = Math.PI;
  g.add(gateN);
  const gateE = createGate({ scale: .98, plaque: '东天门' });
  gateE.position.set(14.2, 0, 0);
  gateE.rotation.y = Math.PI / 2;
  g.add(gateE);
  const gateW = createGate({ scale: .98, plaque: '西天门' });
  gateW.position.set(-14.2, 0, 0);
  gateW.rotation.y = -Math.PI / 2;
  g.add(gateW);

  // 凌霄宝殿
  const grand = createGrandHall();
  grand.position.set(0, 0, .3);
  g.add(grand);

  // 通明殿
  const tongming = createPavilion({
    w: 2.7, h: 1.9, roofH: 1.35, roofMat: M.goldRoof, bodyMat: M.redWall,
    detailed: true, tiers: 1, columnMat: M.redColumn, plaque: '通明殿'
  });
  tongming.position.set(0, 0, -7.0);
  g.add(tongming);

  // 灵官殿
  const lingguan = createPavilion({
    w: 2.0, h: 1.5, roofH: 1.05, roofMat: M.goldRoof, bodyMat: M.redWall,
    detailed: true, columnMat: M.redColumn, plaque: '灵官殿'
  });
  lingguan.position.set(8.2, 0, 3.2);
  lingguan.rotation.y = .35;
  g.add(lingguan);

  // 七仙阁
  const qixian = createPavilion({
    w: 1.6, h: 1.3, roofH: .95, roofMat: M.jadeRoof, bodyMat: M.marble,
    detailed: true, tiers: 2, columnMat: M.gold, plaque: '七仙阁'
  });
  qixian.position.set(-8.4, 0, -4.4);
  qixian.rotation.y = .35;
  g.add(qixian);

  // 披香殿
  const pixiang = createPavilion({
    w: 2.4, h: 1.8, roofH: 1.3, roofMat: M.goldRoof, bodyMat: M.marble,
    detailed: true, tiers: 1, columnMat: M.gold, plaque: '披香殿'
  });
  pixiang.position.set(-10.6, 0, -.6);
  pixiang.rotation.y = -.3;
  g.add(pixiang);

  // 瑶池仙阙
  const yaochiGroup = new THREE.Group();
  yaochiGroup.userData.palaceName = '瑶池仙阙';
  yaochiGroup.position.set(-9.0, 0, 3.6);
  const pool = mesh(new THREE.CircleGeometry(2.8, 48), M.water, 0, .022, 0);
  pool.rotation.x = -Math.PI / 2;
  pool.raycast = () => {};
  yaochiGroup.add(pool);
  const poolRing = mesh(new THREE.TorusGeometry(2.85, .06, 6, 64), M.gold, 0, .06, 0);
  poolRing.rotation.x = Math.PI / 2;
  yaochiGroup.add(poolRing);
  const yaochi = createPavilion({
    w: 1.4, h: 1.25, roofH: .95, roofMat: M.jadeRoof, bodyMat: M.marble,
    detailed: true, columnMat: M.gold, plaque: '瑶池仙阙'
  });
  yaochi.position.set(0, .12, 0);
  yaochiGroup.add(yaochi);
  const lotusLeaf = new THREE.MeshStandardMaterial({ color: 0x2e7a63, roughness: .8 });
  const lotusPink = new THREE.MeshStandardMaterial({ color: 0xf2a8b8, roughness: .7, emissive: 0x4a202a, emissiveIntensity: .35 });
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + .3;
    const lx = Math.cos(a) * 1.95;
    const lz = Math.sin(a) * 1.95;
    yaochiGroup.add(mesh(new THREE.CylinderGeometry(.28, .28, .025, 8), lotusLeaf, lx, .06, lz));
    yaochiGroup.add(mesh(new THREE.SphereGeometry(.115, 8, 6), lotusPink, lx, .16, lz));
  }
  g.add(yaochiGroup);

  // 蟠桃园
  const peachGarden = new THREE.Group();
  peachGarden.position.set(8.4, 0, -4.6);
  peachGarden.userData.palaceName = '蟠桃园';
  g.add(peachGarden);
  const peachPav = createPavilion({
    w: 1.5, h: 1.2, roofH: .9, roofMat: M.goldRoof, bodyMat: M.redWall,
    detailed: true, columnMat: M.redColumn, plaque: '蟠桃园'
  });
  peachPav.position.set(0, .05, 0);
  peachGarden.add(peachPav);
  const treePos = [[-1.8, 1.2, .9], [1.6, 1.4, 1.0], [-1.4, -1.5, .95], [1.9, -1.1, .9], [-.2, 1.9, .8], [2.5, .6, .85], [-2.4, 1.8, .8]];
  treePos.forEach(([x, z, sc], i) => {
    const tree = createPeachTree(sc);
    tree.position.set(x, .02, z);
    tree.rotation.y = i * 1.3;
    peachGarden.add(tree);
  });

  // 朝廊、值房、奏事阁
  for (const sx of [-1, 1]) {
    const corridor = createCorridor(3.2);
    corridor.position.set(sx * 4.6, 0, 7.6);
    corridor.rotation.y = Math.PI / 2;
    g.add(corridor);
  }
  const zhifang = createPavilion({
    w: 1.8, h: 1.4, roofH: 1.0, roofMat: M.goldRoof, bodyMat: M.redWall,
    detailed: true, columnMat: M.redColumn, plaque: '值房'
  });
  zhifang.position.set(-9.0, 0, 9.3);
  zhifang.rotation.y = .4;
  g.add(zhifang);
  const zoushi = createPavilion({
    w: 1.8, h: 1.4, roofH: 1.0, roofMat: M.jadeRoof, bodyMat: M.redWall,
    detailed: true, columnMat: M.redColumn, plaque: '奏事阁'
  });
  zoushi.position.set(-12.0, 0, 7.0);
  zoushi.rotation.y = .5;
  g.add(zoushi);

  // 点将台、校仙场
  const command = createCommandPlatform('点将台');
  command.position.set(11.8, 0, 5.4);
  g.add(command);
  const training = createTrainingGround('校仙场');
  training.position.set(8.4, 0, 9.6);
  training.rotation.y = -.4;
  g.add(training);

  // 内宫仙苑：灵沼、琼林、瑶台、流霞池
  const lingzhao = createGardenPond({ name: '灵沼', radius: 1.9, color: 0x2a8fb0, accent: 0x7cc4e8, glow: 0x5fc8e8, lilies: 6 });
  lingzhao.position.set(-12.5, 0, -4.6);
  g.add(lingzhao);
  const qionglin = createJadeForest('琼林');
  qionglin.position.set(-10.4, 0, -8.2);
  g.add(qionglin);
  const yaotai = createRitualTerrace('瑶台');
  yaotai.position.set(-5.6, 0, -11.2);
  g.add(yaotai);
  const liuxia = createGardenPond({ name: '流霞池', radius: 1.65, color: 0x5a4aa8, accent: 0xf0a6d8, glow: 0xd8a0ff, lilies: 5 });
  liuxia.position.set(12.0, 0, -7.6);
  g.add(liuxia);

  // 御道宫灯
  for (const [x, y, z] of [[-2.9, 0, 10.9], [2.9, 0, 10.9], [-2.9, 0, 8.2], [2.9, 0, 8.2], [-2.6, 0, 5.85], [2.6, 0, 5.85]]) {
    const lantern = createLantern(1);
    lantern.position.set(x, y, z);
    g.add(lantern);
  }

  // 中央诸司府衙（环列于外环）
  const ministries = [
    { name: '雷部', a: .62, roofMat: M.goldRoof, bodyMat: M.darkRed, accent: 0xffd27a, detailed: true },
    { name: '水部', a: .98, roofMat: M.cyanRoof, bodyMat: M.marble, accent: 0x7cc4e8 },
    { name: '火部', a: 1.34, roofMat: M.redRoof, bodyMat: M.darkRed, accent: 0xf0805a },
    { name: '风部', a: 1.70, roofMat: M.tealRoof, bodyMat: M.marble, accent: 0x86d2b4 },
    { name: '雨部', a: 2.06, roofMat: M.blueRoof, bodyMat: M.darkWall, accent: 0x7fa8ff },
    { name: '三官署', a: 2.42, roofMat: M.goldRoof, bodyMat: M.redWall, accent: 0xf0d18a },
    { name: '天曹功过司', a: 2.78, roofMat: M.orangeRoof, bodyMat: M.darkWall, accent: 0xf0a878 },
    { name: '司命府', a: 3.14, roofMat: M.violetRoof, bodyMat: M.marble, accent: 0xcbb6ff },
    { name: '禄籍司', a: 3.50, roofMat: M.jadeRoof, bodyMat: M.marble, accent: 0x86d2b4 },
    { name: '财库司', a: 3.86, roofMat: M.goldRoof, bodyMat: M.redWall, accent: 0xffd27a },
    { name: '寿星府', a: 4.22, roofMat: M.orangeRoof, bodyMat: M.marble, accent: 0xffc08a },
    { name: '月老殿', a: 4.58, roofMat: M.pinkRoof, bodyMat: M.redWall, accent: 0xf4a6c2 },
    { name: '文书台', a: 4.94, roofMat: M.blueRoof, bodyMat: M.marble, accent: 0x9cc9ff },
    { name: '传旨阁', a: 5.30, roofMat: M.goldRoof, bodyMat: M.redWall, accent: 0xffdf9a },
    { name: '斗部', a: 5.66, roofMat: M.violetRoof, bodyMat: M.darkWall, accent: 0xb9a7f0, detailed: true }
  ];
  const officeRingR = 22.8;
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffdf9a, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const officeRing = mesh(new THREE.TorusGeometry(officeRingR, .06, 6, 180), ringMat, 0, -1.05, 0);
  officeRing.rotation.x = Math.PI / 2;
  officeRing.raycast = () => {};
  g.add(officeRing);
  for (const m of ministries) {
    const office = createMinistry(m.name, { ...m, detailed: true });
    office.position.set(Math.sin(m.a) * officeRingR, -.6, Math.cos(m.a) * officeRingR);
    office.rotation.y = m.a;
    g.add(office);
  }

  // 近郊独立仙宫
  const sides = [
    { kind: 'stars', angle: .92, r: 29.2, y: .8 },
    { kind: 'moon', angle: 2.4, r: 29.2, y: 1.1 },
    { kind: 'sun', angle: 4.0, r: 29.2, y: .8 },
    { kind: 'other', angle: 5.5, r: 29.2, y: .95 }
  ];
  const sideNames = { stars: '斗牛宫', moon: '广寒月宫', sun: '太阳宫', other: '真人别馆' };
  sides.forEach(s => {
    const sp = createSidePalace(s.kind, sideNames[s.kind]);
    sp.position.set(Math.sin(s.angle) * s.r, s.y, Math.cos(s.angle) * s.r);
    sp.rotation.y = s.angle;
    g.add(sp);
    addCloud(g, 0x92a0c9, 10, 3.5, .09, sp.position.x, s.y - 1.2, sp.position.z, { speed: .05, amp: 1.2, phase: s.angle });
  });

  // 其他星府、仙府
  const extraIsles = [
    { name: '星府', a: 1.65, roofMat: M.goldRoof, bodyMat: M.marble, accent: 0xffd27a },
    { name: '仙府', a: 3.20, roofMat: M.cyanRoof, bodyMat: M.marble, accent: 0x7cc4e8 }
  ];
  for (const m of extraIsles) {
    const isle = createMinistry(m.name, m);
    isle.position.set(Math.sin(m.a) * 28.6, -.2, Math.cos(m.a) * 28.6);
    isle.rotation.y = m.a;
    g.add(isle);
  }

  // 平台边缘的小灯
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2 + .1;
    const gl = glowSprite(0xffd28a, .9, .9, .55);
    gl.position.set(Math.sin(a) * 15.2, .95, Math.cos(a) * 15.2);
    g.add(gl);
  }

  // 云气
  addCloud(g, 0xffc98a, 42, 9, .08, 0, 1.5, 2, { speed: .06, amp: 2, phase: .8 });
  addCloud(g, 0x7f8fc9, 38, 9, .07, 0, -3.0, -3, { speed: .04, amp: 1.8, phase: 2.2 });
  addCloud(g, 0xffd9a3, 32, 7, .07, 0, 2.4, 8, { speed: .05, amp: 2, phase: 2.8 });
  addCloud(g, 0x9bb3e0, 40, 9, .07, 0, -3.6, -8, { speed: .035, amp: 2, phase: 3.8 });
  addCloud(g, 0xffe6bd, 18, 5, .14, -13, -1.0, 13.0, { speed: .05, amp: 2, phase: .4 });
  addCloud(g, 0xffedcc, 19, 5, .13, 13, -1.2, 13.0, { speed: .045, amp: 1.8, phase: 2.1 });
  addCloud(g, 0xfff2d8, 24, 5, .11, 0, -3.4, 8.0, { speed: .04, amp: 2.2, phase: 4.0 });
  addCloud(g, 0xd9c8ff, 16, 4.5, .09, -2, 2.6, 17.0, { speed: .05, amp: 1.6, phase: 5.2 });

  return g;
}

const xjLabelMats = new Map();
function textSprite(text, color = 0xffe6b0, height = .7) {
  const key = `${text}|${color}`;
  let mat = xjLabelMats.get(key);
  if (!mat) {
    const font = '700 52px "Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = font;
    const tw = probe.measureText(text).width;
    const c = document.createElement('canvas');
    c.width = Math.ceil(tw + 52);
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const x = 2, y = 2, w = c.width - 4, h = c.height - 4, r = 22;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    const bg = ctx.createLinearGradient(0, 0, 0, 96);
    bg.addColorStop(0, 'rgba(7,11,22,.84)');
    bg.addColorStop(1, 'rgba(7,11,22,.62)');
    ctx.fillStyle = bg;
    ctx.fill();
    const hex = `#${(color >>> 0).toString(16).padStart(6, '0')}`;
    ctx.strokeStyle = hex;
    ctx.globalAlpha = .55;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.shadowColor = 'rgba(0,0,0,.9)';
    ctx.shadowBlur = 6;
    ctx.fillStyle = hex;
    ctx.fillText(text, c.width / 2, 51);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    xjLabelMats.set(key, mat);
  }
  const sp = new THREE.Sprite(mat);
  const img = mat.map.image;
  sp.scale.set(height * (img.width / img.height), height, 1);
  sp.raycast = () => {};
  return sp;
}

const xjFigureMats = new Map();
function figureMat(color) {
  if (!xjFigureMats.has(color)) {
    xjFigureMats.set(color, new THREE.MeshStandardMaterial({
      color, roughness: .46, metalness: .18, emissive: color, emissiveIntensity: .1
    }));
  }
  return xjFigureMats.get(color);
}

function createDeity({ name = null, robe = 0x9e352c, trim = 0xffd27a, skin = 0xf0d7b0, scale = .8, style = 'official', halo = true } = {}) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.15, .19, .05, 10), M.marbleDim, 0, .025, 0));
  g.add(mesh(new THREE.CylinderGeometry(.085, .2, .47, 8), figureMat(robe), 0, .29, 0));
  const belt = mesh(new THREE.TorusGeometry(.125, .016, 5, 14), M.gold, 0, .37, 0);
  belt.rotation.x = Math.PI / 2;
  g.add(belt);
  g.add(mesh(new THREE.SphereGeometry(.085, 10, 8), figureMat(skin), 0, .6, 0));
  if (style === 'emperor') {
    g.add(mesh(new THREE.CylinderGeometry(.07, .085, .12, 8), figureMat(0x252430), 0, .72, 0));
    g.add(mesh(new THREE.BoxGeometry(.3, .028, .15), M.gold, 0, .79, 0));
  } else if (style === 'official') {
    g.add(mesh(new THREE.CylinderGeometry(.075, .088, .12, 8), figureMat(0x1f2230), 0, .72, 0));
    g.add(mesh(new THREE.BoxGeometry(.23, .024, .12), M.gold, 0, .785, 0));
  } else if (style === 'helmet') {
    g.add(mesh(new THREE.ConeGeometry(.105, .17, 8), M.gold, 0, .74, 0));
  } else {
    g.add(mesh(new THREE.CylinderGeometry(.092, .105, .09, 8), figureMat(0x4b3c2e), 0, .71, 0));
  }
  if (halo) {
    const gl = glowSprite(trim, .8, .8, .28);
    gl.position.set(0, .52, -.14);
    g.add(gl);
  }
  g.scale.setScalar(scale);
  if (name) g.userData.palaceName = name;
  return g;
}

function createShrine({ name = null, w = .44, h = .36, roofH = .28, roofMat = M.jadeRoof, bodyMat = M.redWall, glow = 0xffc36b, baseMat = M.marbleDim, scale = 1, portal = true, fire = false } = {}) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(w * 1.45, .09, w * 1.2), baseMat, 0, .045, 0));
  g.add(mesh(new THREE.BoxGeometry(w, h, w * .78), bodyMat, 0, .09 + h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w * 1.02, .025, w * .8), M.gold, 0, .09 + h - .0125, 0));
  const frontZ = w * .39 + .012;
  if (portal) g.add(mesh(new THREE.PlaneGeometry(w * .34, h * .58), doorMaterial(glow), 0, .09 + h * .5, frontZ));
  const roof = createRoof({ hw: w * .76, hd: w * .62, h: roofH, mat: roofMat, ridgeRatio: .45, detailed: false, seg: 3 });
  roof.position.y = .09 + h;
  g.add(roof);
  const gl = glowSprite(glow, w * 1.5, w * 1.1, .25);
  gl.position.set(0, .09 + h * .55, frontZ + .08);
  g.add(gl);
  if (fire) {
    const fl = glowSprite(0xff7a2e, w * .95, w * .95, .55);
    fl.position.set(0, .08, w * .5);
    g.add(fl);
  }
  g.scale.setScalar(scale);
  if (name) g.userData.palaceName = name;
  return g;
}

const xjPlanetMats = new Map();
function planetMat(color) {
  if (!xjPlanetMats.has(color)) {
    xjPlanetMats.set(color, new THREE.MeshStandardMaterial({
      color, roughness: .3, metalness: .35, emissive: color, emissiveIntensity: .55
    }));
  }
  return xjPlanetMats.get(color);
}

function createPlanet(name, glyph, color, x, z, r, ringed = false) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.userData.palaceName = name;
  g.add(mesh(new THREE.CylinderGeometry(.17, .23, .46, 10), M.marble, 0, .23, 0));
  const baseRing = mesh(new THREE.TorusGeometry(.235, .02, 6, 24), M.gold, 0, .46, 0);
  baseRing.rotation.x = Math.PI / 2;
  g.add(baseRing);
  const orbY = .46 + r + .16;
  g.add(mesh(new THREE.SphereGeometry(r, 18, 14), planetMat(color), 0, orbY, 0));
  if (ringed) {
    const ring = mesh(new THREE.TorusGeometry(r * 1.75, .025, 6, 32), M.gold, 0, orbY, 0);
    ring.rotation.x = Math.PI / 2.35;
    ring.rotation.z = .3;
    g.add(ring);
  }
  const gl = glowSprite(color, r * 5.5, r * 5.5, .35);
  gl.position.set(0, orbY, 0);
  g.add(gl);
  const lab = textSprite(glyph, color, .48);
  lab.position.set(0, orbY + r + .42, 0);
  g.add(lab);
  return g;
}

function buildXiajie() {
  const g = new THREE.Group();
  const baseY = .82;

  // 浮空大陆
  g.add(mesh(new THREE.CylinderGeometry(13, 11.2, 1.3, 28, 2), M.earthTop, 0, .15, 0));
  g.add(mesh(new THREE.CylinderGeometry(11.2, 2.0, 4.6, 20, 2), M.rock, 0, -2.7, 0));
  addFlatRing(g, 12.5, 12.9, .81, 0x86d2b4, .14);

  // ===== 诸天星辰 =====
  const starsG = new THREE.Group();
  starsG.userData.palaceName = '诸天星辰';
  starsG.position.set(5.8, baseY, 4.4);
  g.add(starsG);

  // 诸天小星官
  const starOfficialG = new THREE.Group();
  starOfficialG.userData.palaceName = '诸天小星官';
  starsG.add(starOfficialG);
  addFlatRing(starOfficialG, 1.25, 1.48, .03, 0xb9a7f0, .35);
  const starTower = createPavilion({
    w: 1.35, h: 1.2, roofH: .9, roofMat: M.violetRoof, bodyMat: M.darkWall,
    detailed: false, columnMat: M.gold, doorColor: 0xd9c8ff
  });
  starTower.scale.setScalar(.86);
  starOfficialG.add(starTower);
  for (const [x, z] of [[-1.25, .55], [1.15, .8], [-.95, -1.05], [1.15, -.75]]) {
    const d = createDeity({ robe: 0x3f3f78, trim: 0xbfd4ff, scale: .55, style: 'official' });
    d.position.set(x, .03, z);
    starOfficialG.add(d);
  }
  const starOfficialLabel = textSprite('小星官', 0xbfd4ff, .62);
  starOfficialLabel.position.set(0, 2.5, -.1);
  starOfficialG.add(starOfficialLabel);

  // 五星
  const planetDefs = [
    ['金星', '金', 0xffe7a8, -2.90, 1.40, .24],
    ['木星', '木', 0x86e6a8, -1.45, 2.55, .28],
    ['水星', '水', 0x7fd4ff, .15, 3.10, .22],
    ['火星', '火', 0xff8a6a, 1.70, 2.55, .25],
    ['土星', '土', 0xf0c27a, 2.95, 1.35, .30, true]
  ];
  for (const [name, glyph, color, x, z, r, ringed] of planetDefs) starsG.add(createPlanet(name, glyph, color, x, z, r, ringed));

  // 群星
  const clusterG = new THREE.Group();
  clusterG.userData.palaceName = '群星';
  clusterG.position.set(2.35, 0, -1.75);
  starsG.add(clusterG);
  clusterG.add(mesh(new THREE.CylinderGeometry(.46, .62, .18, 12), M.marbleDim, 0, .09, 0));
  const arm1 = mesh(new THREE.TorusGeometry(.55, .022, 6, 36), M.gold, 0, 1.0, 0);
  arm1.rotation.x = 1.1; arm1.rotation.y = .4; clusterG.add(arm1);
  const arm2 = mesh(new THREE.TorusGeometry(.42, .018, 6, 32), M.goldBright, 0, 1.0, 0);
  arm2.rotation.x = -.9; arm2.rotation.z = .5; clusterG.add(arm2);
  const clusterPts = [
    [-1.2, .8, 0], [-.5, 1.5, .4], [.2, .9, -.3], [.8, 1.7, .2], [1.4, .8, -.2],
    [.3, .3, .5], [-.7, .2, -.5], [.9, 2.4, -.5], [-.1, 2.6, .5], [1.6, 1.4, .6], [-1.5, 1.6, -.4]
  ];
  const starGeos = [];
  for (const [x, y, z] of clusterPts) {
    const s = new THREE.SphereGeometry(.075, 8, 8);
    s.translate(x, y, z);
    starGeos.push(s);
    const gl = glowSprite(0xbfd4ff, .9, .9, .55);
    gl.position.set(x, y, z);
    clusterG.add(gl);
  }
  const starMesh = new THREE.Mesh(mergeGeometries(starGeos), new THREE.MeshStandardMaterial({
    color: 0xdfe8ff, roughness: .3, metalness: .2, emissive: 0x9db8ff, emissiveIntensity: 1.3
  }));
  clusterG.add(starMesh);
  const starLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(clusterPts.slice(0, 8).map(p => new THREE.Vector3(...p))),
    new THREE.LineBasicMaterial({ color: 0x9cb6ff, transparent: true, opacity: .35 })
  );
  starLine.raycast = () => {};
  clusterG.add(starLine);
  const clusterLabel = textSprite('群星', 0xbfd4ff, .66);
  clusterLabel.position.set(0, 3.05, 0);
  clusterG.add(clusterLabel);

  // ===== 山川四海 =====
  const landG = new THREE.Group();
  landG.userData.palaceName = '山川四海';
  landG.position.set(-5.8, baseY, 4.0);
  g.add(landG);

  // 五岳
  const fivePeaksG = new THREE.Group();
  fivePeaksG.userData.palaceName = '五岳大帝';
  landG.add(fivePeaksG);
  const peaks = [
    [-2.7, .9, 1.15, 3.5, M.mountain],
    [-1.9, -2.0, 1.0, 3.0, M.mountainDark],
    [.2, -2.6, .95, 2.7, M.mountain],
    [-3.3, -1.1, .85, 2.3, M.mountainDark],
    [-.9, -.5, .8, 2.1, M.mountain]
  ];
  for (const [x, z, r, h, mm] of peaks) {
    fivePeaksG.add(mesh(new THREE.ConeGeometry(r, h, 6, 1), mm, x, h / 2, z));
    fivePeaksG.add(mesh(new THREE.ConeGeometry(r * .34, h * .24, 6, 1), M.marble, x, h - h * .12, z));
  }
  const fivePeaksLabel = textSprite('五岳大帝', 0xc8f0d0, .7);
  fivePeaksLabel.position.set(-1.5, 4.15, -.3);
  landG.add(fivePeaksLabel);

  const yueHall = createPavilion({
    w: .9, h: .8, roofH: .6, roofMat: M.goldRoof, bodyMat: M.redWall,
    detailed: false, columnMat: M.gold, doorColor: 0xffd28a, plaque: '五岳殿', palaceName: '五岳大帝'
  });
  yueHall.scale.setScalar(.68);
  yueHall.position.set(-2.8, .02, 2.5);
  landG.add(yueHall);

  // 四海
  const lakeMat = new THREE.MeshPhysicalMaterial({
    color: 0x2a86a8, roughness: .14, metalness: .35, clearcoat: .7,
    transparent: true, opacity: .72, emissive: 0x0b3347, emissiveIntensity: .45, depthWrite: false
  });
  const water = mesh(new THREE.CylinderGeometry(2.5, 2.5, .07, 36), lakeMat, 2.0, .02, 1.4);
  water.raycast = () => {};
  landG.add(water);
  const waterLobe = mesh(new THREE.CylinderGeometry(1.35, 1.35, .065, 28), lakeMat, 3.5, .02, 2.5);
  waterLobe.raycast = () => {};
  landG.add(waterLobe);
  const rippleMat = new THREE.MeshBasicMaterial({ color: 0xa8ecff, transparent: true, opacity: .22 });
  for (const [r, x, z] of [[1.1, 2.0, 1.4], [1.75, 2.0, 1.4], [.75, 3.5, 2.5]]) {
    const ripple = mesh(new THREE.TorusGeometry(r, .014, 5, 32), rippleMat, x, .065, z);
    ripple.rotation.x = Math.PI / 2;
    ripple.raycast = () => {};
    landG.add(ripple);
  }
  const waterGlow = glowSprite(0x4db8d8, 6.8, 3.4, .2);
  waterGlow.position.set(2.1, .12, 1.6);
  landG.add(waterGlow);

  const dragonDefs = [
    ['东海龙王', '东海', M.cyanRoof, 4.85, 1.4, -Math.PI / 2, 0x6fe0ff],
    ['南海龙王', '南海', M.redRoof, 2.0, 4.25, Math.PI, 0xff9a7a],
    ['西海龙王', '西海', M.lightRoof, -.85, 1.4, Math.PI / 2, 0xffffff],
    ['北海龙王', '北海', M.darkRoof, 2.0, -1.4, 0, 0xb0a0ff]
  ];
  for (const [name, short, roofMat, x, z, ry, door] of dragonDefs) {
    const d = createPavilion({
      w: .46, h: .4, roofH: .32, roofMat, bodyMat: M.marble,
      detailed: false, columnMat: M.gold, doorColor: door, palaceName: name
    });
    d.scale.setScalar(.78);
    d.position.set(x, .03, z);
    d.rotation.y = ry;
    landG.add(d);
    const lab = textSprite(short, 0xbfe8ff, .5);
    lab.position.set(x, 1.0, z);
    landG.add(lab);
  }
  const dragonLabel = textSprite('四海龙王', 0xbfe8ff, .64);
  dragonLabel.position.set(2.0, 1.35, 1.9);
  landG.add(dragonLabel);

  // 山河溪流
  const riverCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.9, .07, -.2),
    new THREE.Vector3(-1.1, .07, .35),
    new THREE.Vector3(-.25, .07, .75),
    new THREE.Vector3(.75, .07, 1.0)
  ]);
  const river = new THREE.Mesh(
    new THREE.TubeGeometry(riverCurve, 28, .105, 5, false),
    new THREE.MeshStandardMaterial({ color: 0x2f8fb5, roughness: .25, metalness: .35, emissive: 0x0f3c55, emissiveIntensity: .55 })
  );
  river.raycast = () => {};
  landG.add(river);

  const hebo = createDeity({ name: '河伯', robe: 0x2f6f9e, trim: 0x8fe6ff, scale: .72, style: 'official' });
  hebo.position.set(-.6, .04, .55);
  landG.add(hebo);
  const heboLabel = textSprite('河伯', 0x9fe8ff, .6);
  heboLabel.position.set(-.6, 1.05, .55);
  landG.add(heboLabel);

  const lake = mesh(new THREE.CylinderGeometry(.62, .62, .05, 24), lakeMat, -.25, .02, 3.45);
  lake.raycast = () => {};
  landG.add(lake);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + .4;
    const pad = mesh(new THREE.CylinderGeometry(.13, .13, .02, 8), basicMat(0x3f8d6a), Math.cos(a) * .38 - .25, .06, Math.sin(a) * .38 + 3.45);
    pad.raycast = () => {};
    landG.add(pad);
  }
  const hushen = createDeity({ name: '湖神', robe: 0x2d7d88, trim: 0xa8f0ff, scale: .68, style: 'cap' });
  hushen.position.set(-.25, .06, 3.45);
  landG.add(hushen);
  const hushenLabel = textSprite('湖神', 0xa8f0ff, .6);
  hushenLabel.position.set(-.25, 1.1, 3.45);
  landG.add(hushenLabel);

  const shanshen = createDeity({ name: '山神', robe: 0x3d7a53, trim: 0xc8f0a0, scale: .72, style: 'cap' });
  shanshen.position.set(-1.25, .04, 2.95);
  landG.add(shanshen);
  const shanshenLabel = textSprite('山神', 0xc8f0a0, .6);
  shanshenLabel.position.set(-1.25, 1.15, 2.95);
  landG.add(shanshenLabel);

  // ===== 幽冥地界 =====
  const darkG = new THREE.Group();
  darkG.userData.palaceName = '幽冥地界';
  darkG.position.set(5.4, baseY, -4.9);
  g.add(darkG);
  const spires = [[-3.1, -2.9, 1.0, 3.3], [3.1, -2.9, 1.0, 3.0], [-3.2, 2.5, .85, 2.4], [3.2, 2.5, .85, 2.2]];
  for (const [x, z, r, h] of spires) {
    darkG.add(mesh(new THREE.ConeGeometry(r, h, 6, 1), M.rockDark, x, h / 2, z));
  }
  const yinPath = mesh(new THREE.PlaneGeometry(.6, 4.4), new THREE.MeshBasicMaterial({ color: 0x4a2a2e, transparent: true, opacity: .75 }), 0, .03, .05);
  yinPath.rotation.x = -Math.PI / 2;
  yinPath.raycast = () => {};
  darkG.add(yinPath);

  const darkGate = createGate({
    scale: .42, roofMat: M.darkRoof, bodyMat: M.darkWall, portalColor: 0xff5a4a, plaque: '鬼门关'
  });
  darkGate.position.set(0, .02, 2.2);
  darkG.add(darkGate);

  // 十殿阎罗（左右各五殿，合并渲染）
  const kingsG = new THREE.Group();
  kingsG.userData.palaceName = '十殿阎罗';
  darkG.add(kingsG);
  const kingBase = [], kingBody = [], kingRoof = [], kingTrim = [], kingDoor = [];
  const KS = .6;
  for (let col = 0; col < 5; col++) {
    const z = -.1;
    for (const side of [-1, 1]) {
      const x = side * (1.55 + col * .58);
      const ry = 0;
      const place = (arr, geo) => {
        geo.rotateY(ry);
        geo.translate(x, 0, z);
        arr.push(geo);
      };
      const b = new THREE.BoxGeometry(.68 * KS, .07 * KS, .5 * KS); b.translate(0, .035 * KS, 0); place(kingBase, b);
      const body = new THREE.BoxGeometry(.5 * KS, .42 * KS, .32 * KS); body.translate(0, .28 * KS, 0); place(kingBody, body);
      const roof = makeHipRoofGeometry(.46 * KS, .38 * KS, .28 * KS, .45, 3); roof.translate(0, .49 * KS, 0); place(kingRoof, roof);
      const trim = new THREE.BoxGeometry(.28 * KS, .03 * KS, .05 * KS); trim.translate(0, .79 * KS, 0); place(kingTrim, trim);
      const door = new THREE.PlaneGeometry(.16 * KS, .24 * KS); door.translate(0, .3 * KS, .162 * KS); place(kingDoor, door);
    }
  }
  kingsG.add(new THREE.Mesh(mergeGeometries(kingBase), M.marbleDim));
  kingsG.add(new THREE.Mesh(mergeGeometries(kingBody), M.darkWall));
  kingsG.add(new THREE.Mesh(mergeGeometries(kingRoof), M.darkRoof));
  kingsG.add(new THREE.Mesh(mergeGeometries(kingTrim), M.gold));
  kingsG.add(new THREE.Mesh(mergeGeometries(kingDoor), new THREE.MeshBasicMaterial({ color: 0xffa070, transparent: true, opacity: .85 })));
  const kingLabel = textSprite('十殿阎罗', 0xffb09a, .66);
  kingLabel.position.set(2.74, 1.2, -.1);
  darkG.add(kingLabel);

  // 东岳大帝
  const eastHall = createPavilion({
    w: 1.45, h: 1.08, roofH: .8, roofMat: M.darkRoof, bodyMat: M.darkWall,
    detailed: true, tiers: 2, columnMat: M.gold, doorColor: 0xffb060, plaque: '东岳殿', palaceName: '东岳大帝'
  });
  eastHall.scale.setScalar(.68);
  eastHall.position.set(0, .02, -2.35);
  darkG.add(eastHall);
  const eastLabel = textSprite('东岳大帝', 0xffb09a, .78);
  eastLabel.position.set(0, 2.85, -2.35);
  darkG.add(eastLabel);

  // 判官
  for (const [x, robe] of [[-1.05, 0x3b4c78], [1.05, 0x5c2a2a]]) {
    const j = createDeity({ name: '判官', robe, trim: 0x9fe8ff, scale: .82, style: 'official' });
    j.position.set(x, .04, -1.35);
    darkG.add(j);
  }
  const judgeLabel = textSprite('判官', 0x9fe8ff, .6);
  judgeLabel.position.set(1.05, 1.35, -1.35);
  darkG.add(judgeLabel);

  // 阴兵
  const armyG = new THREE.Group();
  armyG.userData.palaceName = '阴兵';
  darkG.add(armyG);
  const bodyGeos = [], headGeos = [], spearGeos = [];
  for (let i = 0; i < 5; i++) {
    const z = 1.5 - i * .26;
    for (const side of [-1, 1]) {
      const x = side * 1.55;
      const b = new THREE.CylinderGeometry(.05, .07, .28, 6); b.translate(x, .14, z); bodyGeos.push(b);
      const h = new THREE.SphereGeometry(.052, 6, 5); h.translate(x, .33, z); headGeos.push(h);
      const sp = new THREE.CylinderGeometry(.012, .012, .5, 4); sp.translate(x + side * .07, .27, z + .02); spearGeos.push(sp);
    }
  }
  armyG.add(new THREE.Mesh(mergeGeometries(bodyGeos), M.ghostBody));
  armyG.add(new THREE.Mesh(mergeGeometries(headGeos), basicMat(0x9fe8d8)));
  armyG.add(new THREE.Mesh(mergeGeometries(spearGeos), M.gold));
  for (let i = 0; i < 4; i++) {
    const gl = glowSprite(0x7fffd0, .9, .9, .25);
    gl.position.set((i % 2 ? 1 : -1) * .62, .1, 1.2 - Math.floor(i / 2) * .55);
    armyG.add(gl);
  }
  const armyLabel = textSprite('阴兵', 0x9fe8d8, .6);
  armyLabel.position.set(-1.55, 1.05, .95);
  darkG.add(armyLabel);

  const ghostMat = new THREE.MeshBasicMaterial({ color: 0x8fffe0 });
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const x = Math.sin(a) * 2.7;
    const z = Math.cos(a) * 1.9;
    const y = 1.9 + (i % 3) * .5;
    const ghost = mesh(new THREE.SphereGeometry(.07, 6, 6), ghostMat, x, y, z);
    ghost.raycast = () => {};
    darkG.add(ghost);
    floaters.push({ obj: ghost, baseY: y, amp: .18 + (i % 2) * .1, speed: .7 + i * .07, phase: i * 1.1 });
    const gl = glowSprite(0x6fffd0, 1.4, 1.4, .5);
    gl.position.set(x, y, z);
    darkG.add(gl);
    floaters.push({ obj: gl, baseY: y, amp: .18 + (i % 2) * .1, speed: .7 + i * .07, phase: i * 1.1 });
  }
  const redGlow = glowSprite(0xff5a4a, 7, 5.5, .18);
  redGlow.position.set(0, 1.6, 0);
  darkG.add(redGlow);

  // ===== 凡界基层 =====
  const villageG = new THREE.Group();
  villageG.userData.palaceName = '凡界基层';
  villageG.position.set(-5.4, baseY, -4.9);
  g.add(villageG);
  const houses = [
    [-1.8, .4, .9, .4], [-.6, 1.4, .85, -.3], [.9, .7, 1.0, .15], [1.9, -.6, .8, -.5],
    [-1.2, -1.4, .9, .2], [.4, -1.6, .8, .6], [-2.1, -1.0, .75, .3]
  ];
  houses.forEach(([x, z, s, ry]) => {
    const h = createHouse(s);
    h.position.set(x, .02, z);
    h.rotation.y = ry;
    villageG.add(h);
  });

  // 城隍庙
  const cityGod = createPavilion({
    w: .95, h: .86, roofH: .62, roofMat: M.jadeRoof, bodyMat: M.redWall,
    detailed: false, columnMat: M.gold, doorColor: 0xffd28a, plaque: '城隍庙', palaceName: '城隍'
  });
  cityGod.scale.setScalar(.82);
  cityGod.position.set(2.2, .02, 1.7);
  villageG.add(cityGod);
  const cityLabel = textSprite('城隍', 0xffe0a0, .7);
  cityLabel.position.set(2.2, 1.75, 1.7);
  villageG.add(cityLabel);

  // 土地庙
  const landTemple = createShrine({
    name: '土地', w: .42, h: .34, roofH: .27, roofMat: M.jadeRoof, bodyMat: M.marbleDim, glow: 0xa8e6b0, scale: .95
  });
  landTemple.position.set(-2.4, .02, 2.3);
  villageG.add(landTemple);
  const landLabel = textSprite('土地', 0xa8e6b0, .62);
  landLabel.position.set(-2.4, 1.05, 2.3);
  villageG.add(landLabel);

  // 灶君
  const zaoGod = createShrine({
    name: '灶君', w: .42, h: .32, roofH: .24, roofMat: M.redRoof, bodyMat: M.marble, glow: 0xff9a4a, scale: .95, fire: true
  });
  zaoGod.position.set(-.5, .02, 2.5);
  villageG.add(zaoGod);
  const zaoLabel = textSprite('灶君', 0xffb07a, .62);
  zaoLabel.position.set(-.5, 1.0, 2.5);
  villageG.add(zaoLabel);

  // 各路地方小神
  const localGodsG = new THREE.Group();
  localGodsG.userData.palaceName = '各路地方小神';
  villageG.add(localGodsG);
  const localDefs = [
    [-2.7, -2.2, M.orangeRoof, 0xffd08a],
    [-.2, -2.8, M.blueRoof, 0x9cc9ff],
    [2.5, -2.3, M.cyanRoof, 0x8fe6ff],
    [1.2, 2.6, M.pinkRoof, 0xffb0c8]
  ];
  for (const [x, z, roofMat, glow] of localDefs) {
    const sh = createShrine({ w: .36, h: .3, roofH: .24, roofMat, bodyMat: M.marble, glow, scale: .9 });
    sh.position.set(x, .02, z);
    localGodsG.add(sh);
  }
  const localLabel = textSprite('地方小神', 0xffd08a, .68);
  localLabel.position.set(-.1, 1.1, -2.85);
  villageG.add(localLabel);

  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + .5;
    const gl = glowSprite(0xffc27a, 1.9, 1.9, .45);
    gl.position.set(Math.cos(a) * 2.1, .8, Math.sin(a) * 1.7);
    villageG.add(gl);
  }

  // 底部云海
  addCloud(g, 0x6fa7a0, 38, 10, .13, 0, -4.8, 0, { speed: .05, amp: 2.6, phase: .3 });
  addCloud(g, 0x7a8fc9, 28, 8, .08, -2, -5.6, 4, { speed: .035, amp: 1.8, phase: 1.7 });
  addCloud(g, 0x5f9c91, 24, 7, .08, 4, -5.2, -5, { speed: .04, amp: 1.6, phase: 2.9 });
  addCloud(g, 0x62b7a1, 24, 7, .08, -5, -4.4, -6, { speed: .045, amp: 1.5, phase: 4.3 });
  addCloud(g, 0x7e93cf, 22, 6, .09, 6, -3.8, 6, { speed: .04, amp: 1.8, phase: 5.1 });
  addCloud(g, 0xbfe8d8, 16, 4.5, .13, -8.5, -1.6, 8.0, { speed: .05, amp: 1.8, phase: .9 });
  addCloud(g, 0xcfeee2, 17, 4.5, .12, 8.5, -1.8, 7.8, { speed: .045, amp: 1.6, phase: 2.5 });
  addCloud(g, 0xa5d9c9, 22, 5, .1, 0, -3.6, 4.5, { speed: .04, amp: 2.0, phase: 4.2 });

  return g;
}

/* ============================================================
   下界 · 幽冥地府（五层审判与轮回）
   ============================================================ */
function buildDifu() {
  const g = new THREE.Group();
  const baseY = .8;
  const ST = {
    1: [0, 14.0],
    2: [-13.316, 4.326],
    3: [-8.228, -11.326],
    4: [8.228, -11.326],
    5: [13.316, 4.326]
  };
  const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: .78, metalness: .18, ...opts });
  const mats = {
    basalt: mat(0x181420, { roughness: .9, metalness: .12 }),
    plaza: mat(0x241d31, { roughness: .8, metalness: .18 }),
    stone: mat(0x2f2838, { roughness: .82, metalness: .18 }),
    darkStone: mat(0x16121e, { roughness: .9, metalness: .12 }),
    ice: new THREE.MeshPhysicalMaterial({
      color: 0xaeeeff, roughness: .12, metalness: .2, emissive: 0x3aa0d0, emissiveIntensity: .72,
      clearcoat: .9, clearcoatRoughness: .12, transparent: true, opacity: .9, envMapIntensity: 1.2
    }),
    iceDeep: new THREE.MeshPhysicalMaterial({
      color: 0x3c9ac7, roughness: .18, metalness: .25, emissive: 0x174f72, emissiveIntensity: .6,
      clearcoat: .7, transparent: true, opacity: .92
    }),
    fire: mat(0xff6a26, { roughness: .35, metalness: .08, emissive: 0xff4a10, emissiveIntensity: 1.8 }),
    lava: mat(0xc23a14, { roughness: .4, metalness: .1, emissive: 0xff3508, emissiveIntensity: 1.25 }),
    copper: new THREE.MeshPhysicalMaterial({
      color: 0xb8632a, roughness: .22, metalness: .88, emissive: 0x6b2406, emissiveIntensity: .75, clearcoat: .3
    }),
    steel: new THREE.MeshPhysicalMaterial({
      color: 0xc7d2df, roughness: .16, metalness: .95, emissive: 0x364654, emissiveIntensity: .28
    }),
    blackIron: mat(0x0f0e16, { roughness: .78, metalness: .4 }),
    blackVoid: mat(0x0b0914, { roughness: .6, metalness: .5, emissive: 0x2a1750, emissiveIntensity: .65 }),
    ghost: mat(0x8fe6d8, { roughness: .3, metalness: .2, emissive: 0x2c9a96, emissiveIntensity: .95, transparent: true, opacity: .72 }),
    blood: mat(0x8f3a1c, { roughness: .2, metalness: .25, emissive: 0x4a1306, emissiveIntensity: .65, transparent: true, opacity: .82 }),
    scroll: mat(0xd2bd8c, { roughness: .7, metalness: .04 }),
    pink: mat(0xf0a0b8, { roughness: .4, metalness: .1, emissive: 0x5a2030, emissiveIntensity: .4 }),
    bridge: mat(0x6a6276, { roughness: .6, metalness: .2 }),
    beam: new THREE.MeshBasicMaterial({
      color: 0xffe2a2, transparent: true, opacity: .25, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide
    })
  };
  const addTag = (parent, text, color, h, x, y, z) => {
    const s = textSprite(text, color, h);
    s.position.set(x, y, z);
    parent.add(s);
    return s;
  };
  const addHellBase = (parent, name, x, z, r = 1.15, ground = mats.darkStone) => {
    const hg = new THREE.Group();
    hg.userData.palaceName = name;
    hg.position.set(x, .02, z);
    parent.add(hg);
    hg.add(mesh(new THREE.CylinderGeometry(r, r + .07, .1, 26), ground, 0, .05, 0));
    return hg;
  };
  const makeStage = (name, x, z, groundColor, accent) => {
    const sg = new THREE.Group();
    sg.userData.palaceName = name;
    sg.position.set(x, baseY, z);
    g.add(sg);
    sg.add(mesh(new THREE.CylinderGeometry(5.06, 4.9, .16, 44), mat(groundColor, { roughness: .86, metalness: .16 }), 0, -.04, 0));
    addFlatRing(sg, 4.45, 4.82, .052, accent, .24);
    return sg;
  };
  const stageTitle = (sg, text, color) => addTag(sg, text, color, .72, 0, .5, 5.4);

  // 幽冥大陆
  g.add(mesh(new THREE.CylinderGeometry(23, 20.8, 1.3, 56, 2), mats.basalt, 0, .15, 0));
  g.add(mesh(new THREE.CylinderGeometry(20.8, 8.5, 6.4, 32, 2), M.rockDark, 0, -3.35, 0));
  addFlatRing(g, 21.3, 22.85, .812, 0xff5a3a, .24);
  addFlatRing(g, 21.9, 22.7, .814, 0xb48cff, .16);

  // 五条引魂路
  for (const deg of [0, -72, -144, 144, 72]) {
    const a = THREE.MathUtils.degToRad(deg);
    const path = mesh(new THREE.BoxGeometry(.95, .05, 3.9), mats.stone, Math.sin(a) * 6.95, baseY - .02, Math.cos(a) * 6.95);
    path.rotation.y = a;
    g.add(path);
  }

  // 外围冥光 / 底部云海 / 游魂
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + .2;
    const gl = glowSprite(i % 2 ? 0xff6a3a : 0xc090ff, 5.2, 5.2, .22);
    gl.position.set(Math.sin(a) * 21.0, 1.0, Math.cos(a) * 21.3);
    g.add(gl);
  }
  addCloud(g, 0x3a244a, 42, 10, .18, 0, -3.4, 0, { speed: .04, amp: 2.8, phase: .4 });
  addCloud(g, 0x5a2a2a, 32, 8, .14, 0, -4.6, -4, { speed: .035, amp: 2.2, phase: 1.5 });
  addCloud(g, 0x2a2f55, 28, 7, .13, -8, -4.0, 6, { speed: .045, amp: 2.0, phase: 2.7 });
  addCloud(g, 0x6a3a2a, 26, 6, .12, 9, -3.2, 5, { speed: .04, amp: 1.9, phase: 3.3 });
  for (let i = 0; i < 14; i++) {
    const a = i * 2.41;
    const r = 5.5 + (i % 5) * 3.0;
    const y = .7 + (i % 4) * .95;
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    const gl = glowSprite(i % 3 === 0 ? 0xff6a3a : (i % 3 === 1 ? 0x8fe8ff : 0xc49cff), 1.15, 1.15, .32);
    gl.position.set(x, y, z);
    g.add(gl);
    floaters.push({ obj: gl, baseY: y, amp: .22 + (i % 3) * .12, speed: .5 + (i % 4) * .13, phase: i * 1.3 });
  }

  // ===== 第一层：幽冥入口 =====
  const s1 = makeStage('幽冥入口', ST[1][0], ST[1][1], 0x18242d, 0x7fdcf0);
  stageTitle(s1, '第一层 · 幽冥入口', 0x9fe8ff);

  // 酆都城外郭
  const outer = new THREE.Group();
  outer.userData.palaceName = '酆都城外郭';
  s1.add(outer);
  const wallGeos = [];
  for (const sx of [-1, 1]) {
    let b = new THREE.BoxGeometry(.42, 1.05, 4.0); b.translate(sx * 3.85, .56, .5); wallGeos.push(b);
    b = new THREE.BoxGeometry(2.85, .95, .42); b.translate(sx * 2.5, .51, 2.35); wallGeos.push(b);
    for (let i = 0; i < 4; i++) {
      b = new THREE.BoxGeometry(.34, .3, .55); b.translate(sx * 3.85, 1.2, -1.2 + i * 1.1); wallGeos.push(b);
      b = new THREE.BoxGeometry(.42, .28, .36); b.translate(sx * (1.35 + i * .72), 1.1, 2.35); wallGeos.push(b);
    }
  }
  outer.add(new THREE.Mesh(mergeGeometries(wallGeos), mats.stone));
  for (const sx of [-1, 1]) {
    const tower = createShrine({
      name: '酆都城外郭', w: .42, h: .42, roofH: .32, roofMat: M.darkRoof,
      bodyMat: M.darkWall, glow: 0xff9a6a, scale: .9
    });
    tower.position.set(sx * 3.85, 1.02, 2.2);
    outer.add(tower);
  }
  addTag(outer, '酆都城外郭', 0xc9c2e0, .64, -3.15, 2.0, .55);

  // 鬼门关
  const ghostGate = createGate({
    scale: .42, roofMat: M.darkRoof, bodyMat: M.darkWall, portalColor: 0xff5a4a, plaque: '鬼门关'
  });
  ghostGate.position.set(0, .06, 2.55);
  s1.add(ghostGate);
  addTag(s1, '鬼门关', 0xffa390, .74, 0, 2.72, 2.55);

  // 望乡台
  const wxt = new THREE.Group();
  wxt.userData.palaceName = '望乡台';
  wxt.position.set(-2.7, .02, 0);
  s1.add(wxt);
  for (let i = 0; i < 3; i++) {
    wxt.add(mesh(new THREE.CylinderGeometry(1.05 - i * .22, 1.12 - i * .22, .32, 8), i % 2 ? M.marbleDim : M.rockDark, 0, .16 + i * .32, 0));
  }
  const wxtHall = createPavilion({
    w: .72, h: .58, roofH: .46, roofMat: M.cyanRoof, bodyMat: M.darkWall,
    columnMat: M.gold, doorColor: 0xbfe8ff, plaque: '望乡台', palaceName: '望乡台'
  });
  wxtHall.scale.setScalar(.56);
  wxtHall.position.y = 1.02;
  wxt.add(wxtHall);
  wxt.add(mesh(new THREE.TorusGeometry(.34, .045, 8, 24), M.goldBright, 0, 2.06, -.02));
  const mirror = mesh(new THREE.CircleGeometry(.3, 24), new THREE.MeshBasicMaterial({
    color: 0x8fe8ff, transparent: true, opacity: .5, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false
  }), 0, 2.06, -.02);
  wxt.add(mirror);
  const wxtGlow = glowSprite(0x7fdcf0, 2.2, 2.2, .35);
  wxtGlow.position.set(0, 2.05, 0);
  wxt.add(wxtGlow);
  addTag(wxt, '望乡台', 0xbfe8ff, .76, 0, 2.85, 0);

  // 孟婆庄 / 孟婆亭
  const mpc = new THREE.Group();
  mpc.userData.palaceName = '孟婆庄';
  mpc.position.set(2.7, .02, 0);
  s1.add(mpc);
  const mpcHall = createPavilion({
    w: .76, h: .58, roofH: .46, roofMat: M.tealRoof, bodyMat: M.darkWall,
    columnMat: M.gold, doorColor: 0xffc27a, plaque: '孟婆庄', palaceName: '孟婆庄'
  });
  mpcHall.scale.setScalar(.56);
  mpcHall.position.y = .03;
  mpc.add(mpcHall);
  const potMat = mat(0x5a4636, { roughness: .45, metalness: .6 });
  mpc.add(mesh(new THREE.CylinderGeometry(.23, .16, .3, 12), potMat, -.65, .18, .85));
  const potTop = mesh(new THREE.TorusGeometry(.23, .035, 6, 20), M.gold, -.65, .34, .85);
  potTop.rotation.x = Math.PI / 2;
  mpc.add(potTop);
  mpc.add(mesh(new THREE.BoxGeometry(1.15, .08, .42), mats.scroll, .25, .16, .95));
  for (const dx of [-.3, 0, .3]) {
    mpc.add(mesh(new THREE.CylinderGeometry(.075, .05, .055, 10), M.marble, .25 + dx, .23, .95));
  }
  for (const [y, sx] of [[.72, 1.0], [.95, 1.25], [1.16, .9]]) {
    const steam = glowSprite(0xfff0d0, sx, sx, .24);
    steam.position.set(-.65, y, .85);
    mpc.add(steam);
  }
  const mengpo = createDeity({ name: '孟婆', robe: 0x6b3c64, trim: 0xa8f0ff, scale: .7, style: 'cap' });
  mengpo.position.set(-.75, .03, .35);
  mpc.add(mengpo);
  addTag(mpc, '孟婆庄 / 孟婆亭', 0xffc8a0, .7, 0, 2.1, 0);

  // 黑白无常
  const makeWuchang = (white) => {
    const w = createDeity({
      robe: white ? 0xe8e6dc : 0x16161e, trim: white ? 0xbfe8ff : 0xff8a6a,
      skin: white ? 0xe0dbd0 : 0x8a8f98, scale: .8, style: 'official', halo: false
    });
    w.userData.palaceName = '黑白无常';
    w.add(mesh(new THREE.CylinderGeometry(.09, .12, .46, 8), white ? M.marble : M.darkWall, 0, .88, 0));
    w.add(mesh(new THREE.BoxGeometry(.12, .05, .13), white ? M.darkWall : M.marble, 0, 1.11, 0));
    const chain = mesh(new THREE.CylinderGeometry(.012, .012, .75, 4), mats.steel, .2, .36, .06);
    chain.rotation.z = -.25;
    w.add(chain);
    return w;
  };
  const wcW = makeWuchang(true);
  wcW.position.set(-1.9, .02, 1.55);
  s1.add(wcW);
  const wcB = makeWuchang(false);
  wcB.position.set(-1.25, .02, 1.85);
  s1.add(wcB);
  addTag(s1, '黑白无常', 0xd8e8ff, .62, -2.0, 1.2, 3.05);

  // 牛头马面
  const makeOxHead = () => {
    const o = createDeity({ robe: 0x3d2a20, trim: 0xff9a6a, skin: 0x3a2e28, scale: .82, style: 'official', halo: false });
    o.userData.palaceName = '牛头马面';
    for (const sx of [-1, 1]) {
      const horn = mesh(new THREE.ConeGeometry(.05, .32, 5), M.marbleDim, sx * .1, .72, 0);
      horn.rotation.z = -sx * .55;
      o.add(horn);
    }
    const snout = mesh(new THREE.SphereGeometry(.075, 8, 6), mat(0x2a2420, { roughness: .6 }), 0, .57, .09);
    snout.scale.set(1, .72, 1.25);
    o.add(snout);
    return o;
  };
  const makeHorseHead = () => {
    const h = createDeity({ robe: 0x2e3340, trim: 0xd8c8a0, skin: 0x4a3a2a, scale: .82, style: 'cap', halo: false });
    h.userData.palaceName = '牛头马面';
    const muzzle = mesh(new THREE.BoxGeometry(.13, .13, .2), mat(0x3a2e24, { roughness: .6 }), 0, .57, .1);
    h.add(muzzle);
    for (const sx of [-1, 1]) {
      const ear = mesh(new THREE.ConeGeometry(.035, .15, 4), mat(0x3a2e24, { roughness: .6 }), sx * .065, .75, 0);
      ear.rotation.z = -sx * .2;
      h.add(ear);
    }
    h.add(mesh(new THREE.BoxGeometry(.035, .2, .12), M.darkWall, 0, .76, -.04));
    return h;
  };
  const ox = makeOxHead();
  ox.position.set(1.25, .02, 1.85);
  s1.add(ox);
  const horse = makeHorseHead();
  horse.position.set(1.9, .02, 1.55);
  s1.add(horse);
  addTag(s1, '牛头马面', 0xffb08a, .62, 1.6, 1.3, 2.7);

  // 阴兵鬼卒
  const soldierG = new THREE.Group();
  soldierG.userData.palaceName = '阴兵鬼卒';
  s1.add(soldierG);
  const sb = [], sh = [], ss = [];
  const soldierSpots = [[-2.65, 4.15], [-2.05, 4.5], [-2.5, 4.85], [-1.15, 4.75], [1.15, 4.75], [2.5, 4.85], [2.05, 4.5], [2.65, 4.15]];
  soldierSpots.forEach(([x, z], i) => {
    const hgt = i % 2 ? .31 : .35;
    const b = new THREE.CylinderGeometry(.05, .08, hgt, 6); b.translate(x, .07 + hgt / 2, z); sb.push(b);
    const hd = new THREE.SphereGeometry(.055, 6, 5); hd.translate(x, .07 + hgt + .04, z); sh.push(hd);
    const sp = new THREE.CylinderGeometry(.012, .012, .52, 4); sp.translate(x + (x < 0 ? -.06 : .06), .34, z + .02); ss.push(sp);
  });
  soldierG.add(new THREE.Mesh(mergeGeometries(sb), mats.ghost));
  soldierG.add(new THREE.Mesh(mergeGeometries(sh), basicMat(0x9fe8d8)));
  soldierG.add(new THREE.Mesh(mergeGeometries(ss), M.gold));
  for (let i = 0; i < 4; i++) {
    const gl = glowSprite(0x7fffd0, 1.1, 1.1, .28);
    gl.position.set((i % 2 ? 1 : -1) * 1.6, .45, 4.7 - Math.floor(i / 2) * .35);
    soldierG.add(gl);
  }
  addTag(soldierG, '阴兵鬼卒', 0x9fe8d8, .66, 0, 1.15, 4.85);

  // ===== 第二层：十殿阎罗 =====
  const s2 = makeStage('十殿阎罗', ST[2][0], ST[2][1], 0x241b2c, 0xffa878);
  stageTitle(s2, '第二层 · 十殿阎罗', 0xffb08a);
  s2.add(mesh(new THREE.BoxGeometry(.9, .04, 3.6), mats.darkStone, 0, .03, 0));
  const kingDefs = [
    ['秦广王殿', M.cyanRoof, M.darkWall, -3.9, 1.9, false, .66],
    ['楚江王殿', M.blueRoof, M.redWall, -1.95, 1.9, false, .66],
    ['宋帝王殿', M.violetRoof, M.darkWall, 0, 1.9, false, .66],
    ['五官王殿', M.tealRoof, M.redWall, 1.95, 1.9, false, .66],
    ['转轮王殿', M.jadeRoof, M.darkWall, 3.9, 1.9, true, .7],
    ['卞城王殿', M.darkRoof, M.redWall, -3.9, -2.0, false, .66],
    ['泰山王殿', M.redRoof, M.darkWall, -1.95, -2.0, false, .66],
    ['阎罗王殿', M.goldRoof, M.redWall, 0, -2.15, true, .78],
    ['都市王殿', M.darkRoof, M.darkWall, 1.95, -2.0, false, .66],
    ['平等王殿', M.blueRoof, M.redWall, 3.9, -2.0, false, .66]
  ];
  for (const [name, roofMat, bodyMat, x, z, detailed, sc] of kingDefs) {
    const hall = createPavilion({
      w: .88, h: .82, roofH: .6, roofMat, bodyMat, detailed, tiers: name === '阎罗王殿' ? 2 : 1,
      columnMat: M.gold, doorColor: 0xff9470, plaque: name, palaceName: name
    });
    hall.scale.setScalar(sc);
    hall.position.set(x, .02, z);
    s2.add(hall);
    addTag(s2, name, 0xffd0b8, name === '阎罗王殿' ? .68 : .54, x, name === '阎罗王殿' ? 2.15 : 1.62, z);
  }
  for (const [x, z] of [[-1.02, .35], [1.02, .35], [-1.02, 2.45], [1.02, 2.45]]) {
    s2.add(mesh(new THREE.CylinderGeometry(.075, .1, .68, 6), mats.blackIron, x, .36, z));
    const gl = glowSprite(0xff7a4a, 1.15, 1.15, .34);
    gl.position.set(x, .85, z);
    s2.add(gl);
  }

  // ===== 第三层：判官曹司 =====
  const s3 = makeStage('判官曹司', ST[3][0], ST[3][1], 0x242033, 0xffd58a);
  stageTitle(s3, '第三层 · 判官曹司', 0xffd58a);
  const cuiHall = createPavilion({
    w: 1.12, h: 1.0, roofH: .7, roofMat: M.darkRoof, bodyMat: M.redWall, detailed: true,
    columnMat: M.gold, doorColor: 0xffd58a, plaque: '崔判官府', palaceName: '崔判官府'
  });
  cuiHall.scale.setScalar(.7);
  cuiHall.position.set(-.1, .02, -2.55);
  s3.add(cuiHall);
  addTag(s3, '崔判官府', 0xffe0a8, .72, -.1, 1.95, -2.55);
  const cui = createDeity({ name: '崔判官府', robe: 0x2a3148, trim: 0xffd58a, scale: .88, style: 'official' });
  cui.position.set(-.1, .03, -1.05);
  const roll = mesh(new THREE.CylinderGeometry(.045, .045, .42, 7), mats.scroll, .28, .4, .06);
  roll.rotation.z = .6;
  cui.add(roll);
  s3.add(cui);

  const offices = [
    ['赏善司', M.jadeRoof, 0x3d7a6a, -3.05, .25],
    ['罚恶司', M.redRoof, 0x7a2d2d, 3.05, .25],
    ['察查司', M.blueRoof, 0x2f5f8a, -3.05, 2.55],
    ['阴律司', M.violetRoof, 0x4e3a7a, 3.05, 2.55]
  ];
  for (const [name, roofMat, robe, x, z] of offices) {
    const office = createPavilion({
      w: .8, h: .68, roofH: .5, roofMat, bodyMat: M.darkWall, detailed: false,
      columnMat: M.gold, doorColor: 0xffd58a, plaque: name, palaceName: name
    });
    office.scale.setScalar(.58);
    office.position.set(x, .02, z);
    s3.add(office);
    const clerk = createDeity({ name, robe, trim: 0xffd58a, scale: .74, style: 'official' });
    clerk.position.set(x, .03, z - .78);
    s3.add(clerk);
    addTag(s3, name, 0xffe0b8, .58, x, 1.5, z);
  }
  const scrollHall = createPavilion({
    w: .86, h: 1.3, roofH: .62, roofMat: M.darkRoof, bodyMat: M.darkWall, detailed: true,
    tiers: 2, columnMat: M.gold, doorColor: 0xffd58a, plaque: '文牒阁', palaceName: '文牒阁'
  });
  scrollHall.scale.setScalar(.62);
  scrollHall.position.set(0, .02, 2.95);
  s3.add(scrollHall);
  addTag(s3, '文牒阁', 0xffe0a8, .68, 0, 2.55, 2.95);
  for (let i = 0; i < 5; i++) {
    const sc = mesh(new THREE.CylinderGeometry(.11, .11, .5, 8), mats.scroll, 1.0 + (i % 2) * .25, .12 + Math.floor(i / 2) * .21, 3.25);
    sc.rotation.z = Math.PI / 2;
    s3.add(sc);
  }

  // ===== 第四层：地狱刑狱 =====
  const s4 = makeStage('地狱刑狱', ST[4][0], ST[4][1], 0x2b1a1d, 0xff7a5a);
  stageTitle(s4, '第四层 · 地狱刑狱', 0xff8a6a);

  // 八重寒
  {
    const hg = addHellBase(s4, '八重寒地狱', -3.9, -3.1, 1.35, mats.iceDeep);
    hg.add(mesh(new THREE.CylinderGeometry(1.15, 1.25, .07, 28), mats.ice, 0, .13, 0));
    hg.add(mesh(new THREE.ConeGeometry(.3, 1.35, 6), mats.ice, 0, .81, 0));
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + .2;
      const hh = .62 + (i % 3) * .2;
      hg.add(mesh(new THREE.ConeGeometry(.13, hh, 5), i % 2 ? mats.ice : mats.iceDeep,
        Math.cos(a) * .95, .12 + hh / 2, Math.sin(a) * .95));
    }
    const gl = glowSprite(0x8fe6ff, 2.6, 2.2, .3);
    gl.position.set(0, .9, 0);
    hg.add(gl);
    addTag(hg, '八重寒地狱', 0xa8e8ff, .62, 0, 1.72, 0);
  }
  // 八重热
  {
    const hg = addHellBase(s4, '八重热地狱', 1.4, -3.1, 1.35, mats.blackIron);
    hg.add(mesh(new THREE.CylinderGeometry(.32, .38, .12, 14), mats.lava, 0, .15, 0));
    hg.add(mesh(new THREE.ConeGeometry(.22, .85, 6), mats.fire, 0, .62, 0));
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + .1;
      const x = Math.cos(a) * .93;
      const z = Math.sin(a) * .93;
      hg.add(mesh(new THREE.CylinderGeometry(.15, .2, .08, 10), mats.lava, x, .14, z));
      hg.add(mesh(new THREE.ConeGeometry(.11, .38 + (i % 3) * .12, 5), mats.fire, x, .36 + (i % 3) * .06, z));
    }
    const gl = glowSprite(0xff6a2a, 3.0, 2.4, .42);
    gl.position.set(0, .8, 0);
    hg.add(gl);
    addTag(hg, '八重热地狱', 0xffb08a, .62, 0, 1.72, 0);
  }
  // 八黑
  {
    const hg = addHellBase(s4, '八黑地狱', -1.2, 0, 1.22, mats.darkStone);
    hg.add(mesh(new THREE.CylinderGeometry(.55, .7, .08, 18), mats.blackIron, 0, .14, 0));
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + .25;
      const x = Math.cos(a) * .94;
      const z = Math.sin(a) * .94;
      const hh = .6 + (i % 3) * .16;
      hg.add(mesh(new THREE.BoxGeometry(.2, hh, .2), mats.blackVoid, x, .09 + hh / 2, z));
      hg.add(mesh(new THREE.BoxGeometry(.035, hh * .45, .21), basicMat(0x8a5cd8), x, .14 + hh * .5, z));
    }
    const gl = glowSprite(0x7a4ac8, 2.4, 2.0, .3);
    gl.position.set(0, .8, 0);
    hg.add(gl);
    addTag(hg, '八黑地狱', 0xc0a8ff, .62, 0, 1.46, 0);
  }
  // 阿鼻
  {
    const hg = addHellBase(s4, '阿鼻地狱', -1.2, -3.2, 1.12, mats.blackIron);
    hg.add(mesh(new THREE.CylinderGeometry(.42, .5, .08, 18), mats.blackIron, 0, .12, 0));
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2 + .1;
      const hh = .58 + (i % 3) * .18;
      const tooth = mesh(new THREE.ConeGeometry(.16, hh, 5), i % 2 ? M.rockDark : mats.blackVoid, Math.cos(a) * .92, .11 + hh / 2, Math.sin(a) * .92);
      tooth.rotation.x = Math.sin(a) * -.12;
      tooth.rotation.z = Math.cos(a) * .12;
      hg.add(tooth);
    }
    const gl = glowSprite(0xff4a2a, 2.5, 1.9, .48);
    gl.position.set(0, .55, 0);
    hg.add(gl);
    addTag(hg, '阿鼻地狱', 0xff8a6a, .62, 0, 1.78, 0);
  }
  // 刀山
  {
    const hg = addHellBase(s4, '刀山地狱', -3.9, 0, 1.08, mats.darkStone);
    hg.add(mesh(new THREE.ConeGeometry(.95, .42, 8), M.rockDark, 0, .3, 0));
    const bladeGeos = [];
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4;
      const rr = .18 + (i % 6) * .12;
      const hh = .38 + (i % 5) * .13;
      const c = new THREE.ConeGeometry(.052, hh, 4);
      c.translate(Math.cos(a) * rr, .38 + hh / 2, Math.sin(a) * rr);
      bladeGeos.push(c);
    }
    hg.add(new THREE.Mesh(mergeGeometries(bladeGeos), mats.steel));
    addTag(hg, '刀山地狱', 0xd8e0ea, .62, 0, 1.68, 0);
  }
  // 剑树
  {
    const hg = addHellBase(s4, '剑树地狱', 4.0, -3.0, 1.05, mats.darkStone);
    hg.add(mesh(new THREE.CylinderGeometry(.09, .16, 1.15, 6), mats.blackIron, 0, .72, 0));
    for (let lvl = 0; lvl < 3; lvl++) {
      const y = .62 + lvl * .28;
      const len = .6 - lvl * .1;
      const leafGeos = [];
      for (let i = 0; i < 4; i++) {
        const a = lvl * .9 + i / 4 * Math.PI * 2;
        const br = new THREE.CylinderGeometry(.028, .045, len, 5);
        br.rotateZ(Math.PI / 2);
        br.rotateY(-a);
        br.translate(Math.cos(a) * len / 2, y, Math.sin(a) * len / 2);
        leafGeos.push(br);
        for (const side of [-1, 1]) {
          const blade = new THREE.ConeGeometry(.045, .3, 4);
          blade.rotateZ(side * .9);
          blade.translate(Math.cos(a) * len, y + .16, Math.sin(a) * len);
          leafGeos.push(blade);
        }
      }
      hg.add(new THREE.Mesh(mergeGeometries(leafGeos), mats.steel));
    }
    const gl = glowSprite(0x8fdcb0, 1.8, 1.8, .22);
    gl.position.set(0, 1.25, 0);
    hg.add(gl);
    addTag(hg, '剑树地狱', 0xc8f0d8, .62, 0, 2.0, 0);
  }
  // 铜柱
  {
    const hg = addHellBase(s4, '铜柱地狱', 1.4, 0, 1.05, mats.darkStone);
    for (const [x, z] of [[0, 0], [-.5, -.4], [.5, -.4], [-.5, .4], [.5, .4]]) {
      hg.add(mesh(new THREE.CylinderGeometry(.11, .14, .95, 10), mats.copper, x, .58, z));
      hg.add(mesh(new THREE.TorusGeometry(.12, .025, 6, 16), M.goldBright, x, 1.07, z));
      const gl = glowSprite(0xff6a2a, .8, .8, .38);
      gl.position.set(x, .28, z);
      hg.add(gl);
    }
    addTag(hg, '铜柱地狱', 0xffb07a, .62, 0, 1.55, 0);
  }
  // 拔舌
  {
    const hg = addHellBase(s4, '拔舌地狱', 4.0, 0, 1.0, mats.darkStone);
    for (const sx of [-1, 1]) {
      hg.add(mesh(new THREE.CylinderGeometry(.055, .07, .9, 6), mats.blackIron, sx * .42, .55, 0));
    }
    hg.add(mesh(new THREE.BoxGeometry(1.0, .08, .1), mats.blackIron, 0, 1.0, 0));
    for (const sx of [-1, 1]) {
      const arm = mesh(new THREE.CylinderGeometry(.032, .04, .74, 5), mats.blackIron, sx * .16, .63, .08);
      arm.rotation.z = sx * .42;
      hg.add(arm);
      const jaw = mesh(new THREE.BoxGeometry(.1, .24, .08), mats.steel, sx * .085, .36, .18);
      jaw.rotation.z = sx * .18;
      hg.add(jaw);
    }
    const tongue = mesh(new THREE.SphereGeometry(.11, 10, 8), mats.pink, 0, .38, .2);
    tongue.scale.set(.75, 1.5, .55);
    hg.add(tongue);
    addTag(hg, '拔舌地狱', 0xffa8b8, .62, 0, 1.68, 0);
  }
  // 秤量
  {
    const hg = addHellBase(s4, '秤量地狱', -2.8, 3.0, 1.18, mats.darkStone);
    hg.add(mesh(new THREE.CylinderGeometry(.065, .09, 1.35, 8), M.gold, 0, .78, 0));
    hg.add(mesh(new THREE.BoxGeometry(1.45, .07, .08), M.gold, 0, 1.42, 0));
    for (const sx of [-1, 1]) {
      for (const dz of [-.13, 0, .13]) {
        hg.add(mesh(new THREE.CylinderGeometry(.012, .012, .6, 4), mats.steel, sx * .62, 1.12, dz));
      }
      hg.add(mesh(new THREE.CylinderGeometry(.27, .18, .14, 16, 1, true), mats.copper, sx * .62, .8, 0));
      const weight = mesh(new THREE.SphereGeometry(.08, 10, 8), sx < 0 ? mats.pink : mats.ice, sx * .62, .88, 0);
      hg.add(weight);
    }
    const beamRing = mesh(new THREE.TorusGeometry(.2, .035, 6, 18), M.goldBright, 0, 1.5, 0);
    beamRing.rotation.x = Math.PI / 2;
    hg.add(beamRing);
    addTag(hg, '秤量地狱', 0xffe0a8, .62, 0, 1.86, 0);
  }
  // 各等小地狱
  {
    const hg = addHellBase(s4, '各等小地狱', 1.2, 3.0, 1.45, mats.darkStone);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + .3;
      const x = Math.cos(a) * .78;
      const z = Math.sin(a) * .78;
      hg.add(mesh(new THREE.CylinderGeometry(.17, .21, .08, 12), mats.lava, x, .13, z));
      hg.add(mesh(new THREE.ConeGeometry(.11, .28 + (i % 2) * .12, 5), mats.fire, x, .3 + (i % 2) * .05, z));
      const gl = glowSprite(0xff7a32, .8, .8, .3);
      gl.position.set(x, .32, z);
      hg.add(gl);
    }
    addTag(hg, '各等小地狱', 0xffb890, .62, 0, 1.42, 0);
  }
  // 刑狱游魂
  for (let i = 0; i < 6; i++) {
    const gl = glowSprite(0xbfe8ff, .95, .95, .3);
    gl.position.set(-3.4 + (i % 3) * 3.0, .85, -2.4 + Math.floor(i / 3) * 3.2);
    s4.add(gl);
    floaters.push({ obj: gl, baseY: .85, amp: .24, speed: .55 + i * .1, phase: i * 1.1 });
  }

  // ===== 第五层：轮回转生 =====
  const s5 = makeStage('轮回转生', ST[5][0], ST[5][1], 0x18262a, 0x9fe8d0);
  stageTitle(s5, '第五层 · 轮回转生', 0x9fe8d0);

  // 六道轮回台
  const wheelG = new THREE.Group();
  wheelG.userData.palaceName = '六道轮回台';
  wheelG.position.set(-2.2, .02, -1.6);
  s5.add(wheelG);
  wheelG.add(mesh(new THREE.CylinderGeometry(2.45, 2.55, .18, 36), mats.stone, 0, .09, 0));
  addFlatRing(wheelG, 2.02, 2.3, .186, 0xa8f0d0, .26);
  const realms = [
    ['天道', 0xffe0a0],
    ['人道', 0x9fd8ff],
    ['阿修罗道', 0xff9a7a],
    ['畜生道', 0xd8b07a],
    ['饿鬼道', 0x9fe8a8],
    ['地狱道', 0xff6a5a]
  ];
  realms.forEach(([label, color], idx) => {
    const a = idx / 6 * Math.PI * 2;
    const x = Math.sin(a) * 1.85;
    const z = Math.cos(a) * 1.85;
    const gate = new THREE.Group();
    gate.position.set(x, .25, z);
    gate.rotation.y = a;
    wheelG.add(gate);
    gate.add(mesh(new THREE.CylinderGeometry(.26, .3, .08, 14), mats.stone, 0, -.02, 0));
    for (const sx of [-1, 1]) gate.add(mesh(new THREE.CylinderGeometry(.03, .04, .62, 6), M.gold, sx * .16, .33, 0));
    gate.add(mesh(new THREE.BoxGeometry(.42, .06, .08), M.gold, 0, .64, 0));
    gate.add(mesh(new THREE.CircleGeometry(.12, 16), new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: .48, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    }), 0, .38, 0));
    const gl = glowSprite(color, 1.05, 1.25, .38);
    gl.position.set(0, .4, .06);
    gate.add(gl);
    addTag(wheelG, label, color, .48, x * 1.3, 1.02, z * 1.3);
  });
  const wheel = new THREE.Group();
  wheel.position.set(0, 1.65, 0);
  wheelG.add(wheel);
  wheel.add(mesh(new THREE.TorusGeometry(1.15, .08, 8, 40), M.gold, 0, 0, 0));
  wheel.add(mesh(new THREE.TorusGeometry(.62, .045, 6, 32), M.goldBright, 0, 0, 0));
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const spoke = mesh(new THREE.BoxGeometry(.58, .045, .045), M.gold, Math.cos(a) * .87, Math.sin(a) * .87, 0);
    spoke.rotation.z = a;
    wheel.add(spoke);
  }
  wheel.add(mesh(new THREE.SphereGeometry(.17, 14, 10), M.goldBright, 0, 0, .02));
  spinners.push({ obj: wheel, axis: 'z', speed: .28 });
  const wheelGlow = glowSprite(0xa8f0d0, 3.1, 3.1, .26);
  wheelGlow.position.set(0, 1.65, 0);
  wheelG.add(wheelGlow);
  addTag(wheelG, '六道轮回台', 0xd8ffe8, .76, 0, 3.25, 0);

  // 忘川河
  const riverCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.55, .06, -.75),
    new THREE.Vector3(2.7, .06, .9),
    new THREE.Vector3(2.62, .06, 2.3),
    new THREE.Vector3(2.75, .06, 3.6),
    new THREE.Vector3(2.6, .06, 4.72)
  ]);
  const river = new THREE.Mesh(new THREE.TubeGeometry(riverCurve, 32, .22, 7, false), mats.blood);
  river.raycast = () => {};
  s5.add(river);

  // 奈何桥
  const bridgeG = new THREE.Group();
  bridgeG.userData.palaceName = '奈何桥';
  bridgeG.position.set(2.7, .02, 2.3);
  s5.add(bridgeG);
  for (let i = 0; i < 7; i++) {
    const t = (i + .5) / 7;
    const y = .22 + Math.sin(t * Math.PI) * .58;
    const x = (t - .5) * 3.4;
    const slope = -Math.cos(t * Math.PI) * .5;
    const deck = mesh(new THREE.BoxGeometry(.52, .12, .95), mats.bridge, x, y, 0);
    deck.rotation.z = slope;
    bridgeG.add(deck);
    for (const sz of [-1, 1]) {
    bridgeG.add(mesh(new THREE.BoxGeometry(.05, .48, .05), M.gold, x, y + .24, sz * .43));
    }
  }
  for (const sx of [-1, 1]) {
    const lan = glowSprite(0xffd58a, 1.1, 1.1, .32);
    lan.position.set(sx * 1.8, .78, 0);
    bridgeG.add(lan);
  }
  addTag(bridgeG, '奈何桥', 0xd8e8c8, .68, 0, 1.78, 0);

  // 三生石
  const stoneG = new THREE.Group();
  stoneG.userData.palaceName = '三生石';
  stoneG.position.set(-3.95, .02, 1.25);
  s5.add(stoneG);
  const stoneMat = mat(0x3e3559, { roughness: .62, metalness: .3, emissive: 0x160f2c, emissiveIntensity: .45 });
  const stoneDefs = [
    [-.48, 0, .5, 1.3, 0x9fe8ff],
    [.12, -.1, .6, 1.65, 0xffa8c8],
    [.62, .08, .46, 1.02, 0xffe0a0]
  ];
  stoneDefs.forEach(([x, z, r, h, color]) => {
    const rock = mesh(new THREE.ConeGeometry(r, h, 5), stoneMat, x, h / 2, z);
    rock.scale.z = .72;
    stoneG.add(rock);
    const vein = mesh(new THREE.BoxGeometry(.085, h * .48, .03),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .88 }), x, h * .46, z + r * .62);
    stoneG.add(vein);
  });
  const stoneGlow = glowSprite(0x9fe8ff, 2.4, 2.2, .3);
  stoneGlow.position.set(0, 1.1, 0);
  stoneG.add(stoneGlow);
  addTag(stoneG, '三生石', 0xc8e8ff, .68, 0, 2.15, 0);

  // 轮回司
  const lhHall = createPavilion({
    w: .86, h: .72, roofH: .55, roofMat: M.violetRoof, bodyMat: M.darkWall, detailed: false,
    columnMat: M.gold, doorColor: 0xb8d8ff, plaque: '轮回司', palaceName: '轮回司'
  });
  lhHall.scale.setScalar(.64);
  lhHall.position.set(-.05, .02, 3.25);
  s5.add(lhHall);
  addTag(s5, '轮回司', 0xd8d0ff, .64, -.05, 1.68, 3.25);
  const lhClerk = createDeity({ name: '轮回司', robe: 0x4e3a7a, trim: 0xb8d8ff, scale: .76, style: 'official' });
  lhClerk.position.set(-.05, .03, 3.98);
  s5.add(lhClerk);

  // 超生阁
  const csHall = createPavilion({
    w: .95, h: 1.25, roofH: .7, roofMat: M.goldRoof, bodyMat: M.marble, detailed: true,
    tiers: 2, columnMat: M.gold, doorColor: 0xfff0b0, plaque: '超生阁', palaceName: '超生阁'
  });
  csHall.scale.setScalar(.6);
  csHall.position.set(2.7, .02, -2.85);
  s5.add(csHall);
  const csBeam = mesh(new THREE.CylinderGeometry(.07, .22, 3.4, 12, 1, true), mats.beam, 2.7, 1.95, -2.85);
  csBeam.raycast = () => {};
  s5.add(csBeam);
  const csGlow = glowSprite(0xffe0a0, 2.3, 3.6, .34);
  csGlow.position.set(2.7, 1.9, -2.85);
  s5.add(csGlow);
  addTag(s5, '超生阁', 0xffe8b0, .72, 2.7, 2.32, -2.85);

  // ===== 中央：地藏王菩萨 =====
  const centerG = new THREE.Group();
  centerG.position.y = baseY;
  centerG.userData.palaceName = '地藏王菩萨';
  g.add(centerG);
  centerG.add(mesh(new THREE.CylinderGeometry(4.45, 4.6, .16, 44), mats.plaza, 0, -.04, 0));
  addFlatRing(centerG, 3.9, 4.3, .052, 0xffe2a0, .28);
  addFlatRing(centerG, 2.7, 2.95, .054, 0xa8f0ff, .2);
  const petalMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1e2c2, roughness: .3, metalness: .25, clearcoat: .7, clearcoatRoughness: .2,
    emissive: 0x6b5120, emissiveIntensity: .45
  });
  const petals = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), petalMat, 18);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 2.2, .24, Math.cos(a) * 2.2);
    dummy.rotation.set(-.35, a, 0);
    dummy.scale.set(.45, .09, .95);
    dummy.updateMatrix();
    petals.setMatrixAt(i, dummy.matrix);
  }
  petals.instanceMatrix.needsUpdate = true;
  petals.raycast = () => {};
  centerG.add(petals);
  const dz = createPavilion({
    w: 1.12, h: 1.05, roofH: .82, roofMat: M.goldRoof, bodyMat: M.marble, detailed: true,
    tiers: 2, columnMat: M.gold, doorColor: 0xfff0c0, plaque: '地藏殿', palaceName: '地藏王菩萨'
  });
  dz.scale.setScalar(.8);
  dz.position.set(0, .1, 0);
  centerG.add(dz);
  const haloG = new THREE.Group();
  haloG.position.set(0, 3.15, 0);
  centerG.add(haloG);
  haloG.add(mesh(new THREE.TorusGeometry(1.0, .045, 8, 40), M.goldBright, 0, 0, 0));
  haloG.add(mesh(new THREE.TorusGeometry(1.28, .022, 6, 40), M.gold, 0, 0, 0));
  spinners.push({ obj: haloG, axis: 'z', speed: .18 });
  centerG.add(mesh(new THREE.SphereGeometry(.18, 14, 10), M.goldBright, 0, 3.55, 0));
  const dzBeam = mesh(new THREE.CylinderGeometry(.07, .22, 3.2, 12, 1, true), mats.beam, 0, 4.9, 0);
  dzBeam.raycast = () => {};
  centerG.add(dzBeam);
  const dzGlow = glowSprite(0xffe8b0, 5.6, 5.6, .3);
  dzGlow.position.set(0, 1.8, 0);
  centerG.add(dzGlow);
  addTag(centerG, '地藏王菩萨', 0xffe8b0, .9, 0, 4.55, 0);

  // ===== 后缘：东岳大帝 =====
  const eastG = new THREE.Group();
  eastG.position.set(0, baseY, -19.45);
  eastG.userData.palaceName = '东岳大帝';
  g.add(eastG);
  eastG.add(mesh(new THREE.CylinderGeometry(3.05, 3.25, .18, 36), mats.stone, 0, -.04, 0));
  addFlatRing(eastG, 2.55, 2.9, .052, 0xffb07a, .26);
  const eastHall = createPavilion({
    w: 1.65, h: 1.25, roofH: .9, roofMat: M.darkRoof, bodyMat: M.redWall, detailed: true,
    tiers: 2, columnMat: M.gold, doorColor: 0xffa060, plaque: '东岳殿', palaceName: '东岳大帝'
  });
  eastHall.scale.setScalar(.74);
  eastHall.position.set(0, .06, 0);
  eastG.add(eastHall);
  for (const sx of [-1, 1]) {
    eastG.add(mesh(new THREE.CylinderGeometry(.08, .14, 1.1, 6), mats.stone, sx * 2.05, .6, .7));
    const gl = glowSprite(0xff6a3a, 1.3, 1.3, .4);
    gl.position.set(sx * 2.05, 1.3, .7);
    eastG.add(gl);
  }
  addTag(eastG, '东岳大帝', 0xffd0a0, .85, 0, 3.0, 0);

  // ===== 外围：城隍、土地 =====
  for (const [name, x, z, glow] of [['城隍', -8.2, 19.6, 0xffd28a], ['土地', 8.2, 19.6, 0xa8e6b0]]) {
    const sh = createShrine({
      name, w: .55, h: .48, roofH: .36, roofMat: M.jadeRoof, bodyMat: M.darkWall, glow, scale: 1.25
    });
    sh.position.set(x, baseY + .04, z);
    g.add(sh);
    addTag(g, name, 0xffe0b0, .68, x, baseY + 1.35, z);
  }

  return g;
}

/* ============================================================
   选择指示环
   ============================================================ */
function createSelectRing(radius, y, color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity: 0, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false
  });

  const flat = new THREE.Mesh(new THREE.RingGeometry(radius - .14, radius, 160), mat);
  flat.rotation.x = -Math.PI / 2;
  flat.raycast = () => {};
  group.add(flat);

  const torus = new THREE.Mesh(new THREE.TorusGeometry(radius, .032, 6, 180), mat);
  torus.rotation.x = Math.PI / 2;
  torus.raycast = () => {};
  group.add(torus);

  const tokens = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.075, 0), mat, 32);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * Math.PI * 2;
    dummy.position.set(Math.sin(a) * radius, 0, Math.cos(a) * radius);
    dummy.rotation.y = a;
    dummy.updateMatrix();
    tokens.setMatrixAt(i, dummy.matrix);
  }
  tokens.instanceMatrix.needsUpdate = true;
  tokens.raycast = () => {};
  group.add(tokens);

  group.position.y = y;
  group.visible = false;
  return { group, mat };
}

/* ============================================================
   其他场景元素
   ============================================================ */
function createStars() {
  const count = 2600;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new THREE.Color(0xcdd6ff), new THREE.Color(0xfff0cc), new THREE.Color(0xb7c9ff), new THREE.Color(0xffffff)];

  for (let i = 0; i < count; i++) {
    const r = 120 + Math.random() * 170;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = palette[Math.floor(Math.random() * palette.length)];
    const b = .55 + Math.random() * .45;
    colors[i * 3] = c.r * b;
    colors[i * 3 + 1] = c.g * b;
    colors[i * 3 + 2] = c.b * b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: .95, map: softTex, transparent: true, opacity: .95, vertexColors: true,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  });
  const points = new THREE.Points(geo, mat);
  points.raycast = () => {};
  scene.add(points);

  const bCount = 130;
  const bp = new Float32Array(bCount * 3);
  const bc = new Float32Array(bCount * 3);
  const bPalette = [new THREE.Color(0xffe6a8), new THREE.Color(0xbfe0ff), new THREE.Color(0xffffff), new THREE.Color(0xd9c0ff)];
  for (let i = 0; i < bCount; i++) {
    const r = 130 + Math.random() * 160;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    bp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    bp[i * 3 + 1] = r * Math.cos(phi);
    bp[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = bPalette[Math.floor(Math.random() * bPalette.length)];
    bc[i * 3] = c.r;
    bc[i * 3 + 1] = c.g;
    bc[i * 3 + 2] = c.b;
  }
  const bGeo = new THREE.BufferGeometry();
  bGeo.setAttribute('position', new THREE.BufferAttribute(bp, 3));
  bGeo.setAttribute('color', new THREE.BufferAttribute(bc, 3));
  starBrightMat = new THREE.PointsMaterial({
    size: 2.4, map: softTex, transparent: true, opacity: .85, vertexColors: true,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  });
  const bPoints = new THREE.Points(bGeo, starBrightMat);
  bPoints.raycast = () => {};
  scene.add(bPoints);
}

function createMotes() {
  const count = 480;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c1 = new THREE.Color(0xffdf9d);
  const c2 = new THREE.Color(0x8bd5ff);
  const motes = [];

  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 5 + Math.random() * 27;
    const y = -24 + Math.random() * 86;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(a) * r;
    const c = c1.clone().lerp(c2, Math.random());
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
    motes.push({
      a, r, y, speed: .2 + Math.random() * .9, phase: Math.random() * 6.28,
      spin: (Math.random() - .5) * .18
    });
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: .58, map: softTex, transparent: true, opacity: .92, vertexColors: true,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  });
  const points = new THREE.Points(geo, mat);
  points.raycast = () => {};
  scene.add(points);
  motesState = { points, positions, attr: geo.getAttribute('position'), motes };
}

function createPetals() {
  const count = 160;
  const positions = new Float32Array(count * 3);
  const items = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 6 + Math.random() * 34;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const y = -24 + Math.random() * 86;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    items.push({
      x, z, y,
      speed: .4 + Math.random() * .8,
      phase: Math.random() * 6.28,
      amp: .6 + Math.random() * 1.5
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: petalTex, size: .85, transparent: true, opacity: .85, depthWrite: false,
    sizeAttenuation: true, alphaTest: .015
  });
  const points = new THREE.Points(geo, mat);
  points.raycast = () => {};
  scene.add(points);
  petalState = { positions, attr: geo.getAttribute('position'), items };
}

function createCrane() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({
    color: 0xf4f1e8, roughness: .65, metalness: .05, emissive: 0x55534e,
    emissiveIntensity: .3, side: THREE.DoubleSide
  });
  const red = new THREE.MeshStandardMaterial({
    color: 0xc43a2c, roughness: .6, emissive: 0x3a0805, emissiveIntensity: .5
  });
  const body = mesh(new THREE.SphereGeometry(.18, 10, 8), white, 0, 0, 0);
  body.scale.set(.85, .7, 2.4);
  g.add(body);
  const neck = mesh(new THREE.CylinderGeometry(.03, .055, .62, 6), white, 0, .12, .42);
  neck.rotation.x = 1.05;
  g.add(neck);
  g.add(mesh(new THREE.SphereGeometry(.075, 8, 8), white, 0, .22, .7));
  g.add(mesh(new THREE.SphereGeometry(.032, 8, 8), red, 0, .28, .69));
  const beak = mesh(new THREE.ConeGeometry(.035, .22, 6), M.gold, 0, .2, .86);
  beak.rotation.x = Math.PI / 2;
  g.add(beak);
  const tail = mesh(new THREE.ConeGeometry(.08, .38, 6), white, 0, .02, -.48);
  tail.rotation.x = -Math.PI / 2;
  g.add(tail);

  const shape = new THREE.Shape();
  shape.moveTo(.06, .24);
  shape.lineTo(.98, -.02);
  shape.lineTo(.62, -.32);
  shape.lineTo(.18, -.16);
  shape.closePath();
  const wingGeo = new THREE.ShapeGeometry(shape);
  wingGeo.rotateX(-Math.PI / 2);

  const wingR = new THREE.Group();
  wingR.position.set(.07, .08, .04);
  wingR.add(new THREE.Mesh(wingGeo, white));
  g.add(wingR);

  const wingL = new THREE.Group();
  wingL.position.set(-.07, .08, .04);
  const wmL = new THREE.Mesh(wingGeo, white);
  wmL.scale.x = -1;
  wingL.add(wmL);
  g.add(wingL);

  g.scale.setScalar(.58);
  return { group: g, wingL, wingR };
}

function createCranes() {
  const defs = [
    { r: 17.5, y: 60.0, speed: .11, phase: .3 },
    { r: 21.5, y: 52.5, speed: .09, phase: 2.2 },
    { r: 15.8, y: 36.0, speed: .12, phase: 4.1 },
    { r: 26.0, y: 32.0, speed: .075, phase: 5.4 },
    { r: 28.6, y: 15.0, speed: .08, phase: 1.2 }
  ];
  craneState = defs.map((d) => {
    const c = createCrane();
    c.group.position.set(Math.sin(d.phase) * d.r, d.y, Math.cos(d.phase) * d.r);
    scene.add(c.group);
    return {
      ...c, ...d, angle: d.phase,
      flap: 4.5 + Math.random() * 2,
      wingPhase: Math.random() * 6.28
    };
  });
}

function buildAtmosphere() {
  const clouds = [
    // 底部云海
    [0x6f88c9, 70, 18, .15, 0, -22, -6, .02, 4, .2],
    [0x5f9bb0, 56, 15, .12, -28, -21, 4, .026, 3, 1.3],
    [0x7a7fc9, 58, 15, .11, 28, -22, -6, .024, 3, 2.4],
    [0x5b7db8, 50, 13, .1, 10, -19, 10, .028, 2.4, .8],
    [0x8a7cc9, 46, 12, .1, -14, -18, -10, .022, 2.2, 2.8],
    [0x7fa6c9, 60, 16, .08, 0, -24, 4, .018, 3.6, 3.2],
    // 中层环绕
    [0x7f9de0, 46, 12, .09, 18, -6, 8, .03, 2.5, .5],
    [0x8396da, 44, 12, .09, -20, 3, -6, .028, 2.2, 1.9],
    [0x8c83d6, 40, 10, .09, -12, 14, 10, .028, 2, 2.6],
    [0x7fa7da, 38, 10, .08, 16, 18, -8, .028, 2, 1.1],
    [0xffd08a, 36, 9, .09, 6, 24, 6, .02, 1.6, .3],
    [0xffd9a0, 32, 8, .09, -6, 33, -8, .022, 1.4, 1.6],
    [0xcbb6ff, 38, 9, .08, -15, 30, 6, .022, 1.8, 2.2],
    [0xffce8f, 30, 8, .08, 10, 38, 4, .018, 1.4, .9],
    [0xa9d6ff, 34, 9, .06, -20, 22, 4, .02, 1.7, 3.0],
    [0x9f8be0, 30, 8, .06, 22, 30, 2, .02, 1.5, 4.2]
  ];
  for (const [color, sx, sy, opacity, x, y, z, speed, amp, phase] of clouds) {
    addCloud(scene, color, sx * 1.35, sy * 1.35, opacity, x * 1.35, y * 1.45 + 3, z * 1.35, { speed, amp: amp * 1.35, phase });
  }

  // 远处的仙光与星云
  const glows = [
    [0x6d5bd0, 78, 78, .07, -32, 22, -34],
    [0x2d8fbb, 68, 68, .06, 36, 8, -30],
    [0xffcf88, 62, 62, .07, 0, 41, -26],
    [0x4b7ec9, 58, 58, .055, -8, -18, -28]
  ];
  for (const [color, sx, sy, opacity, x, y, z] of glows) {
    const g = glowSprite(color, sx * 1.35, sy * 1.35, opacity);
    g.position.set(x * 1.35, y * 1.45 + 3, z * 1.35);
    scene.add(g);
  }

  // 天地之间的柔和光幕
  const veils = [
    [0xffe2a8, 26, 74, .045, 0, 26, 0],
    [0x8ab8ff, 48, 42, .035, 0, 18, -4],
    [0xbfd8ff, 5, 48, .032, -10, 22, -8],
    [0xffdf9f, 5, 46, .032, 11, 22, 3],
    [0xcdb8ff, 4.5, 44, .028, 4, 24, 12]
  ];
  for (const [color, sx, sy, opacity, x, y, z] of veils) {
    const g = glowSprite(color, sx * 1.35, sy * 1.35, opacity);
    g.position.set(x * 1.35, y * 1.35 + 6, z * 1.35);
    scene.add(g);
  }

  // 跟随镜头的远处云幕（始终位于天界之后）
  const cameraClouds = [
    [0x6f5bc9, 130, 42, .16, -75, 38, -170, .055, 5, .2],
    [0x4f86c6, 120, 38, .15, 78, -12, -175, .05, 4, 1.4],
    [0xffd8a0, 140, 40, .12, 0, 58, -185, .04, 4.5, 2.6],
    [0x7f6fd0, 110, 34, .12, -60, -45, -170, .045, 3.5, 3.7],
    [0x75b8d9, 100, 32, .11, 55, 45, -180, .04, 4, 4.9],
    [0x9ec4ff, 150, 36, .11, 0, 14, -185, .035, 5, 1.1],
    [0x6f9bd0, 180, 54, .15, 0, -62, -175, .03, 6, 3.0],
    [0xffe0ae, 150, 46, .1, 0, 66, -190, .035, 5, 5.5]
  ];
  for (const [color, sx, sy, opacity, x, y, z, speed, amp, phase] of cameraClouds) {
    addCloud(camera, color, sx * 2.0, sy * 2.0, opacity, x * 2.0, y * 2.0, z * 2.0, { speed, amp: amp * 2.0, phase });
  }
}

/* ============================================================
   初始化
   ============================================================ */
function initScene() {
  const w = dom.canvasWrap.clientWidth;
  const h = dom.canvasWrap.clientHeight;

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  dom.canvasWrap.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, w / h, .1, 800);
  scene.add(camera);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = makeEnvironmentTexture();
  const envRT = pmrem.fromEquirectangular(envTex);
  scene.environment = envRT.texture;
  scene.environmentIntensity = .62;
  envTex.dispose();
  pmrem.dispose();

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .07;
  controls.rotateSpeed = .55;
  controls.zoomSpeed = .75;
  controls.panSpeed = .6;
  controls.minDistance = 8;
  controls.maxDistance = 280;
  controls.minPolarAngle = .12;
  controls.maxPolarAngle = Math.PI * .86;
  controls.autoRotateSpeed = .5;
  controls.screenSpacePanning = true;

  labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(w, h);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  dom.labelLayer.appendChild(labelRenderer.domElement);

  // 灯光
  scene.add(new THREE.HemisphereLight(0x9fb4ff, 0x1a1420, 1.15));
  const key = new THREE.DirectionalLight(0xfff1d0, 2.35);
  key.position.set(18, 34, 26);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x7ea7ff, 1.0);
  fill.position.set(-20, 10, -18);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffd58a, .75);
  rim.position.set(-10, 24, 30);
  scene.add(rim);

  const pointLights = [
    [0, 59, 0, 0xffdfa0, 150, 58],
    [0, 44.5, 0, 0xb9a7f0, 110, 48],
    [0, 25, 0, 0x7cc4e8, 160, 65],
    [0, 12, 8, 0xffc27a, 230, 75],
    [0, -17, 0, 0x7be0b5, 120, 52],
    [0, -41, 0, 0xa87cff, 170, 68],
    [0, -46, 4, 0xff5a2e, 140, 58],
    [0, -43, -13, 0x7fe0e8, 80, 46]
  ];
  for (const [x, y, z, color, intensity, distance] of pointLights) {
    const l = new THREE.PointLight(color, intensity, distance, 2);
    l.position.set(x, y, z);
    scene.add(l);
  }

  softTex = makeSoftTexture();
  cloudTex = makeCloudTexture();
  petalTex = makePetalTexture();
  roofTex = makeRoofTileTexture();
  windowTex = makeWindowTexture();
  doorTex = makeDoorTexture();
  stoneTex = makeStoneTexture();
  wallTex = makeWallTexture();
  makeMaterials();

  // 五层天界 + 下界幽冥地府
  const builders = [buildDaluo, buildSifan, buildSanjie, buildTianting, buildXiajie, buildDifu];
  const ys = [Y.l0, Y.l1, Y.l2, Y.l3, Y.l4, Y.l5];
  layerGroups = builders.map((fn, i) => {
    const g = fn();
    g.position.y = ys[i];
    g.scale.setScalar(1.3);
    g.userData.layerIndex = i;
    scene.add(g);
    return g;
  });

  // 选择环
  LAYERS.forEach((layer, i) => {
    const ring = createSelectRing(layer.ring.r, layer.ring.y, layer.accent);
    layerGroups[i].add(ring.group);
    ringRefs.push(ring);
  });

  // 三维标签
  labelEls = LAYERS.map((layer, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'label3d';
    el.style.setProperty('--accent', layer.accent);
    el.textContent = `${layer.code} · ${layer.name}`;
    el.setAttribute('aria-label', `${layer.code} ${layer.name}`);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      selectLayer(i);
    });
    const obj = new CSS2DObject(el);
    obj.position.set(...layer.labelPos);
    scene.add(obj);
    return el;
  });

  createStars();
  createMotes();
  createPetals();
  createCranes();
  buildAtmosphere();

  // 贯穿天地的光柱
  const spineMat = new THREE.MeshBasicMaterial({
    color: 0xffd88a, transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const spine = mesh(new THREE.CylinderGeometry(.06, .06, 96, 6, 1, true), spineMat, 0, 22, 0);
  spine.raycast = () => {};
  scene.add(spine);

  // 层级间的光晕
  const auraList = [
    [0, 62, 0, 0xffdfa0, 36, 12, .1],
    [0, 27, 0, 0x7cc4e8, 40, 17, .08],
    [0, 10, 2, 0xffb779, 46, 16, .08],
    [0, -18, 0, 0x7be0b5, 36, 14, .08],
    [0, -41, 0, 0x9f6bff, 40, 16, .09]
  ];
  for (const [x, y, z, color, sx, sy, opacity] of auraList) {
    const g = glowSprite(color, sx, sy, opacity);
    g.position.set(x, y, z);
    scene.add(g);
  }


  setInitialView();
  onResize();
}

function viewPose(view, aspect) {
  const target = new THREE.Vector3(...view.target);
  const pos = new THREE.Vector3(...view.pos);
  if (view.fitRadius) {
    const dir = pos.clone().sub(target).normalize();
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = view.fitRadius / (tanHalf * Math.max(.5, aspect));
    return { target, pos: target.clone().add(dir.multiplyScalar(dist)) };
  }
  const isOverview = view === VIEWS.overview;
  let factor = isOverview ? 1 : (aspect < 1.15 ? Math.min(1.95, 1.15 / Math.max(.42, aspect)) : 1);
  if (isOverview) {
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const halfWidth = pos.distanceTo(target) * tanHalf * aspect;
    factor = Math.max(1, 44.5 / Math.max(1, halfWidth));
  }
  const offset = pos.clone().sub(target).multiplyScalar(factor);
  return { target, pos: target.clone().add(offset) };
}

function setInitialView() {
  const pose = viewPose(VIEWS.overview, camera.aspect);
  camera.position.copy(pose.pos);
  controls.target.copy(pose.target);
  controls.update();
}

function onResize() {
  if (!renderer) return;
  const w = dom.canvasWrap.clientWidth;
  const h = dom.canvasWrap.clientHeight;
  if (!w || !h) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  labelRenderer.setSize(w, h);
}

/* ============================================================
   相机动画 / 交互
   ============================================================ */
function cancelTween() {
  if (camTween) {
    camTween = null;
    if (autoRotateOn) controls.autoRotate = true;
  }
}

function flyTo(view, duration = 1100) {
  const pose = viewPose(view, camera.aspect);
  cancelTween();
  camTween = {
    fromPos: camera.position.clone(),
    toPos: pose.pos,
    fromTarget: controls.target.clone(),
    toTarget: pose.target,
    start: performance.now(),
    duration
  };
  if (autoRotateOn) controls.autoRotate = false;
}

function raycastLayer(clientX, clientY) {
  if (!renderer || !layerGroups.length) return null;
  const rect = renderer.domElement.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  const pointer = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const targets = layerGroups.filter((g) => g.visible);
  const hits = raycaster.intersectObjects(targets, true);
  for (const hit of hits) {
    let o = hit.object;
    let layer = null;
    let name = null;
    while (o) {
      if (o.userData) {
        if (layer === null && o.userData.layerIndex !== undefined) layer = o.userData.layerIndex;
        if (name === null && o.userData.palaceName) name = o.userData.palaceName;
      }
      o = o.parent;
    }
    if (layer !== null) return { layer, name };
  }
  return null;
}

function onPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) {
    cancelTween();
    return;
  }
  cancelTween();
  if (e.pointerType === 'mouse') renderer.domElement.style.cursor = 'grabbing';
  pointerDownInfo = {
    x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId
  };
  dom.tooltip.style.opacity = '0';
}

function onPointerUp(e) {
  if (e.pointerType === 'mouse') renderer.domElement.style.cursor = 'grab';
  if (!pointerDownInfo || e.pointerId !== pointerDownInfo.id) return;
  const dx = e.clientX - pointerDownInfo.x;
  const dy = e.clientY - pointerDownInfo.y;
  const moved = Math.hypot(dx, dy);
  const dt = performance.now() - pointerDownInfo.t;
  pointerDownInfo = null;
  if (moved < 6 && dt < 800) {
    const hit = raycastLayer(e.clientX, e.clientY);
    if (hit) {
      if (hit.name) selectBuilding(hit.layer, hit.name);
      else selectLayer(hit.layer);
    }
  }
}

function onPointerMove(e) {
  if (e.pointerType === 'touch') return;
  if (pointerDownInfo) return;
  lastMove = { x: e.clientX, y: e.clientY };
  if (!hoverRaf) {
    hoverRaf = requestAnimationFrame(() => {
      hoverRaf = 0;
      if (!lastMove || pointerDownInfo) return;
      const hit = raycastLayer(lastMove.x, lastMove.y);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      if (hit) {
        const rect = dom.stage.getBoundingClientRect();
        dom.tooltip.textContent = hit.name ? `${hit.name} · ${LAYERS[hit.layer].name}` : `${LAYERS[hit.layer].code} · ${LAYERS[hit.layer].name}`;
        dom.tooltip.style.left = `${lastMove.x - rect.left}px`;
        dom.tooltip.style.top = `${lastMove.y - rect.top}px`;
        dom.tooltip.style.opacity = '1';
      } else {
        dom.tooltip.style.opacity = '0';
      }
    });
  }
}

function onPointerLeave() {
  lastMove = null;
  dom.tooltip.style.opacity = '0';
  if (renderer) renderer.domElement.style.cursor = 'grab';
}

function setupInteractions() {
  const el = renderer.domElement;
  el.style.cursor = 'grab';
  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointerup', onPointerUp);
  el.addEventListener('pointercancel', () => {
    pointerDownInfo = null;
    el.style.cursor = 'grab';
  });
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerleave', onPointerLeave);
  el.addEventListener('wheel', cancelTween, { passive: true });
  controls.addEventListener('start', cancelTween);
  window.addEventListener('resize', onResize);
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(dom.stage);
}

/* ============================================================
   UI / 面板
   ============================================================ */
function initUI() {
  LAYERS.forEach((layer, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'layer-btn';
    btn.dataset.layer = String(i);
    btn.innerHTML = `<span class="idx">${layer.code}</span><span class="nm">${layer.name}</span>`;
    btn.addEventListener('click', () => selectLayer(i));
    dom.nav.appendChild(btn);
  });

  dom.panelBody.addEventListener('click', (e) => {
    const back = e.target.closest('[data-back-layer]');
    if (back) {
      renderLayer(Number(back.dataset.backLayer));
      return;
    }
    const row = e.target.closest('[data-layer]');
    if (row) selectLayer(Number(row.dataset.layer));
  });

  dom.btnOverview.addEventListener('click', () => showOverview());
  dom.btnPanUp.addEventListener('click', () => panView(1));
  dom.btnPanDown.addEventListener('click', () => panView(-1));
  dom.btnZoomIn.addEventListener('click', () => zoomView(.8));
  dom.btnZoomOut.addEventListener('click', () => zoomView(1.22));

  dom.btnRotate.addEventListener('click', () => {
    autoRotateOn = !autoRotateOn;
    controls.autoRotate = autoRotateOn;
    dom.btnRotate.classList.toggle('on', autoRotateOn);
    dom.btnRotate.textContent = autoRotateOn ? '停止旋转' : '自动旋转';
    if (autoRotateOn) cancelTween();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (detailLayer !== null) renderLayer(detailLayer);
      else showOverview();
    }
    else if (/^[1-5]$/.test(e.key)) selectLayer(Number(e.key) - 1);
    else if (e.key === 'ArrowUp') { e.preventDefault(); panView(1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); panView(-1); }
    else if (e.key === '+' || e.key === '=') zoomView(.8);
    else if (e.key === '-' || e.key === '_') zoomView(1.22);
  });
}

function updateNav() {
  dom.nav.querySelectorAll('.layer-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.layer) === selectedLayer);
  });
}

function updateLabels() {
  dom.labelLayer.classList.toggle('focus', selectedLayer !== null);
  labelEls.forEach((el, i) => el.classList.toggle('active', selectedLayer === i));
}

function showRing(index) {
  layerGroups.forEach((g, i) => {
    g.visible = index === null || i === index;
  });
  ringRefs.forEach((r, i) => {
    r.group.visible = i === index;
    if (i !== index) r.mat.opacity = 0;
  });
}

function renderOverview() {
  selectedLayer = null;
  detailLayer = null;
  dom.panel.style.setProperty('--accent', '#e8c97a');
  dom.panelEyebrow.textContent = '天界总览';
  dom.panelTitle.textContent = '道教三十六天';
  dom.panelSubtitle.textContent = '大罗 · 四梵 · 三界 · 天庭 · 三界属地 · 幽冥地府';
  dom.panelBody.innerHTML = `
    <p class="ov-intro">道教宇宙观中的天界与幽冥：大罗天为无上本源，三清圣境居其中；其下四梵天、三界二十八天、凌霄天庭，以及诸天外围、三界属地与下辖幽冥地府。</p>
    <div class="ov-formula">大罗天 1 + 三清圣境 3 + 四梵天 4 + 三界二十八天 28 = 三十六天<br><span style="font-size:15px">下界 · 幽冥地府：五层审判 · 六道轮回</span></div>
    ${LAYERS.map((layer, i) => `
      <button class="ov-row" type="button" data-layer="${i}">
        <span class="ov-l">
          <span class="ov-code">${layer.code}</span>
          <span class="ov-name">${layer.name}</span>
          <span class="ov-blurb">${layer.blurb}</span>
        </span>
        <span class="ov-arrow">→</span>
      </button>`).join('')}
    <p class="ov-hint">悬停建筑可看名称；点击左侧层级、建筑或标签查看说明；右下角箭头可上下移动视角，＋ / － 缩放。</p>
  `;
  updateNav();
  updateLabels();
  showRing(null);
  dom.panelBody.scrollTop = 0;
}

function normName(s) {
  return String(s || '').replace(/[\s·\/、，,]+/g, '');
}

const BUILDING_ALIASES = {
  '东海龙王': '四海龙王',
  '南海龙王': '四海龙王',
  '西海龙王': '四海龙王',
  '北海龙王': '四海龙王',
  '金星': '五星',
  '木星': '五星',
  '水星': '五星',
  '火星': '五星',
  '土星': '五星'
};

function findBuildingInfo(layerIndex, name) {
  const layer = LAYERS[layerIndex];
  const q = normName(BUILDING_ALIASES[name] || name);
  if (!layer || !q) return null;
  for (const sec of layer.sections) {
    for (const it of sec.items || []) {
      const n = normName(it.name);
      if (n === q || n.includes(q) || q.includes(n)) {
        return { desc: it.desc || sec.note || layer.desc || '', section: sec.title };
      }
    }
  }
  for (const sec of layer.sections) {
    for (const chip of sec.chips || []) {
      const n = normName(chip);
      if (n === q || n.includes(q) || q.includes(n)) {
        return { desc: sec.note || layer.desc || '', section: sec.title };
      }
    }
  }
  for (const sec of layer.sections) {
    const n = normName(sec.title);
    if (n === q || n.includes(q) || q.includes(n)) {
      return { desc: sec.note || layer.desc || '', section: layer.name };
    }
  }
  for (const other of LAYERS) {
    for (const sec of other.sections) {
      for (const it of sec.items || []) {
        if (normName(it.name) === q) {
          return { desc: it.desc || sec.note || other.desc || '', section: sec.title };
        }
      }
    }
  }
  return null;
}

function renderBuildingDetail(layerIndex, name) {
  const layer = LAYERS[layerIndex];
  if (!layer) return;
  const info = findBuildingInfo(layerIndex, name) || {
    desc: layer.desc || layer.blurb || '',
    section: layer.name
  };
  selectedLayer = layerIndex;
  detailLayer = layerIndex;
  dom.panel.style.setProperty('--accent', layer.accent);
  dom.panelEyebrow.textContent = `建筑详情 · ${layer.code}`;
  dom.panelTitle.textContent = name;
  const subtitle = info.section && info.section !== name ? `${layer.name} · ${info.section}` : layer.name;
  dom.panelSubtitle.textContent = subtitle;
  dom.panelBody.innerHTML = `
    <button class="ov-row" type="button" data-back-layer="${layerIndex}">
      <span class="ov-l"><span class="ov-code">返回</span><span class="ov-name">${layer.name}</span></span>
      <span class="ov-arrow">←</span>
    </button>
    <p class="ov-intro">${info.desc}</p>`;
  dom.panelBody.scrollTop = 0;
  updateNav();
  updateLabels();
  showRing(layerIndex);
}

function selectBuilding(layerIndex, name) {
  const layerChanged = selectedLayer !== layerIndex;
  renderBuildingDetail(layerIndex, name);
  dom.tooltip.style.opacity = '0';
  if (layerChanged) flyTo(VIEWS[layerIndex]);
}

function renderLayer(index) {
  const layer = LAYERS[index];
  selectedLayer = index;
  detailLayer = null;
  dom.panel.style.setProperty('--accent', layer.accent);
  dom.panelEyebrow.textContent = layer.code;
  dom.panelTitle.textContent = layer.title;
  dom.panelSubtitle.textContent = layer.subtitle;

  const intro = layer.desc ? `<p class="ov-intro">${layer.desc}</p>` : '';
  const sections = layer.sections.map((sec) => {
    let html = `<section class="psec"><h3>${sec.title}</h3>`;
    if (sec.note) html += `<p class="note">${sec.note}</p>`;
    if (sec.chips) {
      html += `<div class="chips">${sec.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>`;
    }
    if (sec.items) {
      html += sec.items.map((it) => {
        return `<div class="item"><div class="iname">${it.name}</div>${it.desc ? `<div class="idesc">${it.desc}</div>` : ''}</div>`;
      }).join('');
    }
    html += '</section>';
    return html;
  }).join('');

  dom.panelBody.innerHTML = intro + sections;
  dom.panelBody.scrollTop = 0;
  updateNav();
  updateLabels();
  showRing(index);
}

function selectLayer(index) {
  if (index < 0 || index >= LAYERS.length) return;
  renderLayer(index);
  dom.tooltip.style.opacity = '0';
  flyTo(VIEWS[index]);
}

function showOverview() {
  renderOverview();
  flyTo(VIEWS.overview);
}

function panView(direction) {
  cancelTween();
  const step = 2.6;
  camera.position.y += direction * step;
  controls.target.y += direction * step;
  controls.update();
}

function zoomView(factor) {
  cancelTween();
  const offset = camera.position.clone().sub(controls.target);
  const len = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
  camera.position.copy(controls.target).add(offset.setLength(len));
  controls.update();
}

/* ============================================================
   动画循环
   ============================================================ */
function animate(now = performance.now()) {
  requestAnimationFrame(animate);
  if (!lastFrame) lastFrame = now;
  const dt = Math.min((now - lastFrame) / 1000, .05);
  lastFrame = now;
  elapsed += dt;

  if (camTween) {
    const k = Math.min(1, (performance.now() - camTween.start) / camTween.duration);
    const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
    controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, e);
    if (k >= 1) {
      camTween = null;
      if (autoRotateOn) controls.autoRotate = true;
    }
  }

  controls.update();

  for (const s of spinners) {
    s.obj.rotation[s.axis] += s.speed * dt;
  }

  for (const f of floaters) {
    f.obj.position.y = f.baseY + Math.sin(elapsed * f.speed + f.phase) * f.amp;
  }

  if (selectedLayer !== null) {
    const r = ringRefs[selectedLayer];
    if (r && r.group.visible) {
      r.mat.opacity = .36 + Math.sin(elapsed * 2.7) * .1;
      r.group.rotation.y += dt * .18;
    }
  }

  for (const c of cloudDrifts) {
    c.sprite.position.x = c.baseX + Math.sin(elapsed * c.speed + c.phase) * c.amp;
    c.sprite.position.y = c.baseY + Math.sin(elapsed * c.speed * .7 + c.phase) * .3;
  }

  if (motesState) {
    const arr = motesState.positions;
    const ms = motesState.motes;
    for (let i = 0; i < ms.length; i++) {
      const m = ms[i];
      m.y += m.speed * dt;
      if (m.y > 62) {
        m.y = -24;
        m.r = 5 + Math.random() * 27;
      }
      const a = m.a + elapsed * m.spin;
      arr[i * 3] = Math.cos(a) * m.r + Math.sin(elapsed * .4 + m.phase) * .5;
      arr[i * 3 + 1] = m.y;
      arr[i * 3 + 2] = Math.sin(a) * m.r;
    }
    motesState.attr.needsUpdate = true;
  }

  if (starBrightMat) {
    starBrightMat.opacity = .68 + Math.sin(elapsed * 1.6) * .16;
  }

  if (petalState) {
    const arr = petalState.positions;
    const items = petalState.items;
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      p.y -= p.speed * dt;
      if (p.y < -24) {
        p.y = 62;
        p.x = (Math.random() * 2 - 1) * 40;
        p.z = (Math.random() * 2 - 1) * 40;
      }
      arr[i * 3] = p.x + Math.sin(elapsed * .5 + p.phase) * p.amp;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z + Math.cos(elapsed * .35 + p.phase) * p.amp * .7;
    }
    petalState.attr.needsUpdate = true;
  }

  if (craneState) {
    for (const c of craneState) {
      c.angle += c.speed * dt;
      c.group.position.x = Math.sin(c.angle) * c.r;
      c.group.position.z = Math.cos(c.angle) * c.r;
      c.group.position.y = c.y + Math.sin(elapsed * .5 + c.phase) * 1.1;
      c.group.rotation.y = c.angle + Math.PI / 2;
      const flap = Math.sin(elapsed * c.flap + c.wingPhase) * .42;
      c.wingR.rotation.z = .16 + flap;
      c.wingL.rotation.z = -.16 - flap;
    }
  }

  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

/* ============================================================
   启动
   ============================================================ */
function boot() {
  try {
    initScene();
    setupInteractions();
    initUI();
    renderOverview();
    initialized = true;
    animate();
    requestAnimationFrame(() => {
      dom.loader.classList.add('done');
      setTimeout(() => { dom.loader.style.display = 'none'; }, 900);
    });
  } catch (err) {
    console.error(err);
    dom.loader.innerHTML = `<p style="letter-spacing:1px;font-size:14px;color:#e8c97a">天界构筑失败：${String(err && err.message || err)}</p>`;
  }
}

boot();
