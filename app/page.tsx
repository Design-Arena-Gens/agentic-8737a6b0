export default function Page() {
  return (
    <main className="container">
      <div className="card" role="region" aria-label="???? ???? ?????">
        <header className="header">
          <h1 className="title">????? ???? ?? ??? ????? ????? ???????</h1>
          <p className="subtitle">
            ??? ?????? ???? ????? ????? ?? ?????? ??????? ???? ???? ???????? ???? ?????
            ????? ??????? ??????.
          </p>
        </header>
        <div className="stage">
          <svg
            className="canvas"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-labelledby="title desc"
          >
            <title id="title">??? ???? ????? ???????</title>
            <desc id="desc">
              ??? ???? ???? ????? ????? ??????? ?????? ????? ??????? ?? ???? ??? ???
              ????? ?????? ?????.
            </desc>

            {/* Ground gradient glow */}
            <defs>
              <radialGradient id="glow" cx="50%" cy="90%" r="50%">
                <stop offset="0%" stopColor="rgba(245,158,11,0.5)" />
                <stop offset="60%" stopColor="rgba(245,158,11,0.0)" />
              </radialGradient>
              <linearGradient id="steel" x1="0" x2="1">
                <stop offset="0%" stopColor="#9aa4b2" />
                <stop offset="50%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#6b7280" />
              </linearGradient>
              <linearGradient id="demon" x1="0" x2="1">
                <stop offset="0%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
                <feOffset dx="0" dy="6" result="offset" />
                <feMerge>
                  <feMergeNode in="offset" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizon haze */}
            <rect x="0" y="0" width="960" height="540" fill="url(#glow)" opacity="0.35" />

            {/* Embers */}
            {Array.from({ length: 28 }).map((_, i) => {
              const x = 40 + Math.random() * 880;
              const y = 200 + Math.random() * 240;
              const r = 1 + Math.random() * 2.2;
              const o = 0.3 + Math.random() * 0.6;
              return (
                <circle
                  key={i}
                  className="ember"
                  cx={x}
                  cy={y}
                  r={r}
                  fill="#f59e0b"
                  opacity={o}
                />
              );
            })}

            {/* Sheikh Ahmad - armored figure */}
            <g transform="translate(520, 250)" filter="url(#shadow)">
              {/* Cloak edge */}
              <path
                d="M -60 90 C -40 60, 0 60, 20 90 L 10 160 L -50 160 Z"
                fill="rgba(59,130,246,0.18)"
                stroke="rgba(59,130,246,0.35)"
              />
              {/* Torso armor */}
              <path d="M -20 -10 L 40 -10 L 55 60 L -5 60 Z" fill="url(#steel)" />
              {/* Shoulder plates */}
              <ellipse cx="-5" cy="-6" rx="26" ry="14" fill="url(#steel)" />
              <ellipse cx="45" cy="-6" rx="26" ry="14" fill="url(#steel)" />
              {/* Belt */}
              <rect x="-12" y="48" width="58" height="10" fill="#475569" />
              {/* Leg guards */}
              <rect x="-8" y="60" width="20" height="52" rx="6" fill="#94a3b8" />
              <rect x="22" y="60" width="20" height="52" rx="6" fill="#94a3b8" />
              {/* Boots */}
              <rect x="-12" y="108" width="28" height="10" rx="3" fill="#1f2937" />
              <rect x="18" y="108" width="28" height="10" rx="3" fill="#1f2937" />
              {/* Arm left (shield arm) */}
              <rect x="-40" y="10" width="22" height="12" rx="6" fill="#94a3b8" />
              {/* Round shield with star */}
              <g transform="translate(-54, 8)">
                <circle r="22" fill="#0b1020" stroke="#22d3ee" strokeWidth="2" />
                <path
                  d="M 0 -14 L 4 -2 L 16 -2 L 6 5 L 10 17 L 0 9 L -10 17 L -6 5 L -16 -2 L -4 -2 Z"
                  fill="#22d3ee"
                  opacity="0.9"
                />
              </g>
              {/* Arm right */}
              <rect x="54" y="8" width="24" height="12" rx="6" fill="#94a3b8" />
              {/* Helmeted head */}
              <g>
                <ellipse cx="22" cy="-34" rx="20" ry="24" fill="url(#steel)" />
                <rect x="7" y="-46" width="30" height="18" rx="4" fill="#1f2937" opacity="0.85" />
                <rect x="10" y="-42" width="24" height="10" rx="2" fill="#0ea5e9" opacity="0.5" />
                <rect x="14" y="-41" width="16" height="8" rx="2" fill="#38bdf8" opacity="0.7" />
                {/* Templar-like crest */}
                <rect x="21" y="-60" width="2" height="16" fill="#f59e0b" />
              </g>

              {/* Sword group with swing animation */}
              <g className="swing" transform="translate(455, 290)">
                <g transform="translate(-420,-275)">
                  {/* sword blade */}
                  <rect x="420" y="220" width="130" height="10" rx="4" fill="url(#steel)" />
                  {/* edge highlight */}
                  <rect x="420" y="220" width="130" height="3" fill="#e2e8f0" opacity="0.7" />
                  {/* guard */}
                  <rect x="412" y="215" width="12" height="20" rx="3" fill="#334155" />
                  <rect x="408" y="215" width="4" height="20" rx="2" fill="#475569" />
                  {/* grip */}
                  <rect x="400" y="222" width="12" height="6" rx="3" fill="#0f172a" />
                  {/* pommel */}
                  <circle cx="398" cy="225" r="5" fill="#94a3b8" />
                </g>
              </g>
            </g>

            {/* Demon */}
            <g transform="translate(220, 270)" filter="url(#shadow)">
              {/* body */}
              <path
                d="M 0 0 C 40 -60, 120 -60, 140 0 C 150 30, 140 80, 100 110 C 70 132, 36 130, 10 110 C -24 86, -8 42, 0 0 Z"
                fill="url(#demon)"
              />
              {/* head */}
              <ellipse cx="80" cy="-30" rx="34" ry="28" fill="url(#demon)" />
              {/* horns */}
              <path d="M 62 -52 C 54 -78, 24 -82, 30 -52" fill="#7f1d1d" />
              <path d="M 98 -52 C 106 -78, 136 -82, 130 -52" fill="#7f1d1d" />
              {/* eyes */}
              <ellipse cx="70" cy="-30" rx="6" ry="4" fill="#fde047" />
              <ellipse cx="90" cy="-30" rx="6" ry="4" fill="#fde047" />
              {/* claws */}
              <path d="M -6 34 L -26 24 L -20 16 Z" fill="#fecaca" />
              <path d="M 144 34 L 164 24 L 158 16 Z" fill="#fecaca" />
              {/* tail */}
              <path
                d="M 120 90 C 160 110, 190 100, 210 70"
                stroke="#991b1b"
                strokeWidth="8"
                fill="none"
              />
              <path d="M 210 70 L 206 78 L 220 72 Z" fill="#991b1b" />
            </g>

            {/* Impact arc */}
            <path
              d="M 500 260 Q 580 210 660 230"
              stroke="#f59e0b"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
          </svg>
        </div>
        <div className="footer">
          <span className="badge" aria-hidden="true">
            ?? ???? ?????? ??? ?????
          </span>
          <div className="actions">
            <button
              className="btn"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ??? ??????
            </button>
            <button
              className="btn primary"
              onClick={() => {
                const svg = document.querySelector('svg');
                if (!svg) return;
                const blob = new Blob([new XMLSerializer().serializeToString(svg)], {
                  type: 'image/svg+xml;charset=utf-8'
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'sheikh-ahmad-vs-demon.svg';
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              ????? ?????
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

