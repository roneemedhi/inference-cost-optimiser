import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#07304d", "#e8f6ff"],
  ["#07304d", "#ffffff"],
  ["#2f5875", "#e8f6ff"],
  ["#2f5875", "#ffffff"],
  ["#ffffff", "#0077a8"],
  ["#0077a8", "#ffffff"],
  ["#eaf6ff", "#0a1620"],
  ["#eaf6ff", "#0f2231"],
  ["#b9d6e8", "#0a1620"],
  ["#b9d6e8", "#0f2231"],
  ["#04222e", "#38c8f0"],
  ["#38c8f0", "#0a1620"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("inference-cost-optimiser theme contrast tests passed");
