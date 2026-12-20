(() => {
  // evaluation-icons.js
  var sectionPaths = [
    "M12 2 22 7 12 12 2 7Z M2 12 12 17 22 12 M2 17 12 22 22 17",
    "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20 M5 9L9 10 M5 13L9 14",
    "M3 5H21V19H3Z M11 10A2.5 2.5 0 1 1 6 10A2.5 2.5 0 1 1 11 10 M5 16Q8.5 11 12 16 M15 9H18 M15 13H18",
    "M3 3V21H22 M7 17V13 M12 17V10 M17 17V12 M5 9L11 5 16 7 21 2",
    "M2 5H22V19H2Z M6 9H7 M11 9H12 M16 9H17 M6 12H7 M11 12H12 M16 12H17 M8 15H16",
    "M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6Z M12 7V13 M12 16.5V17"
  ], itemPaths = [
    [
      "M3 6V18 M21 6V18 M3 12H21 M7 8L3 12 7 16 M17 8L21 12 17 16",
      "M12 2L21 7V17L12 22 3 17V7Z M3 7L12 12 21 7 M12 12V22",
      "M2 19L8 4 14 19 M4 14H12 M16 10H22 M16 15H22 M18 7V19 M21 7V19",
      "M3 20H21 M5 16V12 M10 16V4 M15 16V8 M20 16V14",
      "M3 10V8Q3 5 6 5H21L17 2 M21 5L17 9 M21 14V16Q21 19 18 19H3L7 15 M3 19L7 22",
      sectionPaths[4],
      "M12 2V22 M8 5L2 16H8Z M16 5L22 16H16Z"
    ],
    [
      sectionPaths[1],
      "M12 2L15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9Z",
      "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M2 12H22 M12 2Q4 12 12 22Q20 12 12 2",
      "M3 4H21V17H10L5 21V17H3Z M7 9H17 M7 13H14",
      "M9 14L15 8 M9 8L13 4A5 5 0 0 1 20 11L16 15 M15 14L11 18A5 5 0 0 1 4 11L8 7",
      "M3 6H21L17 2 M3 12H15 M3 18H11",
      "M3 9H7L13 4V20L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19"
    ],
    [
      "M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21Q4 14 12 14T20 21",
      "M12 22Q4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22 M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",
      "M3 5H21V21H3Z M3 10H21 M8 3V7 M16 3V7 M8 15H12",
      sectionPaths[2],
      "M8 3L6 21 M18 3L16 21 M3 9H21 M3 15H21",
      "M3 3H13L22 12 12 22 3 13Z M8 8H9",
      "M2 18L10 10 14 14 22 5 M15 5H22V12"
    ],
    [
      "M3 7H21L17 3 M21 17H3L7 21",
      "M3 20L11 3 19 20 M6 14H16",
      "M4 6H12 M4 12H10 M4 18H10 M17 10V20 M12 15H22",
      sectionPaths[0],
      "M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z",
      sectionPaths[3],
      "M2 12H6L10 3 14 21 18 12H22",
      "M3 4V10H9 M3 10A9 9 0 1 1 5 18 M12 7V12L16 15"
    ],
    [
      "M8 21H16 M9 17Q9 15 6 12A7 7 0 1 1 18 12Q15 15 15 17Z",
      sectionPaths[4],
      "M4 4H20V20H4Z M7 12L11 16 17 8",
      "M2 12Q12 -3 22 12Q12 27 2 12Z M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",
      "M11 16H2V4H20V7 M6 20H11 M14 9H22V21H14Z M17 18H19",
      "M8 5L2 12 8 19 M16 5L22 12 16 19 M14 3L10 21",
      "M3 4H21V20H3Z M3 9H21 M9 14L11 16 16 12"
    ]
  ];
  function evaluationIcon(axis2, item) {
    let path = item == null ? sectionPaths[axis2] : itemPaths[axis2][item];
    return lineIcon(path);
  }
  var reviewPaths = {
    alert: "M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z M12 9v5 M12 17v.3",
    idea: "M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9Z M10 21h4 M12 17v-6 M9.5 9l2.5 2 2.5-2",
    star: itemPaths[1][1],
    info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.2"
  };
  function reviewIcon(name) {
    return lineIcon(reviewPaths[name]);
  }
  function lineIcon(path) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  }

  // model.js
  var model_default = { size: 48366, freq: { t: 25709, h: 10328, e: 41956, o: 24646, f: 5007, a: 34853, n: 28308, d: 14798, i: 33043, w: 3520, s: 29115, r: 27983, b: 7318, y: 6182, m: 11301, c: 15782, p: 10587, l: 19529, u: 12825, g: 10849, v: 4399, k: 4446, j: 970, x: 1020, z: 1547, q: 704 }, pairs: { th: 1643, he: 2059, of: 263, an: 5127, nd: 2076, in: 8280, wa: 839, as: 1979, is: 3165, fo: 648, or: 3469, on: 5203, wi: 545, it: 2436, by: 118, at: 4669, fr: 419, ro: 2595, om: 1423, hi: 1509, we: 591, er: 6636, re: 5022, ar: 4071, wh: 214, ic: 2762, ch: 2162, do: 783, oc: 759, ht: 375, tt: 791, tp: 38, ps: 367, al: 3853, ls: 547, so: 895, ha: 1977, ad: 1325, fi: 911, ir: 1023, rs: 1925, st: 3977, ne: 2605, ei: 482, ts: 1357, af: 297, ft: 186, te: 4779, ew: 322, ho: 1431, ey: 348, tw: 124, wo: 376, sh: 1565, be: 1085, ee: 948, en: 4314, ot: 1059, ti: 5206, im: 1017, me: 2092, du: 451, ur: 1855, ri: 3509, ng: 4690, nt: 3192, to: 1966, sc: 976, oo: 1082, ol: 1692, mo: 1280, ma: 2280, ay: 575, ye: 225, ea: 1795, ov: 656, ve: 2009, nl: 116, ly: 1369, os: 1187, ou: 1768, ul: 1086, ld: 438, rl: 322, ci: 1091, ty: 642, et: 1700, la: 2665, hr: 307, ta: 2503, su: 1034, uc: 555, na: 2065, io: 2620, us: 1647, se: 2431, ed: 4815, de: 2806, kn: 93, no: 1099, ow: 718, wn: 209, un: 1829, ny: 207, ni: 2043, iv: 918, si: 1966, il: 1693, le: 3580, pa: 1354, rt: 1261, am: 1453, es: 5305, ca: 2190, lm: 158, ec: 1509, co: 2732, bo: 887, rn: 603, ut: 1055, ug: 327, gh: 556, nc: 1348, cl: 611, lu: 678, ud: 366, di: 2080, ef: 456, ig: 911, ev: 573, pe: 1747, eo: 345, op: 910, pl: 808, fa: 541, mi: 1656, ry: 672, lb: 109, bu: 682, um: 796, em: 1181, ie: 1708, ag: 892, ga: 943, ai: 1173, ns: 2182, ce: 1626, tr: 1994, ct: 1223, rk: 334, li: 3204, if: 533, fe: 656, gr: 869, up: 474, mu: 496, ll: 2021, lo: 1712, nu: 345, mb: 511, mp: 939, ra: 4025, el: 2182, gu: 472, ue: 539, go: 525, nm: 80, ac: 1721, ba: 1229, da: 949, sa: 1123, ub: 442, po: 1283, pu: 450, ge: 1371, eg: 552, rc: 548, ep: 751, pt: 417, bl: 1030, hu: 437, ju: 198, sy: 294, ys: 322, tu: 856, yo: 145, ja: 264, ua: 519, ob: 389, au: 685, rm: 639, br: 727, vi: 1054, ok: 325, rv: 230, ui: 451, lt: 435, aj: 98, jo: 165, gl: 390, sm: 473, rg: 556, pr: 1400, id: 1060, eb: 314, ru: 739, rd: 748, dr: 500, sp: 831, aw: 297, oa: 411, my: 140, cc: 271, pm: 28, mm: 482, gi: 768, ff: 446, ix: 85, sl: 433, ab: 1123, pp: 544, od: 687, oi: 397, cu: 720, ss: 1537, tl: 398, va: 755, og: 665, ks: 346, wr: 129, ia: 1772, pi: 935, ip: 612, cr: 845, tm: 98, rr: 674, oy: 147, ya: 357, ke: 979, fu: 396, eu: 296, gn: 274, oj: 39, je: 179, lw: 39, lf: 104, yi: 172, ib: 458, av: 558, ds: 554, ap: 966, nn: 513, ck: 1011, ex: 588, xa: 65, ak: 574, ms: 255, dd: 240, nf: 341, tc: 274, gs: 303, yl: 152, dy: 155, rf: 169, hs: 126, dl: 269, az: 224, zi: 213, yp: 171, ki: 712, gd: 27, iz: 527, za: 293, ze: 496, nv: 234, vo: 355, lv: 123, hn: 106, gy: 176, nk: 348, dg: 167, ox: 132, xi: 187, ws: 119, sq: 87, qu: 659, sf: 81, vy: 30, rp: 293, hw: 67, eq: 126, gt: 64, cy: 215, dm: 93, xe: 113, ek: 132, kg: 3, iu: 176, sk: 351, tb: 66, bs: 228, ym: 196, cs: 172, eh: 211, bi: 814, ph: 718, hy: 354, bj: 28, xp: 154, dc: 27, fl: 425, rb: 337, hl: 116, gb: 23, oh: 126, wt: 16, cq: 23, kl: 151, xt: 134, ik: 199, dv: 69, lr: 28, xc: 86, wl: 71, dq: 4, iq: 78, zz: 77, zo: 117, uf: 137, tf: 74, ko: 277, lp: 88, sw: 215, gg: 237, dw: 91, bt: 45, oe: 155, nz: 81, ax: 96, nj: 95, yr: 103, rw: 99, hm: 130, xh: 30, nh: 142, yn: 193, tn: 57, ky: 139, lk: 131, tz: 68, hb: 53, rh: 132, yc: 157, dj: 37, sr: 61, ae: 217, aa: 214, nw: 74, aq: 39, yw: 41, gm: 59, ah: 334, dt: 39, cz: 26, ej: 53, lg: 88, uk: 104, kr: 90, dh: 96, fy: 88, sb: 127, ka: 492, mn: 73, nb: 129, nr: 79, iw: 24, bm: 17, uv: 75, fg: 3, hd: 34, sg: 41, gw: 21, lh: 39, fs: 63, uo: 86, bb: 178, uh: 35, ij: 56, ji: 94, sd: 44, td: 15, ln: 38, wc: 9, hq: 2, np: 65, zy: 44, yb: 61, yz: 23, hv: 6, ez: 104, zu: 35, yu: 57, qi: 9, df: 40, pd: 11, yt: 115, nq: 57, kh: 164, pc: 10, sn: 154, yd: 90, py: 103, pg: 7, hc: 18, bh: 47, gc: 10, wy: 42, ii: 39, ux: 44, oq: 21, kf: 23, lc: 92, xu: 22, wf: 16, rz: 49, sv: 49, bw: 10, pn: 17, bn: 9, bf: 5, kw: 35, xo: 30, ao: 69, kt: 30, uu: 17, db: 49, bd: 33, tv: 19, xb: 7, pz: 1, ku: 124, uw: 14, hp: 22, qa: 19, dz: 11, uj: 27, nx: 18, tg: 21, rx: 5, wd: 28, wm: 19, dn: 70, pb: 20, kp: 21, ml: 53, wu: 22, ih: 44, rq: 21, mw: 16, oz: 71, kd: 13, zn: 16, mt: 15, mf: 25, yh: 18, uz: 60, zb: 12, pw: 15, lz: 12, xv: 4, gz: 7, zh: 45, uy: 34, xf: 5, mh: 17, vu: 27, uq: 7, kb: 30, kk: 25, bg: 8, lj: 13, wp: 5, bc: 23, vg: 5, zr: 5, zl: 30, zs: 5, xy: 18, wk: 20, hf: 26, km: 23, sz: 29, zt: 5, fj: 4, cp: 4, vs: 23, fb: 5, sj: 8, vr: 26, zc: 8, jv: 2, gp: 6, rj: 25, qe: 1, pj: 3, qb: 1, gq: 1, bk: 5, yg: 46, dp: 31, zm: 5, xl: 7, iy: 39, pk: 8, jp: 8, bv: 6, jh: 6, cd: 7, fn: 3, yf: 17, gf: 8, hk: 15, gx: 5, mc: 34, mr: 17, vn: 5, vd: 1, xx: 10, wb: 26, yy: 14, hh: 149, jj: 3, kv: 8, jy: 4, zg: 4, hg: 10, zw: 9, zv: 6, jm: 3, yk: 13, vl: 15, mv: 5, fc: 3, bp: 9, jl: 2, jk: 7, mz: 4, yv: 8, pf: 16, gk: 7, zd: 4, tk: 14, zk: 7, cg: 5, jc: 3, kj: 3, gj: 3, dk: 11, md: 10, jn: 2, ql: 1, cm: 4, qm: 1, mj: 3, zp: 6, yx: 2, fd: 5, kc: 5, js: 4, xm: 4, cn: 7, pv: 1, wg: 4, xs: 5, bz: 2, cw: 1, hj: 3, tj: 6, vm: 2, tx: 1, jr: 6, tq: 1, fz: 1, gv: 4, fp: 4, mq: 1, mk: 5, fh: 6, lq: 2, mg: 1, wq: 1, cv: 1, fm: 3, vk: 2, pq: 1, vt: 2, cb: 3, vp: 1, qw: 1, fv: 1, xj: 1, jw: 1, zf: 1, vv: 7, fw: 1, ww: 26, xq: 2, qf: 1, fx: 1, fk: 2, yj: 1, qn: 1, xn: 1, xw: 1, yq: 1, qo: 1 }, shapes: { L3: 130, L2: 23, L4: 1119, L5: 5982, L6: 6715, L7: 7975, L8: 7566, L10: 5068, L9: 6960, L13: 1015, L11: 3145, L12: 1880, L14: 445, L15: 211, L18: 5, L16: 79, L17: 34, L19: 6, L21: 1, L20: 3, L23: 1, L22: 2, L1: 1 } };

  // assessment.js
  var axes = ["構造的強度", "言語的推測耐性", "情報依存耐性", "統計的推測耐性", "運用実用性", "流出実績"], weights = [[30, 20, 10, 10, 15, 10, 5], [25, 20, 15, 15, 15, 5, 5], [20, 15, 20, 15, 10, 10, 10], [15, 10, 15, 15, 20, 10, 10, 5], [15, 20, 15, 10, 15, 10, 15]], names = [
    "文字列長 想定探索空間 文字種多様性 文字分布 連続・反復・周期 配列耐性 対称性・等差",
    "一般辞書 頻出語 多言語・ローマ字 定型句 単語連結・関連性 語順 発音可能性",
    "人名 地名 日付・年号 電話・郵便・識別番号 語呂合わせ ブランド・企業 社会・流行",
    "文字置換 大文字化 末尾などの付加 複合変形 頻出構成 文字出現 文字遷移 更新・逆順",
    "記憶容易性 入力容易性 誤入力耐性 視覚識別性 端末互換性 正規化耐性 サービス互換性"
  ], words = [
    "さくら 桜 ねこ 犬 猫 ありがとう 秘密 合言葉 日本 こんにちは 大好き パスワード ひみつ ひかり 太陽 月曜日 sakura neko himitsu daisuki arigatou ohayou konnichiwa hikari hoshi yume kawaii samurai ninja sushi ramen yuki sora hana haru aiueo inu akai kuro shiro kokoro kaze mizu umi yamato nihon nippon bonjour amour soleil maison merci hola mundo amor gracias hallo liebe danke ciao amore mondo guten motdepasse contraseña passwort 你好 密码 사랑 비밀번호",
    "iloveyou helloworld goodmorning letmein open sesame opensesame maytheforcebewithyou happybirthday onceuponatime おはようございます よろしくお願いします あいしてる 愛してる お疲れ様 otsukaresama",
    "太郎 花子 田中 佐藤 鈴木 高橋 伊藤 山田 直樹 taro hanako tanaka sato suzuki takahashi ito yamada naoki watanabe yoshida yamamoto kenta yuta haruka misaki akira takumi john james michael mary",
    "東京 横浜 神奈川 大阪 京都 名古屋 北海道 福岡 札幌 日本 tokyo yokohama kanagawa osaka kyoto nagoya hokkaido sapporo fukuoka japan london paris newyork berlin seoul taiwan beijing",
    "4649 1122 2525 3150 5963 1192 0840 8931 831 39 428 14106 8739",
    "apple google amazon microsoft sony nintendo toyota honda rakuten yahoo iphone android windows adidas nike tesla netflix samsung line instagram facebook 任天堂 トヨタ 楽天 ソニー",
    "olympic olympics worldcup christmas halloween valentines bitcoin chatgpt openai tiktok youtube minecraft pokemon twitter instagram expo2025 万博 令和 平成 昭和 ワールドカップ クリスマス オリンピック"
  ].map((s) => s.split(" ")), swap = (s) => s.replace(/[4301@$!7]/g, (c) => ({ 4: "a", 3: "e", 0: "o", 1: "i", "@": "a", $: "s", "!": "i", 7: "t" })[c]), clamp = (n) => Math.max(0, Math.min(1, n)), average = (a) => a.length ? a.reduce((s, n) => s + n, 0) / a.length : 0, level = (n) => n == null ? null : 1 + [20, 40, 60, 80].filter((t) => n >= t).length;
  function grade(scores, guesses) {
    let a = scores.slice(0, 4);
    if (a.some((x) => x == null) || !Number.isFinite(guesses)) return { g: null, tier: null };
    let b = a.reduce((v, x, i) => v + x * [30, 25, 20, 25][i], 0) / 100, g = Math.round((0.8 * b + 0.2 * Math.min(...a)) * 1e6) / 1e6, raw = [20, 40, 60, 80, 95].filter((t) => g >= t).length;
    return { g, tier: Math.min(raw, guesses < 1e3 ? 0 : guesses < 1e6 ? 1 : guesses < 1e8 ? 2 : 5), raw };
  }
  function axis(i, risks) {
    let items = weights[i].map((w, j) => {
      let risk = risks[j], points = risk == null ? null : i === 0 && j === 0 ? risk : w * (1 - Math.round(clamp(risk) * 4) / 4);
      return { label: names[i].split(" ")[j], w, points };
    }), score2 = items.some((x) => x.points == null) ? null : items.reduce((sum, x) => sum + x.points, 0);
    return { items, score: score2, level: level(score2) };
  }
  function correction(n, irregularity) {
    let low = -5 + 2.4 * (1 - Math.exp(-n / 13)), high = n <= 16 ? n / 2 - 3.4 : 4.6 + 2 * (1 - Math.exp(-(n - 16) / 8));
    return 1 / (1 + Math.exp(-(low + (high - low) * clamp(irregularity))));
  }
  function regularity(chars, sequence, lexical) {
    let a = chars.map((c) => c.toLowerCase()), n = a.length, marks = Array.from({ length: 7 }, () => new Float64Array(n));
    function mark(k, start, end, strength = 1) {
      for (let i = start; i < end; i++) marks[k][i] = Math.max(marks[k][i], strength);
    }
    for (let p = 1; p <= n / 2; p++) {
      let run = 0;
      for (let i = p; i <= n; i++) {
        if (i < n && a[i] === a[i - p]) {
          run++;
          continue;
        }
        if (run >= Math.max(p, 2)) {
          let start = i - run - p;
          p === 1 ? mark(0, start, i) : mark(1, start, i, 1 - 0.68 * p / (run + p));
        }
        run = 0;
      }
    }
    let steps = a.slice(1).map((c, i) => c.codePointAt(0) - a[i].codePointAt(0));
    for (let i = 0; i < steps.length; ) {
      let j = i + 1;
      for (; j < steps.length && steps[j] === steps[i]; ) j++;
      steps[i] && j - i >= 2 && mark(2, i, j + 1, j - i === 2 ? 0.55 : 1), i = j;
    }
    for (let row of ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm", "1qaz", "2wsx", "3edc", "4rfv", "5tgb", "6yhn", "7ujm", "8ik,", "9ol.", "0p;/"])
      for (let line of [row, [...row].reverse().join("")])
        for (let i = 0; i < n - 2; i++) {
          let start = line.indexOf(a[i]);
          if (start < 0) continue;
          let len = 1;
          for (; i + len < n && a[i + len] === line[start + len]; ) len++;
          len >= 3 && mark(3, i, i + len, len === 3 ? 0.55 : 1);
        }
    let risks = marks.map((m) => average([...m])), share = (pattern) => clamp(sequence.filter((x) => x.pattern === pattern && Array.from(x.token).length >= 3).reduce((sum, x) => sum + Array.from(x.token).length, 0) / n);
    risks[3] = Math.max(risks[3], share("spatial")), risks[4] = Math.max(share("dictionary"), clamp(lexical)), risks[5] = clamp((1 - new Set(a).size / n - 0.25) / 0.75), risks[6] = n >= 4 && a.every((c, i) => c === a[n - i - 1]) ? 1 : 0;
    let weights2 = [20, 25, 15, 15, 10, 10, 5], mean = risks.reduce((sum, v, i) => sum + v * weights2[i], 0) / 100, strengths = risks.map((v, i) => v * [1, 1, 0.95, 0.95, 0.3, 0.65, 0.55][i]), peak = Math.max(...strengths), irregularity = clamp(1 - (0.85 * peak + 0.15 * mean) - 0.1 * clamp((peak - 0.75) / 0.25)), reason = peak ? ["同じ文字の連続", "繰り返し・周期", "連番・等間隔", "キー配列", "辞書語・定型句", "文字の偏り", "左右対称"][strengths.indexOf(peak)] : "顕著な規則なし";
    return { irregularity, reason, factor: correction(n, irregularity), length: n };
  }
  function assess(value, engine) {
    let chars = Array.from(value), n = chars.length;
    if (!n || n > 64) throw RangeError();
    let s = value.normalize("NFKC").toLowerCase(), { sequence, guesses } = engine(value);
    if (!Array.isArray(sequence) || !Number.isFinite(guesses)) throw Error("engine");
    let ratio = (re) => Math.max(0, ...Array.from(s.matchAll(re), (m) => Array.from(m[0]).length / n)), matches = words.map((list) => list.filter((w) => s.includes(w))), [lang, phrase, person, place, pun, brand, social] = matches.map((list) => Math.max(0, ...list.map((w) => w.length / n))), coverage = (fn) => sequence.filter(fn).reduce((v, x) => v + Array.from(x.token).length / n, 0), dict = sequence.filter((x) => x.pattern === "dictionary"), word = coverage((x) => dict.includes(x)), frequent = coverage((x) => dict.includes(x) && x.rank <= 1e3), human = coverage((x) => /names/i.test(x.dictionaryName || x.dictionary_name)), pools = [[/[a-z]/, 26], [/[A-Z]/, 26], [/[0-9]/, 10], [/[!-/:-@[-\x60{-~]/, 32], [/\s/, 1], [/[^\x00-\x7f]/, 100]].filter(([r]) => r.test(value)), bits = n * Math.log2(Math.max(1, pools.reduce((v, x) => v + x[1], 0))), pattern = Math.max(coverage((x) => ["sequence", "repeat"].includes(x.pattern)), ratio(/(.{1,16})\1+/gu)), keyboard = Math.max(coverage((x) => x.pattern === "spatial"), ratio(/qwerty(?:uiop)?|asdf(?:ghjkl)?|zxcv(?:bnm)?|1qaz|2wsx|qazwsx|poiuyt|lkjhg|mnbv/g)), reverse = Array.from(s).reverse().join(""), step = chars.slice(1).map((c, i) => c.codePointAt(0) - chars[i].codePointAt(0)), math = n >= 4 && (s === reverse || new Set(step).size === 1) ? 1 : 0, date = Math.max(coverage((x) => x.pattern === "date"), ratio(/(?:19|20)\d{2}(?:[-/.]?(?:0[1-9]|1[012])[-/.]?(?:0[1-9]|[12]\d|3[01]))?|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}/g)), id = ratio(/0\d{1,4}-?\d{1,4}-?\d{4}|\d{3}-?\d{4}|\d{8,16}/g), leet = coverage((x) => x.l33t || x.leet), caps = /^[A-Z][a-z]{2,}|^[A-Z]{3,}[^a-z]*$/.test(value) ? 1 : 0, suffix = /^(?:\d|[!@#$]){1,6}[a-z]{3}|[a-z]{3}[\d\W]{1,8}$/.test(s) ? 1 : 0, changes = [leet, caps, suffix].filter(Boolean).length, letters = Array.from(s).filter((c) => /[a-z]/.test(c)), total = Object.values(model_default.freq).reduce((a, b) => a + b), likely = average(letters.map((c) => model_default.freq[c] / total)) * 10 * letters.length / n, transitions = average(letters.slice(1).map((c, i) => (model_default.pairs[letters[i] + c] || 0) / model_default.freq[letters[i]])) * 8 * letters.length / n, familiar = /^(?:[a-z]{3,12}\d{1,4}[!@#]?|\d{4,10})$/.test(s) ? 1 : /^[a-z]+$/.test(s) ? (model_default.shapes["L" + n] || 0) / 6e3 : 0, symbols = chars.filter((c) => !/^[a-z0-9]$/i.test(c)).length / n, confusing = chars.filter((c) => /[Il1O0o|]/.test(c)).length / n, wide = /[^\x20-\x7e]/.test(value), related = /sunmoon|catdog|blackwhite|loveyou|tokyojapan|春夏秋冬|山川/.test(s), combined = dict.length + matches[0].length >= 2, rows = [
      [
        [0, 5, 10, 20, 25, 30][Math.min(5, Math.floor(n / 4))],
        Math.max(1 - bits / 100, 0.75 * Math.max(pattern, keyboard, math)),
        1 - pools.length / 4,
        1 - new Set(chars).size / n,
        pattern,
        keyboard * (1 - 0.5 * pattern),
        math * (1 - 0.5 * pattern)
      ],
      [
        word,
        frequent * 0.75,
        lang * (1 - 0.5 * word),
        phrase,
        related ? 1 : combined ? Math.max(word, lang) : 0,
        /^(i|you|we)(love|like|are|am)|^(my|the|a)(cat|dog|name|love)|の.+です/.test(s) ? 1 : phrase * 0.5,
        ratio(/(?:[bcdfghjklmnpqrstvwxyz][aeiou]){2,}/g)
      ],
      [Math.max(person, human), place, date, id * (1 - 0.75 * date), pun, brand, social * (1 - 0.5 * brand)],
      [
        leet,
        caps,
        suffix,
        changes > 1 ? 0.5 * (changes - 1) : 0,
        Math.max(familiar, frequent),
        likely,
        transitions,
        dict.some((x) => x.reversed) || /(19|20)\d\d[!#]?$|v\d+$/.test(s) ? 1 : 0
      ],
      [
        (n - 10) / 24 * (1 - 0.7 * word),
        symbols + (n - 16) / 40,
        confusing * 2 + symbols * 0.5,
        confusing * 3,
        wide ? 0.75 : 0,
        value !== value.normalize("NFKC") ? 1 : /[\p{M}\p{Cf}]/u.test(value) ? 0.75 : 0,
        n < 8 || n > 32 || /\s/.test(s) ? 0.75 : wide ? 0.5 : 0
      ]
    ], adjustment = regularity(chars, sequence, Math.max(lang, phrase)), results = rows.map((r, i) => {
      let base = axis(i, r);
      if (i === 4 || base.score == null) return base;
      let score2 = Math.round(base.score * adjustment.factor * 100) / 100;
      return { ...base, baseScore: base.score, score: score2, level: level(score2) };
    }), scores = results.map((x) => x.score);
    return { adjustment, results, scores, guesses, ...grade(scores, guesses), common: dict.some((x) => x.dictionaryName === "passwords" || x.dictionary_name === "passwords") && word >= 0.6 };
  }
  async function hex(algorithm, bytes) {
    let buffer = await crypto.subtle.digest(algorithm, bytes);
    return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  async function exposure(value, db, common) {
    if (!db) return { state: null };
    let s = value.toLowerCase(), base = s.replace(/^[\d\W]+|[\d\W]+$/g, ""), variants = [value, s, base, swap(s), swap(base), s.replace(/(?:19|20)\d\d/, "")], hashes = await Promise.all(variants.map((v) => hex("SHA-1", new TextEncoder().encode(v)))), rank = db.rows.findIndex(([h]) => h === hashes[0]) + 1, meta = { size: db.rows.length, date: db.date };
    if (rank) {
      let count = db.rows[rank - 1][1];
      return { ...meta, rank, count, state: count >= 1e5 ? 5 : count >= 1e3 ? 4 : 3 };
    }
    let rules = ["", "case", "edges", "swap", "combined", "year"], near = /* @__PURE__ */ new Map();
    for (let i = 1; i < variants.length; i++)
      variants[i].length >= 4 && !near.has(hashes[i]) && near.set(hashes[i], rules[i]);
    let match = db.rows.find(([h]) => near.has(h));
    return match ? { ...meta, state: 2, rule: near.get(match[0]) } : { ...meta, state: common ? 1 : 0 };
  }

  // feedback.js
  var maintain = [
    "次も長さを保ち、同じ並びを繰り返さずに作りましょう。",
    "単語を使うときは、互いに関係のない語を毎回選び直しましょう。",
    "今後も名前や記念日など、身近な情報を材料にしないようにしましょう。",
    "次も末尾の数字だけを変えず、文字列全体を新しくしましょう。",
    "入力しやすさを保ち、別の端末でも読み違えないか確認しましょう。"
  ], praise = [
    "長さと文字の組み合わせが高い評価につながりました。",
    "辞書語や決まり文句に頼らない組み合わせがよくできています。",
    "名前や日付などにつながる手掛かりが少ないのが良い点です。",
    "よくある加工パターンが少ない点が優れています。",
    "入力や読み取りの負担が比較的小さいのが良い点です。"
  ];
  function losses(row) {
    return row.items.map((x, j) => ({ ...x, j, loss: x.w - x.points })).filter((x) => x.points != null && x.loss > 0).sort((a, b) => b.loss - a.loss);
  }
  function review(r, state, tips2) {
    let { length, reason, factor } = r.adjustment, band = level(r.g), rows = r.results.map(losses), priority = [0, 1, 2, 3].filter((i) => r.scores[i] != null).sort((a, b) => r.scores[a] - r.scores[b]), limited = state >= 1, headline = band ? state >= 3 ? "流出データと完全に一致しました。点数にかかわらず、この文字列は使わないでください。" : limited ? "似た文字列が見つかりました。部分的な変更だけに頼らず、作り直しましょう。" : [
      "",
      "まずは作り方から見直しましょう。",
      "改善できる点がいくつかあります。",
      "あと一歩です。弱い部分から見直しましょう。",
      "良いところが増えています。さらに一つ工夫してみましょう。",
      "よくできています！ 特に" + axes[priority.at(-1)] + "が高い評価です。"
    ][band] : "総合評価に必要な情報が不足しています。", actions = [];
    if (state >= 3 && actions.push("同じ文字列を複数のサービスで使っている場合は、それぞれ別のものに変更しましょう。"), length < 12 && actions.push("今は" + length + "文字です。まずは繰り返しに頼らず、長くしてみましょう。"), length < 3 && actions.push("覚えやすくしたい場合は、関係のない単語をいくつか組み合わせましょう。"), length >= 3 && reason !== "顕著な規則なし") {
      let change = {
        同じ文字の連続: "連続した部分を別々の文字に置き換える",
        "繰り返し・周期": "繰り返す部分を別々の内容にする",
        "連番・等間隔": "規則的な順番を崩す",
        キー配列: "キーボードの並びから離れる",
        "辞書語・定型句": "無関係な語を組み合わせる",
        文字の偏り: "使う文字の偏りを減らす",
        左右対称: "後半を前半とは違う並びにする"
      };
      actions.push("「" + reason + "」が見られます。" + change[reason] + "工夫ができます。");
    }
    for (let i of priority) {
      if (length < 3 && i !== 0) continue;
      let item = rows[i].find((x) => !(i === 0 && x.j < 2 && length < 12));
      item && actions.push(tips2[i][item.j] + "。");
    }
    let steps = band === 5 && !limited ? ["次回もサービスごとに別の文字列を用意し、使い回しを避けましょう。"] : actions.slice(0, [0, 4, 3, 2, 1, 1][band ?? 0]), comments = r.results.map((row, i) => {
      if (row.score == null) return { message: "この項目は評価できませんでした。", suggestions: [] };
      if (length < 3 && i > 0 && i < 4) return { message: "短いため、この観点だけでは十分に判断できません。長くしてからもう一度評価してみましょう。", suggestions: [] };
      let high = row.level === 5, weak = rows[i].slice(0, [0, 4, 3, 2, 1, 1][row.level]), affected = i < 4 && factor < 0.8, message = high ? praise[i] : [
        "",
        "優先して見直したい項目です。",
        "改善の余地が大きい項目です。",
        "もう少し工夫できる項目です。",
        "良い水準です。"
      ][row.level];
      affected && (message += length < 3 ? "短すぎるため、判断できる特徴が限られます。" : "長さと規則性による共通の補正で点数が下がっています。");
      let suggestions = weak.map((x) => x.label + "　" + tips2[i][x.j] + "。");
      return !weak.length && !high && affected && (message += "この項目自体に減点はありません。全体の改善案を優先してください。"), (high || !weak.length && !affected) && suggestions.push(maintain[i]), state >= 3 && high && i < 4 && (message = "この観点での評価は高いものの、流出データに一致しています。新しく作る際の参考にしてください。"), { message, suggestions };
    });
    return { headline, steps, comments, icon: band ? limited ? "alert" : band === 5 ? "star" : "idea" : "info" };
  }

  // calculation-view.js
  function calculationView(r) {
    let a = r.adjustment, tables = r.results.map(({ items, baseScore, score: score2 }, i) => {
      let rows = items.map(({ label, w, points }, j) => {
        let direct = i === 0 && j === 0, value = points == null ? "未鑑定" : direct ? points + "点（直接配点）" : w + " × " + (points / w).toFixed(2) + " ＝ " + points + "点";
        return `<tr><th scope="row">${label}</th><td>${value}</td></tr>`;
      }).join("");
      return `<details><summary>${axes[i]}　${score2 ?? "未鑑定"}</summary>
      <table><thead><tr><th>評価項目</th><th>配点 × 係数 ＝ 得点</th></tr></thead><tbody>${rows}</tbody></table>
      ${i < 4 && score2 != null ? `<p>基礎点 ${baseScore} × 補正係数 → 補正後 ${score2}点</p>` : ""}</details>`;
    }).join("");
    return `<details class="math"><summary>計算式・評価係数を見る</summary>
    <p>${a.length}文字 ／ 非規則性 ${(100 * a.irregularity).toFixed(1)}% ／ 補正係数 ${a.factor.toFixed(6)}</p>
    <p>基礎点は各項目の得点の合計です。安全性4軸には共通の補正係数を掛け、小数第2位に丸めます。実用性と流出実績は総合点に含めません。</p>
    <p>文字数 n、非規則性 R（0～1）<br>A ＝ −5 ＋ 2.4 × (1 − exp(−n/13))<br>
    B ＝ n/2 − 3.4（16文字以下）<br>B ＝ 4.6 ＋ 2 × (1 − exp(−(n−16)/8))（17文字以上）<br>
    補正係数 ＝ 1 / (1 ＋ exp(−(A ＋ (B−A) × R)))</p>
    <p>加重平均 ＝ 構造 × 0.30 ＋ 言語 × 0.25 ＋ 情報依存 × 0.20 ＋ 統計 × 0.25<br>
    総合点 ＝ 加重平均 × 0.8 ＋ 4軸の最低点 × 0.2</p>${tables}</details>`;
  }

  // config.js
  var config_default = { core: !0, digest: "140650c23aacf764be800c93dd8f8d9ce0b8f6b378def00544a6593fad4756d4" };

  // detail.js
  var $ = (id) => document.getElementById(id), input = $("password"), text = (id, s) => $(id).textContent = s, score = (v) => v == null ? "未鑑定" : v + "点", tips = [
    ["文字数を増やす", "より長く、選べる文字を広げる", "異なる文字種を混ぜる", "同じ文字への偏りを減らす", "連番や繰り返しを崩す", "キーの並びを避ける", "左右対称や等間隔の並びを避ける"],
    ["辞書語だけの構成を避ける", "頻出語を避ける", "単純なローマ字化を避ける", "決まり文句を避ける", "無関係な語を選ぶ", "自然な語順を崩す", "音の繰り返しを崩す"],
    ["人名を避ける", "地名を避ける", "記念日や年号を避ける", "電話番号などの形式を避ける", "語呂合わせを避ける", "製品名を避ける", "流行語を避ける"],
    ["見た目が似た文字への置換に頼らない", "頭文字だけの大文字化を避ける", "末尾への追加に頼らない", "定番の変形を重ねない", "文字種の並ぶ順を変える", "頻出文字の偏りを減らす", "よくある文字のつながりを崩す", "年の変更や逆順化に頼らない"],
    ["管理ツールの利用を検討する", "入力補助を使う", "入力時に見直す", "見分けにくい文字を避ける", "別端末での入力方法を確認する", "合成文字や不可視文字に注意する", "サービスの文字制限を確認する"]
  ], descriptions = ["長さと仮定した文字集合からの試算で、生成時の乱雑さそのものではありません。", "辞書語の占める割合や語順を調べました。", "公開語彙や番号形式との類似で、本人との関係は断定できません。", "英語の文字頻度・遷移と典型的な加工を調べました。", "覚えやすさと入力のしやすさの目安です。総合スコアには影響しません。"], advice = ["照合範囲内で一致や類似を確認できませんでした。未流出の保証はありません。", "頻出辞書に似た特徴があります。別の語を選びましょう。", "表記を変えると一致します。部分的な加工に頼らず作り直しましょう。", "完全一致しました。使用を避け、使用中なら別の値に変更してください。"];
  function verdict(g, state) {
    return state == null ? "流出実績を照合できませんでした" : state >= 3 ? "流出実績あり、変更をおすすめします" : state === 2 ? "流出例に似ています。作り直しましょう" : state === 1 ? "よく使われるパターンに注意" : g == null ? "総合評価は未判定です" : ["推測されやすいパスワードです", "もう少し工夫が必要です", "あと一歩で強いパスワードに", "推測されにくい工夫ができています", "とても良い組み合わせです"][Math.min(4, Math.floor(g / 20))];
  }
  function radar(scores) {
    let point = (i, r) => [170 + Math.sin(i * 2 * Math.PI / 5) * r, 148 - Math.cos(i * 2 * Math.PI / 5) * r], polygon = (values) => values.map((v, i) => point(i, v).join(",")).join(" ");
    return `<svg viewBox="0 0 340 280" role="group" aria-label="5軸評価">
  ${[20, 40, 60, 80, 100].map((v) => `<polygon points="${polygon(scores.map(() => v))}" stroke="#537b69" fill="none"/>`).join("")}
  ${scores.includes(null) ? "" : `<polygon points="${polygon(scores)}" fill="#55efd244" stroke="#55efd2" stroke-width="2"/>`}
  ${scores.map((v, i) => {
      let [x, y] = point(i, 126), label = `<text x="${x}" y="${y}" fill="white" text-anchor="middle" font-size="12">${["構造", "言語", "情報依存", "統計", "実用性"][i]}<tspan x="${x}" dy="16">${score(v)}</tspan></text>`;
      return `<g class="axis" role="button" tabindex="0" aria-label="${axes[i]} ${score(v)}の内訳へ移動" aria-describedby="axis-${i}" aria-controls="breakdown-${i}"><rect x="${x - 36}" y="${y - 16}" width="72" height="40" rx="6" fill="transparent"/>${label}</g>`;
    }).join("")}</svg>`;
  }
  function axisItem({ label, points, w }, i, j) {
    let ratio = points == null || !w ? null : points / w, rating = ratio == null ? "— 未評価" : ratio >= 0.8 ? "◎ 良好" : ratio >= 0.5 ? "○ 標準" : "△ 要改善";
    return `<li><span>${evaluationIcon(i, j)}${label}</span><b>${rating}</b></li>`;
  }
  function bindAxes(results) {
    let chart = $("radar"), buttons = [...chart.querySelectorAll(".axis")];
    function show2(active) {
      buttons.forEach((button, i) => {
        $("axis-" + i).hidden = active !== button;
      });
    }
    chart.insertAdjacentHTML("beforeend", results.map(
      ({ items }, i) => `<div class="axis-info" id="axis-${i}" hidden><strong>${axes[i]}の評価項目</strong><small>${i < 4 ? "共通補正前の評価" : "項目別の評価"}</small><ul>${items.map((x, j) => axisItem(x, i, j)).join("")}</ul></div>`
    ).join(""));
    for (let [i, button] of buttons.entries())
      button.onpointerenter = (e) => {
        e.pointerType === "mouse" && show2(button);
      }, button.onpointerleave = () => show2(null), button.onfocus = () => show2(button), button.onblur = () => show2(null), button.onclick = () => {
        show2(null);
        let target = $("breakdown-" + i);
        target.focus({ preventScroll: !0 }), target.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }, button.onkeydown = (e) => {
        (e.key === "Enter" || e.key === " ") && (e.preventDefault(), button.onclick());
      };
    document.onkeydown = (e) => {
      e.key === "Escape" && show2(null);
    };
  }
  var currentData;
  async function data() {
    if (!config_default.digest) return null;
    if (currentData) return currentData;
    let url = "./exposure.js?v=" + config_default.digest.slice(0, 16), raw;
    if (location.protocol === "file:") {
      let script = document.createElement("script");
      try {
        await new Promise((resolve, reject) => {
          script.onload = resolve, script.onerror = reject, script.src = url, document.head.append(script);
        }), raw = window.PassworDINGData;
      } finally {
        script.remove(), delete window.PassworDINGData;
      }
    } else {
      let response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(3e4) });
      if (!response.ok) throw Error();
      raw = /^window\.PassworDINGData='([^']+)';\r?\n$/.exec(await response.text())?.[1];
    }
    if (!raw || await hex("SHA-256", new TextEncoder().encode(raw)) !== config_default.digest.toUpperCase()) throw Error();
    let db = JSON.parse(raw);
    if (db.rows.length !== 1e5 || !/^\d{4}-\d\d-\d\d$/.test(db.date)) throw Error();
    return currentData = db, db;
  }
  async function evaluate(value) {
    let engine = window.PassworDINGCore?.default;
    if (!engine) throw Error("missing");
    let result = assess(value, engine), leak = await exposure(value, await data().catch(() => null), result.common).catch(() => ({ state: null }));
    return { result, leak };
  }
  var file, serial = 0;
  function show(id) {
    for (let page of ["entry", "working", "result"]) $(page).hidden = page !== id;
    window.scrollTo(0, 0);
  }
  function exposureCard(l, condition) {
    let number = (n) => n.toLocaleString("ja-JP"), rules = {
      case: "英字を小文字にすると",
      edges: "先頭・末尾の数字や記号などを除いて小文字にすると",
      swap: "小文字にそろえて一部の数字や記号を英字に置き換えると",
      combined: "小文字にそろえ、両端の加工と文字の置き換えを組み合わせると",
      year: "小文字にそろえて年号に似た4桁の数字を除くと"
    }, exact = l.state >= 3, explanation = l.state == null ? "照合データを読み込めなかったため、流出の有無は判定できません。再読み込みしてお試しください。" : exact ? "過去の流出データに同じ文字列がありました。ご自身のアカウントが流出したことを示す結果ではありません。" : l.state === 2 ? (rules[l.rule] || "表記を変えると") + "、収録された文字列と一致しました。入力した文字列そのものとの一致はありません。" : l.state === 1 ? "流出データとの一致はありませんが、よく使われるパスワードの辞書に似た特徴が見つかりました。" : "照合した範囲では、一致する文字列や似たパターンは見つかりませんでした。未収録の流出例がある可能性は残ります。", stats = exact ? `<dl class="exposure-stats">
    <div><dt>流出データで見つかった回数</dt><dd>${number(l.count)}<small> 回</small></dd></div>
    <div><dt>見つかった回数が多い順</dt><dd>${number(l.rank)}<small> 位 ／ ${number(l.size)} 件中</small></dd></div>
    </dl><p class="data-note">1位に近いほど、流出データに多く登場するパスワードです。回数は流出事件の件数や被害者数を表すものではありません。</p>` : "", source = l.size ? `<details><summary>照合データと判定方法</summary>
    <p>Pwned Passwords で見つかった回数が多い上位 ${number(l.size)} 件を使用しています（${l.date.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, "$1年$2月$3日")}取得）。</p>
    <p>完全一致を先に確認し、一致しない場合は英字の大小、両端の数字・記号など、文字の置き換え、年号を変えた一部のパターンも調べます。類似だけでは流出を断定できません。</p>
    </details>` : "";
    return `<article class="exposure-card"><h4><span>${evaluationIcon(5)}流出実績</span><small>${condition}</small></h4><p>${explanation}</p>${stats}${source}</article>`;
  }
  function render({ result: r, leak: l, gear: g, svg }, ticket) {
    let condition = ["未検出", "頻出語に類似", "変形すると一致", "完全一致", "完全一致", "完全一致"][l.state] ?? "未鑑定", warning = l.state == null ? "データ未取得・照合不能。流出の有無を判断できません。" : advice[Math.min(3, l.state)], total = score(r.g == null ? null : Number(r.g.toFixed(2))), attempts = "zxcvbn-ts　推定試行回数 約" + r.guesses.toExponential(2) + " 回";
    $("result").dataset.exposure = l.state == null ? "unknown" : l.state >= 3 ? "match" : l.state ? "similar" : "clear", text("title", "評価結果：" + verdict(r.g, l.state)), text("total", total), text("summary", attempts), $("radar").innerHTML = radar(r.scores), bindAxes(r.results), text("warning", "流出実績　" + condition + "　" + warning);
    let { headline, steps, comments, icon } = review(r, l.state, tips), list = (lines) => lines.length ? "<ul>" + lines.map((line) => "<li>" + line + "</li>").join("") + "</ul>" : "";
    $("review").innerHTML = "<strong>" + reviewIcon(icon) + "<span>" + headline + "</span></strong>" + list(steps), $("correction").innerHTML = window.showScoringDetails === !0 ? calculationView(r) : "", $("breakdown").innerHTML = r.results.map(({ score: v, level: level2 }, i) => {
      let { message, suggestions } = comments[i];
      return `<article id="breakdown-${i}" tabindex="-1"><h4><span>${evaluationIcon(i)}${axes[i]}</span><small>${score(v)}　${level2 ? "Lv." + level2 : ""}</small></h4>
      <p>${descriptions[i]}</p>
      <p>${message}</p>${list(suggestions)}
      ${'<details class="touch-items"><summary>項目別の簡易評価</summary><ul>' + r.results[i].items.map((x, j) => axisItem(x, i, j)).join("") + "</ul></details>"}</article>`;
    }).join("") + exposureCard(l, condition);
    let post = ["PassworDING 詳細評価　総合 " + total, r.scores.map((v, i) => axes[i] + score(v)).join(" ／ "), "流出実績 " + condition, "https://tillshift.github.io/PassworDING/ #PassworDING"].join(`
`);
    $("post").value = post, document.querySelectorAll(".share-actions a").forEach((link, i) => {
      link.href = ["https://twitter.com/intent/tweet", "https://www.threads.com/intent/post", "https://bsky.app/intent/compose"][i] + "?text=" + encodeURIComponent(post);
    }), $("native").hidden = !navigator.share;
  }
  $("native").onclick = async () => {
    try {
      let files = file ? [file] : [];
      await navigator.share({ text: $("post").value, ...file && navigator.canShare?.({ files }) ? { files } : {} });
    } catch (e) {
      e.name !== "AbortError" && text("status", "共有できませんでした。投稿文をコピーしてください。");
    }
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("post").value), text("status", "投稿文をコピーしました。");
    } catch {
      $("post").hidden = !1, $("post").select();
    }
  };
  $("visibility").onclick = () => {
    let reveal = input.type === "password";
    input.type = reveal ? "text" : "password", $("visibility").setAttribute("aria-pressed", String(reveal)), $("visibility").setAttribute("aria-label", reveal ? "パスワードを隠す" : "パスワードを表示");
  };
  input.oninput = () => {
    text("length", Array.from(input.value).length + " / 64 文字"), text("error", "");
  };
  function clearInput() {
    input.value = "", input.type === "text" && $("visibility").click(), input.oninput();
  }
  var analysisAnimation;
  function animateExposure(state, remaining) {
    let start = { color: "#55efd2", backgroundColor: "#143124", borderColor: "#5a8874" }, yellow = { color: "#ffe378", backgroundColor: "#2c2918", borderColor: "#817343" }, red = { color: "#ff9995", backgroundColor: "#301c20", borderColor: "#865054" }, gray = { color: "#c0d1d9", backgroundColor: "#19262e", borderColor: "#526e7e" };
    if (state === 0 || remaining <= 0) return;
    let end = state == null ? gray : state >= 3 ? red : yellow, frames = [start, { ...start, offset: 0.12 }];
    state >= 3 && frames.push({ ...yellow, offset: 0.5 }), frames.push({ ...end, offset: 0.9 }, end), analysisAnimation = $("working").animate(frames, {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : remaining,
      fill: "forwards"
    });
  }
  function reset() {
    analysisAnimation?.cancel(), serial++, file = null, clearInput(), $("post").hidden = !0, $("post").value = "", text("status", ""), show("entry");
  }
  window.addEventListener("pagehide", reset);
  $("again").onclick = () => {
    reset(), input.focus();
  };
  input.onkeydown = (e) => {
    e.key === "Enter" && !e.isComposing && e.keyCode !== 229 && $("scan").click();
  };
  $("scan").onclick = async () => {
    let n = Array.from(input.value).length;
    if (!n || n > 64) {
      text("error", "1〜64文字で入力してください。");
      return;
    }
    let ticket = ++serial;
    analysisAnimation?.cancel(), show("working");
    let deadline = performance.now() + 5e3, delay = new Promise((resolve) => setTimeout(resolve, 5e3));
    try {
      let job = evaluate(input.value);
      clearInput();
      let output = await job;
      if (ticket !== serial) return;
      animateExposure(output.leak.state, deadline - performance.now()), render(output, ticket), await delay, ticket === serial && (analysisAnimation?.cancel(), show("result"), $("result").focus());
    } catch (e) {
      if (ticket !== serial) return;
      analysisAnimation?.cancel(), show("entry"), text("error", e.message === "missing" || e instanceof TypeError ? "評価データを読み込めません。再読み込みしてください。" : "評価に失敗しました。再入力してください。");
    }
  };
})();
