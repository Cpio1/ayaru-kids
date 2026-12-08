/**
 * Shared SVG clip-paths (objectBoundingBox units) used for photo frames:
 * arch, flower, cloud, blobs. Rendered once in the layout.
 */
const flowerPetals = Array.from({ length: 8 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 8;
  return { cx: 0.5 + 0.33 * Math.cos(a), cy: 0.5 + 0.33 * Math.sin(a) };
});

export function ClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden focusable={false} style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <clipPath id="clip-arch" clipPathUnits="objectBoundingBox">
          <path d="M0.02,1 V0.44 C0.02,0.18 0.24,0 0.52,0 C0.8,0 0.98,0.2 0.98,0.46 V0.96 C0.98,0.985 0.96,1 0.94,1 Z" />
        </clipPath>
        <clipPath id="clip-flower" clipPathUnits="objectBoundingBox">
          <circle cx="0.5" cy="0.5" r="0.36" />
          {flowerPetals.map((p, i) => (
            <circle key={i} cx={p.cx.toFixed(4)} cy={p.cy.toFixed(4)} r="0.17" />
          ))}
        </clipPath>
        <clipPath id="clip-cloud" clipPathUnits="objectBoundingBox">
          <circle cx="0.3" cy="0.42" r="0.26" />
          <circle cx="0.58" cy="0.32" r="0.3" />
          <circle cx="0.8" cy="0.5" r="0.2" />
          <circle cx="0.18" cy="0.66" r="0.18" />
          <rect x="0.12" y="0.5" width="0.8" height="0.44" rx="0.2" />
          <circle cx="0.5" cy="0.7" r="0.26" />
        </clipPath>
        <clipPath id="clip-blob-1" clipPathUnits="objectBoundingBox">
          <path d="M0.48,0.02 C0.72,-0.01 0.96,0.12 0.98,0.4 C1,0.66 0.88,0.95 0.56,0.99 C0.27,1.02 0.04,0.86 0.01,0.56 C-0.02,0.26 0.22,0.04 0.48,0.02Z" />
        </clipPath>
        <clipPath id="clip-blob-2" clipPathUnits="objectBoundingBox">
          <path d="M0.12,0.1 C0.3,-0.04 0.7,0.02 0.9,0.12 C1.02,0.2 1,0.5 0.97,0.72 C0.93,0.94 0.7,1 0.46,0.99 C0.2,0.98 0.02,0.9 0.01,0.62 C0,0.38 -0.02,0.2 0.12,0.1Z" />
        </clipPath>
        <clipPath id="clip-blob-3" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.82,0 1,0.2 1,0.46 C1,0.76 0.84,1 0.52,1 C0.22,1 0,0.84 0,0.54 C0,0.3 0.16,0.0 0.5,0Z" />
        </clipPath>
        <clipPath id="clip-ticket" clipPathUnits="objectBoundingBox">
          <path d="M0.08,0 H0.92 C0.96,0 1,0.04 1,0.08 V0.4 C0.96,0.42 0.96,0.58 1,0.6 V0.92 C1,0.96 0.96,1 0.92,1 H0.08 C0.04,1 0,0.96 0,0.92 V0.6 C0.04,0.58 0.04,0.42 0,0.4 V0.08 C0,0.04 0.04,0 0.08,0Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
