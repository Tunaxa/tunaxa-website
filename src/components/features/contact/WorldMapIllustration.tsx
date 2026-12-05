const MAP_ROWS: ReadonlyArray<readonly [number, number, number]> = [
  [7, 5, 13], [8, 4, 15], [9, 3, 17], [10, 4, 18], [11, 5, 17],
  [12, 6, 15], [13, 8, 14], [14, 9, 13], [15, 11, 13],
  [17, 14, 17], [18, 14, 19], [19, 14, 21], [20, 15, 21],
  [21, 16, 20], [22, 16, 19], [23, 16, 18], [24, 16, 17], [25, 16, 17],
  [5, 28, 33], [6, 27, 35], [7, 26, 36], [8, 26, 35], [9, 27, 34], [10, 28, 34],
  [12, 27, 33], [13, 26, 35], [14, 26, 36], [15, 28, 36], [16, 29, 35],
  [17, 30, 35], [18, 30, 34], [19, 31, 34], [20, 31, 33], [21, 32, 33],
  [5, 37, 49], [6, 36, 52], [7, 36, 53], [8, 36, 52], [9, 36, 50],
  [10, 35, 49], [11, 36, 48], [12, 37, 47], [13, 39, 46], [14, 41, 45],
  [15, 43, 46], [16, 44, 46],
  [20, 46, 51], [21, 45, 52], [22, 46, 52], [23, 48, 51],
];

const HUB_POINTS: ReadonlyArray<readonly [number, number]> = [
  [11, 9],
  [13, 12],
  [19, 18],
  [22, 18],
  [7, 30],
  [14, 31],
  [19, 32],
  [8, 43],
  [12, 45],
  [22, 50],
];

const HUB_KEYS = new Set(HUB_POINTS.map(([row, col]) => `${row}-${col}`));

export default function WorldMapIllustration() {
  const dots: Array<{ key: string; cx: number; cy: number; isHub: boolean }> = [];

  for (const [row, startCol, endCol] of MAP_ROWS) {
    for (let col = startCol; col <= endCol; col++) {
      const key = `${row}-${col}`;
      dots.push({
        key,
        cx: col * 10 + 10,
        cy: row * 10 + 15,
        isHub: HUB_KEYS.has(key),
      });
    }
  }

  return (
    <div className="relative w-full select-none" aria-hidden="true">
      <svg viewBox="0 0 580 300" className="w-full h-auto" role="presentation">
        {dots.map((dot) =>
          dot.isHub ? (
            <g key={dot.key}>
              <circle cx={dot.cx} cy={dot.cy} r={6} fill="#0EA5E9" fillOpacity={0.18} />
              <circle cx={dot.cx} cy={dot.cy} r={2.7} fill="#0D9488" />
            </g>
          ) : (
            <circle key={dot.key} cx={dot.cx} cy={dot.cy} r={2.2} fill="#CBD5E1" />
          )
        )}
      </svg>
    </div>
  );
}
