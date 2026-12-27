const Armchair = ({base, shade, light}: {base: string; shade: string; light: string}) => (
  <>
    <ellipse cx="112" cy="232" rx="120" ry="11" fill="#17324d" opacity=".18" />
    <path d="M52 196l-8 36M172 196l8 36" stroke="#5b3426" strokeWidth="9" strokeLinecap="round" />
    <path d="M14 44C10 4 74-8 86 30l26 112-74 34z" fill={shade} />
    <path d="M30 42c0-26 40-30 48-6l24 100-46 22z" fill={base} />
    <rect x="62" y="104" width="142" height="44" rx="20" fill={light} />
    <path d="M22 118c0-24 30-30 50-22 12 5 16 22 34 24l74 4c22 2 30 14 28 34l-4 34c-1 8-6 12-14 12H46c-9 0-14-5-15-13z" fill={base} />
    <path d="M30 170c40 14 120 16 175 6l-2 16c-1 8-6 12-13 12H46c-9 0-14-5-15-13z" fill={shade} />
    <path d="M36 112c6-10 22-12 34-7 12 6 16 22 36 24l72 4c10 1 16 4 19 9" fill="none" stroke={light} strokeWidth="5" strokeLinecap="round" />
  </>
);

/** Two armchairs by a window: a tangled thread above one, a calm line by the other. */
export const Scene = () => (
  <svg className="scene" viewBox="0 0 720 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff9d7a" />
        <stop offset="1" stopColor="#ffe9b8" />
      </linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd6bf" stopOpacity=".75" />
        <stop offset="1" stopColor="#ffd6bf" stopOpacity=".25" />
      </linearGradient>
      <clipPath id="pane">
        <path d="M212 440V228a148 148 0 0 1 296 0v212z" />
      </clipPath>
    </defs>

    <rect width="720" height="760" fill="#b5d5e4" />
    <path d="M196 456V228a164 164 0 0 1 328 0v228z" fill="#fff" />
    <g clipPath="url(#pane)">
      <rect x="200" y="70" width="320" height="380" fill="url(#sky)" />
      <circle cx="404" cy="306" r="46" fill="#fff6dc" />
      <path d="M200 338c50-34 92-30 140-4s110 10 180-24v140H200z" fill="#e79a8c" />
      <path d="M200 372c70-30 120 4 176 6s90-28 144-22v94H200z" fill="#8a7f9c" />
      <path d="M200 412c60-22 130-14 180 4s100 0 140-10v44H200z" fill="#3f5d7d" />
    </g>
    <path d="M360 80v360M212 262h296" stroke="#fff" strokeWidth="10" />
    <rect x="178" y="440" width="364" height="20" rx="4" fill="#fff" />
    <rect x="190" y="460" width="340" height="7" fill="#8fb9cd" />

    <rect y="600" width="720" height="160" fill="#e8a183" />
    <rect y="588" width="720" height="14" fill="#fff" />
    <path d="M250 602h220l110 158H140z" fill="url(#beam)" />
    <ellipse cx="360" cy="694" rx="318" ry="42" fill="#fff" opacity=".5" />

    {/* Plant on the sill */}
    <path d="M478 398c-26-30-20-58-8-72 14 22 18 46 8 72zm2 0c-2-34 16-56 38-62 2 26-10 50-38 62zm-4 2c-20-2-36-14-40-34 22 0 36 14 40 34z" fill="#2f6b55" />
    <path d="M458 398h42l-6 42h-30z" fill="#c9301c" />
    <path d="M482 398h18l-6 42h-12z" fill="#9f2414" />

    <g transform="translate(62 456)">
      <Armchair base="#2f5678" shade="#17324d" light="#5d87a8" />
    </g>
    <g transform="translate(658 456) scale(-1 1)">
      <Armchair base="#f0785a" shade="#c9502f" light="#ffa88c" />
    </g>

    {/* Tea table */}
    <ellipse cx="360" cy="694" rx="58" ry="8" fill="#17324d" opacity=".18" />
    <path d="M360 606v84M332 692l28-22 28 22" stroke="#5b3426" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <ellipse cx="360" cy="604" rx="62" ry="11" fill="#7a4835" />
    <ellipse cx="360" cy="600" rx="62" ry="11" fill="#a5674c" />
    <path d="M326 572h34c0 18-6 27-17 27s-17-9-17-27z" fill="#fff" />
    <path d="M360 576c12-1 12 14-3 14" stroke="#fff" strokeWidth="4" fill="none" />
    <path d="M380 578h26c0 14-5 21-13 21s-13-7-13-21z" fill="#ffe3a8" />

    <path
      className="thread"
      pathLength="1"
      d="M-20 384C30 400 58 378 66 330S120 250 164 292S176 396 110 396S44 300 96 282S206 330 190 372S96 372 82 326S150 262 178 316S120 420 88 372S130 300 168 336S150 398 124 356S140 262 200 300S214 398 160 386S150 322 206 330C258 338 290 390 352 392S470 344 520 340S610 380 652 382S710 372 740 364"
    />
  </svg>
);
