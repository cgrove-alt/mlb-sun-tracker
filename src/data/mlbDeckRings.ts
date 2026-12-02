/**
 * Curated architectural deck-ring manifests for all 30 MLB ballparks.
 *
 * Separates public seating into clean, non-overlapping concentric rings and
 * ballpark-authentic deck tabs while filtering non-public clutter (private
 * suites, wheelchair micro-markers, duplicate Fenway subdivision aliases, and
 * unrated SRO/patio boxes) out of the primary seating bowl. All filtered
 * sections remain 100% searchable in "Find your section" and resolve cleanly
 * via `resolvePrimarySectionId()`.
 */
import type { DetailedSection } from '../types/stadium-complete';
import type { StadiumStructure } from './stadiumStructures';

export interface DeckTabConfig {
  /** Stable deck identifier within the park (e.g. 'lower', 'club', 'upper', 'outfield'). */
  id: string;
  /** Full human-readable tab label (e.g. 'Field & Lower (100s)'). */
  label: string;
  /** Compact tab label for mobile pill strips (e.g. 'Field'). */
  shortLabel: string;
}

export interface RingConfig {
  /** Stable ring identifier within the park. */
  id: string;
  /** Which DeckTabConfig.id owns this ring. */
  deckId: string;
  /** Human-readable ring name. */
  label: string;
  /** Tier keys from STADIUM_STRUCTURES[parkId].tiers (or genericStructure) on this ring. */
  tierKeys: readonly string[];
  /**
   * Concentric radial band index from the field outward (0 = closest to field/wall).
   * Infield and outfield rings may share a `radialBand` when they wrap different arcs
   * around the field; the parametric bowl engine allocates strictly disjoint angular
   * intervals on each band so overlaps are mathematically impossible.
   */
  radialBand: number;
  /** True when this ring primarily occupies the outfield arc across LF–CF–RF. */
  outfield?: boolean;
}

export interface ParkDeckRingManifest {
  parkId: string;
  decks: readonly DeckTabConfig[];
  rings: readonly RingConfig[];
}

export const MLB_DECK_RINGS: Readonly<Record<string, ParkDeckRingManifest>> = {
  angels: {
    parkId: 'angels',
    decks: [
      { id: 'lower', label: 'Field & Terrace (100s–200s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club (300s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (400s–500s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Pavilions', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Lower Pavilions', tierKeys: ['leftPavilion', 'rightPavilion'], radialBand: 0, outfield: true },
      { id: 'terrace', deckId: 'lower', label: 'Terrace (200s)', tierKeys: ['terrace'], radialBand: 1 },
      { id: 'of-upper', deckId: 'outfield', label: 'RF Pavilion Upper', tierKeys: ['rightPavilionUpper'], radialBand: 1, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (300s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'loge', deckId: 'upper', label: '400 Level', tierKeys: ['loge'], radialBand: 3 },
      { id: 'view', deckId: 'upper', label: 'View (500s)', tierKeys: ['view'], radialBand: 4 },
    ],
  },

  astros: {
    parkId: 'astros',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield & Crawford', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'box', deckId: 'lower', label: 'Dugout & Diamond Club', tierKeys: ['box'], radialBand: 0 },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 1 },
      { id: 'of-lower', deckId: 'outfield', label: 'Crawford & RF', tierKeys: ['crawford', 'rightField'], radialBand: 1, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'of-upper', deckId: 'outfield', label: 'RF Terrace', tierKeys: ['rightFieldUpper'], radialBand: 2, outfield: true },
      { id: 'mezzanine', deckId: 'upper', label: 'Mezzanine (300s)', tierKeys: ['mezzanine'], radialBand: 3 },
      { id: 'upper', deckId: 'upper', label: 'Upper Deck (400s)', tierKeys: ['upper'], radialBand: 4 },
    ],
  },

  athletics: {
    parkId: 'athletics',
    decks: [
      { id: 'lower', label: 'Lower Bowl (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
    ],
    rings: [
      { id: 'lower', deckId: 'lower', label: 'Lower Bowl (100s)', tierKeys: ['first', 'home', 'third'], radialBand: 0 },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 1 },
    ],
  },

  bluejays: {
    parkId: 'bluejays',
    decks: [
      { id: 'lower', label: '100 Level', shortLabel: '100s' },
      { id: 'club', label: '200 Level Club', shortLabel: '200s' },
      { id: 'upper', label: '500 Level', shortLabel: '500s' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field Boxes', tierKeys: ['field'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield 100s', tierKeys: ['outfieldLower'], radialBand: 0, outfield: true },
      { id: 'lower', deckId: 'lower', label: '100 Level', tierKeys: ['lower'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: '200 Level', tierKeys: ['club', 'clubCorner'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: '500 Level', tierKeys: ['upper', 'upperHome'], radialBand: 3 },
    ],
  },

  braves: {
    parkId: 'braves',
    decks: [
      { id: 'lower', label: 'Field & 100s', shortLabel: 'Field' },
      { id: 'club', label: 'Club (200s)', shortLabel: '200s' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'boxes', deckId: 'lower', label: 'Field Boxes', tierKeys: ['clubBoxes', 'fieldBoxes', 'fieldInfield'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['homeRunPorch', 'chopHouse', 'pen'], radialBand: 0, outfield: true },
      { id: 'hundred', deckId: 'lower', label: '100 Level', tierKeys: ['hundred', 'executive', 'hundredCoverUnsourced', 'leftCorner', 'rightCorner'], radialBand: 1 },
      { id: 'twoHundred', deckId: 'club', label: '200 Level', tierKeys: ['twoHundred', 'twoHundredCorner', 'xfinityClub', 'terrace'], radialBand: 2 },
      { id: 'threeHundred', deckId: 'upper', label: 'Vista (300s)', tierKeys: ['threeHundred', 'vistaHome', 'threeCorner'], radialBand: 3 },
      { id: 'fourHundred', deckId: 'upper', label: 'Grandstand (400s)', tierKeys: ['fourHundred', 'fourHundredOpen'], radialBand: 4 },
    ],
  },

  brewers: {
    parkId: 'brewers',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'loge', label: 'Loge (200s)', shortLabel: 'Loge' },
      { id: 'upper', label: 'Club & Terrace (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Bleachers', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'RF Bleachers', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'loge', deckId: 'loge', label: 'Loge (200s)', tierKeys: ['loge'], radialBand: 1 },
      { id: 'club', deckId: 'upper', label: 'Club (300s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'terrace', deckId: 'upper', label: 'Terrace (400s)', tierKeys: ['terrace'], radialBand: 3 },
    ],
  },

  cardinals: {
    parkId: 'cardinals',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club & Loge (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Bleachers', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'boxes', deckId: 'lower', label: 'Field Boxes', tierKeys: ['cardinalsClub', 'fieldBoxes'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'hundred', deckId: 'lower', label: 'Field (100s)', tierKeys: ['hundred'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Club & Loge (200s)', tierKeys: ['clubLevel', 'loge'], radialBand: 2 },
      { id: 'pavilion', deckId: 'upper', label: 'Pavilion (300s)', tierKeys: ['pavilion', 'pavilionLeft'], radialBand: 3 },
      { id: 'terrace', deckId: 'upper', label: 'Terrace (400s)', tierKeys: ['terraceInfield', 'terrace'], radialBand: 4 },
    ],
  },

  cubs: {
    parkId: 'cubs',
    decks: [
      { id: 'lower', label: 'Field & Boxes (100s)', shortLabel: 'Field' },
      { id: 'terrace', label: 'Terrace (200s)', shortLabel: '200s' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Bleachers (500s)', shortLabel: 'Bleachers' },
    ],
    rings: [
      { id: 'boxes', deckId: 'lower', label: 'Club & Front Boxes', tierKeys: ['clubBox', 'box'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers (500s)', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 1 },
      { id: 'terrace', deckId: 'terrace', label: 'Terrace (200s)', tierKeys: ['terrace'], radialBand: 2 },
      { id: 'upperBox', deckId: 'upper', label: 'Upper Box (300s)', tierKeys: ['upperBox'], radialBand: 3 },
      { id: 'upperReserved', deckId: 'upper', label: 'Upper Reserved (400s)', tierKeys: ['upperReserved'], radialBand: 4 },
    ],
  },

  diamondbacks: {
    parkId: 'diamondbacks',
    decks: [
      { id: 'lower', label: 'Field & Lower (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
    ],
    rings: [
      { id: 'box', deckId: 'lower', label: 'Field Boxes', tierKeys: ['box'], radialBand: 0 },
      { id: 'lower', deckId: 'lower', label: 'Lower Bowl (100s)', tierKeys: ['lower'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper Deck (300s)', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  dodgers: {
    parkId: 'dodgers',
    decks: [
      { id: 'lower', label: 'Field & Clubs', shortLabel: 'Field' },
      { id: 'loge', label: 'Loge & Club', shortLabel: 'Loge' },
      { id: 'upper', label: 'Reserve & Top Deck', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Pavilions', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'clubs', deckId: 'lower', label: 'Dugout & Baseline Clubs', tierKeys: ['dugoutClub', 'baselineClub'], radialBand: 0 },
      { id: 'pavilion', deckId: 'outfield', label: 'Outfield Pavilions', tierKeys: ['pavilion'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field Level', tierKeys: ['field'], radialBand: 1 },
      { id: 'loge', deckId: 'loge', label: 'Loge Level', tierKeys: ['loge'], radialBand: 2 },
      { id: 'club', deckId: 'loge', label: 'Club Level', tierKeys: ['club'], radialBand: 3 },
      { id: 'lowerReserve', deckId: 'upper', label: 'Lower & Infield Reserve', tierKeys: ['infieldReserve', 'infieldReserveOpen', 'lowerReserve'], radialBand: 4 },
      { id: 'topReserve', deckId: 'upper', label: 'Reserve & Top Deck', tierKeys: ['reserve', 'topDeck'], radialBand: 5 },
    ],
  },

  giants: {
    parkId: 'giants',
    decks: [
      { id: 'lower', label: 'Lower (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'View (300s)', shortLabel: 'View' },
      { id: 'outfield', label: 'Bleachers & Arcade', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'lower', deckId: 'lower', label: 'Lower (100s)', tierKeys: ['lower'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 1 },
      { id: 'arcade', deckId: 'outfield', label: 'Arcade', tierKeys: ['arcade'], radialBand: 1, outfield: true },
      { id: 'view', deckId: 'upper', label: 'View (300s)', tierKeys: ['view'], radialBand: 2 },
    ],
  },

  guardians: {
    parkId: 'guardians',
    decks: [
      { id: 'lower', label: 'Lower (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (300s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (400s–500s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'lower', deckId: 'lower', label: 'Lower Bowl (100s)', tierKeys: ['first', 'home', 'third', 'leftCorner', 'rightCorner'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['leftField', 'rightField'], radialBand: 0, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (300s)', tierKeys: ['club', 'rightFieldClub'], radialBand: 1 },
      { id: 'upperBox', deckId: 'upper', label: 'Upper Boxes (400s)', tierKeys: ['upperBox'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper Reserved (500s)', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  mariners: {
    parkId: 'mariners',
    decks: [
      { id: 'lower', label: 'Main (100s)', shortLabel: 'Main' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'View (300s)', shortLabel: 'View' },
      { id: 'outfield', label: 'Bleachers', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field Boxes', tierKeys: ['field'], radialBand: 0 },
      { id: 'main', deckId: 'lower', label: 'Main (100s)', tierKeys: ['main'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Terrace Club (200s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers', tierKeys: ['bleachers'], radialBand: 2, outfield: true },
      { id: 'view', deckId: 'upper', label: 'View (300s)', tierKeys: ['view'], radialBand: 3 },
    ],
  },

  marlins: {
    parkId: 'marlins',
    decks: [
      { id: 'lower', label: 'Field & Boxes', shortLabel: 'Field' },
      { id: 'club', label: '200 Level', shortLabel: '200s' },
      { id: 'upper', label: '300 Level', shortLabel: '300s' },
      { id: 'outfield', label: 'Home Run Porch', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'box', deckId: 'lower', label: 'Field Boxes', tierKeys: ['box'], radialBand: 0 },
      { id: 'field', deckId: 'lower', label: 'Field Level', tierKeys: ['field'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: '200 Level', tierKeys: ['club'], radialBand: 2 },
      { id: 'porch', deckId: 'outfield', label: 'Home Run Porch', tierKeys: ['porch'], radialBand: 2, outfield: true },
      { id: 'upper', deckId: 'upper', label: '300 Level', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  mets: {
    parkId: 'mets',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Sterling & Excelsior (200s–300s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Promenade (400s–500s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'fieldBox', deckId: 'lower', label: 'Field Boxes', tierKeys: ['fieldBox'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['leftOutfield', 'rightOutfield'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 1 },
      { id: 'sterling', deckId: 'club', label: 'Sterling (200s)', tierKeys: ['sterling'], radialBand: 2 },
      { id: 'excelsior', deckId: 'club', label: 'Excelsior (300s)', tierKeys: ['excelsior'], radialBand: 3 },
      { id: 'fourHundred', deckId: 'upper', label: '400 Level', tierKeys: ['fourHundred'], radialBand: 4 },
      { id: 'promenade', deckId: 'upper', label: 'Promenade (500s)', tierKeys: ['promenade'], radialBand: 5 },
    ],
  },

  nationals: {
    parkId: 'nationals',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club & Mezz (200s)', shortLabel: '200s' },
      { id: 'upper', label: 'Gallery (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield & Pavilion', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'clubs', deckId: 'lower', label: 'Terra & Diamond Club', tierKeys: ['terraClub', 'diamondClub'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield (100s)', tierKeys: ['outfield', 'rightField'], radialBand: 0, outfield: true },
      { id: 'hundred', deckId: 'lower', label: 'Field (100s)', tierKeys: ['hundred'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Club & Mezzanine (200s)', tierKeys: ['clubLevel', 'mezzanine', 'terrace'], radialBand: 2 },
      { id: 'pavilion', deckId: 'outfield', label: 'Scoreboard Pavilion', tierKeys: ['pavilion', 'pavilionCoverUnsourced'], radialBand: 2, outfield: true },
      { id: 'gallery', deckId: 'upper', label: 'Gallery (300s)', tierKeys: ['gallery'], radialBand: 3 },
      { id: 'upperGallery', deckId: 'upper', label: 'Upper Gallery (400s)', tierKeys: ['upperGallery'], radialBand: 4 },
    ],
  },

  orioles: {
    parkId: 'orioles',
    decks: [
      { id: 'lower', label: 'Field & Terrace', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Bleachers', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field Level', tierKeys: ['field', 'rightCorner'], radialBand: 0 },
      { id: 'terrace', deckId: 'lower', label: 'Terrace Level', tierKeys: ['terrace', 'terraceHome'], radialBand: 1 },
      { id: 'bleachers', deckId: 'outfield', label: 'RF Bleachers', tierKeys: ['bleachers'], radialBand: 1, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['clubLevel', 'clubOpen'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper (300s)', tierKeys: ['upper', 'upperShort'], radialBand: 3 },
    ],
  },

  padres: {
    parkId: 'padres',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Terrace (200s)', shortLabel: '200s' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: '300s' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'vip', deckId: 'lower', label: 'Lexus & Field VIP', tierKeys: ['lexusClub', 'fieldVip'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield Lower', tierKeys: ['leftLower', 'rightLower'], radialBand: 0, outfield: true },
      { id: 'hundred', deckId: 'lower', label: 'Field (100s)', tierKeys: ['hundred', 'hundredCoverUnsourced'], radialBand: 1 },
      { id: 'terrace', deckId: 'club', label: 'Terrace (200s)', tierKeys: ['terraceVip', 'terraceInfieldOpen', 'terrace'], radialBand: 2 },
      { id: 'of-upper', deckId: 'outfield', label: 'Outfield Upper', tierKeys: ['leftReserved', 'rightUpper'], radialBand: 2, outfield: true },
      { id: 'upper', deckId: 'upper', label: 'Upper (300s)', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  phillies: {
    parkId: 'phillies',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Hall of Fame (200s)', shortLabel: '200s' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'boxes', deckId: 'lower', label: 'Dugout & Diamond Club', tierKeys: ['dugoutBox', 'diamond'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield (100s)', tierKeys: ['leftField', 'rightField'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field', 'fieldCoverUnsourced', 'homePlate'], radialBand: 1 },
      { id: 'twoHundred', deckId: 'club', label: '200 Level & Club', tierKeys: ['twoHundred'], radialBand: 2 },
      { id: 'of-200', deckId: 'outfield', label: 'Outfield 200s', tierKeys: ['leftField200', 'rightField200', 'bleachers'], radialBand: 2, outfield: true },
      { id: 'threeHundred', deckId: 'upper', label: '300 Level', tierKeys: ['threeHundred', 'rightField300'], radialBand: 3 },
      { id: 'terrace', deckId: 'upper', label: 'Terrace Deck (400s)', tierKeys: ['terrace'], radialBand: 4 },
    ],
  },

  pirates: {
    parkId: 'pirates',
    decks: [
      { id: 'lower', label: 'Field & 100s', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Grandstand (300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field Level', tierKeys: ['field'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield Lower', tierKeys: ['leftCorner', 'rightField'], radialBand: 0, outfield: true },
      { id: 'hundred', deckId: 'lower', label: '100 Level Boxes', tierKeys: ['hundred'], radialBand: 1 },
      { id: 'bleachers', deckId: 'outfield', label: 'LF Bleachers', tierKeys: ['bleachers'], radialBand: 1, outfield: true },
      { id: 'club', deckId: 'club', label: 'Baseball Club (200s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'rooftop', deckId: 'outfield', label: 'LF Rooftop', tierKeys: ['rooftop'], radialBand: 2, outfield: true },
      { id: 'upper', deckId: 'upper', label: 'Grandstand (300s)', tierKeys: ['upper', 'upperHome'], radialBand: 3 },
    ],
  },

  rangers: {
    parkId: 'rangers',
    decks: [
      { id: 'lower', label: 'Field & Main (100s)', shortLabel: 'Lower' },
      { id: 'club', label: '200 Level Club', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field Boxes', tierKeys: ['field', 'clubSuite'], radialBand: 0 },
      { id: 'lower', deckId: 'lower', label: 'Main Concourse (100s)', tierKeys: ['lower'], radialBand: 1 },
      { id: 'of-lower', deckId: 'outfield', label: 'Outfield (100s)', tierKeys: ['outfieldLower'], radialBand: 1, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper (300s)', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  rays: {
    parkId: 'rays',
    decks: [
      { id: 'lower', label: 'Field & Lower (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Home Plate Boxes', tierKeys: ['field'], radialBand: 0 },
      { id: 'lower', deckId: 'lower', label: 'Lower Level (100s)', tierKeys: ['lower'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Club Level', tierKeys: ['club'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper Level (300s)', tierKeys: ['upper'], radialBand: 3 },
    ],
  },

  redsox: {
    parkId: 'redsox',
    decks: [
      { id: 'lower', label: 'Field Box', shortLabel: 'Field' },
      { id: 'loge', label: 'Loge & Grandstand', shortLabel: 'Loge/GS' },
      { id: 'pavilion', label: 'Pavilion & Roof', shortLabel: 'Pavilion' },
      { id: 'outfield', label: 'Monster & Bleachers', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'fieldBox', deckId: 'lower', label: 'Field & RF Box', tierKeys: ['fieldBox', 'rightFieldBox'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'logeBox', deckId: 'loge', label: 'Loge Box', tierKeys: ['logeBox'], radialBand: 1 },
      { id: 'monster', deckId: 'outfield', label: 'Green Monster', tierKeys: ['monster'], radialBand: 1, outfield: true },
      { id: 'grandstand', deckId: 'loge', label: 'Grandstand', tierKeys: ['grandstand'], radialBand: 2 },
      { id: 'pavilionBox', deckId: 'pavilion', label: 'Pavilion Box & Roof', tierKeys: ['pavilionBox', 'pavilionClub', 'pavilionReserved', 'roofBox'], radialBand: 3 },
      { id: 'auraPavilion', deckId: 'pavilion', label: 'Aura Pavilion', tierKeys: ['auraPavilion'], radialBand: 4 },
    ],
  },

  reds: {
    parkId: 'reds',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club (200s–300s)', shortLabel: 'Club' },
      { id: 'upper', label: 'View (400s–500s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'diamond', deckId: 'lower', label: 'Diamond Seats', tierKeys: ['diamond'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['leftField', 'rightField'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['first', 'home', 'third', 'thirdCoverUnsourced'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Club (200s–300s)', tierKeys: ['twoHundred', 'club', 'clubCoverUnsourced'], radialBand: 2 },
      { id: 'fourHundred', deckId: 'upper', label: '400 Level', tierKeys: ['fourHundred', 'fourHundredFront'], radialBand: 3 },
      { id: 'view', deckId: 'upper', label: 'View (500s)', tierKeys: ['upperFirst', 'upperThird'], radialBand: 4 },
    ],
  },

  rockies: {
    parkId: 'rockies',
    decks: [
      { id: 'lower', label: 'Field (100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Club (200s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield & Rockpile', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field', 'fieldHome', 'leftCorner', 'rightCorner'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['leftStands', 'rightBleachers'], radialBand: 0, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (200s)', tierKeys: ['club'], radialBand: 1 },
      { id: 'rockpile', deckId: 'outfield', label: 'Rockpile', tierKeys: ['rockpile'], radialBand: 1, outfield: true },
      { id: 'upperFront', deckId: 'upper', label: 'Upper Front (300s)', tierKeys: ['upperFront', 'rightReserve'], radialBand: 2 },
      { id: 'upperBack', deckId: 'upper', label: 'Upper Back (300s)', tierKeys: ['upperBack'], radialBand: 3 },
    ],
  },

  royals: {
    parkId: 'royals',
    decks: [
      { id: 'lower', label: 'Field & Plaza (100s–200s)', shortLabel: 'Field' },
      { id: 'club', label: 'Loge (300s)', shortLabel: 'Loge' },
      { id: 'upper', label: 'Upper (400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['outfield'], radialBand: 0, outfield: true },
      { id: 'plaza', deckId: 'lower', label: 'Plaza (200s)', tierKeys: ['plaza', 'plazaCorner', 'plazaOpen'], radialBand: 1 },
      { id: 'loge', deckId: 'club', label: 'Loge (300s)', tierKeys: ['loge'], radialBand: 2 },
      { id: 'upper', deckId: 'upper', label: 'Upper (400s)', tierKeys: ['upper'], radialBand: 3 },
      { id: 'upperTop', deckId: 'upper', label: 'Upper Back (400s)', tierKeys: ['upperTop'], radialBand: 4 },
    ],
  },

  tigers: {
    parkId: 'tigers',
    decks: [
      { id: 'lower', label: 'Lower & Den (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Mezzanine (200s)', shortLabel: 'Mezz' },
      { id: 'upper', label: 'Upper (300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'hpc', deckId: 'lower', label: 'Home Plate Club', tierKeys: ['homePlateClub'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'LF Pavilion & RF Bleachers', tierKeys: ['leftField', 'rightField'], radialBand: 0, outfield: true },
      { id: 'lower', deckId: 'lower', label: 'Lower Bowl (100s)', tierKeys: ['home', 'first', 'third', 'firstCorner', 'leftCorner'], radialBand: 1 },
      { id: 'kaline', deckId: 'outfield', label: "Kaline's Corner", tierKeys: ['kaline'], radialBand: 1, outfield: true },
      { id: 'den', deckId: 'lower', label: 'Tiger Den & Terraces', tierKeys: ['tigerDen', 'terrace'], radialBand: 2 },
      { id: 'mezzanine', deckId: 'club', label: 'Mezzanine (200s)', tierKeys: ['mezzanine'], radialBand: 3 },
      { id: 'upper', deckId: 'upper', label: 'Upper Deck (300s)', tierKeys: ['upper', 'upperCorner'], radialBand: 4 },
    ],
  },

  twins: {
    parkId: 'twins',
    decks: [
      { id: 'lower', label: 'Field & 100s', shortLabel: 'Lower' },
      { id: 'club', label: 'Club', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (200s–300s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield & Porch', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'box', deckId: 'lower', label: 'Field Boxes', tierKeys: ['box'], radialBand: 0 },
      { id: 'of-lower', deckId: 'outfield', label: 'Bleachers & Cove', tierKeys: ['bleachers', 'cove', 'rightField'], radialBand: 0, outfield: true },
      { id: 'infield', deckId: 'lower', label: 'Infield & Corners (100s)', tierKeys: ['infield', 'corner'], radialBand: 1 },
      { id: 'club', deckId: 'club', label: 'Delta SKY360 Club', tierKeys: ['club', 'clubCoverUnsourced', 'clubOpen'], radialBand: 2 },
      { id: 'of-200', deckId: 'outfield', label: 'Home Run Porch (200s)', tierKeys: ['porch', 'rightFieldDeck'], radialBand: 2, outfield: true },
      { id: 'terrace', deckId: 'upper', label: 'Terrace (200s)', tierKeys: ['terrace'], radialBand: 3 },
      { id: 'of-300', deckId: 'outfield', label: 'Porch Upper (300s)', tierKeys: ['porchUpper'], radialBand: 3, outfield: true },
      { id: 'view', deckId: 'upper', label: 'View (300s)', tierKeys: ['view'], radialBand: 4 },
    ],
  },

  whitesox: {
    parkId: 'whitesox',
    decks: [
      { id: 'lower', label: 'Lower (100s)', shortLabel: 'Lower' },
      { id: 'club', label: 'Club (300s)', shortLabel: 'Club' },
      { id: 'upper', label: 'Upper (500s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Outfield', shortLabel: 'Outfield' },
    ],
    rings: [
      { id: 'lower', deckId: 'lower', label: 'Lower Box (100s)', tierKeys: ['lowerBox'], radialBand: 0 },
      { id: 'of', deckId: 'outfield', label: 'Outfield', tierKeys: ['leftField', 'rightField'], radialBand: 0, outfield: true },
      { id: 'club', deckId: 'club', label: 'Club (300s)', tierKeys: ['club'], radialBand: 1 },
      { id: 'upper', deckId: 'upper', label: 'Upper Deck (500s)', tierKeys: ['upper'], radialBand: 2 },
    ],
  },

  yankees: {
    parkId: 'yankees',
    decks: [
      { id: 'lower', label: 'Field (000s–100s)', shortLabel: 'Field' },
      { id: 'club', label: 'Main (200s)', shortLabel: 'Main' },
      { id: 'upper', label: 'Upper (300s–400s)', shortLabel: 'Upper' },
      { id: 'outfield', label: 'Bleachers', shortLabel: 'Bleachers' },
    ],
    rings: [
      { id: 'legends', deckId: 'lower', label: 'Legends (000s)', tierKeys: ['legends'], radialBand: 0 },
      { id: 'bleachers', deckId: 'outfield', label: 'Bleachers', tierKeys: ['bleachers'], radialBand: 0, outfield: true },
      { id: 'field', deckId: 'lower', label: 'Field (100s)', tierKeys: ['field'], radialBand: 1 },
      { id: 'main', deckId: 'club', label: 'Main (200s)', tierKeys: ['main'], radialBand: 2 },
      { id: 'terrace', deckId: 'upper', label: 'Terrace (300s)', tierKeys: ['terrace'], radialBand: 3 },
      { id: 'grandstand', deckId: 'upper', label: 'Grandstand (400s)', tierKeys: ['grandstand'], radialBand: 4 },
    ],
  },
};

const FENWAY_ALIAS_RE = /^(?:D|H|FBC)(\d+)$/;
const YANKEES_STANDING_PREFIX_RE = /^S(\d{3}[A-Z]*)$/;

/**
 * True when a section is non-public clutter or a duplicate-footprint micro-marker
 * excluded from the primary architectural seating rings (while remaining searchable
 * via "Find your section").
 */
export function isExcludedFromPrimaryBowl(
  parkId: string,
  section: Pick<DetailedSection, 'id' | 'level'>,
  tierKey: string | null,
  allSectionIds: ReadonlySet<string>,
): boolean {
  if (!tierKey) return true;
  if (tierKey === 'suite' || tierKey === 'wheelchair') return true;
  if (section.level === 'suite' || section.level === 'standing') return true;

  const id = section.id;

  // Fenway Field Box subdivision aliases (D13, H39, FBC29) share exact footprints with F*.
  if (parkId === 'redsox' && FENWAY_ALIAS_RE.test(id)) {
    return true;
  }

  // Yankee Stadium standing/suite strip overlays (S122A, S122B, S117BC).
  if (parkId === 'yankees' && YANKEES_STANDING_PREFIX_RE.test(id)) {
    return true;
  }

  // Wheelchair (W) and standing (S) micro-markers that duplicate a parent section
  // (e.g. Yankees 120AW -> 120A, 105S -> 105, Phillies RBW -> RB).
  // Preserves real sections like Dodgers Reserve "59RS" (no "59R" parent) and single-letter "S".
  if (id.length >= 3 && (id.endsWith('W') || id.endsWith('S'))) {
    const parent = id.slice(0, -1);
    if (allSectionIds.has(parent)) return true;
  }

  return false;
}

/**
 * True when a section belongs in the primary architectural bowl and spatial grid.
 */
export function isPrimaryPublicSection(
  parkId: string,
  section: Pick<DetailedSection, 'id' | 'level'>,
  structure: StadiumStructure,
  allSectionIds: ReadonlySet<string>,
): boolean {
  const tierKey = structure.tierOf(section.id);
  return !isExcludedFromPrimaryBowl(parkId, section, tierKey, allSectionIds);
}

/**
 * If a fan searches for an excluded alias/micro-marker (e.g. Fenway "D15" or
 * Yankees "120AW"), resolve it to its parent wedge ID so the bowl map highlights
 * the exact physical area while the section card shows the fan's requested ID.
 */
export function resolvePrimarySectionId(
  parkId: string,
  sectionId: string,
  primaryIds: ReadonlySet<string>,
): string | undefined {
  if (primaryIds.has(sectionId)) return sectionId;

  if (parkId === 'redsox') {
    const m = FENWAY_ALIAS_RE.exec(sectionId);
    if (m && primaryIds.has(`F${m[1]}`)) return `F${m[1]}`;
  }

  if (parkId === 'yankees') {
    const m = YANKEES_STANDING_PREFIX_RE.exec(sectionId);
    if (m) {
      const base = m[1];
      if (primaryIds.has(base)) return base;
      const digits = base.match(/^\d{3}/)?.[0];
      if (digits && primaryIds.has(digits)) return digits;
      if (digits && primaryIds.has(`${digits}A`)) return `${digits}A`;
      if (digits && primaryIds.has(`${digits}B`)) return `${digits}B`;
    }
  }

  if (sectionId.length >= 3 && (sectionId.endsWith('W') || sectionId.endsWith('S'))) {
    const parent = sectionId.slice(0, -1);
    if (primaryIds.has(parent)) return parent;
  }

  return undefined;
}

/**
 * Build a clean fallback manifest if a custom/unlisted park is ever passed.
 */
export function getParkDeckRingManifest(
  parkId: string,
  structure: StadiumStructure,
): ParkDeckRingManifest {
  const existing = MLB_DECK_RINGS[parkId];
  if (existing) return existing;

  const sortedTiers = Object.entries(structure.tiers)
    .filter(([key]) => key !== 'suite' && key !== 'wheelchair')
    .sort((a, b) => a[1].stand.frontRowHeightFt - b[1].stand.frontRowHeightFt);

  const decks: DeckTabConfig[] = sortedTiers.map(([key, tier]) => ({
    id: key,
    label: tier.label,
    shortLabel: tier.label.split(' ')[0],
  }));

  const rings: RingConfig[] = sortedTiers.map(([key, tier], idx) => ({
    id: key,
    deckId: key,
    label: tier.label,
    tierKeys: [key],
    radialBand: idx,
  }));

  return { parkId, decks, rings };
}
