/**
 * The direction each MiLB park faces: the compass bearing from home plate to
 * center field, measured 2026-11-23 for the 2025 season's parks.
 *
 * Reproduce with scripts/measureMilbOrientation.py (its header has the method
 * and how well it does on MLB parks measured another way). Every photo fit was
 * also looked at with the direction drawn on it.
 *
 * - `photo`: a regulation infield fitted to two USGS aerial photos, centered
 *   on the pitcher's mound (`mound`, latitude and longitude). The value is the
 *   better match's; each source shows both with their scores.
 * - `satellite`: the same fit on Sentinel-2 images, for parks no photo shows
 *   (new in 2025, or in Canada) and those where neither photo is a clear
 *   match. The value is the median date's. ±8° because, where four dates agree
 *   within 12° of each other, their median is within 8° of the known direction
 *   at 85 of 86 parks (9 MLB, 77 MiLB), and 8.5° off at worst.
 * - `gis-measured`: shared MLB venue measured directly on high-resolution NAIP
 *   orthophoto via `src/data/orientationMeasurements.ts` (±1.5°), overriding
 *   the coarser ±5° automated MiLB template fit so both tenants agree.
 */
export interface MilbFieldDirection {
  orientation: number;
  precisionDeg: number;
  method: 'photo' | 'satellite' | 'gis-measured' | 'unverified';
  mound: [number, number];
  source: string;
}

export const MILB_FIELD_DIRECTIONS: Record<string, MilbFieldDirection> = {
  'buffalo-bisons': { orientation: 157, precisionDeg: 5, method: 'photo', mound: [42.88060, -78.87385], source: 'NAIP 157° (0.96), USGS 156° (0.91); Sentinel-2 2025 159°.' },
  'charlotte-knights': { orientation: 82, precisionDeg: 5, method: 'photo', mound: [35.22838, -80.84888], source: 'NAIP 82° (0.91), USGS 83° (0.84); Sentinel-2 2025 83°.' },
  'columbus-clippers': { orientation: 133, precisionDeg: 5, method: 'photo', mound: [39.96879, -83.01131], source: 'NAIP 133° (0.91), USGS 133° (0.86); Sentinel-2 2025 135°.' },
  'durham-bulls': { orientation: 73, precisionDeg: 5, method: 'photo', mound: [35.99166, -78.90426], source: 'NAIP 73° (0.95), USGS 72° (0.87); Sentinel-2 2025 74°.' },
  'gwinnett-stripers': { orientation: 118, precisionDeg: 5, method: 'photo', mound: [34.04069, -83.99267], source: 'NAIP 119° (0.83), USGS 118° (0.85); Sentinel-2 2025 120°.' },
  'indianapolis-indians': { orientation: 55, precisionDeg: 5, method: 'photo', mound: [39.76463, -86.16886], source: 'NAIP 55° (0.94), USGS 53° (0.88); Sentinel-2 2025 55°.' },
  'iowa-cubs': { orientation: 36, precisionDeg: 5, method: 'photo', mound: [41.58004, -93.61610], source: 'NAIP 36° (0.96), USGS 35° (0.89); Sentinel-2 2025 37°.' },
  'jacksonville-jumbo-shrimp': { orientation: 68, precisionDeg: 5, method: 'photo', mound: [30.32496, -81.64305], source: 'NAIP 67° (0.70), USGS 68° (0.78); Sentinel-2 2025 65°.' },
  'lehigh-valley-ironpigs': { orientation: 50, precisionDeg: 5, method: 'photo', mound: [40.62575, -75.45276], source: 'NAIP 50° (0.88), USGS 50° (0.88); Sentinel-2 2025 48°.' },
  'louisville-bats': { orientation: 15, precisionDeg: 5, method: 'photo', mound: [38.25630, -85.74461], source: 'NAIP 14° (0.77), USGS 15° (0.83); Sentinel-2 2025 14°.' },
  'memphis-redbirds': { orientation: 68, precisionDeg: 5, method: 'photo', mound: [35.14288, -90.04945], source: 'NAIP 68° (0.90), USGS 68° (0.84); Sentinel-2 2025 72°.' },
  'nashville-sounds': { orientation: 150, precisionDeg: 8, method: 'satellite', mound: [36.17285, -86.78488], source: 'Sentinel-2 2025, 4 dates, 149–155°, median 150.5° (all 13 clear dates: 151°). Neither photo is a clear match: NAIP 152° (0.67), USGS 315° (0.66).' },
  'norfolk-tides': { orientation: 135, precisionDeg: 5, method: 'photo', mound: [36.84282, -76.27899], source: 'NAIP 135° (0.93), USGS 137° (0.84); Sentinel-2 2025 136°.' },
  'omaha-storm-chasers': { orientation: 47, precisionDeg: 5, method: 'photo', mound: [41.15163, -96.10675], source: 'NAIP 47° (0.95), USGS 227° (0.26); the USGS photo is older than the park; Sentinel-2 2025 49°.' },
  'rochester-red-wings': { orientation: 68, precisionDeg: 5, method: 'photo', mound: [43.15824, -77.61989], source: 'NAIP 68° (0.93), USGS 69° (0.88); Sentinel-2 2025 69°.' },
  'scranton-railriders': { orientation: 44, precisionDeg: 5, method: 'photo', mound: [41.36037, -75.68404], source: 'NAIP 44° (0.95), USGS 45° (0.83); Sentinel-2 2025 40°.' },
  'st-paul-saints': { orientation: 102, precisionDeg: 5, method: 'photo', mound: [44.95090, -93.08452], source: 'NAIP 102° (0.93), USGS 102° (0.88); Sentinel-2 2025 103°.' },
  'syracuse-mets': { orientation: 1, precisionDeg: 5, method: 'photo', mound: [43.07897, -76.16536], source: 'NAIP 1° (0.94), USGS 359° (0.89); Sentinel-2 2025 181°.' },
  'toledo-mud-hens': { orientation: 86, precisionDeg: 5, method: 'photo', mound: [41.64856, -83.53889], source: 'NAIP 86° (0.94), USGS 87° (0.79); Sentinel-2 2025 88°.' },
  'worcester-red-sox': { orientation: 49, precisionDeg: 5, method: 'photo', mound: [42.25715, -71.80021], source: 'NAIP 49° (0.93), USGS 49° (0.68); Sentinel-2 2025 52°.' },
  'albuquerque-isotopes': { orientation: 45, precisionDeg: 5, method: 'photo', mound: [35.06966, -106.62940], source: 'NAIP 45° (0.91), USGS 43° (0.86); Sentinel-2 2025 46°.' },
  'el-paso-chihuahuas': { orientation: 34, precisionDeg: 5, method: 'photo', mound: [31.75888, -106.49276], source: 'NAIP 34° (0.92), USGS 45° (0.30); the USGS photo is older than the park; Sentinel-2 2025 37°.' },
  'las-vegas-aviators': { orientation: 43, precisionDeg: 5, method: 'photo', mound: [36.15267, -115.32984], source: 'NAIP 43° (0.87), USGS 43° (0.88); Sentinel-2 2025 47°.' },
  'oklahoma-city-dodgers': { orientation: 54, precisionDeg: 5, method: 'photo', mound: [35.46497, -97.50808], source: 'NAIP 54° (0.95), USGS 55° (0.87); Sentinel-2 2025 57°.' },
  'reno-aces': { orientation: 25, precisionDeg: 5, method: 'photo', mound: [39.52852, -119.80828], source: 'NAIP 25° (0.95), USGS 25° (0.86); Sentinel-2 2025 25°.' },
  'round-rock-express': { orientation: 43, precisionDeg: 5, method: 'photo', mound: [30.52746, -97.63037], source: 'NAIP 43° (0.93), USGS 43° (0.87); Sentinel-2 2025 43°.' },
  'sacramento-river-cats': { orientation: 47, precisionDeg: 1.5, method: 'gis-measured', mound: [38.58032, -121.51389], source: 'Shared MLB venue (Sutter Health Park / athletics): GIS-measured 47° ±1.5° on USGS NAIP orthoimage m_3812128_ne_10_060_20220621 (see src/data/orientationMeasurements.ts); automated MiLB fit: NAIP 45° (0.93), USGS 46° (0.81), Sentinel-2 2025 47°.' },
  'salt-lake-bees': { orientation: 99, precisionDeg: 8, method: 'satellite', mound: [40.54967, -112.02250], source: 'Sentinel-2 2025, 29 dates, median 99°; OSM way 1415050104 (field outline) 97°. The photos are older than the park.' },
  'sugar-land-space-cowboys': { orientation: 126, precisionDeg: 5, method: 'photo', mound: [29.62274, -95.64717], source: 'NAIP 126° (0.94), USGS 127° (0.81); Sentinel-2 2025 128°.' },
  'tacoma-rainiers': { orientation: 31, precisionDeg: 5, method: 'photo', mound: [47.23797, -122.49763], source: 'NAIP 31° (0.93), USGS 31° (0.88); Sentinel-2 2025 31°.' },
  'akron-rubberducks': { orientation: 354, precisionDeg: 5, method: 'photo', mound: [41.07793, -81.52219], source: 'NAIP 354° (0.91), USGS 355° (0.87); Sentinel-2 2025 354°.' },
  'altoona-curve': { orientation: 172, precisionDeg: 5, method: 'photo', mound: [40.47397, -78.39476], source: 'NAIP 172° (0.89), USGS 173° (0.89); Sentinel-2 2025 171°.' },
  'binghamton-rumble-ponies': { orientation: 32, precisionDeg: 5, method: 'photo', mound: [42.10277, -75.90502], source: 'NAIP 32° (0.86), USGS 32° (0.80); Sentinel-2 2025 37°.' },
  'bowie-baysox': { orientation: 25, precisionDeg: 5, method: 'photo', mound: [38.94547, -76.70933], source: 'NAIP 25° (0.92), USGS 25° (0.66); Sentinel-2 2025 26°.' },
  'erie-seawolves': { orientation: 17, precisionDeg: 5, method: 'photo', mound: [42.12697, -80.08026], source: 'NAIP 17° (0.89), USGS 18° (0.85); Sentinel-2 2025 18°.' },
  'harrisburg-senators': { orientation: 175, precisionDeg: 5, method: 'photo', mound: [40.25644, -76.88996], source: 'NAIP 175° (0.96), USGS 176° (0.90); Sentinel-2 2025 174°.' },
  'hartford-yard-goats': { orientation: 103, precisionDeg: 5, method: 'photo', mound: [41.77159, -72.67430], source: 'NAIP 103° (0.91), USGS 102° (0.87); Sentinel-2 2025 104°.' },
  'new-hampshire-fisher-cats': { orientation: 38, precisionDeg: 5, method: 'photo', mound: [42.98118, -71.46647], source: 'NAIP 38° (0.95), USGS 37° (0.85); Sentinel-2 2025 42°.' },
  'portland-sea-dogs': { orientation: 14, precisionDeg: 5, method: 'photo', mound: [43.65664, -70.27826], source: 'NAIP 14° (0.91), USGS 14° (0.84).' },
  'reading-fightin-phils': { orientation: 39, precisionDeg: 5, method: 'photo', mound: [40.36523, -75.93400], source: 'NAIP 39° (0.95), USGS 40° (0.90); Sentinel-2 2025 38°.' },
  'richmond-flying-squirrels': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [37.56944, -77.46444], source: 'CarMax Park (opened 2026, Richmond, VA, replacing The Diamond); coordinates from ballpark site, home-to-CF axis pending aerial survey.' },
  'somerset-patriots': { orientation: 125, precisionDeg: 5, method: 'photo', mound: [40.56081, -74.55329], source: 'NAIP 125° (0.91), USGS 125° (0.85).' },
  'birmingham-barons': { orientation: 104, precisionDeg: 5, method: 'photo', mound: [33.50763, -86.81090], source: 'NAIP 104° (0.94), USGS 104° (0.79); Sentinel-2 2025 104°.' },
  'biloxi-shuckers': { orientation: 135, precisionDeg: 5, method: 'photo', mound: [30.39569, -88.89337], source: 'NAIP 135° (0.94), USGS 137° (0.83); Sentinel-2 2025 130°.' },
  'chattanooga-lookouts': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [35.02602, -85.32085], source: 'Erlanger Park (opened 2026, Chattanooga, TN, replacing AT&T Field); coordinates from ballpark site, home-to-CF axis pending aerial survey.' },
  'columbus-clingstones': { orientation: 88, precisionDeg: 8, method: 'satellite', mound: [32.45233, -84.99181], source: 'Sentinel-2 2025, 7 dates, median 88°. NAIP 2023 (92°) is from before the rebuild.' },
  'montgomery-biscuits': { orientation: 14, precisionDeg: 5, method: 'photo', mound: [32.38208, -86.31060], source: 'NAIP 14° (0.89), USGS 13° (0.68); Sentinel-2 2025 13°.' },
  'pensacola-blue-wahoos': { orientation: 124, precisionDeg: 5, method: 'photo', mound: [30.40445, -87.21850], source: 'NAIP 124° (0.88), USGS 344° (0.62); the USGS photo is a poor match; Sentinel-2 2025 123°.' },
  'rocket-city-trash-pandas': { orientation: 121, precisionDeg: 5, method: 'photo', mound: [34.68399, -86.72501], source: 'NAIP 121° (0.61), USGS 121° (0.84); Sentinel-2 2025 124°.' },
  'knoxville-smokies': { orientation: 142, precisionDeg: 8, method: 'satellite', mound: [35.97231, -83.91460], source: 'Sentinel-2 2025, 6 dates, 140–145°, median 142°. The photos are older than the park.' },
  'amarillo-sod-poodles': { orientation: 54, precisionDeg: 5, method: 'photo', mound: [35.20554, -101.83133], source: 'NAIP 54° (0.95), USGS 53° (0.87); Sentinel-2 2025 52°.' },
  'arkansas-travelers': { orientation: 146, precisionDeg: 5, method: 'photo', mound: [34.75549, -92.27254], source: 'NAIP 146° (0.92), USGS 145° (0.86); Sentinel-2 2025 145°.' },
  'corpus-christi-hooks': { orientation: 44, precisionDeg: 5, method: 'photo', mound: [27.80963, -97.39966], source: 'NAIP 44° (0.89), USGS 42° (0.75); Sentinel-2 2025 43°.' },
  'frisco-roughriders': { orientation: 46, precisionDeg: 5, method: 'photo', mound: [33.09826, -96.81987], source: 'NAIP 46° (0.95), USGS 47° (0.85); Sentinel-2 2025 47°.' },
  'midland-rockhounds': { orientation: 120, precisionDeg: 5, method: 'photo', mound: [31.98731, -102.15577], source: 'NAIP 120° (0.94), USGS 121° (0.80); Sentinel-2 2025 121°.' },
  'northwest-arkansas-naturals': { orientation: 57, precisionDeg: 5, method: 'photo', mound: [36.15972, -94.19467], source: 'NAIP 58° (0.65), USGS 57° (0.80); Sentinel-2 2025 58°.' },
  'san-antonio-missions': { orientation: 134, precisionDeg: 5, method: 'photo', mound: [29.40929, -98.60131], source: 'NAIP 134° (0.88), USGS 133° (0.88); Sentinel-2 2025 137°.' },
  'springfield-cardinals': { orientation: 46, precisionDeg: 5, method: 'photo', mound: [37.21131, -93.27975], source: 'NAIP 46° (0.93), USGS 43° (0.88); Sentinel-2 2025 43°.' },
  'tulsa-drillers': { orientation: 158, precisionDeg: 5, method: 'photo', mound: [36.16039, -95.98816], source: 'NAIP 158° (0.77), USGS 157° (0.75); Sentinel-2 2025 157°.' },
  'wichita-wind-surge': { orientation: 43, precisionDeg: 5, method: 'photo', mound: [37.68161, -97.34571], source: 'NAIP 43° (0.90), USGS 315° (0.41); the USGS photo is older than the park; Sentinel-2 2025 52°.' },
  'aberdeen-ironbirds': { orientation: 102, precisionDeg: 5, method: 'photo', mound: [39.53085, -76.18580], source: 'NAIP 99° (0.84), USGS 102° (0.85); Sentinel-2 2025 100°.' },
  'asheville-tourists': { orientation: 143, precisionDeg: 5, method: 'photo', mound: [35.58751, -82.54955], source: 'NAIP 143° (0.90), USGS 143° (0.86).' },
  'bowling-green-hot-rods': { orientation: 50, precisionDeg: 5, method: 'photo', mound: [36.99658, -86.44116], source: 'NAIP 50° (0.92), USGS 50° (0.79); Sentinel-2 2025 51°.' },
  'brooklyn-cyclones': { orientation: 127, precisionDeg: 5, method: 'photo', mound: [40.57446, -73.98418], source: 'NAIP 127° (0.92), USGS 128° (0.85).' },
  'greensboro-grasshoppers': { orientation: 53, precisionDeg: 5, method: 'photo', mound: [36.07640, -79.79495], source: 'NAIP 53° (0.82), USGS 50° (0.81); Sentinel-2 2025 58°.' },
  'greenville-drive': { orientation: 27, precisionDeg: 5, method: 'photo', mound: [34.84217, -82.40819], source: 'NAIP 27° (0.94), USGS 27° (0.88); Sentinel-2 2025 23°.' },
  'hickory-crawdads': { orientation: 35, precisionDeg: 5, method: 'photo', mound: [35.74899, -81.37883], source: 'NAIP 35° (0.94), USGS 35° (0.85); Sentinel-2 2025 34°.' },
  'hudson-valley-renegades': { orientation: 84, precisionDeg: 5, method: 'photo', mound: [41.52792, -73.96087], source: 'NAIP 84° (0.92), USGS 83° (0.85); Sentinel-2 2025 84°.' },
  'jersey-shore-blueclaws': { orientation: 58, precisionDeg: 5, method: 'photo', mound: [40.07513, -74.18700], source: 'NAIP 58° (0.90), USGS 58° (0.90); Sentinel-2 2025 58°.' },
  'rome-braves': { orientation: 19, precisionDeg: 5, method: 'photo', mound: [34.28549, -85.16738], source: 'NAIP 19° (0.87), USGS 22° (0.72); Sentinel-2 2025 24°.' },
  'wilmington-blue-rocks': { orientation: 13, precisionDeg: 5, method: 'photo', mound: [39.73225, -75.56444], source: 'NAIP 13° (0.92), USGS 13° (0.90); Sentinel-2 2025 14°.' },
  'winston-salem-dash': { orientation: 59, precisionDeg: 5, method: 'photo', mound: [36.09179, -80.25544], source: 'NAIP 59° (0.92), USGS 59° (0.83); Sentinel-2 2025 61°.' },
  'beloit-sky-carp': { orientation: 42, precisionDeg: 5, method: 'photo', mound: [42.49726, -89.04051], source: 'NAIP 42° (0.93), USGS 143° (0.35); the USGS photo is older than the park; Sentinel-2 2025 42°.' },
  'cedar-rapids-kernels': { orientation: 44, precisionDeg: 5, method: 'photo', mound: [41.96786, -91.68663], source: 'NAIP 44° (0.93), USGS 43° (0.85); Sentinel-2 2025 47°.' },
  'dayton-dragons': { orientation: 79, precisionDeg: 5, method: 'photo', mound: [39.76425, -84.18535], source: 'NAIP 79° (0.94), USGS 78° (0.84); Sentinel-2 2025 77°.' },
  'fort-wayne-tincaps': { orientation: 35, precisionDeg: 5, method: 'photo', mound: [41.07425, -85.14287], source: 'NAIP 35° (0.89), USGS 36° (0.85); Sentinel-2 2025 42°.' },
  'great-lakes-loons': { orientation: 91, precisionDeg: 5, method: 'photo', mound: [43.60905, -84.23693], source: 'NAIP 91° (0.94), USGS 91° (0.81); Sentinel-2 2025 93°.' },
  'lake-county-captains': { orientation: 45, precisionDeg: 5, method: 'photo', mound: [41.64088, -81.43604], source: 'NAIP 45° (0.95), USGS 45° (0.84); Sentinel-2 2025 44°.' },
  'lansing-lugnuts': { orientation: 1, precisionDeg: 5, method: 'photo', mound: [42.73483, -84.54559], source: 'NAIP 1° (0.93), USGS 1° (0.87); Sentinel-2 2025 2°.' },
  'peoria-chiefs': { orientation: 50, precisionDeg: 5, method: 'photo', mound: [40.68739, -89.59804], source: 'NAIP 50° (0.91), USGS 51° (0.86); Sentinel-2 2025 46°.' },
  'quad-cities-river-bandits': { orientation: 133, precisionDeg: 5, method: 'photo', mound: [41.51867, -90.58213], source: 'NAIP 133° (0.91), USGS 133° (0.84); Sentinel-2 2025 133°.' },
  'south-bend-cubs': { orientation: 44, precisionDeg: 5, method: 'photo', mound: [41.67029, -86.25560], source: 'NAIP 44° (0.92), USGS 43° (0.87); Sentinel-2 2025 43°.' },
  'west-michigan-whitecaps': { orientation: 17, precisionDeg: 5, method: 'photo', mound: [43.04042, -85.65951], source: 'NAIP 17° (0.92), USGS 18° (0.80); Sentinel-2 2025 25°.' },
  'wisconsin-timber-rattlers': { orientation: 47, precisionDeg: 5, method: 'photo', mound: [44.28329, -88.46884], source: 'NAIP 47° (0.89), USGS 47° (0.88); Sentinel-2 2025 46°.' },
  'eugene-emeralds': { orientation: 131, precisionDeg: 5, method: 'photo', mound: [44.05927, -123.06580], source: 'NAIP 130° (0.87), USGS 131° (0.90); Sentinel-2 2025 129°.' },
  'everett-aquasox': { orientation: 64, precisionDeg: 5, method: 'photo', mound: [47.96667, -122.20297], source: 'NAIP 64° (0.93), USGS 65° (0.90); Sentinel-2 2025 64°.' },
  'hillsboro-hops': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [45.55528, -122.90944], source: 'Hillsboro Hops Ballpark (opened 2026, Hillsboro, OR, adjacent to former Hillsboro Ballpark); coordinates from ballpark site, home-to-CF axis pending aerial survey.' },
  'spokane-indians': { orientation: 136, precisionDeg: 5, method: 'photo', mound: [47.66166, -117.34479], source: 'NAIP 136° (0.94), USGS 137° (0.89); Sentinel-2 2025 136°.' },
  'tri-city-dust-devils': { orientation: 181, precisionDeg: 5, method: 'photo', mound: [46.26647, -119.17198], source: 'NAIP 181° (0.94), USGS 183° (0.89); Sentinel-2 2025 180°.' },
  'vancouver-canadians': { orientation: 213, precisionDeg: 8, method: 'satellite', mound: [49.24291, -123.10649], source: 'Sentinel-2 2025, 13 dates, median 213°; OSM way 427252706 (field outline) 211°. No USGS photos in Canada.' },
  'fresno-grizzlies': { orientation: 100, precisionDeg: 8, method: 'satellite', mound: [36.73216, -119.79065], source: 'Sentinel-2 2025, 4 dates, 98–102°, median 100° (all 19 clear dates: 99°). Neither photo is a clear match: NAIP 100° (0.65), USGS 103° (0.73).' },
  'inland-empire-66ers': { orientation: 45, precisionDeg: 5, method: 'photo', mound: [34.09750, -117.29541], source: 'NAIP 45° (0.86), USGS 45° (0.79); Sentinel-2 2025 46°.' },
  'lake-elsinore-storm': { orientation: 62, precisionDeg: 5, method: 'photo', mound: [33.65427, -117.30236], source: 'NAIP 62° (0.89), USGS 62° (0.83); Sentinel-2 2025 63°.' },
  'modesto-nuts': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [34.01846, -117.60332], source: 'ONT Field (opened 2026, Ontario, CA — relocated franchise Ontario Tower Buzzers); coordinates from ballpark site, home-to-CF axis pending aerial survey.' },
  'rancho-cucamonga-quakes': { orientation: 45, precisionDeg: 5, method: 'photo', mound: [34.10271, -117.54796], source: 'NAIP 45° (0.96), USGS 47° (0.84); Sentinel-2 2025 45°.' },
  'san-jose-giants': { orientation: 196, precisionDeg: 5, method: 'photo', mound: [37.32073, -121.86228], source: 'NAIP 196° (0.85), USGS 194° (0.84); Sentinel-2 2025 194°.' },
  'stockton-ports': { orientation: 121, precisionDeg: 5, method: 'photo', mound: [37.95525, -121.29781], source: 'NAIP 121° (0.89), USGS 122° (0.80); Sentinel-2 2025 124°.' },
  'visalia-rawhide': { orientation: 142, precisionDeg: 5, method: 'photo', mound: [36.33270, -119.30486], source: 'NAIP 142° (0.88), USGS 142° (0.89); Sentinel-2 2025 144°.' },
  'augusta-greenjackets': { orientation: 140, precisionDeg: 5, method: 'photo', mound: [33.48468, -81.97444], source: 'NAIP 140° (0.91), USGS 143° (0.81); Sentinel-2 2025 140°.' },
  'carolina-mudcats': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [35.72083, -77.91444], source: 'Wilson Ballpark (opened 2026, Wilson, NC — relocated franchise Wilson Warbirds); coordinates from ballpark site, home-to-CF axis pending aerial survey.' },
  'charleston-riverdogs': { orientation: 193, precisionDeg: 5, method: 'photo', mound: [32.79069, -79.96127], source: 'NAIP 193° (0.91), USGS 193° (0.88); Sentinel-2 2025 189°.' },
  'columbia-fireflies': { orientation: 118, precisionDeg: 5, method: 'photo', mound: [34.01840, -81.03128], source: 'NAIP 118° (0.89), USGS 113° (0.82); Sentinel-2 2025 115°.' },
  'delmarva-shorebirds': { orientation: 90, precisionDeg: 5, method: 'photo', mound: [38.36988, -75.53002], source: 'NAIP 90° (0.91), USGS 90° (0.56); Sentinel-2 2025 93°.' },
  'hub-city-spartanburgers': { orientation: 65, precisionDeg: 25, method: 'unverified', mound: [34.94500, -81.93583], source: 'Fifth Third Park (opened 2025, Spartanburg, SC); coordinates from official ballpark site, home-to-CF axis pending aerial survey.' },
  'fayetteville-woodpeckers': { orientation: 43, precisionDeg: 5, method: 'photo', mound: [35.05585, -78.88366], source: 'NAIP 43° (0.92), USGS 43° (0.89); Sentinel-2 2025 47°.' },
  'fredericksburg-nationals': { orientation: 67, precisionDeg: 5, method: 'photo', mound: [38.31840, -77.50908], source: 'NAIP 67° (0.90), USGS 66° (0.83); Sentinel-2 2025 65°.' },
  'kannapolis-cannon-ballers': { orientation: 42, precisionDeg: 5, method: 'photo', mound: [35.49813, -80.62725], source: 'NAIP 42° (0.89), USGS 43° (0.86); Sentinel-2 2025 47°.' },
  'lynchburg-hillcats': { orientation: 8, precisionDeg: 5, method: 'photo', mound: [37.39278, -79.16562], source: 'NAIP 8° (0.94), USGS 9° (0.87); Sentinel-2 2025 8°.' },
  'myrtle-beach-pelicans': { orientation: 154, precisionDeg: 5, method: 'photo', mound: [33.71159, -78.88447], source: 'NAIP 154° (0.90), USGS 153° (0.85); Sentinel-2 2025 155°.' },
  'salem-red-sox': { orientation: 158, precisionDeg: 5, method: 'photo', mound: [37.28559, -80.03697], source: 'NAIP 158° (0.92), USGS 156° (0.84); Sentinel-2 2025 157°.' },
  'bradenton-marauders': { orientation: 44, precisionDeg: 5, method: 'photo', mound: [27.48546, -82.57064], source: 'NAIP 45° (0.85), USGS 44° (0.86); Sentinel-2 2025 47°.' },
  'clearwater-threshers': { orientation: 45, precisionDeg: 5, method: 'photo', mound: [27.97149, -82.73185], source: 'NAIP 45° (0.84), USGS 43° (0.82); Sentinel-2 2025 47°.' },
  'daytona-tortugas': { orientation: 352, precisionDeg: 5, method: 'photo', mound: [29.20961, -81.01607], source: 'NAIP 354° (0.81), USGS 352° (0.85).' },
  'dunedin-blue-jays': { orientation: 139, precisionDeg: 5, method: 'photo', mound: [28.00389, -82.78683], source: 'NAIP 139° (0.96), USGS 140° (0.88); Sentinel-2 2025 136°.' },
  'fort-myers-mighty-mussels': { orientation: 27, precisionDeg: 5, method: 'photo', mound: [26.53804, -81.84193], source: 'NAIP 27° (0.90), USGS 26° (0.84).' },
  'jupiter-hammerheads': { orientation: 59, precisionDeg: 5, method: 'photo', mound: [26.89092, -80.11660], source: 'NAIP 59° (0.89), USGS 59° (0.86); Sentinel-2 2025 65°.' },
  'lakeland-flying-tigers': { orientation: 38, precisionDeg: 5, method: 'photo', mound: [28.07451, -81.95102], source: 'NAIP 38° (0.89), USGS 39° (0.72); Sentinel-2 2025 41°.' },
  'palm-beach-cardinals': { orientation: 59, precisionDeg: 5, method: 'photo', mound: [26.89092, -80.11660], source: 'NAIP 59° (0.89), USGS 59° (0.86); Sentinel-2 2025 65°.' },
  'st-lucie-mets': { orientation: 17, precisionDeg: 5, method: 'photo', mound: [27.32494, -80.40467], source: 'NAIP 17° (0.96), USGS 16° (0.89).' },
  'tampa-tarpons': { orientation: 62, precisionDeg: 5, method: 'photo', mound: [27.98006, -82.50686], source: 'NAIP 62° (0.95), USGS 64° (0.84); Sentinel-2 2025 65°.' },
};
