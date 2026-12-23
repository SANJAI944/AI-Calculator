"use strict";

function parseVoice(text) {
  const numbers = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
  const expression = text.toLowerCase().trim().replace(/^what is\s+/, "").replace(/[?.]$/, "")
    .replace(/\b(multiplied by|times|x)\b|×/g, "*")
    .replace(/\bdivided by\b|÷/g, "/")
    .replace(/\bplus\b/g, "+").replace(/\bminus\b|−/g, "-")
    .replace(/\b[a-z]+\b/g, word => numbers.includes(word) ? numbers.indexOf(word) : word);
  return expression.replace(/\s*\bpoint\s+(\d(?:\s+\d\b)*)\b/g,
    (_, digits) => "." + digits.replace(/\s/g, ""))
    .replace(/(\d)\s*x\s*(?=\d)/g, "$1*");
}

function evaluateMath(input, action = "") {
  const invalid = () => { throw Error("Check the calculation"); };
  if (input.length > 150) invalid();
  const tokens = input.match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[^\s]/g) || [];
  let i = 0;
  function number() {
    const sign = tokens[i] === "-" ? (i++, -1) : 1;
    const n = Number(tokens[i++]);
    if (!Number.isFinite(n)) invalid();
    return sign * n;
  }
  function term() {
    let value = number();
    while (tokens[i] === "*" || tokens[i] === "/") {
      const op = tokens[i++];
      const next = number();
      if (op === "/" && next === 0) throw Error("Cannot divide by zero");
      value = op === "*" ? value * next : value / next;
    }
    return value;
  }
  let result = term();
  while (i < tokens.length) {
    const op = tokens[i++];
    if (op === "+") result += term();
    else if (op === "-") result -= term();
    else invalid();
  }
  if (action === "sqrt") {
    if (result < 0) throw Error("Square root needs a nonnegative value");
    result = Math.sqrt(result);
  }
  if (action === "square") result *= result;
  if (action === "percent") result /= 100;
  if (!Number.isFinite(result)) throw Error("Result out of range");
  return Number(result.toPrecision(15));
}

let display, message, voice, Recognition, finished = false;
function press(val) {
  if (finished && /[0-9.]/.test(val)) display.value = "";
  finished = false;
  message.textContent = "Calculation";
  if (display.value.length < 150) display.value += val;
  display.scrollLeft = display.scrollWidth;
}
function clearDisplay() {
  display.value = "";
  finished = false;
  message.textContent = "Ready";
  window.speechSynthesis?.cancel();
}
function calculate(action = "") {
  const input = display.value;
  try {
    const result = evaluateMath(input, action);
    message.textContent = ({sqrt:"√", square:"Square of ", percent:"Percent of "}[action] || "") + input + " =";
    display.value = String(result);
    finished = true;
    speak(result);
  } catch (error) {
    message.textContent = error.message;
    finished = true;
  }
}
function sqrt() { calculate("sqrt"); }
function power() { calculate("square"); }
function percent() { calculate("percent"); }

function speak(result) {
  if (!document.querySelector("#audio").checked || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance("The answer is " + result));
}
function startVoice() {
  if (!Recognition) return;
  window.speechSynthesis?.cancel();
  const recognition = new Recognition();
  recognition.lang = "en-IN";
  voice.disabled = true;
  message.textContent = "Listening…";
  recognition.onresult = event => {
    display.value = parseVoice(event.results[0][0].transcript);
    calculate();
  };
  recognition.onerror = () => { message.textContent = "Voice unavailable. Check microphone access."; };
  recognition.onend = () => {
    voice.disabled = false;
    if (message.textContent === "Listening…") message.textContent = "Try speaking again";
  };
  try { recognition.start(); }
  catch { recognition.onerror(); recognition.onend(); }
}

if (typeof document !== "undefined") {
  display = document.querySelector("#display");
  message = document.querySelector("#status");
  voice = document.querySelector(".voice");
  Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    voice.disabled = true;
    document.querySelector(".hint").textContent = "Speech recognition unavailable. Use the keypad or keyboard.";
  }
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key;
    if (/^[0-9.+*/-]$/.test(key)) press(key);
    else if (key === "=" || (key === "Enter" && event.target.tagName !== "BUTTON")) calculate();
    else if (key === "Escape") clearDisplay();
    else if (key === "Backspace") {
      display.value = display.value.slice(0, -1);
      finished = false;
      message.textContent = "Calculation";
    } else if (key === "%") percent();
    else return;
    event.preventDefault();
  });
}
if (typeof module !== "undefined") module.exports = { evaluateMath, parseVoice };
