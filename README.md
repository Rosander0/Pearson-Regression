<div align="center">
  <img src="public/favicon.svg" alt="Pearson Regression Analyzer mark" width="44" height="44" />
  <h1>Pearson Regression Analyzer</h1>
  <p><strong>Interactive correlation and linear regression workbench with statistical algorithms implemented from scratch in pure JavaScript.</strong><br/>Enter <code>(x, y)</code> points manually or upload a CSV dataset to compute means, sample standard deviations, Pearson's <code>r</code>, and the best-fit regression line plotted live with Recharts.</p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Charts-Recharts_3-22B5BF?style=flat-square" alt="Recharts 3" />
    <img src="https://img.shields.io/badge/CSV-PapaParse-0F766E?style=flat-square" alt="PapaParse" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-525252?style=flat-square" alt="MIT License" /></a>
  </p>

  <p>
    <a href="#features">Features</a> ·
    <a href="#from-scratch-statistical-engine">Math Engine</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#project-layout">Project Layout</a>
  </p>
</div>

---

## Features

- **Manual Coordinate Entry:** Add or remove `(x, y)` pairs interactively with real-number validation.
- **Bulk CSV Import:** Upload `.csv` files with `x` and `y` header columns via PapaParse (`header: true`, `dynamicTyping: true`).
- **Live Statistical Summary:** Computes $\bar{x}$, $\bar{y}$, sample standard deviations $s_x$ and $s_y$, and Pearson correlation coefficient $r$ as soon as `>= 2` points are present — handling zero-variance edge cases cleanly.
- **Scatter Plot + Best-Fit Overlay:** Renders a responsive Recharts `ComposedChart` combining raw scatter points with the computed simple linear regression line ($\hat{y} = mx + b$).
- **Plain-English Interpretation:** Classifies $|r|$ into *Strong* (`> 0.8`), *Moderate* (`> 0.5`), *Weak* (`> 0.3`), or *No correlation* with positive/negative direction.

---

## From-Scratch Statistical Engine

All statistical routines in [`src/mathUtils.js`](src/mathUtils.js) are written directly in vanilla JavaScript without calling external statistics packages at runtime:

| Function | Formula / Behaviour |
| :--- | :--- |
| `mean(arr)` | Arithmetic mean $\bar{x} = \frac{1}{n}\sum x_i$ |
| `standardDeviation(arr)` | Sample standard deviation using Bessel's correction ($n - 1$) |
| `sampleCorrelation(xArr, yArr)` | Pearson's $r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}$, returning `NaN` when variance is `0` |
| `linearRegression(points)` | Slope $m = r \cdot \frac{s_y}{s_x}$ and intercept $b = \bar{y} - m\bar{x}$ |

### Expected CSV Format

```csv
x,y
10,22.5
20,39.1
30,61.0
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20` and **npm**

```bash
git clone https://github.com/Rosander0/Pearson-Regression.git
cd Pearson-Regression
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`).

### Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks |

---

## Project Layout

| Path | Responsibility |
| :--- | :--- |
| `src/mathUtils.js` | From-scratch implementations of mean, sample std dev, Pearson $r$, and simple linear regression |
| `src/App.jsx` | Interactive dataset state, CSV upload handler, statistical interpretation, and Recharts `ComposedChart` |
| `src/index.css`, `src/App.css` | Light-theme styling and responsive two-column grid |
| `index.html`, `vite.config.js` | Vite entry point and build config |

## License

[MIT](LICENSE)
