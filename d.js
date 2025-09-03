const data = {
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2", "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4", "value": "213" }
};

const k = data.keys.k;

// Step 1: Decode points
let points = [];
for (const key in data) {
    if (key === "keys") continue;
    const x = parseInt(key);
    const base = parseInt(data[key].base);
    const y = parseInt(data[key].value, base); // convert from base to decimal
    points.push([x, y]);
}

// Step 2: Take first k points
points = points.slice(0, k);

// Step 3: Lagrange interpolation coefficients
function lagrangeAt(points, X) {
    let result = 0;
    const n = points.length;

    for (let i = 0; i < n; i++) {
        let [xi, yi] = points[i];
        let term = yi;

        for (let j = 0; j < n; j++) {
            if (i !== j) {
                let [xj] = points[j];
                term *= (X - xj) / (xi - xj);
            }
        }

        result += term;
    }
    return result;
}

// Step 4: Constant c = P(0)
const c = lagrangeAt(points, 0);

console.log("Points used:", points);
console.log("Constant c =", c);
