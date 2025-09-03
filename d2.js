const data = {
  "keys": { "n": 10, "k": 7 },
  "1": { "base": "6", "value": "13444211440455345511" },
  "2": { "base": "15", "value": "aed7015a346d635" },
  "3": { "base": "15", "value": "6aeeb69631c227c" },
  "4": { "base": "16", "value": "e1b5e05623d881f" },
  "5": { "base": "8", "value": "316034514573652620673" },
  "6": { "base": "3", "value": "2122212201122002221120200210011020220200" },
  "7": { "base": "3", "value": "20120221122211000100210021102001201112121" },
  "8": { "base": "6", "value": "20220554335330240002224253" },
  "9": { "base": "12", "value": "45153788322a1255483" },
  "10": { "base": "7", "value": "1101613130313526312514143" }
};

const k = data.keys.k;

// Step 1: decode points
let points = [];
for (const key in data) {
  if (key === "keys") continue;
  const x = BigInt(key);
  const base = parseInt(data[key].base);
  const y = BigInt(parseInt(data[key].value, base));
  points.push([x, y]);
}
points = points.slice(0, k); // take first k points

// Step 2: compute constant term using Lagrange at x=0
function lagrangeConstant(points) {
  let c = 0n;
  const n = points.length;

  for (let i = 0; i < n; i++) {
    let [xi, yi] = points[i];
    let num = 1n, den = 1n;

    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      let [xj] = points[j];
      num *= (0n - xj);
      den *= (xi - xj);
    }

    // yi * num/den
    c += yi * num / den;
  }
  return c;
}

const c = lagrangeConstant(points);

console.log("Points used:", points);
console.log("Constant c =", c.toString());
