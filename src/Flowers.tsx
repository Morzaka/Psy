import {portrait, fullName} from './content.ts';

// The painted flowers continue the wall behind Halyna in the portrait.
export type Kind = 'rose' | 'yellow' | 'orange' | 'blue' | 'fern' | 'stem';
type Placed = [kind: Kind, x: number, y: number, scale?: number, rotate?: number];

const petals = (n: number, draw: (i: number) => React.ReactNode) =>
  Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{draw(i)}</g>);

/** Shapes used by every <Flower>; rendered once per page. */
export const FlowerDefs = () => (
  <svg width="0" height="0" className="defs" aria-hidden="true">
    <defs>
      <g id="f-rose">
        <path d="M0-30C22-40 40-20 34 2 44 20 22 38 2 32-20 42-40 22-32 2-42-18-22-38 0-30z" fill="#c8324a" />
        <path d="M-2-20C14-26 26-12 22 2 26 16 12 24 0 20-14 24-24 12-20 0-24-14-14-24-2-20z" fill="#e0607a" />
        <path d="M-12-2c2-12 20-12 20 0s-14 12-14 3 8-6 8-1M-24 8c6 16 28 20 42 8" fill="none" stroke="#96182f" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g id="f-yellow">
        {petals(5, (i) => <path d="M0-4C-20-14-18-38 0-36 18-38 20-14 0-4z" fill={i % 2 ? '#f2b91d' : '#f7cb45'} />)}
        <circle r="9" fill="#b8730f" />
        <circle r="4" cx="-1" cy="-1" fill="#7d4a08" />
      </g>
      <g id="f-orange">
        {petals(8, (i) => <ellipse cy="-17" rx="8" ry="14" fill={i % 2 ? '#ef8a1f' : '#f6a13c'} />)}
        <circle r="8" fill="#8f3d0c" />
      </g>
      <g id="f-blue">
        {petals(5, () => <ellipse cy="-9" rx="6" ry="8" fill="#3f6fc4" />)}
        <circle r="4" fill="#f7cb45" />
      </g>
      <g id="f-fern">
        <path d="M0 60C6 20 4-20-6-62" stroke="#4d7a5c" strokeWidth="3" fill="none" />
        {[-48, -32, -16, 0, 16, 32].map((y, i) => {
          const l = 22 + i * 3;
          return (
            <path
              key={y}
              d={`M0 ${y + 8}q-26-2-${l}-22q22-2 ${l} 22zM2 ${y + 12}q26-4 ${l + 2}-24q-24 0-${l + 2} 24z`}
              fill={i % 2 ? '#5d8f6d' : '#3f7356'}
            />
          );
        })}
      </g>
      <g id="f-stem">
        <path d="M0 90C-8 40 10 0 0-50M0 40c20-14 34-30 38-52" stroke="#3f7356" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M-2 50C-40 40-52 8-46-18-18-6-2 18-2 50zM4 66C36 60 58 38 58 14 26 18 6 36 4 66z" fill="#2f6b4f" />
        <path d="M-2 50C-20 30-34 8-46-18M4 66C20 46 38 30 58 14" stroke="#7fab8b" strokeWidth="2" fill="none" />
        <path d="M0-46c-18-8-18-34-6-46 4 8 10 8 12 0 12 14 10 40-6 46z" fill="#d23b52" />
        <path d="M38-12c-12-4-14-22-5-31 3 6 7 6 9 0 9 10 7 27-4 31z" fill="#e0607a" />
      </g>
    </defs>
  </svg>
);

const Bunch = ({items}: {items: Placed[]}) =>
  items.map(([kind, x, y, scale = 1, rotate = 0]) => (
    <use key={`${x} ${y}`} href={`#f-${kind}`} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} />
  ));

export const Flower = ({kind}: {kind: Kind}) => (
  <svg className="flower" viewBox="-42 -42 84 84" aria-hidden="true">
    <use href={`#f-${kind}`} transform={kind === 'blue' ? 'scale(2)' : undefined} />
  </svg>
);

const wide: Placed[] = [
  ['stem', 100, 150, 1.25, -12], ['yellow', 140, 365, 1.15], ['fern', 110, 585, 1.15, -28],
  ['rose', 198, 700, 1.15], ['blue', 275, 62, 1.1], ['orange', 350, 745, 1.1],
  ['fern', 470, 722, 0.95, 78], ['rose', 470, 48, 0.8], ['stem', 718, 260, 1.35, 14],
  ['yellow', 732, 480, 0.95], ['blue', 685, 560, 1.2], ['rose', 725, 660, 1.25],
  ['fern', 615, 60, 0.85, 68], ['orange', 738, 72], ['blue', 595, 738], ['stem', 8, 700, 0.8, -20],
];
const narrow: Placed[] = [
  ['stem', 34, 120, 0.6, -10], ['yellow', 350, 40, 0.6], ['rose', 30, 300, 0.7],
  ['fern', 362, 170, 0.6, 14], ['orange', 354, 300, 0.65], ['blue', 44, 30, 0.8],
  ['blue', 340, 400, 0.8], ['rose', 300, 428, 0.6], ['fern', 90, 425, 0.55, -70],
];

export const PortraitWall = () => (
  <div className="wall">
    <svg className="wide" viewBox="0 0 780 790" aria-hidden="true"><Bunch items={wide} /></svg>
    <svg className="narrow" viewBox="0 0 390 450" aria-hidden="true"><Bunch items={narrow} /></svg>
    <img
      src={`${import.meta.env.BASE_URL}${portrait}`} width="640" height="640"
      alt={`${fullName}, психолог`} fetchPriority="high"
    />
  </div>
);

const patch: Placed[] = [
  ['stem', 70, 176, 1.3, -10], ['yellow', 190, 210, 1.2], ['fern', 265, 90, 1, 24],
  ['rose', 330, 220, 1.3], ['blue', 165, 70, 1.3], ['stem', 420, 130, 1.15, 14], ['orange', 345, 100, 0.9],
];

/** A loose handful of flowers for the side of a section. */
export const Patch = () => (
  <svg className="patch" viewBox="0 0 500 300" aria-hidden="true"><Bunch items={patch} /></svg>
);
