// えほん風イラスト（すべてオリジナルのSVG）
// 動物以外には顔をつけない方針
(() => {
const OL = '#5b4332'; // 線の色
const svg = (inner, stroke = OL) =>
  `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" stroke="${stroke}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${inner}</svg>`;
// 目（黒目＋ハイライト）
const E = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3d2b22" stroke="none"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff" stroke="none"/>`;
// ほっぺ
const C = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#ff9aa2" stroke="none" opacity=".55"/>`;
// いくつかの形を「ひとつのシルエット」として描く（外側だけ線が出る）
const merge = (shapes, fill) => shapes.map(s => s.replace('/>', ` fill="${fill}"/>`)).join('') + shapes.map(s => s.replace('/>', ` fill="${fill}" stroke="none"/>`)).join('');
const starPts = (cx, cy, r, ri = r * 0.48, n = 5) => {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? ri : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
  return p.join(' ');
};
const STAR = (cx, cy, r, fill = '#ffd84d') => `<polygon points="${starPts(cx, cy, r)}" fill="${fill}"/>`;

const I = {};

I['あ'] = svg(`
  <path d="M30 150 q-6 14 4 16 M58 156 q-2 14 8 14 M88 150 q0 14 10 12 M118 140 q2 14 12 10"/>
  <circle cx="38" cy="140" r="22" fill="#9fd46b"/><circle cx="66" cy="146" r="24" fill="#b6e07f"/>
  <circle cx="96" cy="138" r="25" fill="#9fd46b"/><circle cx="124" cy="124" r="26" fill="#b6e07f"/>
  <path d="M146 62 q-6 -22 -18 -26 M168 64 q6 -22 18 -24"/>
  <circle cx="127" cy="36" r="7" fill="#ffd84d"/><circle cx="187" cy="40" r="7" fill="#ffd84d"/>
  <circle cx="158" cy="94" r="36" fill="#d4ef9c"/>
  ${E(146, 90, 5.5)}${E(172, 90, 5.5)}
  <path d="M150 104 q9 9 18 0" stroke-width="4"/>${C(137, 104)}${C(181, 104)}`, '#3f5a2a');

I['い'] = svg(`
  <ellipse cx="46" cy="96" rx="22" ry="42" fill="#c98b5a" transform="rotate(22 46 96)"/>
  <ellipse cx="154" cy="96" rx="22" ry="42" fill="#c98b5a" transform="rotate(-22 154 96)"/>
  <ellipse cx="100" cy="112" rx="62" ry="58" fill="#f7e3c6"/>
  <ellipse cx="126" cy="96" rx="18" ry="16" fill="#e3b382" stroke="none"/>
  <ellipse cx="100" cy="132" rx="30" ry="22" fill="#fff6ea"/>
  ${E(78, 100, 7)}${E(122, 100, 7)}
  <ellipse cx="100" cy="122" rx="10" ry="7" fill="#4a3426" stroke="none"/>
  <path d="M100 129 v6 M100 135 q-8 9 -17 3 M100 135 q8 9 17 3" stroke-width="4"/>
  <path d="M93 141 q7 14 14 0" fill="#ff8a8a" stroke-width="3.5"/>${C(62, 126)}${C(138, 126)}`);

I['う'] = svg(`
  <ellipse cx="76" cy="58" rx="17" ry="44" fill="#fff" transform="rotate(-8 76 58)"/>
  <ellipse cx="76" cy="62" rx="7" ry="30" fill="#ffc4cf" stroke="none" transform="rotate(-8 76 62)"/>
  <ellipse cx="124" cy="58" rx="17" ry="44" fill="#fff" transform="rotate(8 124 58)"/>
  <ellipse cx="124" cy="62" rx="7" ry="30" fill="#ffc4cf" stroke="none" transform="rotate(8 124 62)"/>
  <ellipse cx="100" cy="126" rx="58" ry="52" fill="#fff"/>
  ${E(80, 120, 6.5)}${E(120, 120, 6.5)}
  <ellipse cx="100" cy="136" rx="7" ry="5" fill="#ff8fa3" stroke="none"/>
  <path d="M100 140 v4 M100 144 q-6 8 -12 3 M100 144 q6 8 12 3" stroke-width="4"/>${C(68, 142)}${C(132, 142)}`);

I['え'] = svg(`<g transform="rotate(-35 100 100)">
  <rect x="14" y="82" width="20" height="36" rx="6" fill="#ff9aa2"/>
  <rect x="30" y="82" width="12" height="36" fill="#cfd0dc"/>
  <rect x="42" y="82" width="98" height="36" fill="#ffcf4d"/>
  <path d="M42 100 h98" stroke="#e8a92a" stroke-width="4"/>
  <path d="M140 82 L182 100 L140 118z" fill="#f6d8b0"/>
  <path d="M168 94 L182 100 L168 106z" fill="${OL}"/></g>`);

I['お'] = svg(`
  <path d="M100 36 C120 36 174 118 170 146 C167 166 150 172 100 172 C50 172 33 166 30 146 C26 118 80 36 100 36z" fill="#fff"/>
  <path d="M72 124 h56 v47 h-56z" fill="#2f3b35"/>
  <path d="M62 82 q8 -14 16 -24" stroke="#eee" stroke-width="7"/>`);

I['か'] = svg(`
  <path d="M38 128 L16 136 L40 138z" fill="#b8e08a"/>
  <ellipse cx="62" cy="142" rx="13" ry="12" fill="#b8e08a"/><ellipse cx="130" cy="142" rx="13" ry="12" fill="#b8e08a"/>
  <circle cx="166" cy="112" r="20" fill="#b8e08a"/>${E(172, 106, 4.5)}
  <path d="M164 122 q8 5 14 0" stroke-width="3.5"/>
  <path d="M34 132 C34 64 152 64 152 132z" fill="#7cc36b"/>
  <path d="M74 96 l19 -12 l19 12 v18 l-19 10 l-19 -10z" fill="#a6db8f" stroke-width="4"/>
  <path d="M74 96 l-22 10 M112 96 l22 10 M93 84 v-12 M74 114 l-20 14 M112 114 l20 14" stroke-width="4"/>
  <rect x="28" y="126" width="130" height="14" rx="7" fill="#5aa357"/>`);

I['き'] = svg(`
  <path d="M78 194 L88 96 L122 96 L120 194z" fill="#ffd36b"/>
  <ellipse cx="96" cy="130" rx="8" ry="11" fill="#d89a4a" stroke="none"/><ellipse cx="110" cy="160" rx="9" ry="12" fill="#d89a4a" stroke="none"/>
  <ellipse cx="94" cy="178" rx="7" ry="9" fill="#d89a4a" stroke="none"/><ellipse cx="111" cy="112" rx="6" ry="8" fill="#d89a4a" stroke="none"/>
  <path d="M96 48 L90 22 M116 46 L118 20"/>
  <circle cx="90" cy="20" r="7" fill="#c98b5a"/><circle cx="118" cy="18" r="7" fill="#c98b5a"/>
  <ellipse cx="72" cy="58" rx="16" ry="8" fill="#ffd36b" transform="rotate(-25 72 58)"/>
  <ellipse cx="112" cy="74" rx="42" ry="30" fill="#ffd36b" transform="rotate(-10 112 74)"/>
  <ellipse cx="142" cy="84" rx="20" ry="16" fill="#f5c08a"/>
  <circle cx="148" cy="80" r="2.5" fill="${OL}" stroke="none"/>
  <ellipse cx="88" cy="82" rx="7" ry="5" fill="#d89a4a" stroke="none"/>
  ${E(116, 66, 6)}${C(118, 88)}`);

I['く'] = svg(`
  <path d="M22 138 v-26 q0 -14 14 -16 l20 -3 l18 -30 q6 -9 18 -9 h44 q12 0 20 10 l20 28 l6 1 q16 3 16 18 v27 q0 8 -8 8 h-160 q-8 0 -8 -8z" fill="#ff7a6b"/>
  <path d="M80 92 l13 -22 q3 -4 8 -4 h17 v26z" fill="#bfe8ff"/>
  <path d="M128 66 h14 q6 0 10 5 l15 21 h-39z" fill="#bfe8ff"/>
  <circle cx="174" cy="114" r="7" fill="#ffe27a"/>
  <path d="M96 106 h14" stroke-width="4"/>
  <circle cx="62" cy="146" r="20" fill="#5a4a64"/><circle cx="62" cy="146" r="8" fill="#e8e2f0"/>
  <circle cx="148" cy="146" r="20" fill="#5a4a64"/><circle cx="148" cy="146" r="8" fill="#e8e2f0"/>`, '#4a3b5c');

const BERRY = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-13 -2 C-13 14 -4 22 0 24 C4 22 13 14 13 -2 C6 -7 -6 -7 -13 -2z" fill="#ff5a5a"/><path d="M-9 -4 l5 -7 l4 5 l4 -5 l5 7" fill="#7cc36b" stroke-width="3"/></g>`;
I['け'] = svg(`
  <ellipse cx="100" cy="168" rx="80" ry="13" fill="#e8f4ff"/>
  <path d="M38 100 v58 q0 8 8 8 h108 q8 0 8 -8 v-58z" fill="#fff6e6"/>
  <path d="M42 132 h116" stroke="#ffb3c2" stroke-width="9"/>
  <ellipse cx="100" cy="100" rx="62" ry="16" fill="#fff"/>
  ${BERRY(76, 84)}${BERRY(124, 84)}${BERRY(100, 74)}`);

I['こ'] = svg(`
  <path d="M50 104 L18 88 L26 118z" fill="#4fa8e8"/>
  <path d="M90 158 l-4 20 M112 158 l4 20 M80 178 h12 M110 178 h12" stroke="#f39a2b"/>
  <ellipse cx="100" cy="114" rx="58" ry="50" fill="#7cc4ff"/>
  <ellipse cx="112" cy="132" rx="30" ry="24" fill="#e9f6ff" stroke="none"/>
  <path d="M64 108 q16 34 52 12 q-26 -8 -52 -12z" fill="#4fa8e8"/>
  <path d="M154 100 L178 110 L154 118z" fill="#ffb03b"/>
  ${E(136, 98, 6.5)}${C(142, 116)}`);

I['さ'] = svg(`
  <path d="M46 100 L12 70 L18 100 L12 130z" fill="#4f9fe8"/>
  <path d="M84 66 q18 -26 40 -4z" fill="#4f9fe8"/>
  <path d="M40 100 C60 56 140 56 162 100 C140 144 60 144 40 100z" fill="#6cb8ff"/>
  <path d="M112 74 q-12 26 0 52" />
  <path d="M74 92 q8 8 16 0 M74 110 q8 8 16 0 M58 101 q8 8 16 0" stroke-width="3.5" stroke="#3f84c9"/>
  <path d="M150 106 q6 2 10 -2" stroke-width="4"/>
  ${E(132, 92, 7)}`);

I['し'] = svg(`
  <ellipse cx="62" cy="48" rx="12" ry="24" fill="#fff" transform="rotate(-30 62 48)"/>
  <ellipse cx="138" cy="48" rx="12" ry="24" fill="#fff" transform="rotate(30 138 48)"/>
  <path d="M82 42 q18 -24 36 0" fill="#3d3a44"/>
  <ellipse cx="100" cy="100" rx="48" ry="62" fill="#fff"/>
  <path d="M100 42 v22 M78 52 q8 12 18 10 M122 52 q-8 12 -18 10 M54 92 q12 2 18 -8 M146 92 q-12 2 -18 -8 M56 118 q10 0 16 -8 M144 118 q-10 0 -16 -8" stroke="#3d3a44" stroke-width="7"/>
  <ellipse cx="100" cy="140" rx="36" ry="26" fill="#7a7684"/>
  <circle cx="88" cy="140" r="4" fill="#3d3a44" stroke="none"/><circle cx="112" cy="140" r="4" fill="#3d3a44" stroke="none"/>
  ${E(78, 98, 6.5)}${E(122, 98, 6.5)}`, '#3d3a44');

I['す'] = svg(`<g transform="translate(0 18)">
  <path d="M22 78 A78 78 0 0 0 178 78 Z" fill="#3fa34d"/>
  <path d="M33 80 A67 67 0 0 0 167 80 Z" fill="#fff6d6" stroke="none"/>
  <path d="M40 80 A60 60 0 0 0 160 80 Z" fill="#ff5e6c" stroke="none"/>
  <path d="M22 78 H178" />
  <ellipse cx="72" cy="98" rx="4" ry="6" fill="#3d2b22" stroke="none"/><ellipse cx="100" cy="92" rx="4" ry="6" fill="#3d2b22" stroke="none"/>
  <ellipse cx="128" cy="98" rx="4" ry="6" fill="#3d2b22" stroke="none"/><ellipse cx="86" cy="118" rx="4" ry="6" fill="#3d2b22" stroke="none"/>
  <ellipse cx="114" cy="118" rx="4" ry="6" fill="#3d2b22" stroke="none"/><ellipse cx="100" cy="134" rx="4" ry="6" fill="#3d2b22" stroke="none"/></g>`);

const BUB = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eef8ff" stroke="#8cc8f0" stroke-width="4"/><path d="M${x - r * 0.5} ${y - r * 0.2} q${r * 0.15} ${-r * 0.35} ${r * 0.45} ${-r * 0.4}" stroke="#fff" stroke-width="4"/>`;
I['せ'] = svg(`
  ${BUB(64, 72, 20)}${BUB(108, 50, 26)}${BUB(150, 76, 15)}${BUB(136, 28, 10)}
  <rect x="36" y="100" width="128" height="62" rx="24" fill="#a8e6cf"/>
  <rect x="50" y="108" width="100" height="22" rx="11" fill="#d4f5e6" stroke="none"/>`, '#3d7a62');

I['そ'] = svg(`
  <rect x="12" y="22" width="176" height="156" rx="32" fill="#bfe6ff"/>
  <path d="M140 26 v10 M140 104 v10 M96 70 h10 M174 70 h10 M110 40 l7 7 M163 93 l7 7 M110 100 l7 -7 M163 47 l7 -7" stroke="#ffb03b" stroke-width="5"/>
  <circle cx="140" cy="70" r="24" fill="#ffd84d" stroke="#f0a020"/>
  ${merge(['<circle cx="60" cy="132" r="24"/>', '<circle cx="92" cy="120" r="30"/>', '<circle cx="124" cy="136" r="22"/>', '<rect x="40" y="132" width="102" height="26" rx="13"/>'], '#fff')}`, '#7aa7c9');

I['た'] = svg(`
  <ellipse cx="100" cy="180" rx="50" ry="7" fill="#000" stroke="none" opacity=".08"/>
  <path d="M100 28 C140 28 162 98 162 124 C162 160 136 178 100 178 C64 178 38 160 38 124 C38 98 60 28 100 28z" fill="#fff8ea"/>
  <path d="M70 72 q-10 16 -12 34" stroke="#fff" stroke-width="9"/>`, '#8a6a4a');

I['ち'] = svg(`
  <ellipse cx="64" cy="76" rx="42" ry="34" fill="#ff9ad5" transform="rotate(-20 64 76)"/>
  <ellipse cx="136" cy="76" rx="42" ry="34" fill="#ff9ad5" transform="rotate(20 136 76)"/>
  <ellipse cx="72" cy="136" rx="30" ry="27" fill="#ffc36b"/>
  <ellipse cx="128" cy="136" rx="30" ry="27" fill="#ffc36b"/>
  <circle cx="58" cy="72" r="12" fill="#fff" stroke="none" opacity=".75"/><circle cx="142" cy="72" r="12" fill="#fff" stroke="none" opacity=".75"/>
  <circle cx="70" cy="140" r="8" fill="#fff" stroke="none" opacity=".7"/><circle cx="130" cy="140" r="8" fill="#fff" stroke="none" opacity=".7"/>
  <path d="M96 56 q-8 -22 -22 -28 M104 56 q8 -22 22 -28"/>
  <circle cx="73" cy="27" r="5" fill="${OL}"/><circle cx="127" cy="27" r="5" fill="${OL}"/>
  <ellipse cx="100" cy="108" rx="10" ry="48" fill="#7a5a44"/>
  <circle cx="100" cy="58" r="13" fill="#7a5a44"/>`);

I['つ'] = svg(`
  <path d="M122 26 A76 76 0 1 0 176 136 A62 62 0 1 1 122 26z" fill="#ffe27a"/>
  ${STAR(160, 50, 14)}${STAR(176, 92, 8)}${STAR(140, 168, 9)}`, '#c99a2a');

I['て'] = svg(merge([
  '<rect x="64" y="40" width="22" height="70" rx="11" transform="rotate(-10 75 75)"/>',
  '<rect x="90" y="28" width="22" height="78" rx="11"/>',
  '<rect x="116" y="36" width="22" height="72" rx="11" transform="rotate(8 127 72)"/>',
  '<rect x="140" y="60" width="20" height="56" rx="10" transform="rotate(20 150 88)"/>',
  '<rect x="36" y="98" width="22" height="58" rx="11" transform="rotate(-48 47 127)"/>',
  '<rect x="60" y="92" width="88" height="86" rx="36"/>'], '#ffd9b8')
  + `<path d="M96 140 q10 8 22 2" stroke="#e8b08a" stroke-width="4"/>`, '#b07850');

I['と'] = svg(`
  <ellipse cx="100" cy="114" rx="66" ry="56" fill="#ff5a4f"/>
  <path d="M74 74 q-12 10 -16 30" stroke="#fff" stroke-width="8" opacity=".6"/>
  <polygon points="${starPts(100, 62, 30, 11, 5)}" fill="#6cbf5a" stroke="#3f7a2f"/>
  <path d="M100 56 v-20" stroke="#3f7a2f" stroke-width="6"/>`, '#a8322a');

I['な'] = svg(`
  <path d="M70 50 C96 58 112 80 136 100 C168 124 170 166 136 174 C100 182 76 150 66 116 C58 90 54 66 70 50z" fill="#8a5cc8"/>
  <path d="M84 92 q10 30 28 46" stroke="#b896ee" stroke-width="8"/>
  <path d="M54 40 q20 -6 30 8 q-6 22 -22 22 q-14 -8 -8 -30z" fill="#6cbf5a" stroke="#3f7a2f"/>
  <path d="M58 40 l-12 -18" stroke="#3f7a2f" stroke-width="6"/>`, '#4a2e70');

I['に'] = svg(`
  <ellipse cx="86" cy="42" rx="10" ry="28" fill="#6cbf5a" transform="rotate(-22 86 42)"/>
  <ellipse cx="114" cy="42" rx="10" ry="28" fill="#6cbf5a" transform="rotate(22 114 42)"/>
  <ellipse cx="100" cy="36" rx="10" ry="30" fill="#7fd06a"/>
  <path d="M66 66 L134 66 C138 92 114 162 100 184 C86 162 62 92 66 66z" fill="#ff9a3c"/>
  <path d="M84 96 h14 M104 120 h12 M88 144 h10" stroke="#d9701c" stroke-width="4"/>`, '#a5551c');

I['ぬ'] = svg(`
  <ellipse cx="70" cy="178" rx="20" ry="14" fill="#c98b5a"/><ellipse cx="130" cy="178" rx="20" ry="14" fill="#c98b5a"/>
  <ellipse cx="52" cy="138" rx="14" ry="24" fill="#c98b5a" transform="rotate(30 52 138)"/>
  <ellipse cx="148" cy="138" rx="14" ry="24" fill="#c98b5a" transform="rotate(-30 148 138)"/>
  <ellipse cx="100" cy="148" rx="44" ry="38" fill="#c98b5a"/>
  <ellipse cx="100" cy="152" rx="24" ry="20" fill="#f0c9a0" stroke="none"/>
  <circle cx="64" cy="44" r="17" fill="#c98b5a"/><circle cx="64" cy="44" r="8" fill="#f0c9a0" stroke="none"/>
  <circle cx="136" cy="44" r="17" fill="#c98b5a"/><circle cx="136" cy="44" r="8" fill="#f0c9a0" stroke="none"/>
  <circle cx="100" cy="78" r="42" fill="#c98b5a"/>
  <ellipse cx="100" cy="92" rx="18" ry="13" fill="#f0c9a0"/>
  <ellipse cx="100" cy="86" rx="6" ry="4.5" fill="#3d2b22" stroke="none"/>
  <path d="M100 90 v4 M100 94 q-5 5 -9 1 M100 94 q5 5 9 1" stroke-width="3.5"/>
  ${E(84, 72, 5)}${E(116, 72, 5)}
  <path d="M100 118 l-18 -10 v20z M100 118 l18 -10 v20z" fill="#ff6b8a"/><circle cx="100" cy="118" r="5" fill="#ff6b8a"/>`);

I['ね'] = svg(`
  <path d="M48 76 L56 24 L94 54z" fill="#ffb86b"/><path d="M60 62 L63 38 L80 52z" fill="#ffc4cf" stroke="none"/>
  <path d="M152 76 L144 24 L106 54z" fill="#ffb86b"/><path d="M140 62 L137 38 L120 52z" fill="#ffc4cf" stroke="none"/>
  <ellipse cx="100" cy="106" rx="62" ry="54" fill="#ffb86b"/>
  <path d="M100 56 v14 M86 58 v10 M114 58 v10" stroke="#e08a3c" stroke-width="5"/>
  <ellipse cx="100" cy="130" rx="26" ry="18" fill="#fff3e2" stroke="none"/>
  ${E(76, 102, 6.5)}${E(124, 102, 6.5)}
  <path d="M94 118 h12 l-6 7z" fill="#ff8fa3" stroke="#ff8fa3" stroke-width="3"/>
  <path d="M100 125 v3 M100 128 q-6 7 -12 3 M100 128 q6 7 12 3" stroke-width="3.5"/>
  <path d="M36 112 h24 M38 128 l22 -6 M164 112 h-24 M162 128 l-22 -6" stroke-width="3.5"/>${C(66, 126)}${C(134, 126)}`);

I['の'] = svg(`
  <rect x="46" y="28" width="112" height="146" rx="10" fill="#7cc4ff"/>
  <rect x="66" y="58" width="72" height="34" rx="6" fill="#fff"/>
  <path d="M78 70 h48 M78 80 h30" stroke="#c9c0d8" stroke-width="4"/>
  <path d="M38 48 h18 M38 72 h18 M38 96 h18 M38 120 h18 M38 144 h18" stroke-width="5"/>`, '#3f6f99');

I['は'] = svg(`
  <path d="M100 112 V184" stroke="#4a9a3c" stroke-width="7"/>
  <path d="M100 164 C70 156 58 126 64 106 C86 118 100 140 100 164z" fill="#6cbf5a" stroke="#3f7a2f"/>
  <path d="M100 150 C130 142 142 112 136 92 C114 104 100 126 100 150z" fill="#6cbf5a" stroke="#3f7a2f"/>
  <path d="M62 50 C60 96 76 118 100 118 C124 118 140 96 138 50 L119 70 L100 40 L81 70z" fill="#ff6b8a"/>
  <path d="M84 74 q-4 20 4 32" stroke="#ffb0c2" stroke-width="6"/>`, '#a3304e');

I['ひ'] = svg(`
  <path d="M84 168 l-4 16 M116 168 l4 16 M72 184 h14 M114 184 h14" stroke="#f39a2b"/>
  <path d="M92 50 q2 -22 12 -16 q-2 8 8 6"/>
  <circle cx="100" cy="112" r="62" fill="#ffe066"/>
  <path d="M44 112 q-12 14 6 26 M156 112 q12 14 -6 26" fill="#ffd23f"/>
  ${E(80, 100, 6.5)}${E(120, 100, 6.5)}
  <path d="M90 114 L110 114 L100 128z" fill="#ffa53b" stroke="#e07f1c" stroke-width="3"/>${C(68, 122)}${C(132, 122)}`, '#a07a1a');

I['ふ'] = svg(`
  <path d="M140 132 q-10 20 4 34 q10 12 -6 28" stroke-width="3"/>
  <ellipse cx="140" cy="76" rx="38" ry="44" fill="#6cb8ff"/>
  <path d="M135 126 L145 126 L140 118z" fill="#6cb8ff"/>
  <path d="M84 142 q-14 18 0 30 q12 10 -4 22" stroke-width="3"/>
  <ellipse cx="84" cy="84" rx="48" ry="56" fill="#ff6b6b"/>
  <path d="M78 146 L90 146 L84 138z" fill="#ff6b6b"/>
  <ellipse cx="64" cy="62" rx="8" ry="15" fill="#fff" stroke="none" opacity=".7" transform="rotate(30 64 62)"/>
  <ellipse cx="126" cy="58" rx="6" ry="11" fill="#fff" stroke="none" opacity=".7" transform="rotate(30 126 58)"/>`, '#4a3b5c');

I['へ'] = svg(`
  <path d="M30 158 C70 186 128 160 104 124 C82 92 118 66 146 72" stroke="#3f5a2a" stroke-width="34"/>
  <path d="M30 158 C70 186 128 160 104 124 C82 92 118 66 146 72" stroke="#8fd16a" stroke-width="24"/>
  <circle cx="70" cy="170" r="5" fill="#5fae4a" stroke="none"/><circle cx="110" cy="146" r="5" fill="#5fae4a" stroke="none"/>
  <circle cx="98" cy="108" r="5" fill="#5fae4a" stroke="none"/>
  <path d="M178 74 l14 2 m-14 -2 l12 8" stroke="#ff5a5a" stroke-width="3.5"/>
  <ellipse cx="156" cy="70" rx="24" ry="19" fill="#8fd16a"/>
  ${E(150, 64, 5)}${E(166, 64, 5)}`, '#3f5a2a');

I['ほ'] = svg(`
  <polygon points="${starPts(100, 106, 82, 38)}" fill="#ffd84d"/>
  <path d="M72 84 l10 -8" stroke="#fff" stroke-width="7" opacity=".8"/>`, '#c9952a');

const BEAN = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="24" ry="20" fill="#f3d39a"/><path d="M-8 -2 q8 6 16 0" stroke="#c99a52" stroke-width="4"/></g>`;
I['ま'] = svg(`${BEAN(70, 132, -10)}${BEAN(124, 136, 15)}${BEAN(98, 96, 5)}${BEAN(150, 96, -20)}${BEAN(52, 88, 30)}`, '#8a6a3a');

I['み'] = svg(`
  <ellipse cx="100" cy="116" rx="66" ry="56" fill="#ffa53b"/>
  <circle cx="70" cy="110" r="2.5" fill="#e8861a" stroke="none"/><circle cx="130" cy="130" r="2.5" fill="#e8861a" stroke="none"/>
  <circle cx="110" cy="150" r="2.5" fill="#e8861a" stroke="none"/><circle cx="84" cy="140" r="2.5" fill="#e8861a" stroke="none"/>
  <path d="M74 84 q-12 10 -16 28" stroke="#fff" stroke-width="8" opacity=".55"/>
  <path d="M100 62 q24 -28 50 -16 q-20 28 -50 16z" fill="#6cbf5a" stroke="#3f7a2f"/>
  <circle cx="100" cy="62" r="6" fill="#6cbf5a" stroke="#3f7a2f"/>`, '#b0601a');

I['む'] = svg(`
  <path d="M46 100 l-18 -6 M42 130 l-20 4 M50 160 l-16 12 M154 100 l18 -6 M158 130 l20 4 M150 160 l16 12"/>
  <path d="M88 44 q-8 -18 -20 -22 M112 44 q8 -18 20 -22"/>
  <circle cx="100" cy="62" r="28" fill="#3d2b22"/>
  <circle cx="88" cy="56" r="5" fill="#fff" stroke="none"/><circle cx="112" cy="56" r="5" fill="#fff" stroke="none"/>
  <circle cx="100" cy="122" r="58" fill="#ff4f4f"/>
  <path d="M100 66 V180"/>
  <circle cx="74" cy="104" r="11" fill="#3d2b22" stroke="none"/><circle cx="126" cy="104" r="11" fill="#3d2b22" stroke="none"/>
  <circle cx="70" cy="146" r="10" fill="#3d2b22" stroke="none"/><circle cx="130" cy="146" r="10" fill="#3d2b22" stroke="none"/>
  <path d="M68 84 q-8 8 -10 18" stroke="#fff" stroke-width="6" opacity=".6"/>`, '#3d2b22');

I['め'] = svg(`
  <path d="M28 96 L12 84 M172 96 L188 84" stroke-width="7"/>
  <circle cx="62" cy="106" r="36" fill="#e6f6ff" stroke-width="8"/>
  <circle cx="138" cy="106" r="36" fill="#e6f6ff" stroke-width="8"/>
  <path d="M96 100 q4 -8 8 0" stroke-width="7"/>
  <path d="M44 96 q6 -12 16 -14 M120 96 q6 -12 16 -14" stroke="#fff" stroke-width="6"/>`, '#4a3b5c');

I['も'] = svg(`
  <path d="M100 52 q-4 -18 -18 -26 q-18 4 -22 20 q16 10 40 6z" fill="#6cbf5a" stroke="#3f7a2f"/>
  <path d="M100 52 q8 -20 28 -22 q4 18 -10 26 q-10 2 -18 -4z" fill="#7fd06a" stroke="#3f7a2f"/>
  <path d="M100 56 C152 40 182 102 152 146 C136 170 112 178 100 178 C88 178 64 170 48 146 C18 102 48 40 100 56z" fill="#ffc2c6"/>
  <ellipse cx="132" cy="124" rx="30" ry="34" fill="#ff8a9a" stroke="none" opacity=".35"/>
  <path d="M100 60 q-16 52 6 114" stroke="#ef8a95" stroke-width="4"/>`, '#b0505e');

I['や'] = svg(`
  <circle cx="160" cy="44" r="16" fill="#ffd84d" stroke="#f0a020"/>
  <path d="M8 172 L84 52 Q100 32 116 52 L192 172z" fill="#6aa8e0"/>
  <path d="M84 52 Q100 32 116 52 L130 74 L114 68 L100 82 L86 68 L70 74z" fill="#fff"/>
  <path d="M8 172 H192" />`, '#3d5f8a');

I['ゆ'] = svg(`
  <path d="M58 118 L24 96 M32 102 l-8 -14 M142 118 L176 96 M168 102 l8 -14" stroke="#8a5a34"/>
  <circle cx="100" cy="140" r="46" fill="#fff"/>
  <circle cx="100" cy="76" r="34" fill="#fff"/>
  <path d="M68 104 q32 14 64 0 v12 q-32 14 -64 0z" fill="#5aa9ff"/>
  <path d="M120 112 v24 h14 v-22" fill="#5aa9ff"/>
  <path d="M74 50 L80 22 L120 22 L126 50z" fill="#ff6b6b"/>
  <circle cx="88" cy="74" r="4.5" fill="#3d2b22" stroke="none"/><circle cx="112" cy="74" r="4.5" fill="#3d2b22" stroke="none"/>
  <path d="M98 84 L120 90 L98 94z" fill="#ff9a3c" stroke="#d9701c" stroke-width="3"/>
  <circle cx="100" cy="134" r="4.5" fill="#3d2b22" stroke="none"/><circle cx="100" cy="154" r="4.5" fill="#3d2b22" stroke="none"/>`, '#6a8aa8');

I['よ'] = svg(`
  <rect x="12" y="22" width="176" height="156" rx="32" fill="#34406e"/>
  <path d="M146 34 A28 28 0 1 0 170 78 A22 22 0 1 1 146 34z" fill="#ffe27a" stroke="none"/>
  ${STAR(48, 54, 8)}${STAR(92, 40, 6)}${STAR(110, 72, 5)}
  <path d="M26 178 V124 L54 100 L82 124 V178z" fill="#5b6aa0" stroke="#22294a"/>
  <path d="M86 178 V110 h50 V178z" fill="#4c5a90" stroke="#22294a"/>
  <path d="M138 178 V132 L160 112 L180 132 V178" fill="#5b6aa0" stroke="#22294a"/>
  <rect x="44" y="132" width="20" height="18" rx="3" fill="#ffd84d" stroke="none"/>
  <rect x="98" y="124" width="12" height="12" rx="2" fill="#ffd84d" stroke="none"/><rect x="116" y="124" width="12" height="12" rx="2" fill="#ffd84d" stroke="none"/>
  <rect x="98" y="148" width="12" height="12" rx="2" fill="#ffd84d" stroke="none"/>
  <rect x="152" y="140" width="16" height="16" rx="3" fill="#ffd84d" stroke="none"/>`, '#22294a');

const mane = []; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; mane.push(`<circle cx="${(100 + 58 * Math.cos(a)).toFixed(1)}" cy="${(104 + 58 * Math.sin(a)).toFixed(1)}" r="24"/>`); }
I['ら'] = svg(merge(mane.concat('<circle cx="100" cy="104" r="60"/>'), '#e8913a') + `
  <circle cx="66" cy="66" r="13" fill="#ffd36b"/><circle cx="134" cy="66" r="13" fill="#ffd36b"/>
  <circle cx="100" cy="108" r="46" fill="#ffd36b"/>
  <ellipse cx="100" cy="128" rx="22" ry="16" fill="#fff0cf" stroke="none"/>
  ${E(82, 100, 6)}${E(118, 100, 6)}
  <path d="M92 116 h16 l-8 9z" fill="#7a4a2a" stroke="#7a4a2a" stroke-width="3"/>
  <path d="M100 125 v4 M100 129 q-7 7 -13 2 M100 129 q7 7 13 2" stroke-width="3.5"/>${C(72, 122)}${C(128, 122)}`, '#8a4a1a');

I['り'] = svg(`
  <path d="M100 58 q2 -20 10 -30" stroke="#6b4a2e"/>
  <path d="M108 44 q26 -22 48 -6 q-22 22 -48 6z" fill="#8fd16a" stroke="#3f5a2a"/>
  <path d="M100 62 C70 40 26 56 30 104 C34 150 66 178 100 166 C134 178 166 150 170 104 C174 56 130 40 100 62z" fill="#ff5f5f"/>
  <path d="M56 84 q8 -14 22 -16" stroke="#fff" stroke-width="8" opacity=".6"/>`, '#8a2e2e');

I['る'] = svg(`
  <path d="M126 126 L178 178" stroke="${OL}" stroke-width="28"/>
  <path d="M126 126 L178 178" stroke="#c98b5a" stroke-width="17"/>
  <circle cx="86" cy="86" r="58" fill="#aab2c4"/>
  <circle cx="86" cy="86" r="45" fill="#e6f6ff"/>
  <path d="M58 76 q6 -18 24 -22" stroke="#fff" stroke-width="8"/>`);

I['れ'] = svg(`<g transform="rotate(-20 100 106)">
  ${merge(['<ellipse cx="100" cy="106" rx="66" ry="46"/>', '<ellipse cx="34" cy="106" rx="12" ry="9"/>', '<ellipse cx="166" cy="106" rx="12" ry="9"/>'], '#ffe14d')}
  <path d="M60 88 q14 -16 36 -18" stroke="#fff" stroke-width="8" opacity=".6"/></g>
  <path d="M160 66 q20 -24 32 -10 q-14 22 -32 10z" fill="#6cbf5a" stroke="#3f7a2f"/>`, '#b08a1a');

I['ろ'] = svg(`
  <ellipse cx="100" cy="178" rx="44" ry="9" fill="#ffd84d"/>
  <rect x="72" y="80" width="56" height="98" rx="8" fill="#ffb3c7"/>
  <path d="M72 90 q8 16 16 0 q8 22 16 0 q8 12 24 0" fill="#fff" stroke="none"/>
  <path d="M72 90 q8 16 16 0 q8 22 16 0 q8 12 24 0" stroke-width="4"/>
  <path d="M100 80 v-12"/>
  <path d="M100 26 C118 48 118 66 100 70 C82 66 82 48 100 26z" fill="#ffb03b" stroke="#e0801c"/>
  <path d="M100 44 C108 54 108 64 100 66 C92 64 92 54 100 44z" fill="#fff2a8" stroke="none"/>`, '#a3506a');

I['わ'] = svg(merge([
  '<path d="M44 108 L4 132 L46 136z"/>',
  '<ellipse cx="86" cy="122" rx="54" ry="28"/>',
  '<rect x="112" y="104" width="78" height="28" rx="14"/>',
  '<circle cx="134" cy="102" r="18"/>',
  '<rect x="54" y="136" width="18" height="26" rx="8"/>',
  '<rect x="104" y="136" width="18" height="26" rx="8"/>'], '#6cbf5a') + `
  <path d="M48 96 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10" fill="#4a9a3c" stroke-width="4"/>
  <path d="M120 120 h68" stroke-width="4"/>
  <path d="M126 120 l5 7 l5 -7 l5 7 l5 -7 l5 7 l5 -7 l5 7 l5 -7 l5 7 l5 -7" fill="#fff" stroke-width="3"/>
  <circle cx="182" cy="110" r="3" fill="#2e5a26" stroke="none"/>
  <circle cx="136" cy="96" r="8" fill="#fff"/>${E(138, 96, 5)}`, '#2e5a26');

I['を'] = svg(`
  <path d="M12 60 V170 C44 160 80 162 100 174 C120 162 156 160 188 170 V60" fill="#5aa9ff"/>
  <path d="M100 58 C80 46 42 44 22 54 V160 C42 150 80 152 100 164z" fill="#fff"/>
  <path d="M100 58 C120 46 158 44 178 54 V160 C158 150 120 152 100 164z" fill="#fff"/>
  <path d="M36 74 q24 -6 50 2 M36 94 q24 -6 50 2 M36 114 q24 -6 50 2 M114 76 q26 -8 50 -2 M114 96 q26 -8 50 -2 M114 116 q26 -8 50 -2" stroke="#c9c0d8" stroke-width="4"/>`, '#3f5f99');

I['ん'] = svg(`
  <path d="M44 82 C32 40 80 32 100 44 C120 32 168 40 156 82 L150 168 Q150 176 142 176 H58 Q50 176 50 168z" fill="#e3a25a"/>
  <path d="M44 82 C32 40 80 32 100 44 C120 32 168 40 156 82 L150 168 Q150 176 142 176 H58 Q50 176 50 168z" fill="#fff3d6" stroke="none" transform="translate(100 108) scale(.8) translate(-100 -108)"/>`, '#9a6a34');

/* ---- 画面のボタン用アイコン ---- */
const ICON = {
  home: svg(`<path d="M40 96 L100 42 L160 96" fill="#ff7a6b" stroke-width="7"/><path d="M54 92 V164 h92 V92 L100 52z" fill="#fff6e6"/><path d="M40 96 L100 42 L160 96" stroke-width="9"/><rect x="86" y="118" width="30" height="46" rx="6" fill="#ffb03b"/><rect x="62" y="104" width="18" height="18" rx="3" fill="#bfe8ff"/><rect x="120" y="104" width="18" height="18" rx="3" fill="#bfe8ff"/>`),
  speaker: svg(`<path d="M36 80 h28 l40 -32 v104 l-40 -32 h-28z" fill="#ffb03b"/><path d="M124 76 q16 24 0 48 M144 60 q30 40 0 80" stroke-width="9"/>`),
  sponge: svg(`<rect x="30" y="60" width="140" height="84" rx="22" fill="#ffe066"/><rect x="30" y="118" width="140" height="26" rx="10" fill="#7cc36b"/><circle cx="70" cy="86" r="7" fill="#f0c430" stroke="none"/><circle cx="110" cy="96" r="9" fill="#f0c430" stroke="none"/><circle cx="142" cy="80" r="6" fill="#f0c430" stroke="none"/>`),
  left: svg(`<path d="M30 100 L92 44 V76 H166 V124 H92 V156z" fill="#5aa9ff" stroke="#2f6fb0"/>`),
  right: svg(`<path d="M170 100 L108 44 V76 H34 V124 H108 V156z" fill="#5aa9ff" stroke="#2f6fb0"/>`),
  ok: svg(`<circle cx="100" cy="100" r="70" fill="#4cc9a0"/><path d="M64 102 L90 128 L140 74" stroke="#fff" stroke-width="16"/>`, '#2e8a6a'),
  close: svg(`<circle cx="100" cy="100" r="70" fill="#f1ecf8"/><path d="M72 72 L128 128 M128 72 L72 128" stroke-width="14"/>`, '#7a6a8c'),
  star: svg(`<polygon points="${starPts(100, 106, 84, 40)}" fill="#ffd84d"/>`, '#c9952a'),
  starOff: svg(`<polygon points="${starPts(100, 106, 84, 40)}" fill="#f1ecf8"/>`, '#d8cfe4'),
  ear: svg(`<path d="M70 150 C40 120 40 50 100 40 C160 30 170 110 130 130 C110 140 116 170 92 176 C80 178 74 166 70 150z" fill="#ffd9b8"/><path d="M84 110 C70 70 130 60 130 96 C130 112 108 110 110 126" stroke="#d49a72" stroke-width="7"/>`, '#b07850'),
  pencil: null, // え を使う
  puzzle: svg(`<path d="M40 60 h40 q-10 -30 20 -30 q30 0 20 30 h40 v40 q-30 -10 -30 20 q0 30 30 20 v40 h-120z" fill="#5aa9ff"/><path d="M40 60 h40 q-10 -30 20 -30 q30 0 20 30" stroke="none"/>`, '#2f6fb0'),
  medal: svg(`<path d="M70 20 L100 90 L130 20" stroke="#ff6b8a" stroke-width="22"/><path d="M70 20 L100 90 L130 20" stroke="#ffb0c2" stroke-width="8"/><circle cx="100" cy="124" r="52" fill="#ffd84d"/><polygon points="${starPts(100, 126, 30, 14)}" fill="#ffb03b" stroke="#c9952a" stroke-width="4"/>`, '#c9952a'),
  chart: svg(`<rect x="28" y="28" width="144" height="144" rx="24" fill="#fff6e6"/><path d="M76 28 V172 M124 28 V172 M28 76 H172 M28 124 H172" stroke="#e8d8c8" stroke-width="4"/><rect x="32" y="32" width="40" height="40" rx="10" fill="#ff8f8f" stroke="none"/><rect x="128" y="80" width="40" height="40" rx="10" fill="#5aa9ff" stroke="none"/><rect x="80" y="128" width="40" height="40" rx="10" fill="#4cc9a0" stroke="none"/>`),
  gift: svg(`<rect x="40" y="80" width="120" height="90" rx="10" fill="#ff8fd0"/><rect x="32" y="60" width="136" height="30" rx="8" fill="#ffb3e0"/><path d="M100 60 V170" stroke="#ffd84d" stroke-width="16"/><path d="M100 60 q-40 -40 -40 -6 q0 10 40 6 q40 4 40 -6 q0 -34 -40 6" fill="#ffd84d" stroke="#c9952a"/>`, '#a3306e'),
  hand: svg(`<path d="M82 176 C60 150 40 120 50 108 C58 100 70 108 78 120 V50 q0 -14 12 -14 q12 0 12 14 v46 q0 -12 12 -12 q12 0 12 12 v6 q0 -10 12 -10 q12 0 12 12 v40 q0 40 -24 62z" fill="#ffd9b8"/>`, '#b07850'),
};
ICON.pencil = I['え'];

window.ILLUST = I;
window.ICON = ICON;
})();
