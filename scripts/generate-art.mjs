import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/art");
mkdirSync(outDir, { recursive: true });

const ink = "#101010";
const paper = "#F7F7F5";
const blue = "#1000F5";
const graphite = "#292929";
const silver = "#A1A1AA";
const white = "#FFFFFF";

function svg(width, height, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
${body}
</svg>
`;
}

function pitch(x, y, w, h, stroke = ink, opacity = 0.35) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>
  <line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + h}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.12}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>
  <rect x="${x}" y="${cy - h * 0.22}" width="${w * 0.12}" height="${h * 0.44}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>
  <rect x="${x + w - w * 0.12}" y="${cy - h * 0.22}" width="${w * 0.12}" height="${h * 0.44}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>
`;
}

function dots(seed, width, height, color, count = 90) {
  let n = seed;
  const rand = () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
  let out = "";
  for (let i = 0; i < count; i += 1) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.6 + rand() * 1.8;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${color}" fill-opacity="${(0.08 + rand() * 0.18).toFixed(2)}"/>`;
  }
  return out;
}

function write(name, width, height, body) {
  writeFileSync(join(outDir, name), svg(width, height, body));
}

write(
  "cover-run-landscape.svg",
  1600,
  1000,
  `
  <rect width="1600" height="1000" fill="${paper}"/>
  ${dots(11, 1600, 1000, ink, 140)}
  ${pitch(80, 90, 980, 820)}
  <path d="M220 720 C 340 640, 430 520, 510 430" fill="none" stroke="${blue}" stroke-width="8"/>
  <path d="M510 430 C 620 360, 760 340, 900 390" fill="none" stroke="${ink}" stroke-width="4" stroke-dasharray="10 12"/>
  <circle cx="220" cy="720" r="18" fill="${ink}"/>
  <circle cx="510" cy="430" r="18" fill="${blue}"/>
  <circle cx="900" cy="390" r="16" fill="${graphite}"/>
  <circle cx="760" cy="560" r="14" fill="${ink}"/>
  <path d="M760 560 L 980 300" stroke="${blue}" stroke-width="6"/>
  <polygon points="980,300 948,318 962,344" fill="${blue}"/>
  <text x="1160" y="220" font-family="Georgia, serif" font-size="180" fill="${ink}">01</text>
  <text x="1160" y="300" font-family="Georgia, serif" font-size="36" fill="${graphite}">WIDE RUN</text>
  <text x="1160" y="460" font-family="Georgia, serif" font-size="180" fill="${blue}">02</text>
  <text x="1160" y="540" font-family="Georgia, serif" font-size="36" fill="${graphite}">FULLBACK FOLLOWS</text>
  <text x="1160" y="700" font-family="Georgia, serif" font-size="180" fill="${ink}">03</text>
  <text x="1160" y="780" font-family="Georgia, serif" font-size="36" fill="${graphite}">CHANNEL OPENS</text>
`,
);

write(
  "cover-run-portrait.svg",
  900,
  1200,
  `
  <rect width="900" height="1200" fill="${ink}"/>
  ${dots(12, 900, 1200, white, 120)}
  ${pitch(70, 80, 760, 700, white, 0.4)}
  <path d="M160 640 C 280 540, 360 430, 470 360" fill="none" stroke="${blue}" stroke-width="8"/>
  <circle cx="160" cy="640" r="16" fill="${white}"/>
  <circle cx="470" cy="360" r="16" fill="${blue}"/>
  <path d="M390 520 L 700 280" stroke="${white}" stroke-width="6"/>
  <text x="70" y="900" font-family="Georgia, serif" font-size="120" fill="${white}">01—03</text>
  <text x="70" y="980" font-family="Georgia, serif" font-size="36" fill="${silver}">THE CHANNEL AFTER THE WIDE RUN</text>
`,
);

write(
  "scout-six-landscape.svg",
  1600,
  1000,
  `
  <rect width="1600" height="1000" fill="${graphite}"/>
  ${dots(21, 1600, 1000, white, 100)}
  ${pitch(120, 110, 900, 780, white, 0.28)}
  <circle cx="570" cy="500" r="26" fill="${blue}"/>
  <circle cx="430" cy="390" r="16" fill="${white}"/>
  <circle cx="720" cy="360" r="16" fill="${white}"/>
  <circle cx="760" cy="640" r="16" fill="${silver}"/>
  <circle cx="400" cy="640" r="16" fill="${silver}"/>
  <path d="M570 500 L430 390" stroke="${white}" stroke-width="3"/>
  <path d="M570 500 L720 360" stroke="${white}" stroke-width="3"/>
  <path d="M570 500 L760 640" stroke="${blue}" stroke-width="4"/>
  <path d="M570 500 L400 640" stroke="${white}" stroke-width="3"/>
  <text x="1100" y="280" font-family="Georgia, serif" font-size="220" fill="${white}">6</text>
  <text x="1100" y="360" font-family="Georgia, serif" font-size="34" fill="${silver}">BEFORE THE BALL ARRIVES</text>
`,
);

write(
  "scout-six-portrait.svg",
  900,
  1200,
  `
  <rect width="900" height="1200" fill="${paper}"/>
  ${dots(22, 900, 1200, ink, 110)}
  <circle cx="450" cy="430" r="210" fill="none" stroke="${ink}" stroke-width="3"/>
  <circle cx="450" cy="430" r="28" fill="${blue}"/>
  <path d="M450 430 L250 280" stroke="${ink}" stroke-width="3"/>
  <path d="M450 430 L670 300" stroke="${ink}" stroke-width="3"/>
  <path d="M450 430 L690 560" stroke="${blue}" stroke-width="5"/>
  <path d="M450 430 L240 590" stroke="${ink}" stroke-width="3"/>
  <text x="80" y="860" font-family="Georgia, serif" font-size="180" fill="${ink}">No. 6</text>
  <text x="80" y="940" font-family="Georgia, serif" font-size="34" fill="${graphite}">SCAN, THEN RECEIVE</text>
`,
);

write(
  "data-shots-landscape.svg",
  1600,
  1000,
  `
  <rect width="1600" height="1000" fill="${paper}"/>
  ${dots(31, 1600, 1000, ink, 80)}
  <rect x="80" y="80" width="680" height="840" fill="${white}" stroke="${ink}" stroke-width="2"/>
  <rect x="840" y="80" width="680" height="840" fill="${ink}"/>
  ${pitch(120, 180, 600, 640, ink, 0.35)}
  ${pitch(880, 180, 600, 640, white, 0.35)}
  <circle cx="280" cy="420" r="10" fill="${blue}"/>
  <circle cx="340" cy="500" r="10" fill="${blue}"/>
  <circle cx="390" cy="390" r="10" fill="${ink}"/>
  <circle cx="470" cy="560" r="10" fill="${blue}"/>
  <circle cx="300" cy="610" r="10" fill="${ink}"/>
  <circle cx="1040" cy="360" r="10" fill="${blue}"/>
  <circle cx="1120" cy="410" r="10" fill="${white}"/>
  <circle cx="1180" cy="470" r="10" fill="${blue}"/>
  <circle cx="1090" cy="540" r="10" fill="${blue}"/>
  <circle cx="1240" cy="390" r="10" fill="${white}"/>
  <text x="120" y="150" font-family="Georgia, serif" font-size="42" fill="${ink}">SAMPLE A</text>
  <text x="880" y="150" font-family="Georgia, serif" font-size="42" fill="${white}">SAMPLE B</text>
`,
);

write(
  "data-shots-portrait.svg",
  900,
  1200,
  `
  <rect width="900" height="1200" fill="${blue}"/>
  ${dots(32, 900, 1200, white, 90)}
  ${pitch(90, 140, 720, 760, white, 0.45)}
  <circle cx="280" cy="420" r="12" fill="${white}"/>
  <circle cx="360" cy="500" r="12" fill="${ink}"/>
  <circle cx="470" cy="390" r="12" fill="${white}"/>
  <circle cx="520" cy="610" r="12" fill="${white}"/>
  <text x="90" y="1040" font-family="Georgia, serif" font-size="72" fill="${white}">SHOT MAP</text>
`,
);

const pieces = [
  ["news-overlap", paper, ink, blue, "FB", 41],
  ["shortlist-press", ink, white, blue, "03", 42],
  ["culture-armband", paper, ink, blue, "C", 43],
  ["data-corners", white, ink, blue, "%", 44],
  ["culture-pitch", graphite, white, blue, "N", 45],
  ["analysis-second", paper, ink, blue, "2", 46],
  ["scout-late", ink, white, blue, "LB", 47],
  ["news-halfspace", paper, blue, ink, "HS", 48],
  ["culture-banner", white, ink, blue, "∅", 49],
  ["shortlist-strikers", graphite, white, blue, "9", 50],
  ["analysis-keeper", paper, ink, blue, "1", 51],
  ["news-setpiece", ink, white, blue, "SP", 52],
  ["culture-radio", paper, ink, blue, "AM", 53],
];

for (const [slug, bg, fg, accent, mark, seed] of pieces) {
  write(
    `${slug}-landscape.svg`,
    1600,
    1000,
    `
    <rect width="1600" height="1000" fill="${bg}"/>
    ${dots(seed, 1600, 1000, fg, 100)}
    ${pitch(90, 120, 860, 760, fg, 0.3)}
    <circle cx="420" cy="480" r="22" fill="${accent}"/>
    <circle cx="620" cy="390" r="14" fill="${fg}"/>
    <circle cx="700" cy="610" r="14" fill="${fg}"/>
    <path d="M420 480 C 560 430, 640 520, 820 450" fill="none" stroke="${accent}" stroke-width="6"/>
    <text x="1040" y="420" font-family="Georgia, serif" font-size="200" fill="${fg}">${mark}</text>
    <rect x="1040" y="470" width="280" height="8" fill="${accent}"/>
  `,
  );
  write(
    `${slug}-portrait.svg`,
    900,
    1200,
    `
    <rect width="900" height="1200" fill="${bg}"/>
    ${dots(seed + 50, 900, 1200, fg, 90)}
    ${pitch(70, 90, 760, 720, fg, 0.3)}
    <circle cx="450" cy="420" r="24" fill="${accent}"/>
    <text x="70" y="980" font-family="Georgia, serif" font-size="140" fill="${fg}">${mark}</text>
  `,
  );
}

write(
  "author-mira.svg",
  800,
  800,
  `<rect width="800" height="800" fill="${paper}"/>${dots(61, 800, 800, ink, 70)}<circle cx="400" cy="300" r="110" fill="${ink}"/><rect x="230" y="450" width="340" height="220" fill="${blue}"/>`,
);
write(
  "author-jonah.svg",
  800,
  800,
  `<rect width="800" height="800" fill="${ink}"/>${dots(62, 800, 800, white, 70)}<circle cx="400" cy="300" r="110" fill="${paper}"/><rect x="230" y="450" width="340" height="220" fill="${blue}"/>`,
);
write(
  "author-amina.svg",
  800,
  800,
  `<rect width="800" height="800" fill="${blue}"/>${dots(63, 800, 800, white, 70)}<circle cx="400" cy="300" r="110" fill="${white}"/><rect x="230" y="450" width="340" height="220" fill="${ink}"/>`,
);
write(
  "author-luca.svg",
  800,
  800,
  `<rect width="800" height="800" fill="${graphite}"/>${dots(64, 800, 800, white, 70)}<circle cx="400" cy="300" r="110" fill="${silver}"/><rect x="230" y="450" width="340" height="220" fill="${paper}"/>`,
);

write(
  "og-default.svg",
  1200,
  630,
  `<rect width="1200" height="630" fill="${paper}"/>${pitch(60, 70, 520, 490)}${dots(70, 1200, 630, ink, 60)}<text x="640" y="280" font-family="Georgia, serif" font-size="72" fill="${ink}">UNMARKED</text><text x="640" y="350" font-family="Georgia, serif" font-size="28" fill="${graphite}">Football through an unmarked lens.</text>`,
);

console.log("Wrote editorial SVG illustrations to public/art");
