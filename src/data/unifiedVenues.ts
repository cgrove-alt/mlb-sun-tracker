// Auto-generated unified venues data
// Generated on 2025-08-02T19:14:52.611Z

export interface UnifiedVenue {
  id: string;
  name: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  team: string;
  alternateTeams?: string[];
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  orientation: number;
  capacity: number;
  roof?: 'open' | 'retractable' | 'fixed';
  roofTranslucency?: 'opaque' | 'translucent' | 'translucent-open-sides';
  sunGlareNote?: string;
  canopyCoveragePct?: number;
  roofHeight?: number;
  roofOverhang?: number;
  upperDeckHeight?: number;
  timezone: string;
  seatingGeometry?: {
    bowlShape: string;
    fieldDimensions: {
      length: number;
      width: number;
    };
    endZoneOrientation: string;
    primarySeatingAngle: number;
    sideline1Angle: number;
    sideline2Angle: number;
    endZone1Angle: number;
    endZone2Angle: number;
  };
  venueType: 'baseball' | 'football';
  surface?: string;
  opened?: number;
  address?: string;
  features?: string[];
  level?: string; // For MiLB
  sport?: 'baseball' | 'football';
}

export const ALL_UNIFIED_VENUES: UnifiedVenue[] = [
  {
    "id": "angels",
    "name": "Angel Stadium",
    "league": "MLB",
    "team": "Los Angeles Angels",
    "city": "Anaheim",
    "state": "CA",
    "latitude": 33.8003,
    "longitude": -117.8827,
    "orientation": 44,
    "capacity": 45517,
    "roof": "open",
    "roofHeight": 120,
    "upperDeckHeight": 80,
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Anaheim, CA"
  },
  {
    "id": "astros",
    "name": "Daikin Park",
    "league": "MLB",
    "team": "Houston Astros",
    "city": "Houston",
    "state": "TX",
    "latitude": 29.757,
    "longitude": -95.3555,
    "orientation": 345,
    "capacity": 41168,
    "roof": "retractable",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 345,
      "sideline1Angle": 75,
      "sideline2Angle": 255,
      "endZone1Angle": 345,
      "endZone2Angle": 165
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Houston, TX"
  },
  {
    "id": "athletics",
    "name": "Sutter Health Park",
    "league": "MLB",
    "team": "Athletics",
    "city": "West Sacramento",
    "state": "CA",
    "latitude": 38.5803,
    "longitude": -121.5132,
    "orientation": 47,
    "capacity": 14014,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northwest-north-southeast-south",
      "primarySeatingAngle": 47,
      "sideline1Angle": 137,
      "sideline2Angle": 317,
      "endZone1Angle": 47,
      "endZone2Angle": 227
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "West Sacramento, CA"
  },
  {
    "id": "bluejays",
    "name": "Rogers Centre",
    "league": "MLB",
    "team": "Toronto Blue Jays",
    "city": "Toronto",
    "state": "ON",
    "latitude": 43.6414,
    "longitude": -79.3894,
    "orientation": 345,
    "capacity": 49282,
    "roof": "retractable",
    "timezone": "America/Toronto",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 345,
      "sideline1Angle": 75,
      "sideline2Angle": 255,
      "endZone1Angle": 345,
      "endZone2Angle": 165
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Toronto, ON"
  },
  {
    "id": "braves",
    "name": "Truist Park",
    "league": "MLB",
    "team": "Atlanta Braves",
    "city": "Atlanta",
    "state": "GA",
    "latitude": 33.8908,
    "longitude": -84.4678,
    "orientation": 159,
    "capacity": 41084,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 159,
      "sideline1Angle": 249,
      "sideline2Angle": 69,
      "endZone1Angle": 159,
      "endZone2Angle": 339
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Atlanta, GA"
  },
  {
    "id": "brewers",
    "name": "American Family Field",
    "league": "MLB",
    "team": "Milwaukee Brewers",
    "city": "Milwaukee",
    "state": "WI",
    "latitude": 43.028,
    "longitude": -87.9712,
    "orientation": 130,
    "capacity": 41900,
    "roof": "retractable",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northwest-north-southeast-south",
      "primarySeatingAngle": 130,
      "sideline1Angle": 220,
      "sideline2Angle": 40,
      "endZone1Angle": 130,
      "endZone2Angle": 310
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Milwaukee, WI"
  },
  {
    "id": "cardinals",
    "name": "Busch Stadium",
    "league": "MLB",
    "team": "St. Louis Cardinals",
    "city": "St. Louis",
    "state": "MO",
    "latitude": 38.6226,
    "longitude": -90.1928,
    "orientation": 62,
    "capacity": 44494,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 62,
      "sideline1Angle": 152,
      "sideline2Angle": 332,
      "endZone1Angle": 62,
      "endZone2Angle": 242
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "St. Louis, MO"
  },
  {
    "id": "cubs",
    "name": "Wrigley Field",
    "league": "MLB",
    "team": "Chicago Cubs",
    "city": "Chicago",
    "state": "IL",
    "latitude": 41.9484,
    "longitude": -87.6553,
    "orientation": 38,
    "capacity": 41649,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 38,
      "sideline1Angle": 128,
      "sideline2Angle": 308,
      "endZone1Angle": 38,
      "endZone2Angle": 218
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Chicago, IL",
    "roofHeight": 65,
    "upperDeckHeight": 52
  },
  {
    "id": "diamondbacks",
    "name": "Chase Field",
    "league": "MLB",
    "team": "Arizona Diamondbacks",
    "city": "Phoenix",
    "state": "AZ",
    "latitude": 33.4455,
    "longitude": -112.0667,
    "orientation": 0,
    "capacity": 48686,
    "roof": "retractable",
    "timezone": "America/Phoenix",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Phoenix, AZ"
  },
  {
    "id": "dodgers",
    "name": "Dodger Stadium",
    "league": "MLB",
    "team": "Los Angeles Dodgers",
    "city": "Los Angeles",
    "state": "CA",
    "latitude": 34.0739,
    "longitude": -118.24,
    "orientation": 27,
    "capacity": 56000,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 27,
      "sideline1Angle": 117,
      "sideline2Angle": 297,
      "endZone1Angle": 27,
      "endZone2Angle": 207
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Los Angeles, CA"
  },
  {
    "id": "giants",
    "name": "Oracle Park",
    "league": "MLB",
    "team": "San Francisco Giants",
    "city": "San Francisco",
    "state": "CA",
    "latitude": 37.7786,
    "longitude": -122.3893,
    "orientation": 86,
    "capacity": 41915,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 86,
      "sideline1Angle": 176,
      "sideline2Angle": 356,
      "endZone1Angle": 86,
      "endZone2Angle": 266
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "San Francisco, CA"
  },
  {
    "id": "guardians",
    "name": "Progressive Field",
    "league": "MLB",
    "team": "Cleveland Guardians",
    "city": "Cleveland",
    "state": "OH",
    "latitude": 41.4962,
    "longitude": -81.6852,
    "orientation": 0,
    "capacity": 34830,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Cleveland, OH"
  },
  {
    "id": "mariners",
    "name": "T-Mobile Park",
    "league": "MLB",
    "team": "Seattle Mariners",
    "city": "Seattle",
    "state": "WA",
    "latitude": 47.5914,
    "longitude": -122.3325,
    "orientation": 48,
    "capacity": 47929,
    "roof": "retractable",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northwest-north-southeast-south",
      "primarySeatingAngle": 48,
      "sideline1Angle": 138,
      "sideline2Angle": 318,
      "endZone1Angle": 48,
      "endZone2Angle": 228
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Seattle, WA"
  },
  {
    "id": "marlins",
    "name": "loanDepot park",
    "league": "MLB",
    "team": "Miami Marlins",
    "city": "Miami",
    "state": "FL",
    "latitude": 25.7781,
    "longitude": -80.2197,
    "orientation": 129,
    "capacity": 37446,
    "roof": "retractable",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 129,
      "sideline1Angle": 219,
      "sideline2Angle": 39,
      "endZone1Angle": 129,
      "endZone2Angle": 309
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Miami, FL"
  },
  {
    "id": "mets",
    "name": "Citi Field",
    "league": "MLB",
    "team": "New York Mets",
    "city": "New York",
    "state": "NY",
    "latitude": 40.7571,
    "longitude": -73.8458,
    "orientation": 14,
    "capacity": 41922,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 14,
      "sideline1Angle": 104,
      "sideline2Angle": 284,
      "endZone1Angle": 14,
      "endZone2Angle": 194
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "New York, NY"
  },
  {
    "id": "nationals",
    "name": "Nationals Park",
    "league": "MLB",
    "team": "Washington Nationals",
    "city": "Washington",
    "state": "DC",
    "latitude": 38.873,
    "longitude": -77.0074,
    "orientation": 29,
    "capacity": 41313,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 29,
      "sideline1Angle": 119,
      "sideline2Angle": 299,
      "endZone1Angle": 29,
      "endZone2Angle": 209
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Washington, DC"
  },
  {
    "id": "orioles",
    "name": "Oriole Park at Camden Yards",
    "league": "MLB",
    "team": "Baltimore Orioles",
    "city": "Baltimore",
    "state": "MD",
    "latitude": 39.2838,
    "longitude": -76.6218,
    "orientation": 31,
    "capacity": 45971,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 31,
      "sideline1Angle": 121,
      "sideline2Angle": 301,
      "endZone1Angle": 31,
      "endZone2Angle": 211
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Baltimore, MD"
  },
  {
    "id": "padres",
    "name": "Petco Park",
    "league": "MLB",
    "team": "San Diego Padres",
    "city": "San Diego",
    "state": "CA",
    "latitude": 32.7076,
    "longitude": -117.157,
    "orientation": 0,
    "capacity": 40209,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "San Diego, CA"
  },
  {
    "id": "phillies",
    "name": "Citizens Bank Park",
    "league": "MLB",
    "team": "Philadelphia Phillies",
    "city": "Philadelphia",
    "state": "PA",
    "latitude": 39.9061,
    "longitude": -75.1665,
    "orientation": 9,
    "capacity": 42792,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 9,
      "sideline1Angle": 99,
      "sideline2Angle": 279,
      "endZone1Angle": 9,
      "endZone2Angle": 189
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Philadelphia, PA"
  },
  {
    "id": "pirates",
    "name": "PNC Park",
    "league": "MLB",
    "team": "Pittsburgh Pirates",
    "city": "Pittsburgh",
    "state": "PA",
    "latitude": 40.4468,
    "longitude": -80.0057,
    "orientation": 116,
    "capacity": 38362,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 116,
      "sideline1Angle": 206,
      "sideline2Angle": 26,
      "endZone1Angle": 116,
      "endZone2Angle": 296
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Pittsburgh, PA"
  },
  {
    "id": "rangers",
    "name": "Globe Life Field",
    "league": "MLB",
    "team": "Texas Rangers",
    "city": "Arlington",
    "state": "TX",
    "latitude": 32.7475,
    "longitude": -97.0838,
    "orientation": 46,
    "capacity": 40300,
    "roof": "retractable",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 46,
      "sideline1Angle": 136,
      "sideline2Angle": 316,
      "endZone1Angle": 46,
      "endZone2Angle": 226
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Arlington, TX"
  },
  {
    "id": "rays",
    "name": "Tropicana Field",
    "league": "MLB",
    "team": "Tampa Bay Rays",
    "city": "St. Petersburg",
    "state": "FL",
    "latitude": 27.7683,
    "longitude": -82.6534,
    "orientation": 316,
    "capacity": 25000,
    "roof": "fixed",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northwest-north-southeast-south",
      "primarySeatingAngle": 316,
      "sideline1Angle": 46,
      "sideline2Angle": 226,
      "endZone1Angle": 316,
      "endZone2Angle": 136
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "St. Petersburg, FL"
  },
  {
    "id": "redsox",
    "name": "Fenway Park",
    "league": "MLB",
    "team": "Boston Red Sox",
    "city": "Boston",
    "state": "MA",
    "latitude": 42.3467,
    "longitude": -71.0972,
    "orientation": 44,
    "capacity": 37755,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Boston, MA",
    "roofHeight": 65,
    "upperDeckHeight": 50
  },
  {
    "id": "reds",
    "name": "Great American Ball Park",
    "league": "MLB",
    "team": "Cincinnati Reds",
    "city": "Cincinnati",
    "state": "OH",
    "latitude": 39.0979,
    "longitude": -84.508,
    "orientation": 122,
    "capacity": 42319,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 122,
      "sideline1Angle": 212,
      "sideline2Angle": 32,
      "endZone1Angle": 122,
      "endZone2Angle": 302
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Cincinnati, OH"
  },
  {
    "id": "rockies",
    "name": "Coors Field",
    "league": "MLB",
    "team": "Colorado Rockies",
    "city": "Denver",
    "state": "CO",
    "latitude": 39.7559,
    "longitude": -104.9942,
    "orientation": 5,
    "capacity": 50144,
    "roof": "open",
    "timezone": "America/Denver",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 5,
      "sideline1Angle": 95,
      "sideline2Angle": 275,
      "endZone1Angle": 5,
      "endZone2Angle": 185
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Denver, CO"
  },
  {
    "id": "royals",
    "name": "Kauffman Stadium",
    "league": "MLB",
    "team": "Kansas City Royals",
    "city": "Kansas City",
    "state": "MO",
    "latitude": 39.0517,
    "longitude": -94.4803,
    "orientation": 47,
    "capacity": 37903,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 47,
      "sideline1Angle": 137,
      "sideline2Angle": 317,
      "endZone1Angle": 47,
      "endZone2Angle": 227
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Kansas City, MO"
  },
  {
    "id": "tigers",
    "name": "Comerica Park",
    "league": "MLB",
    "team": "Detroit Tigers",
    "city": "Detroit",
    "state": "MI",
    "latitude": 42.339,
    "longitude": -83.0485,
    "orientation": 151,
    "capacity": 41083,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-south-northwest-north",
      "primarySeatingAngle": 151,
      "sideline1Angle": 241,
      "sideline2Angle": 61,
      "endZone1Angle": 151,
      "endZone2Angle": 331
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Detroit, MI"
  },
  {
    "id": "twins",
    "name": "Target Field",
    "league": "MLB",
    "team": "Minnesota Twins",
    "city": "Minneapolis",
    "state": "MN",
    "latitude": 44.9817,
    "longitude": -93.2776,
    "orientation": 91,
    "capacity": 38544,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 91,
      "sideline1Angle": 181,
      "sideline2Angle": 1,
      "endZone1Angle": 91,
      "endZone2Angle": 271
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Minneapolis, MN"
  },
  {
    "id": "whitesox",
    "name": "Rate Field",
    "league": "MLB",
    "team": "Chicago White Sox",
    "city": "Chicago",
    "state": "IL",
    "latitude": 41.8299,
    "longitude": -87.6338,
    "orientation": 129,
    "capacity": 40615,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 129,
      "sideline1Angle": 219,
      "sideline2Angle": 39,
      "endZone1Angle": 129,
      "endZone2Angle": 309
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "Chicago, IL"
  },
  {
    "id": "yankees",
    "name": "Yankee Stadium",
    "league": "MLB",
    "team": "New York Yankees",
    "city": "New York",
    "state": "NY",
    "latitude": 40.8296,
    "longitude": -73.9262,
    "orientation": 75,
    "capacity": 46537,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-east-southwest-west",
      "primarySeatingAngle": 75,
      "sideline1Angle": 165,
      "sideline2Angle": 345,
      "endZone1Angle": 75,
      "endZone2Angle": 255
    },
    "venueType": "baseball",
    "sport": "baseball",
    "address": "New York, NY"
  },
  {
    "id": "highmark-stadium",
    "name": "Highmark Stadium",
    "league": "NFL",
    "team": "Buffalo Bills",
    "city": "Orchard Park",
    "state": "NY",
    "latitude": 42.77306,
    "longitude": -78.79222,
    "orientation": 168,
    "capacity": 60108,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 168,
      "sideline1Angle": 258,
      "sideline2Angle": 78,
      "endZone1Angle": 168,
      "endZone2Angle": 348
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2026,
    "address": "Orchard Park, NY",
    "features": [
      "Wind-prone",
      "Lake effect weather"
    ],
    "canopyCoveragePct": 65
  },
  {
    "id": "hard-rock-stadium",
    "name": "Hard Rock Stadium",
    "league": "NFL",
    "team": "Miami Dolphins",
    "city": "Miami Gardens",
    "state": "FL",
    "latitude": 25.958,
    "longitude": -80.2389,
    "orientation": 301,
    "capacity": 65326,
    "roof": "open",
    "upperDeckHeight": 140,
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "west-northwest-east-southeast",
      "primarySeatingAngle": 301,
      "sideline1Angle": 31,
      "sideline2Angle": 211,
      "endZone1Angle": 301,
      "endZone2Angle": 121
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1987,
    "address": "Miami Gardens, FL",
    "features": [
      "Canopy covers 92% of seats",
      "Open ends"
    ],
    "canopyCoveragePct": 92
  },
  {
    "id": "gillette-stadium",
    "name": "Gillette Stadium",
    "league": "NFL",
    "team": "New England Patriots",
    "city": "Foxborough",
    "state": "MA",
    "latitude": 42.0909,
    "longitude": -71.2643,
    "orientation": 342,
    "capacity": 65878,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 342,
      "sideline1Angle": 72,
      "sideline2Angle": 252,
      "endZone1Angle": 342,
      "endZone2Angle": 162
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2002,
    "address": "Foxborough, MA",
    "features": [
      "Lighthouse",
      "Open concourses"
    ]
  },
  {
    "id": "metlife-stadium-jets",
    "name": "MetLife Stadium",
    "league": "NFL",
    "team": "New York Jets",
    "city": "East Rutherford",
    "state": "NJ",
    "latitude": 40.8128,
    "longitude": -74.0742,
    "orientation": 346,
    "capacity": 82500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 346,
      "sideline1Angle": 76,
      "sideline2Angle": 256,
      "endZone1Angle": 346,
      "endZone2Angle": 166
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2010,
    "address": "East Rutherford, NJ",
    "features": [
      "Largest NFL stadium by seating",
      "Shared by two teams"
    ]
  },
  {
    "id": "m-t-bank-stadium",
    "name": "M&T Bank Stadium",
    "league": "NFL",
    "team": "Baltimore Ravens",
    "city": "Baltimore",
    "state": "MD",
    "latitude": 39.278,
    "longitude": -76.6227,
    "orientation": 110,
    "capacity": 71008,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 110,
      "sideline1Angle": 200,
      "sideline2Angle": 20,
      "endZone1Angle": 110,
      "endZone2Angle": 290
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1998,
    "address": "Baltimore, MD",
    "features": [
      "Downtown location",
      "Purple seats"
    ]
  },
  {
    "id": "paycor-stadium",
    "name": "Paycor Stadium",
    "league": "NFL",
    "team": "Cincinnati Bengals",
    "city": "Cincinnati",
    "state": "OH",
    "latitude": 39.0954,
    "longitude": -84.516,
    "orientation": 321,
    "capacity": 65515,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "northwest-southeast",
      "primarySeatingAngle": 321,
      "sideline1Angle": 51,
      "sideline2Angle": 231,
      "endZone1Angle": 321,
      "endZone2Angle": 141
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2000,
    "address": "Cincinnati, OH",
    "features": [
      "Riverfront location",
      "Jungle-themed"
    ]
  },
  {
    "id": "huntington-bank-field",
    "name": "Huntington Bank Field",
    "league": "NFL",
    "team": "Cleveland Browns",
    "city": "Cleveland",
    "state": "OH",
    "latitude": 41.5061,
    "longitude": -81.6995,
    "orientation": 236,
    "capacity": 67431,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "southwest-northeast",
      "primarySeatingAngle": 236,
      "sideline1Angle": 326,
      "sideline2Angle": 146,
      "endZone1Angle": 236,
      "endZone2Angle": 56
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1999,
    "address": "Cleveland, OH",
    "features": [
      "Lake Erie winds",
      "Dawg Pound"
    ]
  },
  {
    "id": "acrisure-stadium",
    "name": "Acrisure Stadium",
    "league": "NFL",
    "team": "Pittsburgh Steelers",
    "city": "Pittsburgh",
    "state": "PA",
    "latitude": 40.4468,
    "longitude": -80.0158,
    "orientation": 335,
    "capacity": 68400,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 335,
      "sideline1Angle": 65,
      "sideline2Angle": 245,
      "endZone1Angle": 335,
      "endZone2Angle": 155
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2001,
    "address": "Pittsburgh, PA",
    "features": [
      "Open end zone",
      "River views"
    ]
  },
  {
    "id": "nrg-stadium",
    "name": "NRG Stadium",
    "league": "NFL",
    "team": "Houston Texans",
    "city": "Houston",
    "state": "TX",
    "latitude": 29.6847,
    "longitude": -95.4107,
    "orientation": 0,
    "capacity": 72220,
    "roof": "retractable",
    "roofHeight": 210,
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2002,
    "address": "Houston, TX",
    "features": [
      "First NFL retractable roof",
      "Usually closed"
    ]
  },
  {
    "id": "lucas-oil-stadium",
    "name": "Lucas Oil Stadium",
    "league": "NFL",
    "team": "Indianapolis Colts",
    "city": "Indianapolis",
    "state": "IN",
    "latitude": 39.7601,
    "longitude": -86.1639,
    "orientation": 0,
    "capacity": 67000,
    "roof": "retractable",
    "roofHeight": 184,
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2008,
    "address": "Indianapolis, IN",
    "features": [
      "Window wall",
      "Downtown location"
    ]
  },
  {
    "id": "everbank-stadium",
    "name": "EverBank Stadium",
    "league": "NFL",
    "team": "Jacksonville Jaguars",
    "city": "Jacksonville",
    "state": "FL",
    "latitude": 30.3239,
    "longitude": -81.6373,
    "orientation": 16,
    "capacity": 69132,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 16,
      "sideline1Angle": 106,
      "sideline2Angle": 286,
      "endZone1Angle": 16,
      "endZone2Angle": 196
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1995,
    "address": "Jacksonville, FL",
    "features": [
      "Pools",
      "Cabanas",
      "Stadium of the Future renovations"
    ]
  },
  {
    "id": "nissan-stadium",
    "name": "Nissan Stadium",
    "league": "NFL",
    "team": "Tennessee Titans",
    "city": "Nashville",
    "state": "TN",
    "latitude": 36.1665,
    "longitude": -86.7713,
    "orientation": 336,
    "capacity": 69143,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 336,
      "sideline1Angle": 66,
      "sideline2Angle": 246,
      "endZone1Angle": 336,
      "endZone2Angle": 156
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1999,
    "address": "Nashville, TN",
    "features": [
      "River location",
      "New stadium planned for 2027"
    ]
  },
  {
    "id": "empower-field",
    "name": "Empower Field at Mile High",
    "league": "NFL",
    "team": "Denver Broncos",
    "city": "Denver",
    "state": "CO",
    "latitude": 39.7439,
    "longitude": -105.02,
    "orientation": 0,
    "capacity": 76125,
    "roof": "open",
    "timezone": "America/Denver",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2001,
    "address": "Denver, CO",
    "features": [
      "Mile High altitude",
      "Ring of Fame"
    ]
  },
  {
    "id": "geha-field-arrowhead",
    "name": "GEHA Field at Arrowhead Stadium",
    "league": "NFL",
    "team": "Kansas City Chiefs",
    "city": "Kansas City",
    "state": "MO",
    "latitude": 39.0489,
    "longitude": -94.4839,
    "orientation": 317,
    "capacity": 76416,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "northwest-southeast",
      "primarySeatingAngle": 317,
      "sideline1Angle": 47,
      "sideline2Angle": 227,
      "endZone1Angle": 317,
      "endZone2Angle": 137
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1972,
    "address": "Kansas City, MO",
    "features": [
      "Loudest stadium",
      "Sea of Red"
    ]
  },
  {
    "id": "allegiant-stadium",
    "name": "Allegiant Stadium",
    "league": "NFL",
    "team": "Las Vegas Raiders",
    "city": "Las Vegas",
    "state": "NV",
    "latitude": 36.0909,
    "longitude": -115.1833,
    "orientation": 25,
    "capacity": 65000,
    "roof": "fixed",
    "roofHeight": 275,
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 25,
      "sideline1Angle": 115,
      "sideline2Angle": 295,
      "endZone1Angle": 25,
      "endZone2Angle": 205
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2020,
    "address": "Las Vegas, NV",
    "features": [
      "Translucent roof",
      "Natural grass tray system"
    ],
    "roofTranslucency": "translucent",
    "sunGlareNote": "Its translucent ETFE roof blocks direct sunburn but admits bright diffused daylight; the north lanai glass doors can also add glare when open."
  },
  {
    "id": "sofi-stadium-chargers",
    "name": "SoFi Stadium",
    "league": "NFL",
    "team": "Los Angeles Chargers",
    "city": "Los Angeles",
    "state": "CA",
    "latitude": 33.9535,
    "longitude": -118.3392,
    "orientation": 335,
    "capacity": 70240,
    "roof": "fixed",
    "roofHeight": 150,
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 335,
      "sideline1Angle": 65,
      "sideline2Angle": 245,
      "endZone1Angle": 335,
      "endZone2Angle": 155
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2020,
    "address": "Los Angeles, CA",
    "features": [
      "Open sides",
      "Oculus video board"
    ],
    "roofTranslucency": "translucent-open-sides",
    "sunGlareNote": "Its translucent ETFE canopy filters overhead sun but lets bright glare through, and the open sides admit direct low afternoon sunlight into lower bowls and end zones."
  },
  {
    "id": "at-t-stadium",
    "name": "AT&T Stadium",
    "league": "NFL",
    "team": "Dallas Cowboys",
    "city": "Arlington",
    "state": "TX",
    "latitude": 32.7473,
    "longitude": -97.0945,
    "orientation": 65,
    "capacity": 80000,
    "roof": "retractable",
    "roofHeight": 292,
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2009,
    "address": "Arlington, TX",
    "features": [
      "Largest video board",
      "Glass doors"
    ],
    "sunGlareNote": "The huge west-facing end-zone glass wall sends direct late-afternoon sun beams across the field and into east-end seats even when the roof is closed."
  },
  {
    "id": "metlife-stadium-giants",
    "name": "MetLife Stadium",
    "league": "NFL",
    "team": "New York Giants",
    "city": "East Rutherford",
    "state": "NJ",
    "latitude": 40.8128,
    "longitude": -74.0742,
    "orientation": 346,
    "capacity": 82500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 346,
      "sideline1Angle": 76,
      "sideline2Angle": 256,
      "endZone1Angle": 346,
      "endZone2Angle": 166
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2010,
    "address": "East Rutherford, NJ",
    "features": [
      "Shared with Jets",
      "Largest NFL stadium"
    ]
  },
  {
    "id": "lincoln-financial-field",
    "name": "Lincoln Financial Field",
    "league": "NFL",
    "team": "Philadelphia Eagles",
    "city": "Philadelphia",
    "state": "PA",
    "latitude": 39.9008,
    "longitude": -75.1675,
    "orientation": 351,
    "capacity": 69596,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 351,
      "sideline1Angle": 81,
      "sideline2Angle": 261,
      "endZone1Angle": 351,
      "endZone2Angle": 171
    },
    "venueType": "football",
    "sport": "football",
    "surface": "hybrid",
    "opened": 2003,
    "address": "Philadelphia, PA",
    "features": [
      "Solar panels",
      "Wind turbines"
    ]
  },
  {
    "id": "northwest-stadium",
    "name": "Northwest Stadium",
    "league": "NFL",
    "team": "Washington Commanders",
    "city": "Landover",
    "state": "MD",
    "latitude": 38.9076,
    "longitude": -76.8645,
    "orientation": 119,
    "capacity": 67617,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 119,
      "sideline1Angle": 209,
      "sideline2Angle": 29,
      "endZone1Angle": 119,
      "endZone2Angle": 299
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1997,
    "address": "Landover, MD",
    "features": [
      "New stadium planned"
    ]
  },
  {
    "id": "soldier-field",
    "name": "Soldier Field",
    "league": "NFL",
    "team": "Chicago Bears",
    "city": "Chicago",
    "state": "IL",
    "latitude": 41.8623,
    "longitude": -87.6167,
    "orientation": 356,
    "capacity": 61500,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 356,
      "sideline1Angle": 86,
      "sideline2Angle": 266,
      "endZone1Angle": 356,
      "endZone2Angle": 176
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1924,
    "address": "Chicago, IL",
    "features": [
      "Smallest NFL capacity",
      "Historic colonnades"
    ]
  },
  {
    "id": "ford-field",
    "name": "Ford Field",
    "league": "NFL",
    "team": "Detroit Lions",
    "city": "Detroit",
    "state": "MI",
    "latitude": 42.34,
    "longitude": -83.0456,
    "orientation": 45,
    "capacity": 65000,
    "roof": "fixed",
    "roofHeight": 235,
    "timezone": "America/Detroit",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2002,
    "address": "Detroit, MI",
    "features": [
      "Downtown location",
      "Windows"
    ],
    "roofTranslucency": "opaque"
  },
  {
    "id": "lambeau-field",
    "name": "Lambeau Field",
    "league": "NFL",
    "team": "Green Bay Packers",
    "city": "Green Bay",
    "state": "WI",
    "latitude": 44.5013,
    "longitude": -88.0622,
    "orientation": 0,
    "capacity": 81441,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "hybrid",
    "opened": 1957,
    "address": "Green Bay, WI",
    "features": [
      "Frozen Tundra",
      "Historic venue"
    ]
  },
  {
    "id": "us-bank-stadium",
    "name": "U.S. Bank Stadium",
    "league": "NFL",
    "team": "Minnesota Vikings",
    "city": "Minneapolis",
    "state": "MN",
    "latitude": 44.9738,
    "longitude": -93.2575,
    "orientation": 116,
    "capacity": 66655,
    "roof": "fixed",
    "roofHeight": 245,
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 116,
      "sideline1Angle": 206,
      "sideline2Angle": 26,
      "endZone1Angle": 116,
      "endZone2Angle": 296
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2016,
    "address": "Minneapolis, MN",
    "features": [
      "ETFE roof",
      "Nordic design"
    ],
    "roofTranslucency": "translucent",
    "sunGlareNote": "About 60% of its pitched roof (the entire south half) is transparent ETFE and its west-northwest Legacy Gate is glass, so direct afternoon sunlight floods the field and north stands."
  },
  {
    "id": "mercedes-benz-stadium",
    "name": "Mercedes-Benz Stadium",
    "league": "NFL",
    "team": "Atlanta Falcons",
    "city": "Atlanta",
    "state": "GA",
    "latitude": 33.7554,
    "longitude": -84.4009,
    "orientation": 80,
    "capacity": 71000,
    "roof": "retractable",
    "roofHeight": 295,
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 80,
      "sideline1Angle": 170,
      "sideline2Angle": 350,
      "endZone1Angle": 80,
      "endZone2Angle": 260
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2017,
    "address": "Atlanta, GA",
    "features": [
      "Pinwheel roof",
      "360° video board"
    ]
  },
  {
    "id": "bank-of-america-stadium",
    "name": "Bank of America Stadium",
    "league": "NFL",
    "team": "Carolina Panthers",
    "city": "Charlotte",
    "state": "NC",
    "latitude": 35.2258,
    "longitude": -80.8528,
    "orientation": 140,
    "capacity": 75523,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 140,
      "sideline1Angle": 230,
      "sideline2Angle": 50,
      "endZone1Angle": 140,
      "endZone2Angle": 320
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1996,
    "address": "Charlotte, NC",
    "features": [
      "Three open corners",
      "Panther statues"
    ]
  },
  {
    "id": "caesars-superdome",
    "name": "Caesars Superdome",
    "league": "NFL",
    "team": "New Orleans Saints",
    "city": "New Orleans",
    "state": "LA",
    "latitude": 29.9511,
    "longitude": -90.0812,
    "orientation": 0,
    "capacity": 73208,
    "roof": "fixed",
    "roofHeight": 273,
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 1975,
    "address": "New Orleans, LA",
    "features": [
      "Iconic dome",
      "Recently renovated"
    ],
    "roofTranslucency": "opaque"
  },
  {
    "id": "raymond-james-stadium",
    "name": "Raymond James Stadium",
    "league": "NFL",
    "team": "Tampa Bay Buccaneers",
    "city": "Tampa",
    "state": "FL",
    "latitude": 27.9759,
    "longitude": -82.5033,
    "orientation": 0,
    "capacity": 69218,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 1998,
    "address": "Tampa, FL",
    "features": [
      "Pirate ship",
      "Cannons"
    ]
  },
  {
    "id": "state-farm-stadium",
    "name": "State Farm Stadium",
    "league": "NFL",
    "team": "Arizona Cardinals",
    "city": "Glendale",
    "state": "AZ",
    "latitude": 33.5276,
    "longitude": -112.2626,
    "orientation": 328,
    "capacity": 63400,
    "roof": "retractable",
    "roofHeight": 200,
    "timezone": "America/Phoenix",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 328,
      "sideline1Angle": 58,
      "sideline2Angle": 238,
      "endZone1Angle": 328,
      "endZone2Angle": 148
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2006,
    "address": "Glendale, AZ",
    "features": [
      "Roll-out field",
      "AC when closed"
    ]
  },
  {
    "id": "sofi-stadium-rams",
    "name": "SoFi Stadium",
    "league": "NFL",
    "team": "Los Angeles Rams",
    "city": "Los Angeles",
    "state": "CA",
    "latitude": 33.9535,
    "longitude": -118.3392,
    "orientation": 335,
    "capacity": 70240,
    "roof": "fixed",
    "roofHeight": 150,
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 335,
      "sideline1Angle": 65,
      "sideline2Angle": 245,
      "endZone1Angle": 335,
      "endZone2Angle": 155
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2020,
    "address": "Los Angeles, CA",
    "features": [
      "Open sides",
      "Oculus video board"
    ],
    "roofTranslucency": "translucent-open-sides",
    "sunGlareNote": "Its translucent ETFE canopy filters overhead sun but lets bright glare through, and the open sides admit direct low afternoon sunlight into lower bowls and end zones."
  },
  {
    "id": "levis-stadium",
    "name": "Levi's Stadium",
    "league": "NFL",
    "team": "San Francisco 49ers",
    "city": "Santa Clara",
    "state": "CA",
    "latitude": 37.4033,
    "longitude": -121.9694,
    "orientation": 332,
    "capacity": 68500,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-northwest-south-southeast",
      "primarySeatingAngle": 332,
      "sideline1Angle": 62,
      "sideline2Angle": 242,
      "endZone1Angle": 332,
      "endZone2Angle": 152
    },
    "venueType": "football",
    "sport": "football",
    "surface": "grass",
    "opened": 2014,
    "address": "Santa Clara, CA",
    "features": [
      "Solar panels",
      "Tech integration",
      "Hot east side"
    ]
  },
  {
    "id": "lumen-field",
    "name": "Lumen Field",
    "league": "NFL",
    "team": "Seattle Seahawks",
    "city": "Seattle",
    "state": "WA",
    "latitude": 47.5952,
    "longitude": -122.3316,
    "orientation": 0,
    "capacity": 69000,
    "roof": "open",
    "upperDeckHeight": 180,
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "rectangular",
      "fieldDimensions": {
        "length": 120,
        "width": 53.3
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 0,
      "sideline1Angle": 90,
      "sideline2Angle": 270,
      "endZone1Angle": 0,
      "endZone2Angle": 180
    },
    "venueType": "football",
    "sport": "football",
    "surface": "turf",
    "opened": 2002,
    "address": "Seattle, WA",
    "features": [
      "Partial roof coverage",
      "12th Man",
      "Extremely loud"
    ],
    "canopyCoveragePct": 70
  },
  {
    "id": "buffalo-bisons",
    "name": "Sahlen Field",
    "league": "MiLB",
    "team": "Buffalo Bisons",
    "alternateTeams": [
      "Toronto Blue Jays"
    ],
    "city": "Buffalo",
    "state": "NY",
    "latitude": 42.8806,
    "longitude": -78.87385,
    "orientation": 157,
    "capacity": 16600,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 157,
      "sideline1Angle": 247,
      "sideline2Angle": 67,
      "endZone1Angle": 157,
      "endZone2Angle": 337
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1988,
    "address": "Buffalo, NY",
    "level": "AAA"
  },
  {
    "id": "charlotte-knights",
    "name": "Truist Field",
    "league": "MiLB",
    "team": "Charlotte Knights",
    "alternateTeams": [
      "Chicago White Sox"
    ],
    "city": "Charlotte",
    "state": "NC",
    "latitude": 35.22838,
    "longitude": -80.84888,
    "orientation": 82,
    "capacity": 10200,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 82,
      "sideline1Angle": 172,
      "sideline2Angle": 352,
      "endZone1Angle": 82,
      "endZone2Angle": 262
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2014,
    "address": "Charlotte, NC",
    "level": "AAA"
  },
  {
    "id": "columbus-clippers",
    "name": "Huntington Park",
    "league": "MiLB",
    "team": "Columbus Clippers",
    "alternateTeams": [
      "Cleveland Guardians"
    ],
    "city": "Columbus",
    "state": "OH",
    "latitude": 39.96879,
    "longitude": -83.01131,
    "orientation": 133,
    "capacity": 10100,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 133,
      "sideline1Angle": 223,
      "sideline2Angle": 43,
      "endZone1Angle": 133,
      "endZone2Angle": 313
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2009,
    "address": "Columbus, OH",
    "level": "AAA"
  },
  {
    "id": "durham-bulls",
    "name": "Durham Bulls Athletic Park",
    "league": "MiLB",
    "team": "Durham Bulls",
    "alternateTeams": [
      "Tampa Bay Rays"
    ],
    "city": "Durham",
    "state": "NC",
    "latitude": 35.99166,
    "longitude": -78.90426,
    "orientation": 73,
    "capacity": 10000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 73,
      "sideline1Angle": 163,
      "sideline2Angle": 343,
      "endZone1Angle": 73,
      "endZone2Angle": 253
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Durham, NC",
    "level": "AAA"
  },
  {
    "id": "gwinnett-stripers",
    "name": "Coolray Field",
    "league": "MiLB",
    "team": "Gwinnett Stripers",
    "alternateTeams": [
      "Atlanta Braves"
    ],
    "city": "Lawrenceville",
    "state": "GA",
    "latitude": 34.04069,
    "longitude": -83.99267,
    "orientation": 118,
    "capacity": 10427,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 118,
      "sideline1Angle": 208,
      "sideline2Angle": 28,
      "endZone1Angle": 118,
      "endZone2Angle": 298
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2009,
    "address": "Lawrenceville, GA",
    "level": "AAA"
  },
  {
    "id": "indianapolis-indians",
    "name": "Victory Field",
    "league": "MiLB",
    "team": "Indianapolis Indians",
    "alternateTeams": [
      "Pittsburgh Pirates"
    ],
    "city": "Indianapolis",
    "state": "IN",
    "latitude": 39.76463,
    "longitude": -86.16886,
    "orientation": 55,
    "capacity": 14230,
    "roof": "open",
    "timezone": "America/Indiana/Indianapolis",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 55,
      "sideline1Angle": 145,
      "sideline2Angle": 325,
      "endZone1Angle": 55,
      "endZone2Angle": 235
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1996,
    "address": "Indianapolis, IN",
    "level": "AAA"
  },
  {
    "id": "iowa-cubs",
    "name": "Principal Park",
    "league": "MiLB",
    "team": "Iowa Cubs",
    "alternateTeams": [
      "Chicago Cubs"
    ],
    "city": "Des Moines",
    "state": "IA",
    "latitude": 41.58004,
    "longitude": -93.6161,
    "orientation": 36,
    "capacity": 11500,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 36,
      "sideline1Angle": 126,
      "sideline2Angle": 306,
      "endZone1Angle": 36,
      "endZone2Angle": 216
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1992,
    "address": "Des Moines, IA",
    "level": "AAA"
  },
  {
    "id": "jacksonville-jumbo-shrimp",
    "name": "VyStar Ballpark",
    "league": "MiLB",
    "team": "Jacksonville Jumbo Shrimp",
    "alternateTeams": [
      "Miami Marlins"
    ],
    "city": "Jacksonville",
    "state": "FL",
    "latitude": 30.32496,
    "longitude": -81.64305,
    "orientation": 68,
    "capacity": 11000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 68,
      "sideline1Angle": 158,
      "sideline2Angle": 338,
      "endZone1Angle": 68,
      "endZone2Angle": 248
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2003,
    "address": "Jacksonville, FL",
    "level": "AAA"
  },
  {
    "id": "lehigh-valley-ironpigs",
    "name": "Coca-Cola Park",
    "league": "MiLB",
    "team": "Lehigh Valley IronPigs",
    "alternateTeams": [
      "Philadelphia Phillies"
    ],
    "city": "Allentown",
    "state": "PA",
    "latitude": 40.62575,
    "longitude": -75.45276,
    "orientation": 50,
    "capacity": 10100,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 50,
      "sideline1Angle": 140,
      "sideline2Angle": 320,
      "endZone1Angle": 50,
      "endZone2Angle": 230
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2008,
    "address": "Allentown, PA",
    "level": "AAA"
  },
  {
    "id": "louisville-bats",
    "name": "Louisville Slugger Field",
    "league": "MiLB",
    "team": "Louisville Bats",
    "alternateTeams": [
      "Cincinnati Reds"
    ],
    "city": "Louisville",
    "state": "KY",
    "latitude": 38.2563,
    "longitude": -85.74461,
    "orientation": 15,
    "capacity": 13131,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 15,
      "sideline1Angle": 105,
      "sideline2Angle": 285,
      "endZone1Angle": 15,
      "endZone2Angle": 195
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2000,
    "address": "Louisville, KY",
    "level": "AAA"
  },
  {
    "id": "memphis-redbirds",
    "name": "AutoZone Park",
    "league": "MiLB",
    "team": "Memphis Redbirds",
    "alternateTeams": [
      "St. Louis Cardinals"
    ],
    "city": "Memphis",
    "state": "TN",
    "latitude": 35.14288,
    "longitude": -90.04945,
    "orientation": 68,
    "capacity": 10000,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 68,
      "sideline1Angle": 158,
      "sideline2Angle": 338,
      "endZone1Angle": 68,
      "endZone2Angle": 248
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2000,
    "address": "Memphis, TN",
    "level": "AAA"
  },
  {
    "id": "nashville-sounds",
    "name": "First Horizon Park",
    "league": "MiLB",
    "team": "Nashville Sounds",
    "alternateTeams": [
      "Milwaukee Brewers"
    ],
    "city": "Nashville",
    "state": "TN",
    "latitude": 36.17285,
    "longitude": -86.78488,
    "orientation": 150,
    "capacity": 10000,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 150,
      "sideline1Angle": 240,
      "sideline2Angle": 60,
      "endZone1Angle": 150,
      "endZone2Angle": 330
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2015,
    "address": "Nashville, TN",
    "level": "AAA"
  },
  {
    "id": "norfolk-tides",
    "name": "Harbor Park",
    "league": "MiLB",
    "team": "Norfolk Tides",
    "alternateTeams": [
      "Baltimore Orioles"
    ],
    "city": "Norfolk",
    "state": "VA",
    "latitude": 36.84282,
    "longitude": -76.27899,
    "orientation": 135,
    "capacity": 12067,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 135,
      "sideline1Angle": 225,
      "sideline2Angle": 45,
      "endZone1Angle": 135,
      "endZone2Angle": 315
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1993,
    "address": "Norfolk, VA",
    "level": "AAA"
  },
  {
    "id": "omaha-storm-chasers",
    "name": "Werner Park",
    "league": "MiLB",
    "team": "Omaha Storm Chasers",
    "alternateTeams": [
      "Kansas City Royals"
    ],
    "city": "Papillion",
    "state": "NE",
    "latitude": 41.15163,
    "longitude": -96.10675,
    "orientation": 47,
    "capacity": 9023,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 47,
      "sideline1Angle": 137,
      "sideline2Angle": 317,
      "endZone1Angle": 47,
      "endZone2Angle": 227
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2011,
    "address": "Papillion, NE",
    "level": "AAA"
  },
  {
    "id": "rochester-red-wings",
    "name": "Innovative Field",
    "league": "MiLB",
    "team": "Rochester Red Wings",
    "alternateTeams": [
      "Washington Nationals"
    ],
    "city": "Rochester",
    "state": "NY",
    "latitude": 43.15824,
    "longitude": -77.61989,
    "orientation": 68,
    "capacity": 10840,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 68,
      "sideline1Angle": 158,
      "sideline2Angle": 338,
      "endZone1Angle": 68,
      "endZone2Angle": 248
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1997,
    "address": "Rochester, NY",
    "level": "AAA"
  },
  {
    "id": "scranton-railriders",
    "name": "PNC Field",
    "league": "MiLB",
    "team": "Scranton/Wilkes-Barre RailRiders",
    "alternateTeams": [
      "New York Yankees"
    ],
    "city": "Moosic",
    "state": "PA",
    "latitude": 41.36037,
    "longitude": -75.68404,
    "orientation": 44,
    "capacity": 10000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1989,
    "address": "Moosic, PA",
    "level": "AAA"
  },
  {
    "id": "st-paul-saints",
    "name": "CHS Field",
    "league": "MiLB",
    "team": "St. Paul Saints",
    "alternateTeams": [
      "Minnesota Twins"
    ],
    "city": "St. Paul",
    "state": "MN",
    "latitude": 44.9509,
    "longitude": -93.08452,
    "orientation": 102,
    "capacity": 7210,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 102,
      "sideline1Angle": 192,
      "sideline2Angle": 12,
      "endZone1Angle": 102,
      "endZone2Angle": 282
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2015,
    "address": "St. Paul, MN",
    "level": "AAA"
  },
  {
    "id": "syracuse-mets",
    "name": "NBT Bank Stadium",
    "league": "MiLB",
    "team": "Syracuse Mets",
    "alternateTeams": [
      "New York Mets"
    ],
    "city": "Syracuse",
    "state": "NY",
    "latitude": 43.07897,
    "longitude": -76.16536,
    "orientation": 1,
    "capacity": 10815,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 1,
      "sideline1Angle": 91,
      "sideline2Angle": 271,
      "endZone1Angle": 1,
      "endZone2Angle": 181
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1997,
    "address": "Syracuse, NY",
    "level": "AAA"
  },
  {
    "id": "toledo-mud-hens",
    "name": "Fifth Third Field",
    "league": "MiLB",
    "team": "Toledo Mud Hens",
    "alternateTeams": [
      "Detroit Tigers"
    ],
    "city": "Toledo",
    "state": "OH",
    "latitude": 41.64856,
    "longitude": -83.53889,
    "orientation": 86,
    "capacity": 10300,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 86,
      "sideline1Angle": 176,
      "sideline2Angle": 356,
      "endZone1Angle": 86,
      "endZone2Angle": 266
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Toledo, OH",
    "level": "AAA"
  },
  {
    "id": "worcester-red-sox",
    "name": "Polar Park",
    "league": "MiLB",
    "team": "Worcester Red Sox",
    "alternateTeams": [
      "Boston Red Sox"
    ],
    "city": "Worcester",
    "state": "MA",
    "latitude": 42.25715,
    "longitude": -71.80021,
    "orientation": 49,
    "capacity": 9508,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 49,
      "sideline1Angle": 139,
      "sideline2Angle": 319,
      "endZone1Angle": 49,
      "endZone2Angle": 229
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2021,
    "address": "Worcester, MA",
    "level": "AAA"
  },
  {
    "id": "albuquerque-isotopes",
    "name": "Isotopes Park",
    "league": "MiLB",
    "team": "Albuquerque Isotopes",
    "alternateTeams": [
      "Colorado Rockies"
    ],
    "city": "Albuquerque",
    "state": "NM",
    "latitude": 35.06966,
    "longitude": -106.6294,
    "orientation": 45,
    "capacity": 13279,
    "roof": "open",
    "timezone": "America/Denver",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2003,
    "address": "Albuquerque, NM",
    "level": "AAA"
  },
  {
    "id": "el-paso-chihuahuas",
    "name": "Southwest University Park",
    "league": "MiLB",
    "team": "El Paso Chihuahuas",
    "alternateTeams": [
      "San Diego Padres"
    ],
    "city": "El Paso",
    "state": "TX",
    "latitude": 31.75888,
    "longitude": -106.49276,
    "orientation": 34,
    "capacity": 9500,
    "roof": "open",
    "timezone": "America/Denver",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 34,
      "sideline1Angle": 124,
      "sideline2Angle": 304,
      "endZone1Angle": 34,
      "endZone2Angle": 214
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2014,
    "address": "El Paso, TX",
    "level": "AAA"
  },
  {
    "id": "las-vegas-aviators",
    "name": "Las Vegas Ballpark",
    "league": "MiLB",
    "team": "Las Vegas Aviators",
    "alternateTeams": [
      "Athletics"
    ],
    "city": "Las Vegas",
    "state": "NV",
    "latitude": 36.15267,
    "longitude": -115.32984,
    "orientation": 43,
    "capacity": 8196,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 43,
      "sideline1Angle": 133,
      "sideline2Angle": 313,
      "endZone1Angle": 43,
      "endZone2Angle": 223
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2019,
    "address": "Las Vegas, NV",
    "level": "AAA"
  },
  {
    "id": "oklahoma-city-dodgers",
    "name": "Chickasaw Bricktown Ballpark",
    "league": "MiLB",
    "team": "Oklahoma City Comets",
    "alternateTeams": [
      "Los Angeles Dodgers"
    ],
    "city": "Oklahoma City",
    "state": "OK",
    "latitude": 35.46497,
    "longitude": -97.50808,
    "orientation": 54,
    "capacity": 13066,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 54,
      "sideline1Angle": 144,
      "sideline2Angle": 324,
      "endZone1Angle": 54,
      "endZone2Angle": 234
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1998,
    "address": "Oklahoma City, OK",
    "level": "AAA"
  },
  {
    "id": "reno-aces",
    "name": "Greater Nevada Field",
    "league": "MiLB",
    "team": "Reno Aces",
    "alternateTeams": [
      "Arizona Diamondbacks"
    ],
    "city": "Reno",
    "state": "NV",
    "latitude": 39.52852,
    "longitude": -119.80828,
    "orientation": 25,
    "capacity": 9100,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 25,
      "sideline1Angle": 115,
      "sideline2Angle": 295,
      "endZone1Angle": 25,
      "endZone2Angle": 205
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2009,
    "address": "Reno, NV",
    "level": "AAA"
  },
  {
    "id": "round-rock-express",
    "name": "Dell Diamond",
    "league": "MiLB",
    "team": "Round Rock Express",
    "alternateTeams": [
      "Texas Rangers"
    ],
    "city": "Round Rock",
    "state": "TX",
    "latitude": 30.52746,
    "longitude": -97.63037,
    "orientation": 43,
    "capacity": 11631,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 43,
      "sideline1Angle": 133,
      "sideline2Angle": 313,
      "endZone1Angle": 43,
      "endZone2Angle": 223
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2000,
    "address": "Round Rock, TX",
    "level": "AAA"
  },
  {
    "id": "sacramento-river-cats",
    "name": "Sutter Health Park",
    "league": "MiLB",
    "team": "Sacramento River Cats",
    "alternateTeams": [
      "San Francisco Giants"
    ],
    "city": "West Sacramento",
    "state": "CA",
    "latitude": 38.58032,
    "longitude": -121.51389,
    "orientation": 45,
    "capacity": 14014,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2000,
    "address": "West Sacramento, CA",
    "level": "AAA"
  },
  {
    "id": "salt-lake-bees",
    "name": "The Ballpark at America First Square",
    "league": "MiLB",
    "team": "Salt Lake Bees",
    "alternateTeams": [
      "Los Angeles Angels"
    ],
    "city": "South Jordan",
    "state": "UT",
    "latitude": 40.54967,
    "longitude": -112.0225,
    "orientation": 99,
    "capacity": 15411,
    "roof": "open",
    "timezone": "America/Denver",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 99,
      "sideline1Angle": 189,
      "sideline2Angle": 9,
      "endZone1Angle": 99,
      "endZone2Angle": 279
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2025,
    "address": "South Jordan, UT",
    "level": "AAA"
  },
  {
    "id": "sugar-land-space-cowboys",
    "name": "Constellation Field",
    "league": "MiLB",
    "team": "Sugar Land Space Cowboys",
    "alternateTeams": [
      "Houston Astros"
    ],
    "city": "Sugar Land",
    "state": "TX",
    "latitude": 29.62274,
    "longitude": -95.64717,
    "orientation": 126,
    "capacity": 7500,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 126,
      "sideline1Angle": 216,
      "sideline2Angle": 36,
      "endZone1Angle": 126,
      "endZone2Angle": 306
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2012,
    "address": "Sugar Land, TX",
    "level": "AAA"
  },
  {
    "id": "tacoma-rainiers",
    "name": "Cheney Stadium",
    "league": "MiLB",
    "team": "Tacoma Rainiers",
    "alternateTeams": [
      "Seattle Mariners"
    ],
    "city": "Tacoma",
    "state": "WA",
    "latitude": 47.23797,
    "longitude": -122.49763,
    "orientation": 31,
    "capacity": 6500,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 31,
      "sideline1Angle": 121,
      "sideline2Angle": 301,
      "endZone1Angle": 31,
      "endZone2Angle": 211
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1960,
    "address": "Tacoma, WA",
    "level": "AAA"
  },
  {
    "id": "akron-rubberducks",
    "name": "Canal Park",
    "league": "MiLB",
    "team": "Akron RubberDucks",
    "alternateTeams": [
      "Cleveland Guardians"
    ],
    "city": "Akron",
    "state": "OH",
    "latitude": 41.07793,
    "longitude": -81.52219,
    "orientation": 354,
    "capacity": 7630,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 354,
      "sideline1Angle": 84,
      "sideline2Angle": 264,
      "endZone1Angle": 354,
      "endZone2Angle": 174
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1997,
    "address": "Akron, OH",
    "level": "AA"
  },
  {
    "id": "altoona-curve",
    "name": "Peoples Natural Gas Field",
    "league": "MiLB",
    "team": "Altoona Curve",
    "alternateTeams": [
      "Pittsburgh Pirates"
    ],
    "city": "Altoona",
    "state": "PA",
    "latitude": 40.47397,
    "longitude": -78.39476,
    "orientation": 172,
    "capacity": 7210,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-north",
      "primarySeatingAngle": 172,
      "sideline1Angle": 262,
      "sideline2Angle": 82,
      "endZone1Angle": 172,
      "endZone2Angle": 352
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1999,
    "address": "Altoona, PA",
    "level": "AA"
  },
  {
    "id": "binghamton-rumble-ponies",
    "name": "Mirabito Stadium",
    "league": "MiLB",
    "team": "Binghamton Rumble Ponies",
    "alternateTeams": [
      "New York Mets"
    ],
    "city": "Binghamton",
    "state": "NY",
    "latitude": 42.10277,
    "longitude": -75.90502,
    "orientation": 32,
    "capacity": 6012,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 32,
      "sideline1Angle": 122,
      "sideline2Angle": 302,
      "endZone1Angle": 32,
      "endZone2Angle": 212
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1992,
    "address": "Binghamton, NY",
    "level": "AA"
  },
  {
    "id": "bowie-baysox",
    "name": "Prince George's Stadium",
    "league": "MiLB",
    "team": "Chesapeake Baysox",
    "alternateTeams": [
      "Baltimore Orioles"
    ],
    "city": "Bowie",
    "state": "MD",
    "latitude": 38.94547,
    "longitude": -76.70933,
    "orientation": 25,
    "capacity": 10000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 25,
      "sideline1Angle": 115,
      "sideline2Angle": 295,
      "endZone1Angle": 25,
      "endZone2Angle": 205
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "Bowie, MD",
    "level": "AA"
  },
  {
    "id": "erie-seawolves",
    "name": "UPMC Park",
    "league": "MiLB",
    "team": "Erie SeaWolves",
    "alternateTeams": [
      "Detroit Tigers"
    ],
    "city": "Erie",
    "state": "PA",
    "latitude": 42.12697,
    "longitude": -80.08026,
    "orientation": 17,
    "capacity": 6000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 17,
      "sideline1Angle": 107,
      "sideline2Angle": 287,
      "endZone1Angle": 17,
      "endZone2Angle": 197
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Erie, PA",
    "level": "AA"
  },
  {
    "id": "harrisburg-senators",
    "name": "FNB Field",
    "league": "MiLB",
    "team": "Harrisburg Senators",
    "alternateTeams": [
      "Washington Nationals"
    ],
    "city": "Harrisburg",
    "state": "PA",
    "latitude": 40.25644,
    "longitude": -76.88996,
    "orientation": 175,
    "capacity": 6187,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-north",
      "primarySeatingAngle": 175,
      "sideline1Angle": 265,
      "sideline2Angle": 85,
      "endZone1Angle": 175,
      "endZone2Angle": 355
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1987,
    "address": "Harrisburg, PA",
    "level": "AA"
  },
  {
    "id": "hartford-yard-goats",
    "name": "Dunkin' Park",
    "league": "MiLB",
    "team": "Hartford Yard Goats",
    "alternateTeams": [
      "Colorado Rockies"
    ],
    "city": "Hartford",
    "state": "CT",
    "latitude": 41.77159,
    "longitude": -72.6743,
    "orientation": 103,
    "capacity": 6121,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 103,
      "sideline1Angle": 193,
      "sideline2Angle": 13,
      "endZone1Angle": 103,
      "endZone2Angle": 283
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2017,
    "address": "Hartford, CT",
    "level": "AA"
  },
  {
    "id": "new-hampshire-fisher-cats",
    "name": "Delta Dental Stadium",
    "league": "MiLB",
    "team": "New Hampshire Fisher Cats",
    "alternateTeams": [
      "Toronto Blue Jays"
    ],
    "city": "Manchester",
    "state": "NH",
    "latitude": 42.98118,
    "longitude": -71.46647,
    "orientation": 38,
    "capacity": 7500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 38,
      "sideline1Angle": 128,
      "sideline2Angle": 308,
      "endZone1Angle": 38,
      "endZone2Angle": 218
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2005,
    "address": "Manchester, NH",
    "level": "AA"
  },
  {
    "id": "portland-sea-dogs",
    "name": "Delta Dental Park at Hadlock Field",
    "league": "MiLB",
    "team": "Portland Sea Dogs",
    "alternateTeams": [
      "Boston Red Sox"
    ],
    "city": "Portland",
    "state": "ME",
    "latitude": 43.65664,
    "longitude": -70.27826,
    "orientation": 14,
    "capacity": 7368,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 14,
      "sideline1Angle": 104,
      "sideline2Angle": 284,
      "endZone1Angle": 14,
      "endZone2Angle": 194
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "Portland, ME",
    "level": "AA"
  },
  {
    "id": "reading-fightin-phils",
    "name": "FirstEnergy Stadium",
    "league": "MiLB",
    "team": "Reading Fightin Phils",
    "alternateTeams": [
      "Philadelphia Phillies"
    ],
    "city": "Reading",
    "state": "PA",
    "latitude": 40.36523,
    "longitude": -75.934,
    "orientation": 39,
    "capacity": 9000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 39,
      "sideline1Angle": 129,
      "sideline2Angle": 309,
      "endZone1Angle": 39,
      "endZone2Angle": 219
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1951,
    "address": "Reading, PA",
    "level": "AA"
  },
  {
    "id": "richmond-flying-squirrels",
    "name": "CarMax Park",
    "league": "MiLB",
    "team": "Richmond Flying Squirrels",
    "alternateTeams": [
      "San Francisco Giants"
    ],
    "city": "Richmond",
    "state": "VA",
    "latitude": 37.56944,
    "longitude": -77.46444,
    "orientation": 65,
    "capacity": 12134,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2026,
    "address": "Richmond, VA",
    "level": "AA"
  },
  {
    "id": "somerset-patriots",
    "name": "TD Bank Ballpark",
    "league": "MiLB",
    "team": "Somerset Patriots",
    "alternateTeams": [
      "New York Yankees"
    ],
    "city": "Bridgewater",
    "state": "NJ",
    "latitude": 40.56081,
    "longitude": -74.55329,
    "orientation": 125,
    "capacity": 6100,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 125,
      "sideline1Angle": 215,
      "sideline2Angle": 35,
      "endZone1Angle": 125,
      "endZone2Angle": 305
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1999,
    "address": "Bridgewater, NJ",
    "level": "AA"
  },
  {
    "id": "birmingham-barons",
    "name": "Regions Field",
    "league": "MiLB",
    "team": "Birmingham Barons",
    "alternateTeams": [
      "Chicago White Sox"
    ],
    "city": "Birmingham",
    "state": "AL",
    "latitude": 33.50763,
    "longitude": -86.8109,
    "orientation": 104,
    "capacity": 8500,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 104,
      "sideline1Angle": 194,
      "sideline2Angle": 14,
      "endZone1Angle": 104,
      "endZone2Angle": 284
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2013,
    "address": "Birmingham, AL",
    "level": "AA"
  },
  {
    "id": "biloxi-shuckers",
    "name": "Keesler Federal Park",
    "league": "MiLB",
    "team": "Biloxi Shuckers",
    "alternateTeams": [
      "Milwaukee Brewers"
    ],
    "city": "Biloxi",
    "state": "MS",
    "latitude": 30.39569,
    "longitude": -88.89337,
    "orientation": 135,
    "capacity": 6000,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 135,
      "sideline1Angle": 225,
      "sideline2Angle": 45,
      "endZone1Angle": 135,
      "endZone2Angle": 315
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2015,
    "address": "Biloxi, MS",
    "level": "AA"
  },
  {
    "id": "chattanooga-lookouts",
    "name": "Erlanger Park",
    "league": "MiLB",
    "team": "Chattanooga Lookouts",
    "alternateTeams": [
      "Cincinnati Reds"
    ],
    "city": "Chattanooga",
    "state": "TN",
    "latitude": 35.02602,
    "longitude": -85.32085,
    "orientation": 65,
    "capacity": 6340,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2026,
    "address": "Chattanooga, TN",
    "level": "AA"
  },
  {
    "id": "columbus-clingstones",
    "name": "Synovus Park",
    "league": "MiLB",
    "team": "Columbus Clingstones",
    "alternateTeams": [
      "Atlanta Braves"
    ],
    "city": "Columbus",
    "state": "GA",
    "latitude": 32.45233,
    "longitude": -84.99181,
    "orientation": 88,
    "capacity": 5000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 88,
      "sideline1Angle": 178,
      "sideline2Angle": 358,
      "endZone1Angle": 88,
      "endZone2Angle": 268
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2025,
    "address": "Columbus, GA",
    "level": "AA"
  },
  {
    "id": "montgomery-biscuits",
    "name": "Riverwalk Stadium",
    "league": "MiLB",
    "team": "Montgomery Biscuits",
    "alternateTeams": [
      "Tampa Bay Rays"
    ],
    "city": "Montgomery",
    "state": "AL",
    "latitude": 32.38208,
    "longitude": -86.3106,
    "orientation": 14,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 14,
      "sideline1Angle": 104,
      "sideline2Angle": 284,
      "endZone1Angle": 14,
      "endZone2Angle": 194
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2004,
    "address": "Montgomery, AL",
    "level": "AA"
  },
  {
    "id": "pensacola-blue-wahoos",
    "name": "Blue Wahoos Stadium",
    "league": "MiLB",
    "team": "Pensacola Blue Wahoos",
    "alternateTeams": [
      "Miami Marlins"
    ],
    "city": "Pensacola",
    "state": "FL",
    "latitude": 30.40445,
    "longitude": -87.2185,
    "orientation": 124,
    "capacity": 5038,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 124,
      "sideline1Angle": 214,
      "sideline2Angle": 34,
      "endZone1Angle": 124,
      "endZone2Angle": 304
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2012,
    "address": "Pensacola, FL",
    "level": "AA"
  },
  {
    "id": "rocket-city-trash-pandas",
    "name": "Toyota Field",
    "league": "MiLB",
    "team": "Rocket City Trash Pandas",
    "alternateTeams": [
      "Los Angeles Angels"
    ],
    "city": "Madison",
    "state": "AL",
    "latitude": 34.68399,
    "longitude": -86.72501,
    "orientation": 121,
    "capacity": 7500,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 121,
      "sideline1Angle": 211,
      "sideline2Angle": 31,
      "endZone1Angle": 121,
      "endZone2Angle": 301
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2020,
    "address": "Madison, AL",
    "level": "AA"
  },
  {
    "id": "knoxville-smokies",
    "name": "Covenant Health Park",
    "league": "MiLB",
    "team": "Knoxville Smokies",
    "alternateTeams": [
      "Chicago Cubs"
    ],
    "city": "Knoxville",
    "state": "TN",
    "latitude": 35.97231,
    "longitude": -83.9146,
    "orientation": 142,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 142,
      "sideline1Angle": 232,
      "sideline2Angle": 52,
      "endZone1Angle": 142,
      "endZone2Angle": 322
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2025,
    "address": "Knoxville, TN",
    "level": "AA"
  },
  {
    "id": "amarillo-sod-poodles",
    "name": "HODGETOWN",
    "league": "MiLB",
    "team": "Amarillo Sod Poodles",
    "alternateTeams": [
      "Arizona Diamondbacks"
    ],
    "city": "Amarillo",
    "state": "TX",
    "latitude": 35.20554,
    "longitude": -101.83133,
    "orientation": 54,
    "capacity": 6631,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 54,
      "sideline1Angle": 144,
      "sideline2Angle": 324,
      "endZone1Angle": 54,
      "endZone2Angle": 234
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2019,
    "address": "Amarillo, TX",
    "level": "AA"
  },
  {
    "id": "arkansas-travelers",
    "name": "Dickey-Stephens Park",
    "league": "MiLB",
    "team": "Arkansas Travelers",
    "alternateTeams": [
      "Seattle Mariners"
    ],
    "city": "North Little Rock",
    "state": "AR",
    "latitude": 34.75549,
    "longitude": -92.27254,
    "orientation": 146,
    "capacity": 7200,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 146,
      "sideline1Angle": 236,
      "sideline2Angle": 56,
      "endZone1Angle": 146,
      "endZone2Angle": 326
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2007,
    "address": "North Little Rock, AR",
    "level": "AA"
  },
  {
    "id": "corpus-christi-hooks",
    "name": "Whataburger Field",
    "league": "MiLB",
    "team": "Corpus Christi Hooks",
    "alternateTeams": [
      "Houston Astros"
    ],
    "city": "Corpus Christi",
    "state": "TX",
    "latitude": 27.80963,
    "longitude": -97.39966,
    "orientation": 44,
    "capacity": 7014,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2005,
    "address": "Corpus Christi, TX",
    "level": "AA"
  },
  {
    "id": "frisco-roughriders",
    "name": "Riders Field",
    "league": "MiLB",
    "team": "Frisco RoughRiders",
    "alternateTeams": [
      "Texas Rangers"
    ],
    "city": "Frisco",
    "state": "TX",
    "latitude": 33.09826,
    "longitude": -96.81987,
    "orientation": 46,
    "capacity": 10316,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 46,
      "sideline1Angle": 136,
      "sideline2Angle": 316,
      "endZone1Angle": 46,
      "endZone2Angle": 226
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2003,
    "address": "Frisco, TX",
    "level": "AA"
  },
  {
    "id": "midland-rockhounds",
    "name": "Momentum Bank Ballpark",
    "league": "MiLB",
    "team": "Midland RockHounds",
    "alternateTeams": [
      "Athletics"
    ],
    "city": "Midland",
    "state": "TX",
    "latitude": 31.98731,
    "longitude": -102.15577,
    "orientation": 120,
    "capacity": 6669,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 120,
      "sideline1Angle": 210,
      "sideline2Angle": 30,
      "endZone1Angle": 120,
      "endZone2Angle": 300
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Midland, TX",
    "level": "AA"
  },
  {
    "id": "northwest-arkansas-naturals",
    "name": "Arvest Ballpark",
    "league": "MiLB",
    "team": "Northwest Arkansas Naturals",
    "alternateTeams": [
      "Kansas City Royals"
    ],
    "city": "Springdale",
    "state": "AR",
    "latitude": 36.15972,
    "longitude": -94.19467,
    "orientation": 57,
    "capacity": 7305,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 57,
      "sideline1Angle": 147,
      "sideline2Angle": 327,
      "endZone1Angle": 57,
      "endZone2Angle": 237
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2008,
    "address": "Springdale, AR",
    "level": "AA"
  },
  {
    "id": "san-antonio-missions",
    "name": "Nelson W. Wolff Municipal Stadium",
    "league": "MiLB",
    "team": "San Antonio Missions",
    "alternateTeams": [
      "San Diego Padres"
    ],
    "city": "San Antonio",
    "state": "TX",
    "latitude": 29.40929,
    "longitude": -98.60131,
    "orientation": 134,
    "capacity": 9200,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 134,
      "sideline1Angle": 224,
      "sideline2Angle": 44,
      "endZone1Angle": 134,
      "endZone2Angle": 314
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "San Antonio, TX",
    "level": "AA"
  },
  {
    "id": "springfield-cardinals",
    "name": "Hammons Field",
    "league": "MiLB",
    "team": "Springfield Cardinals",
    "alternateTeams": [
      "St. Louis Cardinals"
    ],
    "city": "Springfield",
    "state": "MO",
    "latitude": 37.21131,
    "longitude": -93.27975,
    "orientation": 46,
    "capacity": 7986,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 46,
      "sideline1Angle": 136,
      "sideline2Angle": 316,
      "endZone1Angle": 46,
      "endZone2Angle": 226
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2004,
    "address": "Springfield, MO",
    "level": "AA"
  },
  {
    "id": "tulsa-drillers",
    "name": "ONEOK Field",
    "league": "MiLB",
    "team": "Tulsa Drillers",
    "alternateTeams": [
      "Los Angeles Dodgers"
    ],
    "city": "Tulsa",
    "state": "OK",
    "latitude": 36.16039,
    "longitude": -95.98816,
    "orientation": 158,
    "capacity": 7833,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 158,
      "sideline1Angle": 248,
      "sideline2Angle": 68,
      "endZone1Angle": 158,
      "endZone2Angle": 338
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2010,
    "address": "Tulsa, OK",
    "level": "AA"
  },
  {
    "id": "wichita-wind-surge",
    "name": "Equity Bank Park",
    "league": "MiLB",
    "team": "Wichita Wind Surge",
    "alternateTeams": [
      "Minnesota Twins"
    ],
    "city": "Wichita",
    "state": "KS",
    "latitude": 37.68161,
    "longitude": -97.34571,
    "orientation": 43,
    "capacity": 10025,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 43,
      "sideline1Angle": 133,
      "sideline2Angle": 313,
      "endZone1Angle": 43,
      "endZone2Angle": 223
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2020,
    "address": "Wichita, KS",
    "level": "AA"
  },
  {
    "id": "aberdeen-ironbirds",
    "name": "Leidos Field at Ripken Stadium",
    "league": "MiLB",
    "team": "Aberdeen IronBirds",
    "alternateTeams": [
      "Baltimore Orioles"
    ],
    "city": "Aberdeen",
    "state": "MD",
    "latitude": 39.53085,
    "longitude": -76.1858,
    "orientation": 102,
    "capacity": 6300,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 102,
      "sideline1Angle": 192,
      "sideline2Angle": 12,
      "endZone1Angle": 102,
      "endZone2Angle": 282
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Aberdeen, MD",
    "level": "A+"
  },
  {
    "id": "asheville-tourists",
    "name": "McCormick Field",
    "league": "MiLB",
    "team": "Asheville Tourists",
    "alternateTeams": [
      "Houston Astros"
    ],
    "city": "Asheville",
    "state": "NC",
    "latitude": 35.58751,
    "longitude": -82.54955,
    "orientation": 143,
    "capacity": 4000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 143,
      "sideline1Angle": 233,
      "sideline2Angle": 53,
      "endZone1Angle": 143,
      "endZone2Angle": 323
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1924,
    "address": "Asheville, NC",
    "level": "A+"
  },
  {
    "id": "bowling-green-hot-rods",
    "name": "Bowling Green Ballpark",
    "league": "MiLB",
    "team": "Bowling Green Hot Rods",
    "alternateTeams": [
      "Tampa Bay Rays"
    ],
    "city": "Bowling Green",
    "state": "KY",
    "latitude": 36.99658,
    "longitude": -86.44116,
    "orientation": 50,
    "capacity": 4559,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 50,
      "sideline1Angle": 140,
      "sideline2Angle": 320,
      "endZone1Angle": 50,
      "endZone2Angle": 230
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2009,
    "address": "Bowling Green, KY",
    "level": "A+"
  },
  {
    "id": "brooklyn-cyclones",
    "name": "Maimonides Park",
    "league": "MiLB",
    "team": "Brooklyn Cyclones",
    "alternateTeams": [
      "New York Mets"
    ],
    "city": "Brooklyn",
    "state": "NY",
    "latitude": 40.57446,
    "longitude": -73.98418,
    "orientation": 127,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 127,
      "sideline1Angle": 217,
      "sideline2Angle": 37,
      "endZone1Angle": 127,
      "endZone2Angle": 307
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2001,
    "address": "Brooklyn, NY",
    "level": "A+"
  },
  {
    "id": "greensboro-grasshoppers",
    "name": "First National Bank Field",
    "league": "MiLB",
    "team": "Greensboro Grasshoppers",
    "alternateTeams": [
      "Pittsburgh Pirates"
    ],
    "city": "Greensboro",
    "state": "NC",
    "latitude": 36.0764,
    "longitude": -79.79495,
    "orientation": 53,
    "capacity": 7499,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 53,
      "sideline1Angle": 143,
      "sideline2Angle": 323,
      "endZone1Angle": 53,
      "endZone2Angle": 233
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2005,
    "address": "Greensboro, NC",
    "level": "A+"
  },
  {
    "id": "greenville-drive",
    "name": "Fluor Field at the West End",
    "league": "MiLB",
    "team": "Greenville Drive",
    "alternateTeams": [
      "Boston Red Sox"
    ],
    "city": "Greenville",
    "state": "SC",
    "latitude": 34.84217,
    "longitude": -82.40819,
    "orientation": 27,
    "capacity": 5700,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 27,
      "sideline1Angle": 117,
      "sideline2Angle": 297,
      "endZone1Angle": 27,
      "endZone2Angle": 207
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2006,
    "address": "Greenville, SC",
    "level": "A+"
  },
  {
    "id": "hickory-crawdads",
    "name": "L.P. Frans Stadium",
    "league": "MiLB",
    "team": "Hickory Crawdads",
    "alternateTeams": [
      "Texas Rangers"
    ],
    "city": "Hickory",
    "state": "NC",
    "latitude": 35.74899,
    "longitude": -81.37883,
    "orientation": 35,
    "capacity": 5062,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 35,
      "sideline1Angle": 125,
      "sideline2Angle": 305,
      "endZone1Angle": 35,
      "endZone2Angle": 215
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1993,
    "address": "Hickory, NC",
    "level": "A"
  },
  {
    "id": "hudson-valley-renegades",
    "name": "Heritage Financial Park",
    "league": "MiLB",
    "team": "Hudson Valley Renegades",
    "alternateTeams": [
      "New York Yankees"
    ],
    "city": "Wappingers Falls",
    "state": "NY",
    "latitude": 41.52792,
    "longitude": -73.96087,
    "orientation": 84,
    "capacity": 4494,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 84,
      "sideline1Angle": 174,
      "sideline2Angle": 354,
      "endZone1Angle": 84,
      "endZone2Angle": 264
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "Wappingers Falls, NY",
    "level": "A+"
  },
  {
    "id": "jersey-shore-blueclaws",
    "name": "ShoreTown Ballpark",
    "league": "MiLB",
    "team": "Jersey Shore BlueClaws",
    "alternateTeams": [
      "Philadelphia Phillies"
    ],
    "city": "Lakewood",
    "state": "NJ",
    "latitude": 40.07513,
    "longitude": -74.187,
    "orientation": 58,
    "capacity": 6588,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 58,
      "sideline1Angle": 148,
      "sideline2Angle": 328,
      "endZone1Angle": 58,
      "endZone2Angle": 238
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2001,
    "address": "Lakewood, NJ",
    "level": "A+"
  },
  {
    "id": "rome-braves",
    "name": "AdventHealth Stadium",
    "league": "MiLB",
    "team": "Rome Emperors",
    "alternateTeams": [
      "Atlanta Braves"
    ],
    "city": "Rome",
    "state": "GA",
    "latitude": 34.28549,
    "longitude": -85.16738,
    "orientation": 19,
    "capacity": 5105,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 19,
      "sideline1Angle": 109,
      "sideline2Angle": 289,
      "endZone1Angle": 19,
      "endZone2Angle": 199
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2003,
    "address": "Rome, GA",
    "level": "A+"
  },
  {
    "id": "wilmington-blue-rocks",
    "name": "Daniel S. Frawley Stadium",
    "league": "MiLB",
    "team": "Wilmington Blue Rocks",
    "alternateTeams": [
      "Washington Nationals"
    ],
    "city": "Wilmington",
    "state": "DE",
    "latitude": 39.73225,
    "longitude": -75.56444,
    "orientation": 13,
    "capacity": 6532,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 13,
      "sideline1Angle": 103,
      "sideline2Angle": 283,
      "endZone1Angle": 13,
      "endZone2Angle": 193
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1993,
    "address": "Wilmington, DE",
    "level": "A+"
  },
  {
    "id": "winston-salem-dash",
    "name": "Truist Stadium",
    "league": "MiLB",
    "team": "Winston-Salem Dash",
    "alternateTeams": [
      "Chicago White Sox"
    ],
    "city": "Winston-Salem",
    "state": "NC",
    "latitude": 36.09179,
    "longitude": -80.25544,
    "orientation": 59,
    "capacity": 5500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 59,
      "sideline1Angle": 149,
      "sideline2Angle": 329,
      "endZone1Angle": 59,
      "endZone2Angle": 239
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2010,
    "address": "Winston-Salem, NC",
    "level": "A+"
  },
  {
    "id": "beloit-sky-carp",
    "name": "ABC Supply Stadium",
    "league": "MiLB",
    "team": "Beloit Sky Carp",
    "alternateTeams": [
      "Miami Marlins"
    ],
    "city": "Beloit",
    "state": "WI",
    "latitude": 42.49726,
    "longitude": -89.04051,
    "orientation": 42,
    "capacity": 3850,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 42,
      "sideline1Angle": 132,
      "sideline2Angle": 312,
      "endZone1Angle": 42,
      "endZone2Angle": 222
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2021,
    "address": "Beloit, WI",
    "level": "A+"
  },
  {
    "id": "cedar-rapids-kernels",
    "name": "Veterans Memorial Stadium",
    "league": "MiLB",
    "team": "Cedar Rapids Kernels",
    "alternateTeams": [
      "Minnesota Twins"
    ],
    "city": "Cedar Rapids",
    "state": "IA",
    "latitude": 41.96786,
    "longitude": -91.68663,
    "orientation": 44,
    "capacity": 5300,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Cedar Rapids, IA",
    "level": "A+"
  },
  {
    "id": "dayton-dragons",
    "name": "Day Air Ballpark",
    "league": "MiLB",
    "team": "Dayton Dragons",
    "alternateTeams": [
      "Cincinnati Reds"
    ],
    "city": "Dayton",
    "state": "OH",
    "latitude": 39.76425,
    "longitude": -84.18535,
    "orientation": 79,
    "capacity": 8200,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 79,
      "sideline1Angle": 169,
      "sideline2Angle": 349,
      "endZone1Angle": 79,
      "endZone2Angle": 259
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2000,
    "address": "Dayton, OH",
    "level": "A+"
  },
  {
    "id": "fort-wayne-tincaps",
    "name": "Parkview Field",
    "league": "MiLB",
    "team": "Fort Wayne TinCaps",
    "alternateTeams": [
      "San Diego Padres"
    ],
    "city": "Fort Wayne",
    "state": "IN",
    "latitude": 41.07425,
    "longitude": -85.14287,
    "orientation": 35,
    "capacity": 8100,
    "roof": "open",
    "timezone": "America/Indiana/Indianapolis",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 35,
      "sideline1Angle": 125,
      "sideline2Angle": 305,
      "endZone1Angle": 35,
      "endZone2Angle": 215
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2009,
    "address": "Fort Wayne, IN",
    "level": "A+"
  },
  {
    "id": "great-lakes-loons",
    "name": "Dow Diamond",
    "league": "MiLB",
    "team": "Great Lakes Loons",
    "alternateTeams": [
      "Los Angeles Dodgers"
    ],
    "city": "Midland",
    "state": "MI",
    "latitude": 43.60905,
    "longitude": -84.23693,
    "orientation": 91,
    "capacity": 5200,
    "roof": "open",
    "timezone": "America/Detroit",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 91,
      "sideline1Angle": 181,
      "sideline2Angle": 1,
      "endZone1Angle": 91,
      "endZone2Angle": 271
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2007,
    "address": "Midland, MI",
    "level": "A+"
  },
  {
    "id": "lake-county-captains",
    "name": "Classic Auto Group Park",
    "league": "MiLB",
    "team": "Lake County Captains",
    "alternateTeams": [
      "Cleveland Guardians"
    ],
    "city": "Eastlake",
    "state": "OH",
    "latitude": 41.64088,
    "longitude": -81.43604,
    "orientation": 45,
    "capacity": 7273,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2003,
    "address": "Eastlake, OH",
    "level": "A+"
  },
  {
    "id": "lansing-lugnuts",
    "name": "Jackson Field",
    "league": "MiLB",
    "team": "Lansing Lugnuts",
    "alternateTeams": [
      "Athletics"
    ],
    "city": "Lansing",
    "state": "MI",
    "latitude": 42.73483,
    "longitude": -84.54559,
    "orientation": 1,
    "capacity": 11000,
    "roof": "open",
    "timezone": "America/Detroit",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 1,
      "sideline1Angle": 91,
      "sideline2Angle": 271,
      "endZone1Angle": 1,
      "endZone2Angle": 181
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1996,
    "address": "Lansing, MI",
    "level": "A+"
  },
  {
    "id": "peoria-chiefs",
    "name": "Dozer Park",
    "league": "MiLB",
    "team": "Peoria Chiefs",
    "alternateTeams": [
      "St. Louis Cardinals"
    ],
    "city": "Peoria",
    "state": "IL",
    "latitude": 40.68739,
    "longitude": -89.59804,
    "orientation": 50,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 50,
      "sideline1Angle": 140,
      "sideline2Angle": 320,
      "endZone1Angle": 50,
      "endZone2Angle": 230
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Peoria, IL",
    "level": "A+"
  },
  {
    "id": "quad-cities-river-bandits",
    "name": "Modern Woodmen Park",
    "league": "MiLB",
    "team": "Quad Cities River Bandits",
    "alternateTeams": [
      "Kansas City Royals"
    ],
    "city": "Davenport",
    "state": "IA",
    "latitude": 41.51867,
    "longitude": -90.58213,
    "orientation": 133,
    "capacity": 7140,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 133,
      "sideline1Angle": 223,
      "sideline2Angle": 43,
      "endZone1Angle": 133,
      "endZone2Angle": 313
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1931,
    "address": "Davenport, IA",
    "level": "A+"
  },
  {
    "id": "south-bend-cubs",
    "name": "Four Winds Field",
    "league": "MiLB",
    "team": "South Bend Cubs",
    "alternateTeams": [
      "Chicago Cubs"
    ],
    "city": "South Bend",
    "state": "IN",
    "latitude": 41.67029,
    "longitude": -86.2556,
    "orientation": 44,
    "capacity": 5000,
    "roof": "open",
    "timezone": "America/Indiana/Indianapolis",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1987,
    "address": "South Bend, IN",
    "level": "A+"
  },
  {
    "id": "west-michigan-whitecaps",
    "name": "LMCU Ballpark",
    "league": "MiLB",
    "team": "West Michigan Whitecaps",
    "alternateTeams": [
      "Detroit Tigers"
    ],
    "city": "Comstock Park",
    "state": "MI",
    "latitude": 43.04042,
    "longitude": -85.65951,
    "orientation": 17,
    "capacity": 9281,
    "roof": "open",
    "timezone": "America/Detroit",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 17,
      "sideline1Angle": 107,
      "sideline2Angle": 287,
      "endZone1Angle": 17,
      "endZone2Angle": 197
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "Comstock Park, MI",
    "level": "A+"
  },
  {
    "id": "wisconsin-timber-rattlers",
    "name": "Neuroscience Group Field at Fox Cities Stadium",
    "league": "MiLB",
    "team": "Wisconsin Timber Rattlers",
    "alternateTeams": [
      "Milwaukee Brewers"
    ],
    "city": "Grand Chute",
    "state": "WI",
    "latitude": 44.28329,
    "longitude": -88.46884,
    "orientation": 47,
    "capacity": 5900,
    "roof": "open",
    "timezone": "America/Chicago",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 47,
      "sideline1Angle": 137,
      "sideline2Angle": 317,
      "endZone1Angle": 47,
      "endZone2Angle": 227
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Grand Chute, WI",
    "level": "A+"
  },
  {
    "id": "eugene-emeralds",
    "name": "PK Park",
    "league": "MiLB",
    "team": "Eugene Emeralds",
    "alternateTeams": [
      "San Francisco Giants"
    ],
    "city": "Eugene",
    "state": "OR",
    "latitude": 44.05927,
    "longitude": -123.0658,
    "orientation": 131,
    "capacity": 4000,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 131,
      "sideline1Angle": 221,
      "sideline2Angle": 41,
      "endZone1Angle": 131,
      "endZone2Angle": 311
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "turf",
    "opened": 2010,
    "address": "Eugene, OR",
    "level": "A+"
  },
  {
    "id": "everett-aquasox",
    "name": "Funko Field",
    "league": "MiLB",
    "team": "Everett AquaSox",
    "alternateTeams": [
      "Seattle Mariners"
    ],
    "city": "Everett",
    "state": "WA",
    "latitude": 47.96667,
    "longitude": -122.20297,
    "orientation": 64,
    "capacity": 3682,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 64,
      "sideline1Angle": 154,
      "sideline2Angle": 334,
      "endZone1Angle": 64,
      "endZone2Angle": 244
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1947,
    "address": "Everett, WA",
    "level": "A+"
  },
  {
    "id": "hillsboro-hops",
    "name": "Hillsboro Hops Ballpark",
    "league": "MiLB",
    "team": "Hillsboro Hops",
    "alternateTeams": [
      "Arizona Diamondbacks"
    ],
    "city": "Hillsboro",
    "state": "OR",
    "latitude": 45.55528,
    "longitude": -122.90944,
    "orientation": 65,
    "capacity": 4500,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2026,
    "address": "Hillsboro, OR",
    "level": "A+"
  },
  {
    "id": "spokane-indians",
    "name": "Avista Stadium",
    "league": "MiLB",
    "team": "Spokane Indians",
    "alternateTeams": [
      "Colorado Rockies"
    ],
    "city": "Spokane Valley",
    "state": "WA",
    "latitude": 47.66166,
    "longitude": -117.34479,
    "orientation": 136,
    "capacity": 6803,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 136,
      "sideline1Angle": 226,
      "sideline2Angle": 46,
      "endZone1Angle": 136,
      "endZone2Angle": 316
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1958,
    "address": "Spokane Valley, WA",
    "level": "A+"
  },
  {
    "id": "tri-city-dust-devils",
    "name": "Gesa Stadium",
    "league": "MiLB",
    "team": "Tri-City Dust Devils",
    "alternateTeams": [
      "Los Angeles Angels"
    ],
    "city": "Pasco",
    "state": "WA",
    "latitude": 46.26647,
    "longitude": -119.17198,
    "orientation": 181,
    "capacity": 3654,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-north",
      "primarySeatingAngle": 181,
      "sideline1Angle": 271,
      "sideline2Angle": 91,
      "endZone1Angle": 181,
      "endZone2Angle": 1
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Pasco, WA",
    "level": "A+"
  },
  {
    "id": "vancouver-canadians",
    "name": "Rogers Field at Nat Bailey Stadium",
    "league": "MiLB",
    "team": "Vancouver Canadians",
    "alternateTeams": [
      "Toronto Blue Jays"
    ],
    "city": "Vancouver",
    "state": "BC",
    "latitude": 49.24291,
    "longitude": -123.10649,
    "orientation": 213,
    "capacity": 6413,
    "roof": "open",
    "timezone": "America/Vancouver",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southwest-north-northeast",
      "primarySeatingAngle": 213,
      "sideline1Angle": 303,
      "sideline2Angle": 123,
      "endZone1Angle": 213,
      "endZone2Angle": 33
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1951,
    "address": "Vancouver, BC",
    "level": "A+"
  },
  {
    "id": "fresno-grizzlies",
    "name": "Chukchansi Park",
    "league": "MiLB",
    "team": "Fresno Grizzlies",
    "alternateTeams": [
      "Colorado Rockies"
    ],
    "city": "Fresno",
    "state": "CA",
    "latitude": 36.73216,
    "longitude": -119.79065,
    "orientation": 100,
    "capacity": 10650,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 100,
      "sideline1Angle": 190,
      "sideline2Angle": 10,
      "endZone1Angle": 100,
      "endZone2Angle": 280
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2002,
    "address": "Fresno, CA",
    "level": "A"
  },
  {
    "id": "inland-empire-66ers",
    "name": "San Manuel Stadium",
    "league": "MiLB",
    "team": "Inland Empire 66ers",
    "alternateTeams": [
      "Los Angeles Angels"
    ],
    "city": "San Bernardino",
    "state": "CA",
    "latitude": 34.0975,
    "longitude": -117.29541,
    "orientation": 45,
    "capacity": 8000,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1996,
    "address": "San Bernardino, CA",
    "level": "A"
  },
  {
    "id": "lake-elsinore-storm",
    "name": "Lake Elsinore Diamond",
    "league": "MiLB",
    "team": "Lake Elsinore Storm",
    "alternateTeams": [
      "San Diego Padres"
    ],
    "city": "Lake Elsinore",
    "state": "CA",
    "latitude": 33.65427,
    "longitude": -117.30236,
    "orientation": 62,
    "capacity": 7866,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 62,
      "sideline1Angle": 152,
      "sideline2Angle": 332,
      "endZone1Angle": 62,
      "endZone2Angle": 242
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1994,
    "address": "Lake Elsinore, CA",
    "level": "A"
  },
  {
    "id": "modesto-nuts",
    "name": "ONT Field",
    "league": "MiLB",
    "team": "Ontario Tower Buzzers",
    "alternateTeams": [
      "Seattle Mariners"
    ],
    "city": "Ontario",
    "state": "CA",
    "latitude": 34.01846,
    "longitude": -117.60332,
    "orientation": 65,
    "capacity": 4000,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2026,
    "address": "Ontario, CA",
    "level": "A"
  },
  {
    "id": "rancho-cucamonga-quakes",
    "name": "LoanMart Field",
    "league": "MiLB",
    "team": "Rancho Cucamonga Quakes",
    "alternateTeams": [
      "Los Angeles Dodgers"
    ],
    "city": "Rancho Cucamonga",
    "state": "CA",
    "latitude": 34.10271,
    "longitude": -117.54796,
    "orientation": 45,
    "capacity": 6615,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1993,
    "address": "Rancho Cucamonga, CA",
    "level": "A"
  },
  {
    "id": "san-jose-giants",
    "name": "Excite Ballpark",
    "league": "MiLB",
    "team": "San Jose Giants",
    "alternateTeams": [
      "San Francisco Giants"
    ],
    "city": "San Jose",
    "state": "CA",
    "latitude": 37.32073,
    "longitude": -121.86228,
    "orientation": 196,
    "capacity": 4200,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southwest-north-northeast",
      "primarySeatingAngle": 196,
      "sideline1Angle": 286,
      "sideline2Angle": 106,
      "endZone1Angle": 196,
      "endZone2Angle": 16
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1942,
    "address": "San Jose, CA",
    "level": "A"
  },
  {
    "id": "stockton-ports",
    "name": "Banner Island Ballpark",
    "league": "MiLB",
    "team": "Stockton Ports",
    "alternateTeams": [
      "Athletics"
    ],
    "city": "Stockton",
    "state": "CA",
    "latitude": 37.95525,
    "longitude": -121.29781,
    "orientation": 121,
    "capacity": 5200,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 121,
      "sideline1Angle": 211,
      "sideline2Angle": 31,
      "endZone1Angle": 121,
      "endZone2Angle": 301
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2005,
    "address": "Stockton, CA",
    "level": "A"
  },
  {
    "id": "visalia-rawhide",
    "name": "Valley Strong Ballpark",
    "league": "MiLB",
    "team": "Visalia Rawhide",
    "alternateTeams": [
      "Arizona Diamondbacks"
    ],
    "city": "Visalia",
    "state": "CA",
    "latitude": 36.3327,
    "longitude": -119.30486,
    "orientation": 142,
    "capacity": 2468,
    "roof": "open",
    "timezone": "America/Los_Angeles",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 142,
      "sideline1Angle": 232,
      "sideline2Angle": 52,
      "endZone1Angle": 142,
      "endZone2Angle": 322
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1946,
    "address": "Visalia, CA",
    "level": "A"
  },
  {
    "id": "augusta-greenjackets",
    "name": "SRP Park",
    "league": "MiLB",
    "team": "Augusta GreenJackets",
    "alternateTeams": [
      "Atlanta Braves"
    ],
    "city": "North Augusta",
    "state": "SC",
    "latitude": 33.48468,
    "longitude": -81.97444,
    "orientation": 140,
    "capacity": 4782,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 140,
      "sideline1Angle": 230,
      "sideline2Angle": 50,
      "endZone1Angle": 140,
      "endZone2Angle": 320
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2018,
    "address": "North Augusta, SC",
    "level": "A"
  },
  {
    "id": "carolina-mudcats",
    "name": "Wilson Ballpark",
    "league": "MiLB",
    "team": "Wilson Warbirds",
    "alternateTeams": [
      "Milwaukee Brewers"
    ],
    "city": "Wilson",
    "state": "NC",
    "latitude": 35.72083,
    "longitude": -77.91444,
    "orientation": 65,
    "capacity": 6500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2026,
    "address": "Wilson, NC",
    "level": "A"
  },
  {
    "id": "charleston-riverdogs",
    "name": "Joseph P. Riley Jr. Park",
    "league": "MiLB",
    "team": "Charleston RiverDogs",
    "alternateTeams": [
      "Tampa Bay Rays"
    ],
    "city": "Charleston",
    "state": "SC",
    "latitude": 32.79069,
    "longitude": -79.96127,
    "orientation": 193,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southwest-north-northeast",
      "primarySeatingAngle": 193,
      "sideline1Angle": 283,
      "sideline2Angle": 103,
      "endZone1Angle": 193,
      "endZone2Angle": 13
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1997,
    "address": "Charleston, SC",
    "level": "A"
  },
  {
    "id": "columbia-fireflies",
    "name": "Segra Park",
    "league": "MiLB",
    "team": "Columbia Fireflies",
    "alternateTeams": [
      "Kansas City Royals"
    ],
    "city": "Columbia",
    "state": "SC",
    "latitude": 34.0184,
    "longitude": -81.03128,
    "orientation": 118,
    "capacity": 9077,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-southeast-west-northwest",
      "primarySeatingAngle": 118,
      "sideline1Angle": 208,
      "sideline2Angle": 28,
      "endZone1Angle": 118,
      "endZone2Angle": 298
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2016,
    "address": "Columbia, SC",
    "level": "A"
  },
  {
    "id": "delmarva-shorebirds",
    "name": "Arthur W. Perdue Stadium",
    "league": "MiLB",
    "team": "Delmarva Shorebirds",
    "alternateTeams": [
      "Baltimore Orioles"
    ],
    "city": "Salisbury",
    "state": "MD",
    "latitude": 38.36988,
    "longitude": -75.53002,
    "orientation": 90,
    "capacity": 5200,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-west",
      "primarySeatingAngle": 90,
      "sideline1Angle": 180,
      "sideline2Angle": 0,
      "endZone1Angle": 90,
      "endZone2Angle": 270
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1996,
    "address": "Salisbury, MD",
    "level": "A"
  },
  {
    "id": "hub-city-spartanburgers",
    "name": "Fifth Third Park",
    "league": "MiLB",
    "team": "Hub City Spartanburgers",
    "alternateTeams": [
      "Texas Rangers"
    ],
    "city": "Spartanburg",
    "state": "SC",
    "latitude": 34.945,
    "longitude": -81.93583,
    "orientation": 65,
    "capacity": 5000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 65,
      "sideline1Angle": 155,
      "sideline2Angle": 335,
      "endZone1Angle": 65,
      "endZone2Angle": 245
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "turf",
    "opened": 2025,
    "address": "Spartanburg, SC",
    "level": "A+"
  },
  {
    "id": "fayetteville-woodpeckers",
    "name": "Segra Stadium",
    "league": "MiLB",
    "team": "Fayetteville Woodpeckers",
    "alternateTeams": [
      "Houston Astros"
    ],
    "city": "Fayetteville",
    "state": "NC",
    "latitude": 35.05585,
    "longitude": -78.88366,
    "orientation": 43,
    "capacity": 5200,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 43,
      "sideline1Angle": 133,
      "sideline2Angle": 313,
      "endZone1Angle": 43,
      "endZone2Angle": 223
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2019,
    "address": "Fayetteville, NC",
    "level": "A"
  },
  {
    "id": "fredericksburg-nationals",
    "name": "Virginia Credit Union Stadium",
    "league": "MiLB",
    "team": "Fredericksburg Nationals",
    "alternateTeams": [
      "Washington Nationals"
    ],
    "city": "Fredericksburg",
    "state": "VA",
    "latitude": 38.3184,
    "longitude": -77.50908,
    "orientation": 67,
    "capacity": 5000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 67,
      "sideline1Angle": 157,
      "sideline2Angle": 337,
      "endZone1Angle": 67,
      "endZone2Angle": 247
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2020,
    "address": "Fredericksburg, VA",
    "level": "A"
  },
  {
    "id": "kannapolis-cannon-ballers",
    "name": "Atrium Health Ballpark",
    "league": "MiLB",
    "team": "Kannapolis Cannon Ballers",
    "alternateTeams": [
      "Chicago White Sox"
    ],
    "city": "Kannapolis",
    "state": "NC",
    "latitude": 35.49813,
    "longitude": -80.62725,
    "orientation": 42,
    "capacity": 4930,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 42,
      "sideline1Angle": 132,
      "sideline2Angle": 312,
      "endZone1Angle": 42,
      "endZone2Angle": 222
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "turf",
    "opened": 2020,
    "address": "Kannapolis, NC",
    "level": "A"
  },
  {
    "id": "lynchburg-hillcats",
    "name": "Bank of the James Stadium",
    "league": "MiLB",
    "team": "Lynchburg Hillcats",
    "alternateTeams": [
      "Cleveland Guardians"
    ],
    "city": "Lynchburg",
    "state": "VA",
    "latitude": 37.39278,
    "longitude": -79.16562,
    "orientation": 8,
    "capacity": 4291,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 8,
      "sideline1Angle": 98,
      "sideline2Angle": 278,
      "endZone1Angle": 8,
      "endZone2Angle": 188
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Lynchburg, VA",
    "level": "A"
  },
  {
    "id": "myrtle-beach-pelicans",
    "name": "Pelicans Ballpark",
    "league": "MiLB",
    "team": "Myrtle Beach Pelicans",
    "alternateTeams": [
      "Chicago Cubs"
    ],
    "city": "Myrtle Beach",
    "state": "SC",
    "latitude": 33.71159,
    "longitude": -78.88447,
    "orientation": 154,
    "capacity": 6599,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 154,
      "sideline1Angle": 244,
      "sideline2Angle": 64,
      "endZone1Angle": 154,
      "endZone2Angle": 334
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1999,
    "address": "Myrtle Beach, SC",
    "level": "A"
  },
  {
    "id": "salem-red-sox",
    "name": "Carilion Clinic Field at Salem Memorial Ballpark",
    "league": "MiLB",
    "team": "Salem RidgeYaks",
    "alternateTeams": [
      "Boston Red Sox"
    ],
    "city": "Salem",
    "state": "VA",
    "latitude": 37.28559,
    "longitude": -80.03697,
    "orientation": 158,
    "capacity": 6300,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "south-southeast-north-northwest",
      "primarySeatingAngle": 158,
      "sideline1Angle": 248,
      "sideline2Angle": 68,
      "endZone1Angle": 158,
      "endZone2Angle": 338
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1995,
    "address": "Salem, VA",
    "level": "A"
  },
  {
    "id": "bradenton-marauders",
    "name": "LECOM Park",
    "league": "MiLB",
    "team": "Bradenton Marauders",
    "alternateTeams": [
      "Pittsburgh Pirates"
    ],
    "city": "Bradenton",
    "state": "FL",
    "latitude": 27.48546,
    "longitude": -82.57064,
    "orientation": 44,
    "capacity": 8500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 44,
      "sideline1Angle": 134,
      "sideline2Angle": 314,
      "endZone1Angle": 44,
      "endZone2Angle": 224
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1923,
    "address": "Bradenton, FL",
    "level": "A"
  },
  {
    "id": "clearwater-threshers",
    "name": "BayCare Ballpark",
    "league": "MiLB",
    "team": "Clearwater Threshers",
    "alternateTeams": [
      "Philadelphia Phillies"
    ],
    "city": "Clearwater",
    "state": "FL",
    "latitude": 27.97149,
    "longitude": -82.73185,
    "orientation": 45,
    "capacity": 8500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 45,
      "sideline1Angle": 135,
      "sideline2Angle": 315,
      "endZone1Angle": 45,
      "endZone2Angle": 225
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 2004,
    "address": "Clearwater, FL",
    "level": "A"
  },
  {
    "id": "daytona-tortugas",
    "name": "Jackie Robinson Ballpark",
    "league": "MiLB",
    "team": "Daytona Tortugas",
    "alternateTeams": [
      "Cincinnati Reds"
    ],
    "city": "Daytona Beach",
    "state": "FL",
    "latitude": 29.20961,
    "longitude": -81.01607,
    "orientation": 352,
    "capacity": 4200,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-south",
      "primarySeatingAngle": 352,
      "sideline1Angle": 82,
      "sideline2Angle": 262,
      "endZone1Angle": 352,
      "endZone2Angle": 172
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1914,
    "address": "Daytona Beach, FL",
    "level": "A"
  },
  {
    "id": "dunedin-blue-jays",
    "name": "TD Ballpark",
    "league": "MiLB",
    "team": "Dunedin Blue Jays",
    "alternateTeams": [
      "Toronto Blue Jays"
    ],
    "city": "Dunedin",
    "state": "FL",
    "latitude": 28.00389,
    "longitude": -82.78683,
    "orientation": 139,
    "capacity": 8500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "southeast-northwest",
      "primarySeatingAngle": 139,
      "sideline1Angle": 229,
      "sideline2Angle": 49,
      "endZone1Angle": 139,
      "endZone2Angle": 319
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "turf",
    "opened": 1990,
    "address": "Dunedin, FL",
    "level": "A"
  },
  {
    "id": "fort-myers-mighty-mussels",
    "name": "Hammond Stadium",
    "league": "MiLB",
    "team": "Fort Myers Mighty Mussels",
    "alternateTeams": [
      "Minnesota Twins"
    ],
    "city": "Fort Myers",
    "state": "FL",
    "latitude": 26.53804,
    "longitude": -81.84193,
    "orientation": 27,
    "capacity": 9300,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 27,
      "sideline1Angle": 117,
      "sideline2Angle": 297,
      "endZone1Angle": 27,
      "endZone2Angle": 207
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1991,
    "address": "Fort Myers, FL",
    "level": "A"
  },
  {
    "id": "jupiter-hammerheads",
    "name": "Roger Dean Chevrolet Stadium",
    "league": "MiLB",
    "team": "Jupiter Hammerheads",
    "alternateTeams": [
      "Miami Marlins"
    ],
    "city": "Jupiter",
    "state": "FL",
    "latitude": 26.89092,
    "longitude": -80.1166,
    "orientation": 59,
    "capacity": 6871,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 59,
      "sideline1Angle": 149,
      "sideline2Angle": 329,
      "endZone1Angle": 59,
      "endZone2Angle": 239
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1998,
    "address": "Jupiter, FL",
    "level": "A"
  },
  {
    "id": "lakeland-flying-tigers",
    "name": "Publix Field at Joker Marchant Stadium",
    "league": "MiLB",
    "team": "Lakeland Flying Tigers",
    "alternateTeams": [
      "Detroit Tigers"
    ],
    "city": "Lakeland",
    "state": "FL",
    "latitude": 28.07451,
    "longitude": -81.95102,
    "orientation": 38,
    "capacity": 8500,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "northeast-southwest",
      "primarySeatingAngle": 38,
      "sideline1Angle": 128,
      "sideline2Angle": 308,
      "endZone1Angle": 38,
      "endZone2Angle": 218
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1966,
    "address": "Lakeland, FL",
    "level": "A"
  },
  {
    "id": "palm-beach-cardinals",
    "name": "Roger Dean Chevrolet Stadium",
    "league": "MiLB",
    "team": "Palm Beach Cardinals",
    "alternateTeams": [
      "St. Louis Cardinals"
    ],
    "city": "Jupiter",
    "state": "FL",
    "latitude": 26.89092,
    "longitude": -80.1166,
    "orientation": 59,
    "capacity": 6871,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 59,
      "sideline1Angle": 149,
      "sideline2Angle": 329,
      "endZone1Angle": 59,
      "endZone2Angle": 239
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1998,
    "address": "Jupiter, FL",
    "level": "A"
  },
  {
    "id": "st-lucie-mets",
    "name": "Clover Park",
    "league": "MiLB",
    "team": "St. Lucie Mets",
    "alternateTeams": [
      "New York Mets"
    ],
    "city": "Port St. Lucie",
    "state": "FL",
    "latitude": 27.32494,
    "longitude": -80.40467,
    "orientation": 17,
    "capacity": 7000,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "north-northeast-south-southwest",
      "primarySeatingAngle": 17,
      "sideline1Angle": 107,
      "sideline2Angle": 287,
      "endZone1Angle": 17,
      "endZone2Angle": 197
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1988,
    "address": "Port St. Lucie, FL",
    "level": "A"
  },
  {
    "id": "tampa-tarpons",
    "name": "George M. Steinbrenner Field",
    "league": "MiLB",
    "team": "Tampa Tarpons",
    "alternateTeams": [
      "New York Yankees"
    ],
    "city": "Tampa",
    "state": "FL",
    "latitude": 27.98006,
    "longitude": -82.50686,
    "orientation": 62,
    "capacity": 11026,
    "roof": "open",
    "timezone": "America/New_York",
    "seatingGeometry": {
      "bowlShape": "diamond",
      "fieldDimensions": {
        "length": 330,
        "width": 330
      },
      "endZoneOrientation": "east-northeast-west-southwest",
      "primarySeatingAngle": 62,
      "sideline1Angle": 152,
      "sideline2Angle": 332,
      "endZone1Angle": 62,
      "endZone2Angle": 242
    },
    "venueType": "baseball",
    "sport": "baseball",
    "surface": "grass",
    "opened": 1996,
    "address": "Tampa, FL",
    "level": "A"
  }
];

export function getUnifiedVenueById(id: string): UnifiedVenue | null {
  return ALL_UNIFIED_VENUES.find(venue => venue.id === id) || null;
}

export function getUnifiedVenuesByLeague(league: 'MLB' | 'NFL' | 'MiLB'): UnifiedVenue[] {
  return ALL_UNIFIED_VENUES.filter(venue => venue.league === league);
}

export function convertToLegacyStadium(venue: UnifiedVenue): any {
  return {
    id: venue.id,
    name: venue.name,
    team: venue.team,
    city: venue.city,
    state: venue.state,
    latitude: venue.latitude,
    longitude: venue.longitude,
    orientation: venue.orientation,
    capacity: venue.capacity,
    roof: venue.roof,
    roofHeight: venue.roofHeight,
    upperDeckHeight: venue.upperDeckHeight,
    timezone: venue.timezone,
    opened: venue.opened,
    surface: venue.surface,
    features: venue.features
  };
}

// League-related exports
export const ALL_LEAGUES = ['MLB', 'NFL', 'MiLB'] as const;

export function getAllLeagues() {
  return ALL_LEAGUES;
}

export function getLeagueInfo(league: string) {
  const leagueInfo: Record<string, any> = {
    MLB: { 
      name: 'Major League Baseball', 
      sport: 'baseball',
      season: { start: 'April', end: 'October' },
      typicalGameTimes: ['12:00', '13:00', '19:00']
    },
    NFL: { 
      name: 'National Football League', 
      sport: 'football',
      season: { start: 'September', end: 'February' },
      typicalGameTimes: ['13:00', '16:00', '20:00']
    },
    MiLB: { 
      name: 'Minor League Baseball', 
      sport: 'baseball',
      season: { start: 'April', end: 'September' },
      typicalGameTimes: ['12:00', '18:00', '19:00']
    }
  };
  return leagueInfo[league] || null;
}

export function getVenuesByLeague(league: string): UnifiedVenue[] {
  return ALL_UNIFIED_VENUES.filter(venue => venue.league === league);
}

export function getMiLBLevels() {
  return ['AAA', 'AA', 'A+', 'A'];
}

export function getMiLBVenuesByLevel(level: string): UnifiedVenue[] {
  return ALL_UNIFIED_VENUES.filter(venue => venue.league === 'MiLB' && venue.level === level);
}

export function isMiLBVenue(venue: UnifiedVenue): boolean {
  return venue.league === 'MiLB';
}

export function getVenueSport(venue: UnifiedVenue): string {
  return venue.venueType || 'baseball'; // Default to baseball if not specified
}
