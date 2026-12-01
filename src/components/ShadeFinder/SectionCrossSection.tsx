'use client';

/**
 * Live 2D Architectural Elevation Cut for a selected MLB section.
 *
 * Visualizes the exact lidar/sourced stand profile (`StandProfile`) and
 * row-by-row light states computed directly by `shadeEngine.rowLight()`:
 * stepped rows 1..N, overhead deck soffit/lip, back wall/canopy, and the live
 * incoming sun ray at the effective cross-section shadow angle.
 */
import { useId } from 'react';
import type { SectionCrossSectionSnapshot } from '../../utils/gameShade';
import styles from './SectionCrossSection.module.css';

export interface SectionCrossSectionProps {
  /** Snapshot produced by `computeSectionCrossSection()`. */
  data: SectionCrossSectionSnapshot;
  /** Optional formatted local time string (e.g. "1:35 PM"). */
  clockLabel?: string;
}

const SVG_W = 560;
const SVG_H = 224;
const PAD_L = 46;
const PAD_R = 44;
const PAD_T = 34;
const FLOOR_Y = 186;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = FLOOR_Y - PAD_T;

const round1 = (n: number): number => Math.round(n * 10) / 10;

function summaryHeadline(data: SectionCrossSectionSnapshot): string {
  const { rows } = data.metrics;
  if (data.roof === 'fixed') return `Fixed roof · all ${rows} rows shaded`;
  if (data.sunDown) return `Sun below horizon · all ${rows} rows out of sun`;
  if (data.shadedRowCount === rows) return `All ${rows} rows shaded`;
  if (data.sunlitRowCount === rows) return `All ${rows} rows in direct sun`;
  if (
    data.shadedFromRow !== null &&
    data.shadedFromRow > 1 &&
    data.shadedRowCount === rows - data.shadedFromRow + 1
  ) {
    return `Shade cutoff: Rows ${data.shadedFromRow}–${rows} shaded · Rows 1–${data.shadedFromRow - 1} sun`;
  }
  if (data.rowStates.length === rows && !data.rowStates[0].lit && data.rowStates[rows - 1].lit) {
    let lastFrontShaded = 0;
    while (lastFrontShaded + 1 < rows && !data.rowStates[lastFrontShaded + 1].lit) {
      lastFrontShaded += 1;
    }
    if (data.shadedRowCount === lastFrontShaded + 1) {
      const frontLabel = lastFrontShaded === 0 ? 'Row 1' : `Rows 1–${lastFrontShaded + 1}`;
      const backLabel = lastFrontShaded + 2 === rows ? `Row ${rows}` : `Rows ${lastFrontShaded + 2}–${rows}`;
      return `${frontLabel} shaded (far rim) · ${backLabel} sun`;
    }
  }
  return `${data.shadedRowCount} of ${rows} rows shaded`;
}

export default function SectionCrossSection({ data, clockLabel }: SectionCrossSectionProps) {
  const uid = useId();
  const markerId = `${uid}-sun-arrow`;
  const { metrics, rowStates, sunBehindStand, sunDown, roof, effectiveAltitudeDeg } = data;
  const rows = Math.max(1, metrics.rows);
  const tread = metrics.rowDepthFt;
  const rise = tread * Math.tan((metrics.rakeDeg * Math.PI) / 180);

  const standDepthFt = rows * tread;
  const standRiseFt = Math.max(0, (rows - 1) * rise);
  const baseZ = metrics.frontHeightFt;

  // Overhang geometry in section-local coordinates (u = ft back from Row 1 front; z = ft above Row 1 tread).
  const hasOverhang =
    metrics.coveredFromRow !== undefined &&
    metrics.soffitHeightFt !== undefined &&
    metrics.coveredFromRow <= rows;
  const lipU = hasOverhang
    ? (metrics.coveredFromRow! - 1) * tread - metrics.overhangReachFt
    : standDepthFt;
  const rawSoffitRelZ = hasOverhang ? metrics.soffitHeightFt! - baseZ : 0;
  const soffitRelZ = hasOverhang ? Math.max(standRiseFt + 7, rawSoffitRelZ) : 0;
  const deckThicknessFt = hasOverhang
    ? Math.max(4.5, Math.min(14, (metrics.deckFrontFt ?? metrics.soffitHeightFt! + 6) - metrics.soffitHeightFt!))
    : 0;
  const deckTopRelZ = hasOverhang ? soffitRelZ + deckThicknessFt : 0;

  // Back wall / canopy height above Row 1 floor (capped smoothly so rows stay crisp & readable).
  const rawBackRelZ = Math.max(standRiseFt + 6, metrics.backWallHeightFt - baseZ);
  const maxVisualZ = Math.max(standRiseFt + 24, deckTopRelZ + 12, Math.min(rawBackRelZ + 6, standRiseFt + 50));
  const clampedBackRelZ = Math.min(rawBackRelZ, maxVisualZ - 4);
  const backTruncated = rawBackRelZ > clampedBackRelZ + 4;

  // Horizontal span in feet: show a clean front field apron + full stand + back wall overhang space.
  const frontApronFt = Math.max(10, standDepthFt * 0.24);
  const backApronFt = Math.max(10, standDepthFt * 0.18);
  const uMin = -frontApronFt;
  const uMax = standDepthFt + backApronFt;
  const uSpan = Math.max(20, uMax - uMin);

  const toX = (u: number): number => round1(PAD_L + ((u - uMin) / uSpan) * PLOT_W);
  const toY = (relZ: number): number => round1(FLOOR_Y - (relZ / maxVisualZ) * PLOT_H);

  // Build stepped seating rows 1..N (front left -> back right).
  const rowRects = rowStates.map((rs, idx) => {
    const u0 = idx * tread;
    const u1 = (idx + 1) * tread;
    const zFloor = idx * rise;
    const x = toX(u0);
    const xNext = toX(u1);
    const w = Math.max(2, round1(xNext - x));
    const yTop = toY(zFloor + 2.6);
    const yBottom = FLOOR_Y;
    return {
      row: rs.row,
      lit: rs.lit,
      x,
      w,
      yTop,
      h: Math.max(4, round1(yBottom - yTop)),
      treadY: toY(zFloor + 2.6),
      midX: round1((x + xNext) / 2),
    };
  });

  // Concrete under-bowl structural wedge polygon.
  const firstR = rowRects[0];
  const lastR = rowRects[rowRects.length - 1];
  const bowlBasePoints = [
    `${firstR.x},${FLOOR_Y}`,
    ...rowRects.flatMap((r) => [`${r.x},${r.yTop}`, `${round1(r.x + r.w)},${r.yTop}`]),
    `${round1(lastR.x + lastR.w)},${FLOOR_Y}`,
  ].join(' ');

  // Back wall coordinates.
  const backWallX = toX(standDepthFt);
  const backWallW = Math.max(8, round1(toX(standDepthFt + Math.min(6, backApronFt * 0.6)) - backWallX));
  const backWallTopY = toY(clampedBackRelZ);

  // Overhang slab coordinates.
  const lipX = hasOverhang ? Math.max(PAD_L + 6, toX(lipU)) : backWallX;
  const soffitY = hasOverhang ? toY(soffitRelZ) : backWallTopY;
  const deckTopY = hasOverhang ? Math.max(PAD_T - 4, toY(deckTopRelZ)) : backWallTopY;

  // Live incoming sun rays & shadow-cutoff visual line when sun is up and roof is not fixed.
  const showSunGeometry = !sunDown && roof !== 'fixed';
  const clampedEffDeg = Math.max(8, Math.min(82, effectiveAltitudeDeg));
  const effRad = (clampedEffDeg * Math.PI) / 180;
  // Convert physical slope dz/du into SVG pixel slope dy/dx (respecting aspect scaling).
  const pxPerFtX = PLOT_W / uSpan;
  const pxPerFtY = PLOT_H / maxVisualZ;
  const pixelSlope = (Math.tan(effRad) * pxPerFtY) / pxPerFtX;

  // Compute shadow boundary ray from the primary casting edge (overhang lip or back wall top)
  // down toward the seating bowl for crisp architectural clarity.
  let shadowRay: { x1: number; y1: number; x2: number; y2: number } | null = null;
  let shadowWashPolygon: string | null = null;
  const sunArrows: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

  if (showSunGeometry) {
    // Ray direction vector in SVG coordinates (dy > 0 going downward).
    // Sun behind stand -> shines from upper-right to lower-left (dx < 0).
    // Sun in front (field side) -> shines from upper-left to lower-right (dx > 0).
    const dirSign = sunBehindStand ? -1 : 1;
    const normLen = Math.hypot(1, pixelSlope);
    const ux = (dirSign * 1) / normLen;
    const uy = pixelSlope / normLen;

    // Draw 3 clean parallel sunbeam arrows along top edge of diagram.
    // Keep sun-behind arrows strictly left of backWallX so they never cross the ↑ height label.
    const arrowLen = 36;
    const maxBehindAx = Math.min(430, backWallX - 28);
    const anchorXs = sunBehindStand
      ? [round1(maxBehindAx - 130), round1(maxBehindAx - 65), round1(maxBehindAx)]
      : [78, 152, 226];
    for (const ax of anchorXs) {
      sunArrows.push({
        x1: round1(ax),
        y1: PAD_T - 12,
        x2: round1(ax + ux * arrowLen),
        y2: round1(PAD_T - 12 + uy * arrowLen),
      });
    }

    // Cast shadow line from the physical edge blocking the sun.
    // Only cast from overhang lip or back wall when an overhang exists or the sun is behind the stand;
    // when front sun is blocked by the far rim across the field, shade enters from the field side (PAD_L).
    if (data.shadedRowCount > 0 && (hasOverhang || sunBehindStand)) {
      const castX = hasOverhang ? lipX : backWallX;
      const castY = hasOverhang ? (sunBehindStand ? deckTopY : soffitY) : backWallTopY;

      // Target row boundary: if there's a clear contiguous back cutoff row, trace toward that transition;
      // otherwise trace along exact pixelSlope down to FLOOR_Y.
      const hasContiguousCutoff =
        data.shadedRowCount < rows &&
        data.shadedFromRow !== null &&
        data.shadedRowCount === rows - data.shadedFromRow + 1;
      const cutoffIdx = data.shadedFromRow !== null ? Math.max(0, data.shadedFromRow - 1) : 0;
      const dt = Math.max(10, (FLOOR_Y - castY) / Math.max(uy, 0.15));
      const rawEndX = castX + ux * dt;
      const clampedEndX = Math.max(PAD_L, Math.min(SVG_W - PAD_R, rawEndX));
      const actualT = Math.abs(ux) > 1e-4 ? (clampedEndX - castX) / ux : dt;
      const endY = Math.min(FLOOR_Y, castY + uy * Math.max(0, actualT));

      const targetX = hasContiguousCutoff ? rowRects[cutoffIdx].x : clampedEndX;
      const targetY = hasContiguousCutoff ? rowRects[cutoffIdx].treadY : round1(endY);

      shadowRay = {
        x1: round1(castX),
        y1: round1(castY),
        x2: round1(targetX),
        y2: round1(targetY),
      };

      // Subtle translucent shadow wash behind the ray.
      const backEdgeX = round1(lastR.x + lastR.w);
      shadowWashPolygon = `${shadowRay.x1},${shadowRay.y1} ${shadowRay.x2},${shadowRay.y2} ${backEdgeX},${FLOOR_Y} ${backEdgeX},${round1(castY)}`;
    } else if (data.shadedRowCount > 0 && !hasOverhang && !sunBehindStand) {
      // Far-rim shade enters from the field side (left) across the lower shaded rows.
      let lastShadedIdx = 0;
      for (let i = 0; i < rowRects.length; i++) {
        if (!rowRects[i].lit) lastShadedIdx = i;
      }
      const rimEndX = round1(rowRects[lastShadedIdx].x + rowRects[lastShadedIdx].w);
      const rimTopY = rowRects[lastShadedIdx].treadY;
      shadowWashPolygon = `${PAD_L},${rimTopY} ${rimEndX},${rimTopY} ${rimEndX},${FLOOR_Y} ${PAD_L},${FLOOR_Y}`;
    }
  }

  const headline = summaryHeadline(data);

  return (
    <div className={styles.container} aria-label={`Section ${data.sectionId} architectural elevation cross-section`}>
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <span className={styles.eyebrow}>Row-by-row elevation cut</span>
          <p className={styles.headline}>{headline}</p>
        </div>
        <span className={`${styles.provenancePill} ${styles[`prov_${data.provenance}`]}`}>
          {data.provenanceLabel}
        </span>
      </div>

      <svg
        className={styles.svg}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        role="img"
        aria-label={`Cross-section of Section ${data.sectionId} (${data.tierLabel})${clockLabel ? ` at ${clockLabel}` : ''}: ${headline}.`}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--sun-600, #D97706)" />
          </marker>
        </defs>

        {/* Subtle elevation grid lines */}
        {[0.25, 0.5, 0.75].map((frac) => {
          const y = round1(FLOOR_Y - PLOT_H * frac);
          return (
            <line
              key={frac}
              x1={PAD_L - 8}
              y1={y}
              x2={SVG_W - PAD_R + 8}
              y2={y}
              className={styles.gridLine}
            />
          );
        })}

        {/* Translucent shadow wash cone */}
        {shadowWashPolygon && (
          <polygon points={shadowWashPolygon} className={styles.shadowWash} />
        )}

        {/* Fixed roof canopy line when roof === 'fixed' */}
        {roof === 'fixed' && (
          <g>
            <rect x={PAD_L - 6} y={PAD_T - 6} width={PLOT_W + 12} height={10} rx={3} className={styles.structureSlab} />
            <text x={SVG_W / 2} y={PAD_T + 18} className={styles.fixedRoofLabel}>
              Fixed stadium roof overhead
            </text>
          </g>
        )}

        {/* Structural under-bowl concrete deck */}
        <polygon points={bowlBasePoints} className={styles.bowlStructure} />

        {/* Individual stepped rows colored 1:1 from shadeEngine.rowLight() */}
        <g data-testid="cross-section-rows">
          {rowRects.map((r) => (
            <g key={r.row} data-row={r.row} data-light={r.lit ? 'sun' : 'shade'}>
              <rect
                x={r.x}
                y={r.yTop}
                width={r.w}
                height={r.h}
                className={r.lit ? styles.rowSun : styles.rowShaded}
              >
                <title>{`Row ${r.row}: ${r.lit ? 'Direct sun' : 'Shaded'}`}</title>
              </rect>
              <line
                x1={r.x}
                y1={r.treadY}
                x2={round1(r.x + r.w)}
                y2={r.treadY}
                className={r.lit ? styles.treadSun : styles.treadShaded}
              />
            </g>
          ))}
        </g>

        {/* Back concourse wall / upper stand backdrop */}
        <rect
          x={backWallX}
          y={backWallTopY}
          width={backWallW}
          height={Math.max(8, round1(FLOOR_Y - backWallTopY))}
          rx={2}
          className={styles.structureSlab}
        />
        {backTruncated && (
          <text x={round1(backWallX + backWallW / 2)} y={backWallTopY - 6} className={styles.dimLabel}>
            ↑ {Math.round(metrics.backWallHeightFt)}ft
          </text>
        )}

        {/* Overhead Deck / Roof Lip (when section has an overhang) */}
        {hasOverhang && roof !== 'fixed' && (
          <g>
            <rect
              x={lipX}
              y={deckTopY}
              width={Math.max(12, round1(backWallX + backWallW - lipX))}
              height={Math.max(7, round1(soffitY - deckTopY))}
              rx={2}
              className={styles.structureSlab}
            />
            <line
              x1={lipX}
              y1={soffitY}
              x2={lipX}
              y2={Math.min(FLOOR_Y - 4, rowRects[Math.min(rows - 1, metrics.coveredFromRow! - 1)].treadY)}
              className={styles.overhangDropLine}
            />
            <text
              x={round1(Math.min(SVG_W - PAD_R - 36, Math.max(PAD_L + 46, lipX + 4)))}
              y={Math.max(14, deckTopY - 6)}
              className={styles.overhangLabel}
            >
              Overhang · Row {metrics.coveredFromRow}+
            </text>
          </g>
        )}

        {/* Live incoming sun rays & shadow cutoff line */}
        {showSunGeometry && (
          <g>
            {sunArrows.map((ray, idx) => (
              <line
                key={idx}
                x1={ray.x1}
                y1={ray.y1}
                x2={ray.x2}
                y2={ray.y2}
                markerEnd={`url(#${markerId})`}
                className={styles.sunRay}
              />
            ))}
            {shadowRay && (
              <line
                x1={shadowRay.x1}
                y1={shadowRay.y1}
                x2={shadowRay.x2}
                y2={shadowRay.y2}
                className={styles.shadowCutoffLine}
              />
            )}
          </g>
        )}

        {/* Ground baseline */}
        <line x1={PAD_L - 10} y1={FLOOR_Y} x2={SVG_W - PAD_R + 10} y2={FLOOR_Y} className={styles.floorLine} />

        {/* Clear Axis Annotations */}
        <text x={PAD_L - 6} y={FLOOR_Y + 16} className={styles.axisField}>
          ← Field
        </text>
        <text x={firstR.midX} y={FLOOR_Y + 16} className={styles.axisRowStart}>
          Row 1
        </text>
        {rows > 1 && (
          <text x={lastR.midX} y={FLOOR_Y + 16} className={styles.axisRowEnd}>
            Row {rows} (Back)
          </text>
        )}
        {data.shadedFromRow !== null &&
          data.shadedFromRow > 1 &&
          data.shadedFromRow <= rows &&
          data.shadedRowCount === rows - data.shadedFromRow + 1 && (
          <text
            x={rowRects[data.shadedFromRow - 1].x}
            y={FLOOR_Y + 30}
            className={styles.cutoffTickLabel}
          >
            ▲ Shade Row {data.shadedFromRow}
          </text>
        )}
      </svg>

      <div className={styles.metaStrip}>
        <span>{rows} rows · {Math.round(metrics.rakeDeg)}° rake</span>
        {hasOverhang && <span>Cover from Row {metrics.coveredFromRow}</span>}
        {showSunGeometry ? (
          <span>
            Sun {sunBehindStand ? 'behind stand' : 'facing stand'} · {Math.round(data.sunAltitudeDeg)}° alt
          </span>
        ) : (
          <span>{roof === 'fixed' ? 'Enclosed stadium' : 'Night / sun down'}</span>
        )}
      </div>
    </div>
  );
}
