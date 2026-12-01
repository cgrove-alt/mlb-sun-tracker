/**
 * View-preference angle tests for SeatRecommendationEngine.
 *
 * Uses the universal stadium-local `baseAngle` convention shared by
 * `bowlGeometry.ts`, `parkSectionBuilder.ts`, and every MLB section file:
 *   0° = first base line
 *   90° = center field
 *   180° = third base line
 *   270° = behind home plate
 */
import { SeatRecommendationEngine } from '../seatRecommendationEngine';

function scoreView(baseAngle: number, preference: string, level = 'lower'): number {
  const engine = new SeatRecommendationEngine();
  return (engine as any).scoreView({ baseAngle, level }, preference);
}

function viewDescription(baseAngle: number): string {
  const engine = new SeatRecommendationEngine();
  return (engine as any).getViewDescription({ baseAngle });
}

describe('scoreView — stadium-local baseAngle convention (0°=1B, 90°=CF, 180°=3B, 270°=Home)', () => {
  it.each([245, 270, 295])('scores %i° as behind home plate core (100)', angle => {
    expect(scoreView(angle, 'home-plate')).toBe(100);
    expect(viewDescription(angle)).toBe('Behind home plate view');
  });

  it.each([315, 350, 0, 15, 45])('scores %i° as first-base core across 0°/360° wrap (100)', angle => {
    expect(scoreView(angle, 'first-base')).toBe(100);
    expect(viewDescription(angle)).toBe('First base line view');
  });

  it.each([296, 310, 50, 65])('scores %i° as first-base wide band (70)', angle => {
    expect(scoreView(angle, 'first-base')).toBe(70);
  });

  it.each([135, 180, 225])('scores %i° as third-base core (100)', angle => {
    expect(scoreView(angle, 'third-base')).toBe(100);
    expect(viewDescription(angle)).toBe('Third base line view');
  });

  it.each([115, 130, 230, 245])('scores %i° as third-base wide band (70)', angle => {
    expect(scoreView(angle, 'third-base')).toBe(70);
  });

  it.each([45, 90, 135])('scores %i° as outfield core (100)', angle => {
    expect(scoreView(angle, 'outfield')).toBe(100);
  });

  it.each([0, 60, 90, 270, 330])('scores %i° outside third-base band (30)', angle => {
    expect(scoreView(angle, 'third-base')).toBe(30);
  });
});
