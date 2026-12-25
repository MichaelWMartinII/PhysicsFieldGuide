// One ink drawing per subject. Each is computed from the physics it shows, not sketched.
type Shape = { d: string; faint?: boolean; fill?: boolean };

const f = (n: number) => n.toFixed(1); // rounded, so the server and the browser draw the same thing
const line = (points: number[][]) => 'M' + points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
const dot = (x: number, y: number, r: number) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const steps = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);

const drawings: Record<string, () => Shape[]> = {
  // A pendulum photographed at equal time steps: crowded where it is slow, spread out where it is fast
  mechanics: () => steps(12).flatMap((t) => {
    const a = 0.95 * Math.cos(Math.PI * t);
    const x = 160 + 112 * Math.sin(a), y = 6 + 112 * Math.cos(a);
    return [{ d: line([[160, 6], [x, y]]), faint: true }, { d: dot(x, y, 5), fill: t === 1 }];
  }),
  // Ripples from two sources, half a step apart
  waves: () => [105, 215].flatMap((x) => steps(8).slice(1).map((t, i) => ({ d: dot(x, 66, 13 * (i + 1)), faint: i > 3 }))),
  // Carnot cycle: two isotherms joined by two steeper adiabats
  thermodynamics: () => {
    const x = (v: number) => 62 + 52 * (v - 1), y = (p: number) => 122 - 112 * p;
    const g = 1.4, hot = 1, cold = 0.66, k = (hot / cold) ** (1 / (g - 1));
    const curve = (from: number, to: number, p: (v: number) => number) =>
      line(steps(24).map((t) => { const v = from + (to - from) * t; return [x(v), y(p(v))]; }));
    const b = 1.75;
    return [
      { d: curve(1, b, (v) => hot / v) },
      { d: curve(b, b * k, (v) => (hot * b ** (g - 1)) / v ** g) },
      { d: curve(b * k, k, (v) => cold / v) },
      { d: curve(k, 1, (v) => hot / v ** g) },
      { d: curve(b, 5.4, (v) => hot / v), faint: true },
      { d: curve(k, 1, (v) => cold / v), faint: true },
      { d: 'M46 4V124H300', faint: true },
    ];
  },
  // Field lines between opposite line charges, which are arcs of circles
  electromagnetism: () => [
    ...[-2.2, -1, -0.45, 0, 0.45, 1, 2.2].map((c, i) => {
      if (c === 0) return { d: 'M105 65H215' };
      const r = 55 * Math.sqrt(1 + c * c);
      return { d: `M105 65A${f(r)} ${f(r)} 0 0 ${c > 0 ? 1 : 0} 215 65`, faint: i % 2 === 1 };
    }),
    ...[-1, 1].map((s) => ({ d: `M105 65A62 62 0 1 ${s > 0 ? 1 : 0} 215 65`, faint: true })),
    { d: 'M105 65H30M215 65H290', faint: true },
    { d: dot(105, 65, 8), fill: true }, { d: dot(215, 65, 8), fill: true },
  ],
  // Parallel rays through a converging lens, meeting at the focus
  optics: () => [
    { d: 'M130 8Q152 65 130 122Q108 65 130 8Z' },
    ...[-44, -22, 0, 22, 44].map((h) => ({ d: line([[20, 65 + h], [130, 65 + h], [225, 65], [300, 65 - (h * 75) / 95]]), faint: h % 44 !== 0 })),
    { d: dot(225, 65, 4), fill: true },
  ],
  // The curved space around a black hole (Flamm's paraboloid)
  modern: () => {
    const at = (r: number, a: number) => [160 + 21 * r * Math.cos(a), 112 - 28 * Math.sqrt(Math.max(r - 1, 0)) * 1.35 + 5.2 * r * Math.sin(a)];
    return [
      ...[1, 1.4, 2, 2.9, 4, 5.4, 6.8].map((r) => ({ d: line(steps(40).map((t) => at(r, 2 * Math.PI * t))) })),
      ...steps(16).slice(1).map((t) => ({ d: line(steps(14).map((s) => at(1 + 5.8 * s * s, 2 * Math.PI * t))), faint: true })),
    ];
  },
  // An integral as the limit of rectangles
  math: () => {
    const y = (x: number) => 78 - 34 * Math.sin((x - 40) / 42) - (x - 40) * 0.08;
    return [
      ...steps(11).slice(1).map((_, i) => { const x = 60 + i * 18; return { d: `M${x} 120V${f(y(x + 9))}H${x + 18}V120`, faint: true }; }),
      { d: line(steps(60).map((t) => [30 + 260 * t, y(30 + 260 * t)])) },
      { d: 'M24 120H298' },
    ];
  },
};

export default function TrackPlate({ id, className }: { id: string; className?: string }) {
  const draw = drawings[id];
  if (!draw) return null;
  return (
    <svg viewBox="0 0 320 130" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {draw().map((s, i) => <path key={i} d={s.d} opacity={s.faint ? 0.42 : 1} fill={s.fill ? 'currentColor' : 'none'} />)}
    </svg>
  );
}
