// Section-level sun exposure.
//
// The coordinate convention and the physics both live in
// `src/utils/bowlGeometry.ts` — read that file's header before changing
// anything here. In short:
//
//   `section.baseAngle` is STADIUM-LOCAL (0 = 1B, 90 = CF, 180 = 3B,
//   270 = behind home). `sunAzimuth` is an absolute compass bearing. They can
//   only be compared after converting the section with
//   `sectionCompassAngle(section, stadiumOrientation)`.
//
//   A grandstand shades its own seats: the stands on the SAME compass side as
//   the sun sit in their own structure's shadow, and the stands ACROSS the
//   bowl take the light in the face.
//
// This module is the section-level (not row-level) model. It answers "how much
// of this section is in direct sun right now" and is what the venue-page shade
// diagram draws.

import type { StadiumSection } from '../data/stadiumSectionTypes';
import {
  sectionCompassAngle,
  directSunPercent,
  sunIncidence,
  type SeatingLevel,
} from './bowlGeometry';

export { sectionCompassAngle };

/** Typical clearance height & seat setback behind the lip for a covered section. */
const COVERED_OVERHANG_HEIGHT_FT = 16;
const COVERED_OVERHANG_DEPTH_FT = 22;

/**
 * Is this section receiving any meaningful direct sunlight right now?
 *
 * Section-level binary; the per-row `calculateRowShadows` handles per-row
 * structural shade.
 *
 * @param stadiumOrientation Compass bearing from home plate to center field.
 *   Required to convert `section.baseAngle` (stadium-local) to absolute
 *   compass for comparison with `sunAzimuth`. See bowlGeometry.ts.
 */
export function isSectionInSun(
  section: StadiumSection,
  sunAzimuth: number,
  sunElevation: number,
  stadiumOrientation: number,
): boolean {
  if (sunElevation <= 0) return false;
  if (section.covered) {
    // An overhead roof blocks high sun AND sun behind the stand. Only a low
    // sun shining across the bowl into the front of the seats can sneak under
    // the roof lip.
    const compass = sectionCompassAngle(section, stadiumOrientation);
    const { sunFacing } = sunIncidence(sunAzimuth, compass);
    return sunFacing > 0.5 && sunElevation < 35;
  }
  return true;
}

/**
 * What fraction (0–100) of this section is in direct sun?
 *
 * Geometry only — cloud cover dims the sun but does not move the shadow line,
 * so weather is applied by callers, not folded in here.
 *
 * @param stadiumOrientation Compass bearing from home plate to center field.
 */
export function getSectionSunExposure(
  section: StadiumSection,
  sunElevation: number,
  sunAzimuth: number,
  stadiumOrientation: number,
): number {
  if (sunElevation <= 0) return 0;

  const sectionCompassDeg = sectionCompassAngle(section, stadiumOrientation);
  if (section.covered) {
    // An overhead roof blocks rays from behind the stand and steep rays from
    // above; only low front-facing sun penetrates beneath the overhang lip.
    const { sunFacing } = sunIncidence(sunAzimuth, sectionCompassDeg);
    if (sunFacing <= 0.1 || sunElevation >= 40) return 0;
    const exposure = directSunPercent({
      sunAltitudeDeg: sunElevation,
      sunAzimuthDeg: sunAzimuth,
      sectionCompassDeg,
      level: section.level as SeatingLevel,
      overhangHeightFt: COVERED_OVERHANG_HEIGHT_FT,
      overhangDistanceFt: COVERED_OVERHANG_DEPTH_FT,
    });
    return Math.round(Math.max(0, Math.min(100, exposure)));
  }

  const exposure = directSunPercent({
    sunAltitudeDeg: sunElevation,
    sunAzimuthDeg: sunAzimuth,
    sectionCompassDeg,
    level: section.level as SeatingLevel,
  });

  return Math.round(Math.max(0, Math.min(100, exposure)));
}
