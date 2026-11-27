// 20 décors pour le recto des cartes : des aplats francs, comme le timbre.
// Quatre par paysage ; chaque ville tire le sien dans le paysage de sa région.
(() => {
  "use strict";

  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const C = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const S = (d, s, w, extra = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;
  const pine = (x, base, h, f) => P(`M${x} ${base - h}L${x + h * 0.3} ${base}H${x - h * 0.3}z`, f);
  const range = (n) => [...Array(n).keys()];

  const SKY = "#a9d1ea", SUN = "#f2b630", RED = "#d23a2c", CREAM = "#f7f3ea", INK = "#2b2a27";

  const DECORS = {
    mer: [
      ["Le phare", () =>
        R(0, 0, 300, 200, SKY) + C(232, 48, 20, SUN) + R(0, 122, 300, 78, "#1f5fa8") + R(0, 152, 300, 48, "#174a87") +
        range(5).map((k) => S(`M${20 + k * 56} ${165 + (k % 2) * 14}q9 -5 18 0t18 0`, "#a9d1ea", 1.6)).join("") +
        P("M88 200L110 140L150 127L192 140L216 200z", INK) +
        P("M140 131L146 52H164L170 131z", CREAM) + P("M143 102L144.4 88H165.6L167 102z", RED) + P("M145 74L146 63H164L165 74z", RED) +
        R(147, 40, 16, 12, INK) + R(149, 42, 12, 8, SUN) + P("M145 40L155 29L165 40z", RED)],
      ["La plage", () =>
        R(0, 0, 300, 200, "#bfe0f0") + C(62, 44, 16, SUN) + R(0, 98, 300, 32, "#2d6cb5") + R(0, 98, 300, 5, "#1f5fa8") +
        R(0, 128, 300, 72, "#f1d9a0") + S("M0 131h300", "#fbf3df", 3) +
        [[78, RED], [158, SUN], [232, "#1b3a6b"]].map(([x, c]) =>
          R(x - 1, 146, 2, 38, INK) + P(`M${x - 27} 150A27 19 0 0 1 ${x + 27} 150z`, c) + R(x - 22, 182, 28, 9, CREAM)).join("")],
      ["Le port", () =>
        R(0, 0, 300, 200, "#f4b183") + C(150, 92, 30, "#f6d06e") +
        [["#e0a458", 30], ["#f7f3ea", 42], ["#c8553d", 34], ["#e9c46a", 46], ["#8fb8de", 30], ["#f7f3ea", 38], ["#e0a458", 44], ["#c8553d", 36]].map(([c, h], k) => {
          const x = k * 38 - 4, y = 118 - h;
          return R(x, y, 38, h, c) + P(`M${x - 2} ${y}L${x + 19} ${y - 12}L${x + 40} ${y}z`, "#8a4b3a") +
            R(x + 9, y + 9, 6, 8, "#1b3a6b") + R(x + 23, y + 9, 6, 8, "#1b3a6b");
        }).join("") +
        R(0, 118, 300, 8, "#7a6a58") + R(0, 126, 300, 74, "#1b3a6b") +
        range(6).map((k) => S(`M${30 + k * 48} ${140 + (k % 3) * 16}h18`, "#f6d06e", 1.6)).join("") +
        P("M58 152h52l-8 12H66z", RED) + R(83, 112, 2, 40, INK) + P("M86 115V149H108z", CREAM) +
        P("M188 168h44l-7 10h-30z", SUN) + R(208, 134, 2, 34, INK) + P("M211 137V165H229z", CREAM)],
      ["Les falaises", () =>
        R(0, 0, 300, 200, "#cfe3f1") + R(0, 112, 300, 88, "#2f6fae") +
        range(5).map((k) => S(`M${160 + k * 26} ${130 + k * 13}h16`, "#cfe3f1", 1.6)).join("") +
        P("M0 72L122 64L152 82V200H0z", "#efe7d6") + P("M122 64L152 82V200H132z", "#d9cfba") +
        P("M0 64L122 57L153 80L122 69L0 75z", "#7ea65a") +
        P("M178 200L183 106L216 100L242 121L248 200H230Q224 152 208 152Q193 152 192 200z", "#efe7d6") +
        P("M216 100L242 121L248 200H236L232 124z", "#d9cfba") + P("M181 108L216 101L242 121L216 106z", "#7ea65a")]
    ],
    montagne: [
      ["Le lac", () =>
        R(0, 0, 300, 200, "#dfeaf3") +
        P("M-10 125L70 40L130 110L190 30L260 105L310 70V140H-10z", "#5d7fb0") +
        P("M70 40L83 55L74 52L66 59L57 55z", "#fff") + P("M190 30L205 47L194 43L186 51L177 45z", "#fff") +
        P("M-10 142Q80 112 150 136T310 128V150H-10z", "#3f6b4e") + R(0, 146, 300, 54, "#4f8fc9") +
        P("M90 146L130 186L170 146z", "#6aa2d6") +
        [24, 52, 248, 276].map((x, k) => pine(x, 150, 40 + (k % 2) * 10, "#24573a")).join("")],
      ["Les sommets", () =>
        R(0, 0, 300, 200, "#a9c9e8") + C(60, 46, 14, SUN) +
        P("M20 200L150 30L280 200z", "#2f5a92") + P("M150 30L280 200H172z", "#244a7a") +
        P("M150 30L186 78L168 70L155 83L140 70L124 79z", "#fff") +
        P("M0 160Q150 128 300 166V200H0z", "#6f9a4c") +
        R(200, 160, 30, 18, "#8a5a3b") + P("M194 162L215 146L236 162z", RED) + R(210, 166, 8, 7, SUN)],
      ["La route du col", () =>
        R(0, 0, 300, 200, "#f5dcae") +
        P("M-10 112L60 50L110 96L170 40L240 100L310 60V132H-10z", "#6f8fbf") +
        P("M170 40L183 52L174 50L166 56L158 52z", "#fff") +
        P("M-10 132Q100 96 190 126T310 116V200H-10z", "#7d9b3c") + P("M-10 168Q120 142 310 172V200H-10z", "#5f8c4a") +
        S("M150 202C60 182 240 160 150 140S118 120 176 112", "#efe4cc", 7) +
        S("M150 202C60 182 240 160 150 140S118 120 176 112", "#c9b48a", 1, 'stroke-dasharray="4 6"')],
      ["Les pistes", () =>
        R(0, 0, 300, 200, "#bcd7ef") + C(250, 38, 15, SUN) +
        P("M-10 200V92L120 40L310 152V200z", "#f7f7f2") + P("M120 40L310 152V200H200z", "#dfe8f2") +
        S("M8 72L292 160", INK, 1) +
        [[92, 98], [176, 124], [246, 146]].map(([x, y]) => S(`M${x} ${y}v6`, INK, 1) + R(x - 6, y + 6, 12, 9, RED)).join("") +
        [40, 62, 84].map((x) => pine(x, 186, 24, "#24573a")).join("") +
        S("M150 120q-20 30 10 50t-12 40", "#bcd0e6", 2)]
    ],
    vigne: [
      ["Les vignobles", () =>
        R(0, 0, 300, 200, "#f6e3b6") + C(240, 45, 18, RED) +
        P("M-10 110Q90 70 180 100T310 90V200H-10z", "#9bb04a") +
        range(5).map((k) => S(`M${-10 + k * 8} ${118 + k * 8}Q${90 + k * 4} ${80 + k * 8} 310 ${96 + k * 8}`, "#7d9b3c", 2)).join("") +
        P("M-10 145Q120 108 310 138V200H-10z", "#7d9b3c") +
        range(6).map((k) => S(`M${-10 + k * 6} ${160 + k * 8}Q130 ${122 + k * 9} 310 ${150 + k * 8}`, "#4e6324", 2.2)).join("") +
        R(150, 78, 26, 16, CREAM) + P("M148 80L163 70L178 80z", "#6e5a4a") + R(172, 70, 8, 24, CREAM) + P("M171 70L176 60L181 70z", "#6e5a4a")],
      ["Les champs de lavande", () =>
        R(0, 0, 300, 200, "#f8d9a0") + C(80, 50, 22, SUN) +
        P("M-10 96Q100 72 200 92T310 86V112H-10z", "#9fb36b") + R(0, 106, 300, 94, "#8a6bb8") +
        range(13).map((k) => { const x = 150 + (k - 6) * 52; return P(`M150 106L${x - 9} 200H${x + 9}z`, "#5e3f8c"); }).join("") +
        R(200, 86, 30, 18, "#f1d9a0") + P("M197 88L215 79L233 88z", "#c8553d") +
        `<ellipse cx="246" cy="90" rx="4" ry="15" fill="#2f5a3a"/><ellipse cx="256" cy="93" rx="3.5" ry="12" fill="#2f5a3a"/>`],
      ["Le vieux village", () =>
        R(0, 0, 300, 200, SKY) + C(245, 40, 14, SUN) +
        P("M10 200Q150 50 290 200z", "#c9a26b") +
        [[92, 128, 30, 22, "#e7c58f"], [120, 112, 28, 22, "#f1d9a0"], [148, 104, 30, 26, "#e0a458"], [176, 118, 26, 20, "#f1d9a0"],
         [100, 148, 34, 22, "#f1d9a0"], [134, 136, 30, 26, "#e7c58f"], [164, 140, 34, 22, "#e0a458"], [196, 146, 30, 22, "#e7c58f"],
         [70, 168, 34, 22, "#e0a458"], [210, 166, 34, 22, "#f1d9a0"]]
          .map(([x, y, w, h, c]) => R(x, y, w, h, c) + R(x - 2, y - 4, w + 4, 5, "#c8553d") + R(x + w / 2 - 3, y + 7, 6, 7, "#6e4a2a")).join("") +
        R(141, 62, 14, 44, "#e7c58f") + P("M139 62L148 48L157 62z", "#c8553d") + R(145, 70, 6, 8, "#6e4a2a") +
        `<ellipse cx="60" cy="170" rx="5" ry="20" fill="#2f5a3a"/><ellipse cx="250" cy="174" rx="5" ry="18" fill="#2f5a3a"/>`],
      ["Le château", () =>
        R(0, 0, 300, 200, "#cfe3f1") + C(48, 40, 14, SUN) +
        `<ellipse cx="30" cy="132" rx="40" ry="24" fill="#5f8c4a"/><ellipse cx="272" cy="130" rx="44" ry="26" fill="#4e7a3e"/>` +
        R(0, 140, 300, 12, "#6f9a4c") + R(0, 150, 300, 50, "#4f8fc9") +
        R(90, 90, 120, 52, CREAM) + P("M90 92L110 70H190L210 92z", "#3b4a6b") +
        R(80, 76, 24, 66, CREAM) + R(196, 76, 24, 66, CREAM) + P("M77 77L92 45L107 77z", "#3b4a6b") + P("M193 77L208 45L223 77z", "#3b4a6b") +
        range(4).map((k) => R(112 + k * 22, 102, 8, 12, "#3b4a6b") + R(112 + k * 22, 122, 8, 12, "#3b4a6b")).join("") +
        R(82, 152, 136, 22, "#6aa2d6") + R(100, 176, 100, 5, "#6aa2d6")]
    ],
    foret: [
      ["La forêt", () =>
        R(0, 0, 300, 200, "#efd9a0") + C(150, 74, 30, SUN) +
        range(15).map((k) => pine(k * 22 - 4, 132, 50 + (k % 3) * 8, "#7fa58a")).join("") +
        range(12).map((k) => pine(k * 28 + 8, 164, 62 + (k % 2) * 10, "#3f7d52")).join("") +
        range(10).map((k) => pine(k * 36 - 10, 206, 84 + (k % 3) * 8, "#24573a")).join("")],
      ["La cascade", () =>
        R(0, 0, 300, 200, "#cfe3f1") +
        P("M0 42L112 32L122 200H0z", "#6e7a6a") + P("M178 32L300 46V200H168z", "#5d695a") +
        P("M0 30H300V48L178 34L112 34L0 44z", "#5f8c4a") +
        R(118, 34, 62, 132, "#bfe0f0") + R(128, 34, 6, 132, "#fff") + R(146, 34, 4, 132, "#fff") + R(164, 34, 6, 132, "#fff") +
        `<ellipse cx="150" cy="176" rx="130" ry="26" fill="#4f8fc9"/><ellipse cx="150" cy="166" rx="48" ry="8" fill="#fff"/>` +
        `<ellipse cx="40" cy="190" rx="34" ry="16" fill="#4e7a3e"/><ellipse cx="268" cy="192" rx="36" ry="16" fill="#4e7a3e"/>`],
      ["Le moulin", () =>
        R(0, 0, 300, 200, "#f5dcae") + C(60, 110, 28, "#5f8c4a") + C(262, 116, 22, "#4e7a3e") +
        R(0, 140, 300, 12, "#7d9b3c") + R(0, 150, 300, 50, "#4f8fc9") +
        R(110, 80, 90, 70, "#efe7d6") + P("M104 84L155 50L206 84z", "#c8553d") + R(145, 114, 18, 36, "#6e5a4a") +
        R(122, 96, 12, 12, "#1b3a6b") + R(178, 96, 12, 12, "#1b3a6b") +
        `<g fill="none" stroke="#6e5a4a" stroke-width="4"><circle cx="214" cy="132" r="26"/>` +
        range(4).map((k) => `<path d="M214 132l${Math.round(26 * Math.cos(k * Math.PI / 4))} ${Math.round(26 * Math.sin(k * Math.PI / 4))}M214 132l${-Math.round(26 * Math.cos(k * Math.PI / 4))} ${-Math.round(26 * Math.sin(k * Math.PI / 4))}"/>`).join("") + `</g>` +
        range(4).map((k) => S(`M${30 + k * 70} ${168 + (k % 2) * 14}h22`, "#bfe0f0", 2)).join("")],
      ["Les vieilles maisons", () =>
        R(0, 0, 300, 200, "#bcd7ef") +
        [["#f2d38a", 4], ["#e8a87c", 78], ["#f7f3ea", 152], ["#a9c9a4", 226]].map(([c, x]) =>
          R(x, 74, 70, 102, c) + P(`M${x - 4} 76L${x + 35} 26L${x + 74} 76z`, "#a8442f") +
          `<g fill="none" stroke="#4a3426" stroke-width="3"><path d="M${x} 108h70M${x} 140h70M${x + 4} 74v102M${x + 66} 74v102M${x + 35} 108v68M${x + 4} 108l31 32M${x + 66} 108l-31 32"/></g>` +
          R(x + 14, 84, 12, 14, "#1b3a6b") + R(x + 44, 84, 12, 14, "#1b3a6b") + C(x + 20, 101, 3, RED) + C(x + 50, 101, 3, RED)).join("") +
        R(0, 176, 300, 24, "#c9b79a")]
    ],
    plaine: [
      ["L'église", () =>
        R(0, 0, 300, 200, SKY) + R(0, 158, 300, 42, "#e8d6b0") +
        R(110, 100, 80, 60, "#efe7d6") + P("M106 102L150 78L194 102z", "#6e7a8a") +
        R(140, 50, 20, 52, "#efe7d6") + P("M138 52L150 16L162 52z", "#6e7a8a") + C(150, 64, 5, "#1b3a6b") +
        P("M142 160V140A8 8 0 0 1 158 140V160z", "#6e5a4a") +
        [[43, 110, 28], [257, 112, 26]].map(([x, y, r]) => R(x - 3, y + 10, 6, 40, "#8a7a5a") + C(x, y, r, "#5f8c4a")).join("")],
      ["Les tournesols", () =>
        R(0, 0, 300, 200, "#2f6fae") + C(232, 40, 18, SUN) +
        P("M-10 116Q80 96 160 112T310 106V122H-10z", "#7d9b3c") + R(0, 116, 300, 84, "#3f7d52") +
        range(6).map((j) => { const y = 122 + j * 15, r = 3 + j * 2.2, step = r * 2.7;
          return range(Math.ceil(300 / step) + 1).map((i) => { const x = i * step + (j % 2) * step / 2;
            return C(x.toFixed(1), y, r.toFixed(1), SUN) + C(x.toFixed(1), y, (r * .4).toFixed(1), "#6e4a2a"); }).join(""); }).join("")],
      ["Le canal", () =>
        R(0, 0, 300, 200, "#f6e3b6") +
        P("M0 110H300V200H262L170 110H130L38 200H0z", "#9bb04a") + P("M130 110H170L262 200H38z", "#4f8fc9") +
        S("M126 110L30 200M174 110L270 200", "#efe4cc", 3) +
        [[110, 92, 5, 18], [92, 88, 7, 24], [66, 82, 9, 32], [30, 74, 12, 42], [190, 92, 5, 18], [208, 88, 7, 24], [234, 82, 9, 32], [270, 74, 12, 42]]
          .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4e7a3e"/>`).join("") +
        P("M136 162H176L172 174H140z", RED) + R(146, 154, 16, 8, CREAM) + R(130, 120, 40, 4, "#6e5a4a")],
      ["Le moulin à vent", () =>
        R(0, 0, 300, 200, "#cfe3f1") +
        P("M-10 146Q150 124 310 146V200H-10z", "#e9c35b") + P("M-10 176Q150 160 310 176V200H-10z", "#c99a2e") +
        P("M130 142L136 80H164L170 142z", CREAM) + P("M134 82L150 66L166 82z", "#a8442f") + R(146, 124, 8, 18, "#6e5a4a") +
        `<g transform="rotate(22 150 76)">` + R(147, 14, 6, 62, "#6e5a4a") + R(147, 76, 6, 62, "#6e5a4a") + R(88, 73, 62, 6, "#6e5a4a") + R(150, 73, 62, 6, "#6e5a4a") +
        R(153, 20, 12, 50, "#efe4cc") + R(135, 82, 12, 50, "#efe4cc") + R(94, 61, 50, 12, "#efe4cc") + R(156, 79, 50, 12, "#efe4cc") + `</g>` +
        C(150, 76, 4, INK)]
    ]
  };

  window.LIEUDIT_DECORS = {
    pick(landscape, r) {
      const set = DECORS[landscape] || DECORS.plaine;
      const [caption, draw] = set[Math.floor(r * set.length) % set.length];
      return {
        caption,
        svg: `<svg class="decor" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw()}</svg>`
      };
    },
    // pour la page de contrôle : tous les décors d'un coup
    all() {
      return Object.entries(DECORS).flatMap(([type, set]) => set.map(([caption, draw]) => ({ type, caption, svg: `<svg class="decor" viewBox="0 0 300 200" aria-hidden="true">${draw()}</svg>` })));
    }
  };
})();
