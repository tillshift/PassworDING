"use strict";

const password = document.querySelector("#password");
const visibility = document.querySelector("#visibility");
const scan = document.querySelector("#scan");
const display = document.querySelector("#display");
const power = document.querySelector("#power");
const reaction = document.querySelector("#reaction");
const strength = document.querySelector("#strength");
const hint = document.querySelector("#hint");
const segments = document.querySelectorAll("#meter i");

const sharing = document.querySelector("#sharing");
const shareNative = document.querySelector("#share-native");
const shareCopy = document.querySelector("#share-copy");
const shareText = document.querySelector("#share-text");
const shareStatus = document.querySelector("#share-status");
const shareLinks = [
  [document.querySelector("#share-x"), "https://twitter.com/intent/tweet"],
  [document.querySelector("#share-threads"), "https://www.threads.com/intent/post"],
  [document.querySelector("#share-bluesky"), "https://bsky.app/intent/compose"],
];

const levels = [
  [
    "とても弱い",
    "レベル１：パスワードの意味なし！",
    "よくある単語や 1234 のような並びを避けてみよう。",
  ],
  [
    "弱い",
    "レベル２：最低限でむしろ心配…",
    "繰り返しや連番を減らして、予測しにくい並びに変えてみよう。",
  ],
  [
    "中程度",
    "レベル３：人類、まだ伸びしろあり！",
    "関係のない単語をいくつか組み合わせて、長くしてみよう。",
  ],
  [
    "強い",
    "レベル４：AIレベル！？",
    "ここまで来たら、レベル５を狙ってみよう。",
  ],
  ["とても強い", "レベル５：AI越え！！？", ""],
];

function characterType(character) {
  if (/\p{Lu}/u.test(character)) return "uppercase";
  if (/\p{Ll}/u.test(character)) return "lowercase";
  if (/\p{Nd}/u.test(character)) return "digit";
  if (/\s/u.test(character)) return "space";
  if (/[\p{P}\p{S}]/u.test(character)) return "symbol";
  return "other";
}

function formatStrengthScore(value) {
  const characters = Array.from(value);
  const unique = new Set(characters).size;
  const types = new Set(characters.map(characterType)).size;
  const score = 5 * unique + 2 * (characters.length - unique) + 15 * (types - 1);
  const exponent = Math.floor(score / 10);

  if (exponent < 9) {
    return Math.round(10 ** (score / 10)).toLocaleString("ja-JP");
  }

  const mantissa = 10 ** ((score % 10) / 10);
  return `${mantissa.toFixed(2)} × 10^${exponent.toLocaleString("ja-JP")}`;
}

function setStrength(level = -1, message = "") {
  display.dataset.level = level < 0 ? "idle" : String(level);
  segments.forEach((segment, index) => {
    segment.classList.toggle("active", index <= level);
  });

  reaction.textContent = level < 0 ? "測定待機中" : levels[level][1];
  strength.textContent = level < 0
    ? "安全強度の判定 —"
    : `安全強度の判定 ${levels[level][0]}`;

  hint.textContent = message;
  hint.hidden = !message;
}

function setShareStatus(message) {
  shareStatus.textContent = message;
  shareStatus.hidden = !message;
}

function prepareSharing(level) {
  shareText.value = [
    "PassworDINGで安全強度を測定！",
    `安全強度スコア：${power.textContent}`,
    `判定：${levels[level][0]}`,
    "#PassworDING",
  ].join("\n");

  for (const [link, endpoint] of shareLinks) {
    const url = new URL(endpoint);
    url.searchParams.set("text", shareText.value);
    link.href = url.href;
  }

  sharing.hidden = false;
}

function resetResult() {
  sharing.hidden = true;
  shareText.hidden = true;
  shareText.value = "";
  setShareStatus("");

  for (const [link] of shareLinks) {
    link.removeAttribute("href");
  }

  display.classList.remove("pulse");
  power.textContent = "—";
  setStrength();
}

function measure() {
  const value = password.value;
  resetResult();

  if (!value) {
    setStrength(-1, "ゲーム用パスワードを入力してください。");
    password.focus();
    return;
  }

  power.textContent = formatStrengthScore(value);

  if (value.length > 100 || typeof window.zxcvbn !== "function") {
    const message = value.length > 100
      ? "安全強度は100 UTF-16コード単位以内の入力で測定できます。"
      : "強度評価を読み込めませんでした。ページを再読み込みしてください。";
    setStrength(-1, message);
    reaction.textContent = "安全強度スコアを算出しました";
    return;
  }

  const result = window.zxcvbn(value);
  setStrength(result.score, levels[result.score][2]);
  prepareSharing(result.score);

  void display.offsetWidth;
  display.classList.add("pulse");
}

visibility.addEventListener("click", () => {
  const revealed = password.type === "password";
  password.type = revealed ? "text" : "password";
  visibility.setAttribute("aria-pressed", String(revealed));
  visibility.setAttribute(
    "aria-label",
    revealed ? "パスワードを隠す" : "パスワードを表示",
  );
});

scan.addEventListener("click", measure);
password.addEventListener("input", resetResult);
password.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
    measure();
  }
});

window.addEventListener("pagehide", () => {
  password.value = "";
  if (password.type === "text") visibility.click();
  resetResult();
});

shareNative.hidden = typeof navigator.share !== "function";
shareNative.addEventListener("click", async () => {
  const text = shareText.value;
  if (!text) return;

  try {
    await navigator.share({ text });
  } catch (error) {
    if (error.name !== "AbortError" && shareText.value === text) {
      setShareStatus("共有できませんでした。投稿文をコピーして共有できます。");
    }
  }
});

shareCopy.addEventListener("click", async () => {
  const text = shareText.value;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    if (shareText.value === text) {
      setShareStatus("投稿文をコピーしました。");
    }
  } catch {
    if (shareText.value !== text) return;
    shareText.hidden = false;
    shareText.focus();
    shareText.select();
    setShareStatus("選択した投稿文をコピーしてください。");
  }
});