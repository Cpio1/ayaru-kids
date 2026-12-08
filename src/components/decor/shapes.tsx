/**
 * Hand-made SVG decorations for «Айару».
 * All are decorative → aria-hidden, no text content for screen readers.
 */
import type { SVGProps } from "react";

const INK = "#392E58";
type P = SVGProps<SVGSVGElement> & { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

export function starPath(cx: number, cy: number, R: number, r: number, n = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = (Math.PI / n) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

/* ───────────── faces ───────────── */
function Face({ x, y, s = 1, mouth = "smile" }: { x: number; y: number; s?: number; mouth?: "smile" | "open" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-6} cy={-2} rx={2.2} ry={2.8} fill={INK} />
      <ellipse cx={6} cy={-2} rx={2.2} ry={2.8} fill={INK} />
      <circle cx={-5.3} cy={-3} r={0.8} fill="#fff" />
      <circle cx={6.7} cy={-3} r={0.8} fill="#fff" />
      <ellipse cx={-11} cy={3} rx={3} ry={1.9} fill="#FF9EC4" opacity={0.75} />
      <ellipse cx={11} cy={3} rx={3} ry={1.9} fill="#FF9EC4" opacity={0.75} />
      {mouth === "smile" ? (
        <path d="M-4 3.2 Q0 7.4 4 3.2" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M-3.6 3 Q0 9.5 3.6 3 Z" fill={INK} />
      )}
    </g>
  );
}

/* ───────────── cloud ───────────── */
export function Cloud({ className, color = "#ffffff", face = false, ...rest }: P & { color?: string; face?: boolean }) {
  return (
    <svg viewBox="0 0 120 72" className={className} {...base} {...rest}>
      <path
        d="M28 64C12 64 3 54 6 43c2.6-9.5 12-13.5 20.5-11.5C26 17 38 7 52 9c9-7 26-5 31 9 12-4 25 4 25 17 10 2 14 13 8 22-3 5-8 7-14 7Z"
        fill={color}
      />
      <path
        d="M14 58c6 4 13 6 20 6h68c5 0 9-1.5 12-4.5"
        stroke="#000"
        strokeOpacity={0.05}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      {face && <Face x={62} y={40} s={1.05} />}
    </svg>
  );
}

/* ───────────── flower with face ───────────── */
export function FlowerFace({
  className,
  petal = "#FFC9DF",
  center = "#FFE78A",
  stem = false,
  petals = 6,
  ...rest
}: P & { petal?: string; center?: string; stem?: boolean; petals?: number }) {
  return (
    <svg viewBox={stem ? "0 0 100 150" : "0 0 100 100"} className={className} {...base} {...rest}>
      {stem && (
        <g>
          <path d="M50 80 C48 105 54 125 50 148" stroke="#7FD3A6" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M51 118 C62 104 78 104 84 110 C74 122 62 124 51 118Z" fill="#9BE3BB" />
          <path d="M49 130 C38 118 24 118 18 124 C28 134 40 136 49 130Z" fill="#9BE3BB" />
        </g>
      )}
      <g>
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse
            key={i}
            cx={50}
            cy={27}
            rx={14}
            ry={21}
            fill={petal}
            transform={`rotate(${(360 / petals) * i} 50 50)`}
          />
        ))}
        <circle cx={50} cy={50} r={20} fill={center} />
        <Face x={50} y={51} s={0.95} />
      </g>
    </svg>
  );
}

/* ───────────── volumetric star ───────────── */
export function Star3D({ className, color = "#FFE78A", shade = "#F5C94C", ...rest }: P & { color?: string; shade?: string }) {
  const d = starPath(50, 52, 40, 19);
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} {...rest}>
      <path d={d} fill={shade} stroke={shade} strokeWidth={9} strokeLinejoin="round" transform="translate(3 5)" />
      <path d={d} fill={color} stroke={color} strokeWidth={9} strokeLinejoin="round" />
      <path d="M36 34 Q42 28 48 30" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.85} />
    </svg>
  );
}

export function Sparkle({ className, color = "#ffffff", ...rest }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} {...base} {...rest}>
      <path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2Z" fill={color} />
    </svg>
  );
}

/* ───────────── rainbow ───────────── */
export function Rainbow({ className, ...rest }: P) {
  const arcs = ["#FFC9DF", "#FFE78A", "#B9F0D0", "#C6E9FF", "#CDBBFF"];
  return (
    <svg viewBox="0 0 160 96" className={className} {...base} {...rest}>
      {arcs.map((c, i) => {
        const r = 66 - i * 11;
        return (
          <path
            key={c}
            d={`M${80 - r} 84 A${r} ${r} 0 0 1 ${80 + r} 84`}
            stroke={c}
            strokeWidth={11}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      <g fill="#fff">
        <circle cx={14} cy={84} r={11} />
        <circle cx={26} cy={80} r={9} />
        <circle cx={4} cy={88} r={7} />
        <circle cx={146} cy={84} r={11} />
        <circle cx={134} cy={80} r={9} />
        <circle cx={156} cy={88} r={7} />
      </g>
    </svg>
  );
}

/* ───────────── sun with face ───────────── */
export function Sun({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} {...rest}>
      <g fill="#FFD76A">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={47} y={3} width={6} height={14} rx={3} transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </g>
      <circle cx={50} cy={50} r={28} fill="#FFE78A" />
      <circle cx={50} cy={50} r={28} fill="none" stroke="#FFD76A" strokeWidth={3} />
      <Face x={50} y={52} s={1.25} />
    </svg>
  );
}

/* ───────────── lines & blobs ───────────── */
export function Squiggle({ className, color = "#CDBBFF", ...rest }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} fill="none" {...base} {...rest}>
      <path
        d="M4 12 C14 2 24 2 34 12 S54 22 64 12 S84 2 94 12 S110 20 116 14"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Heart({ className, color = "#FFC9DF", ...rest }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 36" className={className} {...base} {...rest}>
      <path d="M20 34 C8 25 2 18 2 11 C2 5 7 2 11.5 2 C15 2 18 4 20 7 C22 4 25 2 28.5 2 C33 2 38 5 38 11 C38 18 32 25 20 34Z" fill={color} />
      <path d="M9 9 Q11 6 14 6.5" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.8} />
    </svg>
  );
}

export function Dots({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 60 60" className={className} {...base} {...rest}>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={8 + c * 15} cy={8 + r * 15} r={3.2} fill="currentColor" />),
      )}
    </svg>
  );
}

/* ───────────── logo: smiling crescent moon («Ай» = moon) ───────────── */
export function LogoMark({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...base} {...rest}>
      <path d="M32 3 C48 3 61 13 61 30 C61 48 48 61 31 61 C14 61 3 48 3 32 C3 15 16 3 32 3Z" fill="#CDBBFF" />
      <path d="M40 14 C30 15 22 23 22 33 C22 43 30 51 40 51 C34 55 22 54 16 46 C9 37 12 22 22 16 C27 13 34 12 40 14Z" fill="#FFE78A" />
      <ellipse cx={22} cy={30} rx={1.7} ry={2.2} fill={INK} />
      <path d="M19.5 37 Q22.5 40 25 37" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <ellipse cx={18} cy={34} rx={2.2} ry={1.4} fill="#FF9EC4" opacity={0.8} />
      <path d={starPath(45, 27, 8, 3.6)} fill="#fff" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      <circle cx={48} cy={42} r={2.2} fill="#fff" />
    </svg>
  );
}

/* ───────────── little characters ───────────── */
export function Chick({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} {...rest}>
      <ellipse cx={50} cy={94} rx={26} ry={4} fill="#000" opacity={0.06} />
      <path d="M46 14 C44 6 52 4 52 12 C56 6 62 10 56 16" stroke="#F5C94C" strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx={50} cy={56} rx={34} ry={36} fill="#FFD45E" />
      <path d="M20 60 C10 58 8 70 18 74 C24 76 28 70 26 64Z" fill="#F5C94C" />
      <path d="M80 60 C90 58 92 70 82 74 C76 76 72 70 74 64Z" fill="#F5C94C" />
      <path d="M44 54 L50 62 L56 54 Z" fill="#FF9F5A" stroke="#FF9F5A" strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={39} cy={45} rx={3} ry={3.6} fill={INK} />
      <ellipse cx={61} cy={45} rx={3} ry={3.6} fill={INK} />
      <circle cx={40} cy={44} r={1} fill="#fff" />
      <circle cx={62} cy={44} r={1} fill="#fff" />
      <ellipse cx={31} cy={55} rx={4.5} ry={2.6} fill="#FF9EC4" opacity={0.75} />
      <ellipse cx={69} cy={55} rx={4.5} ry={2.6} fill="#FF9EC4" opacity={0.75} />
    </svg>
  );
}

export function Bunny({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 100 110" className={className} {...base} {...rest}>
      <ellipse cx={50} cy={104} rx={26} ry={4} fill="#000" opacity={0.06} />
      <path d="M34 50 C24 30 24 6 34 4 C44 2 46 28 44 48Z" fill="#fff" stroke="#E5DBFF" strokeWidth={2} />
      <path d="M35 44 C30 30 30 14 35 12 C39 12 40 30 40 44Z" fill="#FFC9DF" />
      <path d="M66 50 C76 30 76 6 66 4 C56 2 54 28 56 48Z" fill="#fff" stroke="#E5DBFF" strokeWidth={2} />
      <path d="M65 44 C70 30 70 14 65 12 C61 12 60 30 60 44Z" fill="#FFC9DF" />
      <ellipse cx={50} cy={72} rx={32} ry={30} fill="#fff" stroke="#E5DBFF" strokeWidth={2} />
      <ellipse cx={39} cy={68} rx={3} ry={3.6} fill={INK} />
      <ellipse cx={61} cy={68} rx={3} ry={3.6} fill={INK} />
      <circle cx={40} cy={67} r={1} fill="#fff" />
      <circle cx={62} cy={67} r={1} fill="#fff" />
      <path d="M47 76 Q50 79 53 76" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <ellipse cx={50} cy={74} rx={2.6} ry={1.8} fill="#FF9EC4" />
      <ellipse cx={30} cy={78} rx={4.5} ry={2.6} fill="#FFC9DF" />
      <ellipse cx={70} cy={78} rx={4.5} ry={2.6} fill="#FFC9DF" />
    </svg>
  );
}

export function Frog({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 100 90" className={className} {...base} {...rest}>
      <ellipse cx={50} cy={85} rx={30} ry={4} fill="#000" opacity={0.06} />
      <circle cx={30} cy={28} r={15} fill="#7FD3A6" />
      <circle cx={70} cy={28} r={15} fill="#7FD3A6" />
      <ellipse cx={50} cy={56} rx={40} ry={28} fill="#7FD3A6" />
      <circle cx={30} cy={27} r={8} fill="#fff" />
      <circle cx={70} cy={27} r={8} fill="#fff" />
      <circle cx={31} cy={28} r={4} fill={INK} />
      <circle cx={69} cy={28} r={4} fill={INK} />
      <path d="M32 58 Q50 72 68 58" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <ellipse cx={24} cy={56} rx={5} ry={3} fill="#FF9EC4" opacity={0.7} />
      <ellipse cx={76} cy={56} rx={5} ry={3} fill="#FF9EC4" opacity={0.7} />
      <circle cx={40} cy={44} r={1.6} fill="#5DBF8A" />
      <circle cx={60} cy={44} r={1.6} fill="#5DBF8A" />
    </svg>
  );
}

export function Bird({ className, color = "#C6E9FF", ...rest }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} {...base} {...rest}>
      <path d="M10 34 C10 18 26 10 40 12 C56 14 64 26 62 38 C60 50 46 56 32 54 C20 52 10 46 10 34Z" fill={color} />
      <path d="M34 30 C40 20 52 22 54 30 C48 36 40 36 34 30Z" fill="#fff" opacity={0.85} />
      <path d="M62 30 L74 33 L62 37Z" fill="#FFB35C" />
      <path d="M12 30 L2 22 L4 34Z" fill={color} />
      <circle cx={52} cy={26} r={2.6} fill={INK} />
      <ellipse cx={48} cy={36} rx={3} ry={2} fill="#FF9EC4" opacity={0.7} />
    </svg>
  );
}

export function Bee({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 80 64" className={className} {...base} {...rest}>
      <ellipse cx={34} cy={14} rx={12} ry={10} fill="#fff" opacity={0.9} stroke="#C6E9FF" strokeWidth={2} />
      <ellipse cx={50} cy={14} rx={10} ry={8} fill="#fff" opacity={0.9} stroke="#C6E9FF" strokeWidth={2} />
      <ellipse cx={40} cy={38} rx={26} ry={20} fill="#FFE07A" />
      <path d="M32 19 C28 28 28 48 32 57" stroke={INK} strokeWidth={5} fill="none" opacity={0.85} />
      <path d="M46 19 C50 28 50 48 46 57" stroke={INK} strokeWidth={5} fill="none" opacity={0.85} />
      <circle cx={58} cy={34} r={2.6} fill={INK} />
      <path d="M57 42 Q61 45 64 41" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <path d="M14 38 L6 36 L13 42Z" fill={INK} />
    </svg>
  );
}

/* ───────────── fruits & veggies ───────────── */
export function Apple({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 60 64" className={className} {...base} {...rest}>
      <path d="M30 16 C20 8 4 12 4 32 C4 50 16 62 24 60 C27 59 28 58 30 58 C32 58 33 59 36 60 C44 62 56 50 56 32 C56 12 40 8 30 16Z" fill="#FF8FA8" />
      <path d="M30 16 C30 10 32 6 36 3" stroke="#8A6A4E" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M33 10 C38 2 48 2 50 6 C44 12 38 12 33 10Z" fill="#7FD3A6" />
      <path d="M13 26 Q15 20 20 19" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.8} />
    </svg>
  );
}

export function Carrot({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 50 80" className={className} {...base} {...rest}>
      <path d="M25 16 C20 4 12 4 10 8 C16 10 20 14 22 18Z" fill="#7FD3A6" />
      <path d="M25 16 C26 2 34 0 38 4 C32 8 28 14 27 18Z" fill="#9BE3BB" />
      <path d="M12 22 C12 16 38 16 38 22 C38 40 30 66 25 76 C20 66 12 40 12 22Z" fill="#FFAE6B" />
      <path d="M16 32 L22 33 M18 44 L25 45 M21 56 L26 56" stroke="#F28C45" strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  );
}

export function Strawberry({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 56 64" className={className} {...base} {...rest}>
      <path d="M28 14 C10 10 2 24 6 38 C10 52 22 62 28 62 C34 62 46 52 50 38 C54 24 46 10 28 14Z" fill="#FF7E9D" />
      <path d="M14 14 L22 8 L28 14 L34 8 L42 14 L36 20 L28 16 L20 20Z" fill="#7FD3A6" stroke="#7FD3A6" strokeWidth={2} strokeLinejoin="round" />
      {[
        [18, 28], [28, 26], [38, 28], [14, 40], [24, 38], [34, 40], [42, 40], [20, 50], [30, 50], [36, 50],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={1.4} ry={2} fill="#FFE78A" />
      ))}
    </svg>
  );
}

export function Pear({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 56 72" className={className} {...base} {...rest}>
      <path d="M28 12 C18 12 18 26 16 32 C8 40 6 52 12 60 C18 68 38 68 44 60 C50 52 48 40 40 32 C38 26 38 12 28 12Z" fill="#C9E98A" />
      <path d="M28 12 C28 8 30 4 32 2" stroke="#8A6A4E" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M31 7 C36 1 44 3 45 6 C40 10 35 10 31 7Z" fill="#7FD3A6" />
      <path d="M17 48 Q18 42 22 40" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.75} />
    </svg>
  );
}

export function Broccoli({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 64 68" className={className} {...base} {...rest}>
      <path d="M26 36 L22 64 C28 66 36 66 42 64 L38 36Z" fill="#B9F0D0" />
      <g fill="#6CC896">
        <circle cx={20} cy={28} r={13} />
        <circle cx={44} cy={28} r={13} />
        <circle cx={32} cy={16} r={14} />
        <circle cx={32} cy={32} r={12} />
      </g>
      <circle cx={26} cy={14} r={3} fill="#9BE3BB" />
      <circle cx={14} cy={26} r={2.4} fill="#9BE3BB" />
    </svg>
  );
}

export function Banana({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 80 50" className={className} {...base} {...rest}>
      <path d="M6 14 C14 40 52 50 74 26 C76 22 72 20 68 24 C50 38 22 34 12 12 C10 8 4 8 6 14Z" fill="#FFE07A" />
      <path d="M68 24 L76 20" stroke="#8A6A4E" strokeWidth={4} strokeLinecap="round" />
      <path d="M16 20 C26 32 42 36 56 32" stroke="#F5C94C" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Cherry({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 60 60" className={className} {...base} {...rest}>
      <path d="M20 40 C24 24 32 12 44 6 M42 40 C42 26 42 14 44 6" stroke="#7FD3A6" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M44 6 C50 2 58 6 56 10 C50 12 46 10 44 6Z" fill="#9BE3BB" />
      <circle cx={18} cy={46} r={11} fill="#FF7E9D" />
      <circle cx={42} cy={46} r={11} fill="#FF8FA8" />
      <circle cx={14} cy={42} r={2.4} fill="#fff" opacity={0.8} />
      <circle cx={38} cy={42} r={2.4} fill="#fff" opacity={0.8} />
    </svg>
  );
}
