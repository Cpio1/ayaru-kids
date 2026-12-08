/** Larger scene illustrations (activities, nutrition plate, map, documents). Decorative only. */
import type { SVGProps } from "react";
import { Heart, Sparkle, starPath } from "./shapes";

const INK = "#392E58";
type P = SVGProps<SVGSVGElement> & { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

function Eyes({ x, y, gap = 12, r = 2.6 }: { x: number; y: number; gap?: number; r?: number }) {
  return (
    <g>
      <ellipse cx={x - gap / 2} cy={y} rx={r} ry={r * 1.25} fill={INK} />
      <ellipse cx={x + gap / 2} cy={y} rx={r} ry={r * 1.25} fill={INK} />
      <circle cx={x - gap / 2 + 0.8} cy={y - 1} r={r * 0.35} fill="#fff" />
      <circle cx={x + gap / 2 + 0.8} cy={y - 1} r={r * 0.35} fill="#fff" />
    </g>
  );
}

/* Логопед: speech bubbles with Kazakh letters + friendly talking character */
export function SpeechScene({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 220 160" className={className} {...base} {...rest}>
      <ellipse cx={70} cy={150} rx={44} ry={6} fill="#000" opacity={0.05} />
      {/* character */}
      <path d="M30 96 C30 66 50 52 72 52 C94 52 112 66 112 96 C112 128 96 146 72 146 C48 146 30 128 30 96Z" fill="#FFC9DF" />
      <path d="M44 62 C48 46 60 40 70 44 C66 50 58 54 44 62Z" fill="#FFB0CF" />
      <Eyes x={70} y={90} gap={20} r={3.4} />
      <ellipse cx={70} cy={110} rx={8} ry={9} fill={INK} />
      <ellipse cx={70} cy={114} rx={5} ry={4} fill="#FF7E9D" />
      <ellipse cx={47} cy={104} rx={6} ry={3.6} fill="#FF9EC4" />
      <ellipse cx={93} cy={104} rx={6} ry={3.6} fill="#FF9EC4" />
      {/* bubble 1 */}
      <path d="M118 22 C118 12 126 6 138 6 H184 C196 6 204 12 204 24 V44 C204 56 196 62 184 62 H148 L132 76 L136 62 C124 62 118 56 118 44Z" fill="#fff" />
      <text x={161} y={46} textAnchor="middle" style={{ fontFamily: "var(--font-display)" }} fontWeight={900} fontSize={30} fill="#8C6DF0">Әә</text>
      {/* bubble 2 */}
      <path d="M140 92 C140 84 146 80 154 80 H196 C204 80 210 84 210 92 V112 C210 120 204 124 196 124 H170 L160 136 L160 124 H154 C146 124 140 120 140 112Z" fill="#FFE78A" />
      <text x={175} y={111} textAnchor="middle" style={{ fontFamily: "var(--font-display)" }} fontWeight={900} fontSize={22} fill={INK}>Ң Ө</text>
      <circle cx={122} cy={88} r={4} fill="#fff" />
      <circle cx={114} cy={80} r={2.6} fill="#fff" />
    </svg>
  );
}

/* Шығармашылық: palette, brush, pencils */
export function CreativeScene({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 220 160" className={className} {...base} {...rest}>
      <ellipse cx={100} cy={150} rx={70} ry={6} fill="#000" opacity={0.05} />
      <path
        d="M96 22 C150 18 190 50 182 92 C176 122 146 118 140 104 C134 92 116 96 118 112 C120 128 104 144 78 140 C38 134 20 100 30 70 C40 40 66 24 96 22Z"
        fill="#FFF4D6"
        stroke="#F0D9A0"
        strokeWidth={3}
      />
      <ellipse cx={126} cy={58} rx={9} ry={8} fill="#fff" stroke="#F0D9A0" strokeWidth={3} />
      <circle cx={70} cy={52} r={13} fill="#FF8FA8" />
      <circle cx={52} cy={84} r={13} fill="#8C6DF0" opacity={0.85} />
      <circle cx={74} cy={112} r={12} fill="#7FD3A6" />
      <circle cx={98} cy={44} r={11} fill="#7CC8F5" />
      <circle cx={156} cy={80} r={11} fill="#FFD45E" />
      {/* pencils */}
      <g transform="rotate(-28 170 120)">
        <rect x={120} y={112} width={74} height={14} rx={4} fill="#CDBBFF" />
        <path d="M194 112 L210 119 L194 126Z" fill="#FFE2B8" />
        <path d="M204 116.5 L210 119 L204 121.5Z" fill={INK} />
        <rect x={114} y={112} width={10} height={14} rx={3} fill="#FFC9DF" />
      </g>
      <g transform="rotate(-50 150 140)">
        <rect x={110} y={134} width={70} height={13} rx={4} fill="#9BE3BB" />
        <path d="M180 134 L195 140.5 L180 147Z" fill="#FFE2B8" />
        <path d="M190 138.4 L195 140.5 L190 142.6Z" fill={INK} />
      </g>
      <Sparkle className="" color="#FFD45E" x={180} y={14} width={22} height={22} />
    </svg>
  );
}

/* Құм терапиясы: sandbox with bucket, spade, little castle */
export function SandScene({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 220 160" className={className} {...base} {...rest}>
      <ellipse cx={110} cy={152} rx={92} ry={6} fill="#000" opacity={0.05} />
      {/* castle */}
      <g fill="#F7D79A">
        <rect x={84} y={62} width={52} height={44} rx={4} />
        <rect x={76} y={50} width={18} height={56} rx={3} />
        <rect x={126} y={50} width={18} height={56} rx={3} />
        <path d="M76 50 v-6 h5 v4 h4 v-4 h5 v4 h4 v-4 h0 v6Z" />
        <path d="M126 50 v-6 h5 v4 h4 v-4 h5 v4 h4 v-4 v6Z" />
      </g>
      <path d="M102 106 V90 C102 84 118 84 118 90 V106Z" fill="#E8BE73" />
      <path d="M135 44 V24 L150 30 L135 36" stroke="#8C6DF0" strokeWidth={2.4} fill="#FFC9DF" strokeLinejoin="round" />
      {/* sandbox */}
      <path d="M18 102 H202 L190 146 H30Z" fill="#B98AE0" opacity={0.25} />
      <path d="M14 98 H206 V110 H14Z" fill="#CDBBFF" />
      <path d="M26 110 H194 L186 146 H34Z" fill="#B8A3F5" />
      <path d="M22 100 C50 86 76 96 100 96 C130 96 160 84 198 100Z" fill="#FBE3AE" />
      {/* bucket */}
      <path d="M164 70 H196 L190 102 H170Z" fill="#7CC8F5" />
      <rect x={161} y={66} width={38} height={8} rx={4} fill="#C6E9FF" />
      <path d="M166 70 C166 52 194 52 194 70" stroke="#5AAEE0" strokeWidth={2.6} fill="none" />
      {/* spade */}
      <g transform="rotate(24 44 70)">
        <rect x={40} y={40} width={7} height={40} rx={3} fill="#FFD45E" />
        <path d="M34 78 H53 L50 100 C48 104 39 104 37 100Z" fill="#FF8FA8" />
      </g>
      {/* starfish */}
      <path d={starPath(150, 120, 11, 5)} fill="#FFAE6B" stroke="#FFAE6B" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={70} cy={126} r={6} fill="#fff" opacity={0.8} />
    </svg>
  );
}

/* Психолог: smiling sun and hearts */
export function HeartScene({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 220 160" className={className} {...base} {...rest}>
      <g transform="translate(16 18)">
        <g fill="#FFD76A">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={57} y={0} width={7} height={18} rx={3.5} transform={`rotate(${i * 36} 60.5 60)`} />
          ))}
        </g>
        <circle cx={60.5} cy={60} r={34} fill="#FFE78A" />
        <Eyes x={60.5} y={56} gap={22} r={3.2} />
        <path d="M50 68 Q60.5 78 71 68" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <ellipse cx={42} cy={68} rx={6} ry={3.6} fill="#FF9EC4" />
        <ellipse cx={79} cy={68} rx={6} ry={3.6} fill="#FF9EC4" />
      </g>
      <Heart x={128} y={22} width={60} height={54} color="#FF8FA8" />
      <Heart x={150} y={84} width={44} height={40} color="#FFC9DF" />
      <Heart x={112} y={108} width={30} height={27} color="#CDBBFF" />
      <path d="M30 140 C60 126 90 150 120 138 S170 128 200 142" stroke="#B9F0D0" strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* Big cartoon plate with "5" */
export function Plate({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 300 300" className={className} {...base} {...rest}>
      <ellipse cx={150} cy={276} rx={110} ry={12} fill="#000" opacity={0.05} />
      {/* fork & spoon */}
      <g>
        <rect x={10} y={70} width={12} height={170} rx={6} fill="#CDBBFF" />
        <path d="M4 40 V82 C4 92 28 92 28 82 V40 M12 40 V72 M20 40 V72" stroke="#CDBBFF" strokeWidth={6} strokeLinecap="round" fill="none" />
        <rect x={278} y={90} width={12} height={150} rx={6} fill="#FFC9DF" />
        <ellipse cx={284} cy={66} rx={15} ry={26} fill="#FFC9DF" />
      </g>
      <circle cx={150} cy={150} r={118} fill="#fff" />
      <circle cx={150} cy={150} r={118} fill="none" stroke="#E9E1FF" strokeWidth={6} />
      <circle cx={150} cy={150} r={88} fill="#FFFAF0" />
      <circle cx={150} cy={150} r={88} fill="none" stroke="#F3EEFF" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M86 92 Q100 76 120 70" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* Stylised district map — no exact pin, just the area. */
export function DistrictMap({ className, label, ...rest }: P & { label: string }) {
  return (
    <svg viewBox="0 0 360 260" className={className} role="img" aria-label={label} focusable={false} {...rest}>
      <rect width={360} height={260} fill="#EAF7FF" />
      <path d="M0 190 C60 170 90 210 160 196 S280 150 360 176 V260 H0Z" fill="#D7F5E5" />
      <path d="M-10 60 C70 80 120 40 200 64 S320 110 370 90" stroke="#fff" strokeWidth={18} fill="none" />
      <path d="M80 -10 C96 80 70 160 110 270" stroke="#fff" strokeWidth={14} fill="none" />
      <path d="M250 -10 C240 90 280 170 250 270" stroke="#fff" strokeWidth={12} fill="none" />
      <path d="M-10 140 C100 150 220 120 370 140" stroke="#fff" strokeWidth={10} fill="none" />
      <g fill="#C6E9FF">
        <rect x={130} y={84} width={40} height={30} rx={8} />
        <rect x={186} y={92} width={30} height={26} rx={8} />
        <rect x={20} y={90} width={40} height={30} rx={8} />
        <rect x={280} y={30} width={50} height={30} rx={8} />
        <rect x={290} y={180} width={40} height={30} rx={8} />
        <rect x={130} y={160} width={46} height={26} rx={8} />
      </g>
      <g fill="#B9F0D0">
        <circle cx={40} cy={200} r={14} />
        <circle cx={60} cy={214} r={10} />
        <circle cx={320} cy={110} r={12} />
      </g>
      <ellipse cx={175} cy={128} rx={84} ry={58} fill="#CDBBFF" opacity={0.28} />
      <ellipse cx={175} cy={128} rx={84} ry={58} fill="none" stroke="#8C6DF0" strokeWidth={3} strokeDasharray="8 8" />
    </svg>
  );
}

/* Folder with a smiling page — documents placeholder */
export function DocsScene({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 200 150" className={className} {...base} {...rest}>
      <ellipse cx={100} cy={142} rx={70} ry={6} fill="#000" opacity={0.05} />
      <path d="M30 40 C30 34 34 30 40 30 H78 L90 42 H160 C166 42 170 46 170 52 V126 C170 132 166 136 160 136 H40 C34 136 30 132 30 126Z" fill="#CDBBFF" />
      <g transform="rotate(-6 100 70)">
        <rect x={62} y={14} width={76} height={96} rx={10} fill="#fff" />
        <rect x={74} y={30} width={40} height={6} rx={3} fill="#E9E1FF" />
        <rect x={74} y={42} width={52} height={6} rx={3} fill="#E9E1FF" />
        <Eyes x={100} y={70} gap={18} r={3} />
        <path d="M92 80 Q100 87 108 80" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      </g>
      <path d="M26 66 C26 60 30 56 36 56 H164 C170 56 174 60 174 66 L168 128 C168 133 164 136 158 136 H42 C36 136 32 133 32 128Z" fill="#B8A3F5" />
      <path d="M84 96 H116" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    </svg>
  );
}
