import type { Art } from './data';

const colors: Record<Art, string> = { dice: '#a78bfa', orbit: '#4ecdc4', tree: '#ffaf87', cell: '#ff6b6b', chart: '#54b6de', wave: '#ffe66d' };

export function BookArt({ kind }: { kind: Art }) {
  return <div className="book-art" style={{ backgroundColor: colors[kind] }}>
    <svg viewBox="0 0 320 152" aria-hidden="true">
      <g stroke="#181818" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 37h16m-8-8v16M270 112h16m-8-8v16M260 30h8m-4-4v8M56 109h8m-4-4v8" fill="none"/>
        <circle cx="81" cy="29" r="3" fill="#fbf3e8"/><circle cx="244" cy="124" r="3" fill="#fbf3e8"/>
        {kind === 'dice' && <>
          <rect x="93" y="43" width="67" height="67" rx="12" fill="#181818" transform="rotate(-15 126 76)"/>
          <g transform="rotate(-15 122 72)"><rect x="88" y="38" width="67" height="67" rx="12" fill="#ffe66d"/><path d="M105 55h.1m33 0h.1m-16 17h.1m-17 16h.1m33 0h.1" strokeWidth="8"/></g>
          <rect x="169" y="56" width="65" height="65" rx="12" fill="#181818" transform="rotate(17 201 88)"/>
          <g transform="rotate(17 197 84)"><rect x="165" y="51" width="65" height="65" rx="12" fill="#fbf3e8"/><path d="M182 68h.1m31 31h.1m-15-16h.1" strokeWidth="8"/></g>
          <path d="m148 21 8 7 6-10m-77 97-7 7m10 0-4 8m149-89 9-6" fill="none"/>
        </>}
        {kind === 'orbit' && <>
          <circle cx="161" cy="78" r="41" fill="#181818"/><circle cx="156" cy="73" r="41" fill="#ffe66d"/>
          <path d="M120 67q36-18 70-8m-64 39q36-21 71-19m-51-43q-6 28 23 73" fill="none" opacity=".55"/>
          <ellipse cx="157" cy="74" rx="88" ry="23" fill="none" transform="rotate(-23 157 74)"/>
          <circle cx="220" cy="41" r="10" fill="#ff6b6b"/><circle cx="93" cy="106" r="6" fill="#fbf3e8"/>
          <path d="m226 94 11 3-4 10m-120-67-9-6m85 91 12-3" fill="none"/>
        </>}
        {kind === 'tree' && <>
          <path d="M160 49v20H99v29m61-29h61v29m-61-29v29" fill="none" strokeWidth="3"/>
          <rect x="140" y="22" width="47" height="35" rx="5" fill="#181818"/><rect x="136" y="18" width="47" height="35" rx="5" fill="#ffe66d"/>
          <path d="m153 31-6 5 6 5m13-10 6 5-6 5" fill="none"/>
          <rect x="82" y="97" width="39" height="33" rx="5" fill="#181818"/><rect x="78" y="93" width="39" height="33" rx="5" fill="#a78bfa"/>
          <rect x="144" y="97" width="39" height="33" rx="5" fill="#181818"/><rect x="140" y="93" width="39" height="33" rx="5" fill="#4ecdc4"/>
          <rect x="206" y="97" width="39" height="33" rx="5" fill="#181818"/><rect x="202" y="93" width="39" height="33" rx="5" fill="#fbf3e8"/>
          <path d="M92 109h11m51 0h11m51 0h11" fill="none"/>
        </>}
        {kind === 'cell' && <>
          <path d="M218 47c29 26-1 70-32 78-34 10-84-2-95-34-14-37 26-64 56-59 29 5 47-7 71 15Z" fill="#181818"/>
          <path d="M214 42c29 26-1 70-32 78-34 10-84-2-95-34-14-37 26-64 56-59 29 5 47-7 71 15Z" fill="#ffaf87"/>
          <ellipse cx="151" cy="75" rx="28" ry="23" fill="#a78bfa"/><circle cx="154" cy="75" r="8" fill="#ffe66d"/>
          <path d="M110 59q-9 9 1 17m75-29q18-3 17 10m-14 34q-6 12-16 11m-52-6 9 6" fill="none" strokeWidth="4"/>
          <circle cx="197" cy="75" r="5" fill="#4ecdc4"/><circle cx="119" cy="45" r="3" fill="#fbf3e8"/>
        </>}
        {kind === 'chart' && <>
          <path d="M80 31v91h163" fill="none" strokeWidth="3"/>
          <path d="M98 113V85h25v28m13 0V72h25v41m13 0V55h25v58m13 0V36h25v77Z" fill="#ffe66d"/>
          <path d="m99 68 40-14 38-19 49-14m-14-4 14 4-9 11" fill="none" strokeWidth="3"/>
          <circle cx="100" cy="68" r="4" fill="#ff6b6b"/><circle cx="139" cy="54" r="4" fill="#ff6b6b"/><circle cx="177" cy="35" r="4" fill="#ff6b6b"/>
        </>}
        {kind === 'wave' && <>
          <path d="M77 79h169m-86-53v109m-6-103 6-7 6 7m73 41 7 6-7 6" fill="none"/>
          <path d="M102 79c26-60 38-60 58 0Z" fill="#a78bfa"/>
          <path d="M161 79c22 58 36 58 60 0Z" fill="#ff6b6b"/>
          <path d="M79 121c24-11 31-80 58-80s27 77 54 77c25 0 26-65 53-83" fill="none" strokeWidth="3"/>
          <circle cx="137" cy="41" r="5" fill="#fbf3e8"/><circle cx="191" cy="118" r="5" fill="#fbf3e8"/>
        </>}
      </g>
    </svg>
  </div>;
}

export function HeroArt() {
  return <svg className="hero-art" viewBox="0 0 370 200" aria-hidden="true">
    <g stroke="#181818" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M51 115q-44 9-17 37c18 19 76 21 153 5s147-50 135-69c-9-14-39-14-61-12" fill="none" strokeDasharray="6 7"/>
      <path d="m74 69 17-14 88 25 88-29 16 12 10 82-107 35L75 152Z" fill="#181818"/>
      <path d="m68 62 17-14 88 25 88-29 16 12 10 82-107 35L69 145Z" fill="#a78bfa"/>
      <path d="m76 58 2 79c40-1 73 8 102 28l-6-91C141 56 110 51 76 58Z" fill="#fbf3e8"/>
      <path d="m174 74 6 91c30-24 61-35 97-35l-14-80c-35 3-64 10-89 24Z" fill="#fbf3e8"/>
      <path d="M95 82q34 1 61 15m-60 2q34 1 61 15m-59 2q30 2 54 13m44-37q24-14 52-17m-51 35q22-13 52-17m-50 34q16-10 37-14" fill="none"/>
      <path d="m303 30 6 14 14 6-14 6-6 14-6-14-14-6 14-6Z" fill="#ff6b6b"/>
      <path d="m54 27 4 10 11 4-11 4-4 10-4-10-11-4 11-4Z" fill="#4ecdc4"/>
      <path d="m319 132 4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" fill="#fbf3e8"/>
      <path d="m143 28 4 14m-15-8 11 12m66-26-4 15m15-9-9 12" fill="none"/>
      <circle cx="111" cy="174" r="5" fill="#ff6b6b"/><circle cx="243" cy="171" r="4" fill="#4ecdc4"/>
    </g>
  </svg>;
}
