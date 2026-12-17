const assert = require("node:assert/strict");
const { evaluateMath, parseVoice } = require("./script.js");

assert.equal(evaluateMath("2+3*4"), 14);
assert.equal(evaluateMath("0.1+0.2"), 0.3);
assert.equal(evaluateMath("-6/-2"), 3);
assert.equal(evaluateMath("81", "sqrt"), 9);
assert.equal(evaluateMath("5", "square"), 25);
assert.equal(evaluateMath("25", "percent"), 0.25);
assert.equal(evaluateMath(parseVoice("What is twelve plus eight?")), 20);
assert.equal(evaluateMath(parseVoice("9 times 3 minus 4 divided by two")), 25);
for (const text of ["", "3/0", "2+", "2 3", "alert(1)", "1.2.3"]) {
  assert.throws(() => evaluateMath(text));
}
assert.throws(() => evaluateMath("-1", "sqrt"));
console.log("15 checks passed");
