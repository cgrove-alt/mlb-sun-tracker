import { StadiumGuide } from '../stadiumGuides';

export const aaStadiumGuides: Record<string, StadiumGuide> = {
  'akron-rubberducks': {
    id: 'akron-rubberducks',
    name: 'Canal Park',
    team: 'Akron RubberDucks',
    opened: 1997,
    capacity: 7630,
    overview: {
      description: 'Home to the Akron RubberDucks (Cleveland Guardians Double-A affiliate), Canal Park has welcomed fans in Akron, Ohio since 1997. The open-air natural grass ballpark seats 7,630 and sees shifting sun exposure across spring, summer, and late-season dates. Home plate faces north (354° via aerial orthophoto measurements), meaning seats behind home plate and the third-base side tend to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to the third-base side through 4:05 PM and 7:05 PM games. Seasonal sun shifts distinctly at 41.1°N: crisp April starts (57° midday sun) often favor sun-warmed seats, whereas July and August day games (69°) reward shaded rows. Mid-July sunset arrives around 8:54 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:38 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Cleveland Guardians',
        'Opened in 1997 with 7,630 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '354° (north) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: ['Located in Akron, Ohio (41.08°N)', 'Mid-July sunset around 8:54 PM with 69° midday sun altitude'],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate', 'Third base side'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate and along the third-base side',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'Seats behind home plate and the third-base side have the sun at their backs for 1:05 PM games at this 354° (north) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:54 PM), the third-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 57° in April to 69° in July at 41.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cincinnati chili', 'Pierogies', 'Stadium mustard', 'Buckeye candy'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Great Lakes', 'Platform', 'Fat Head\'s']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Akron RubberDucks game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Akron, sunset runs near 8:54 PM in mid-July, and by mid-September sunset shifts earlier to about 7:38 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 41.1°N, midday sun climbs from 57° in April to 69° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Canal Park\'s 354° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Canal Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Akron, OH',
      description: 'Located in Akron, Ohio, Canal Park hosts Akron RubberDucks home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Akron, Ohio',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Akron'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1997,
          event: 'Canal Park opens in Akron, OH'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Akron, Ohio',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Canal Park (354° north), seats behind home plate and the third-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:54 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 69°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'altoona-curve': {
    id: 'altoona-curve',
    name: 'Peoples Natural Gas Field',
    team: 'Altoona Curve',
    opened: 1999,
    capacity: 7210,
    overview: {
      description: 'The Altoona Curve (Double-A affiliate of the Pittsburgh Pirates) play their home schedule at Peoples Natural Gas Field in Altoona, Pennsylvania, a 7,210-capacity open-air natural grass ballpark that opened in 1999. With home plate facing south (172°, verified via aerial orthophoto measurements), the first-base side keeps the sun at its back from afternoon first pitch into 7:05 PM twilight innings, shading ahead of stands across the infield. Mid-latitude sun geometry (40.5°N) gives Altoona steep 70° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Mid-July sunset arrives around 8:40 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:25 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the Pittsburgh Pirates',
        'Opened in 1999 with 7,210 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '172° (south) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Altoona, Pennsylvania (40.47°N)',
        'Mid-July sunset around 8:40 PM with 70° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['First base side'],
        evening: ['First base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor the first-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 172° (south) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the first-base side for twilight glare relief before midsummer sunset around 8:40 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 58° in April to 70° in July at 40.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheesesteaks', 'Soft pretzels', 'Yuengling beer', 'Whoopie pies'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Yuengling', 'Victory', 'Troegs']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Altoona Curve game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Altoona, sunset runs near 8:40 PM in mid-July, and by mid-September dusk arrives near 7:25 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 40.5°N, midday sun climbs from 58° in April to 70° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Peoples Natural Gas Field\'s 172° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Peoples Natural Gas Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Altoona, PA',
      description: 'Altoona Curve home dates bring fans to Altoona, Pennsylvania across a five-month Double-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Altoona, Pennsylvania',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Altoona'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1999,
          event: 'Peoples Natural Gas Field opens in Altoona, PA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Altoona, Pennsylvania',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Peoples Natural Gas Field (172° south), the first-base side shades earliest from the upper rows forward',
        'Mid-July sunset arrives around 8:40 PM in Altoona, giving summer evening games over an hour of low western sun before dusk'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 70°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'binghamton-rumble-ponies': {
    id: 'binghamton-rumble-ponies',
    name: 'Mirabito Stadium',
    team: 'Binghamton Rumble Ponies',
    opened: 1992,
    capacity: 6012,
    overview: {
      description: 'Home to the Binghamton Rumble Ponies (New York Mets Double-A affiliate), Mirabito Stadium has welcomed fans in Binghamton, New York since 1992. The open-air natural grass ballpark seats 6,012 and sees shifting sun exposure across spring, summer, and late-season dates. Measured at 32° (north-northeast) via aerial orthophoto measurements, shade at Mirabito Stadium begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. Mid-latitude sun geometry (42.1°N) gives Binghamton steep 69° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Mid-July sunset arrives around 8:34 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:16 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the New York Mets',
        'Opened in 1992 with 6,012 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '32° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Binghamton, New York (42.10°N)',
        'Mid-July sunset around 8:34 PM with 69° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side', 'Seating behind home plate'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing north-northeast (32°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:34 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 57° in April to 69° in July at 42.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Nathan\'s hot dogs', 'New York pizza', 'Knishes', 'Black and white cookies'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Brooklyn Brewery', 'Blue Point', 'Southern Tier']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Binghamton Rumble Ponies game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Binghamton, sunset runs near 8:34 PM in mid-July, and by mid-September dusk arrives near 7:16 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 42.1°N, midday sun climbs from 57° in April to 69° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Mirabito Stadium\'s 32° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Mirabito Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Binghamton, NY',
      description: 'Located in Binghamton, New York, Mirabito Stadium hosts Binghamton Rumble Ponies home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Binghamton, New York',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Binghamton'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1992,
          event: 'Mirabito Stadium opens in Binghamton, NY'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Binghamton, New York',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Mirabito Stadium (32° north-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:34 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 69°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'bowie-baysox': {
    id: 'bowie-baysox',
    name: 'Prince George\'s Stadium',
    team: 'Chesapeake Baysox',
    opened: 1994,
    capacity: 10000,
    overview: {
      description: 'Located in Bowie, Maryland, Prince George\'s Stadium serves as the Double-A home ballpark for the Chesapeake Baysox, an affiliate of the Baltimore Orioles. Built in 1994 with seating for 10,000 fans on a natural grass diamond, it plays entirely open to the sky. Home plate faces north-northeast (25° via aerial orthophoto measurements), meaning seats behind home plate tend to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to the third-base side through 4:05 PM and 7:05 PM games. At 38.9°N in the Northeast and Mid-Atlantic, midsummer midday sun rises near 72° while April starts sit closer to 60°, shifting sharply from cool spring afternoons to warm July day games. Mid-July sunset arrives around 8:29 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:18 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the Baltimore Orioles',
        'Opened in 1994 with 10,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '25° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Bowie, Maryland (38.95°N)',
        'Mid-July sunset around 8:29 PM with 72° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 25° (north-northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:29 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 60° in April to 72° in July at 38.9°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Crab cakes', 'Old Bay fries', 'Pit beef sandwiches', 'Natty Boh beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Flying Dog', 'Heavy Seas', 'Union Craft']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Chesapeake Baysox game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Multiple locations']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:29 PM; by mid-September dusk arrives near 7:18 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 38.9°N, midday sun climbs from 60° in April to 72° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Prince George\'s Stadium\'s 25° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Prince George\'s Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Bowie, MD',
      description: 'Set in Bowie, Maryland, Prince George\'s Stadium is an open-air Double-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Bowie, Maryland',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Bowie'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1994,
          event: 'Prince George\'s Stadium opens in Bowie, MD'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Bowie, Maryland',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Prince George\'s Stadium (25° north-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:29 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 72°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'erie-seawolves': {
    id: 'erie-seawolves',
    name: 'UPMC Park',
    team: 'Erie SeaWolves',
    opened: 1995,
    capacity: 6000,
    overview: {
      description: 'Located in Erie, Pennsylvania, UPMC Park serves as the Double-A home ballpark for the Erie SeaWolves, an affiliate of the Detroit Tigers. Built in 1995 with seating for 6,000 fans on a natural grass diamond, it plays entirely open to the sky. Based on aerial orthophoto measurements showing a 17° (north-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. At 42.1°N in the Northeast and Mid-Atlantic, midsummer midday sun rises near 68° while April starts sit closer to 57°, shifting sharply from cool spring afternoons to warm July day games. Because midsummer sunset holds until about 8:51 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Detroit Tigers',
        'Opened in 1995 with 6,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '17° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Erie, Pennsylvania (42.13°N)',
        'Mid-July sunset around 8:51 PM with 68° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing north-northeast (17°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:51 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 57° in April to 68° in July at 42.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheesesteaks', 'Soft pretzels', 'Yuengling beer', 'Whoopie pies'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Yuengling', 'Victory', 'Troegs']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Erie SeaWolves game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:51 PM; by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 42.1°N, midday sun climbs from 57° in April to 68° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across UPMC Park\'s 17° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official UPMC Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Erie, PA',
      description: 'Set in Erie, Pennsylvania, UPMC Park is an open-air Double-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Erie, Pennsylvania',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Erie'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1995,
          event: 'UPMC Park opens in Erie, PA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Erie, Pennsylvania',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at UPMC Park (17° north-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:51 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 68°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'harrisburg-senators': {
    id: 'harrisburg-senators',
    name: 'FNB Field',
    team: 'Harrisburg Senators',
    opened: 1987,
    capacity: 6187,
    overview: {
      description: 'FNB Field in Harrisburg, Pennsylvania is the 6,187-seat open-air home of the Harrisburg Senators, Double-A affiliate of the Washington Nationals. Opened in 1987 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Oriented at 175° (south) from home plate to center field per aerial orthophoto measurements, FNB Field keeps the sun behind the first-base side across both 1:05 PM day games and 7:05 PM evening starts, making those sections the earliest to move into shade. At 40.3°N in the Northeast and Mid-Atlantic, midsummer midday sun rises near 70° while April starts sit closer to 59°, shifting sharply from cool spring afternoons to warm July day games. Because midsummer sunset holds until about 8:33 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September dusk arrives near 7:19 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the Washington Nationals',
        'Opened in 1987 with 6,187 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '175° (south) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Harrisburg, Pennsylvania (40.26°N)',
        'Mid-July sunset around 8:33 PM with 70° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['First base side'],
        evening: ['First base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor the first-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing south (175°), the first-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The first-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:33 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 59° in April to 70° in July at 40.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheesesteaks', 'Soft pretzels', 'Yuengling beer', 'Whoopie pies'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Yuengling', 'Victory', 'Troegs']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Harrisburg Senators game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:33 PM; by mid-September dusk arrives near 7:19 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 40.3°N, midday sun climbs from 59° in April to 70° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across FNB Field\'s 175° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official FNB Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Harrisburg, PA',
      description: 'FNB Field sits in Harrisburg, Pennsylvania (40.26°N). Plan arrival around local traffic and seasonal Pennsylvania weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Harrisburg, Pennsylvania',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Harrisburg'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1987,
          event: 'FNB Field opens in Harrisburg, PA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Harrisburg, Pennsylvania',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at FNB Field (175° south), the first-base side shades earliest from the upper rows forward',
        'Mid-July sunset arrives around 8:33 PM in Harrisburg, giving summer evening games over an hour of low western sun before dusk'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 70°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'hartford-yard-goats': {
    id: 'hartford-yard-goats',
    name: 'Dunkin\' Park',
    team: 'Hartford Yard Goats',
    opened: 2017,
    capacity: 6121,
    overview: {
      description: 'The Hartford Yard Goats (Double-A affiliate of the Colorado Rockies) play their home schedule at Dunkin\' Park in Hartford, Connecticut, a 6,121-capacity open-air natural grass ballpark that opened in 2017. Based on aerial orthophoto measurements showing a 103° (east-southeast) field axis, early-afternoon shade starts along the first-base side and behind home plate at 1:05 PM and favors seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. Mid-latitude sun geometry (41.8°N) gives Hartford steep 69° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Plan for evening glare in peak summer when sunset stays as late as 8:21 PM; by mid-September sunset drops to 7:03 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Colorado Rockies',
        'Opened in 2017 with 6,121 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '103° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Hartford, Connecticut (41.77°N)',
        'Mid-July sunset around 8:21 PM with 69° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side', 'Seating behind home plate'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side and behind home plate',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing east-southeast (103°), the first-base side and seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:21 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 57° in April to 69° in July at 41.8°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['New Haven pizza', 'Steamed cheeseburgers', 'Hot lobster rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: true,
        localBreweries: ['Two Roads', 'New England Brewing', 'Thomas Hooker']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Hartford Yard Goats game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Hartford, sunset runs near 8:21 PM in mid-July, and by mid-September sunset drops to 7:03 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 41.8°N, midday sun climbs from 57° in April to 69° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Dunkin\' Park\'s 103° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Dunkin\' Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Hartford, CT',
      description: 'Hartford Yard Goats home dates bring fans to Hartford, Connecticut across a five-month Double-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Hartford, Connecticut',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Hartford'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2017,
          event: 'Dunkin\' Park opens in Hartford, CT'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Hartford, Connecticut',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Dunkin\' Park (103° east-southeast), the first-base side and seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:21 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 69°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'new-hampshire-fisher-cats': {
    id: 'new-hampshire-fisher-cats',
    name: 'Delta Dental Stadium',
    team: 'New Hampshire Fisher Cats',
    opened: 2005,
    capacity: 7500,
    overview: {
      description: 'The New Hampshire Fisher Cats (Double-A affiliate of the Toronto Blue Jays) play their home schedule at Delta Dental Stadium in Manchester, New Hampshire, a 7,500-capacity open-air natural grass ballpark that opened in 2005. Measured at 38° (northeast) via aerial orthophoto measurements, shade at Delta Dental Stadium begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. Mid-latitude sun geometry (43.0°N) gives Manchester steep 68° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Because midsummer sunset holds until about 8:19 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Toronto Blue Jays',
        'Opened in 2005 with 7,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '38° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Manchester, New Hampshire (42.98°N)',
        'Mid-July sunset around 8:19 PM with 68° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side', 'Seating behind home plate'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 38° (northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:19 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 56° in April to 68° in July at 43.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Apple cider donuts', 'Maple syrup items', 'Chowder', 'White Mountain beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official New Hampshire Fisher Cats game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Manchester, sunset runs near 8:19 PM in mid-July, and by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 43.0°N, midday sun climbs from 56° in April to 68° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Delta Dental Stadium\'s 38° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Delta Dental Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Manchester, NH',
      description: 'New Hampshire Fisher Cats home dates bring fans to Manchester, New Hampshire across a five-month Double-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Manchester, New Hampshire',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Manchester'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2005,
          event: 'Delta Dental Stadium opens in Manchester, NH'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Manchester, New Hampshire',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Delta Dental Stadium (38° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:19 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 68°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'portland-sea-dogs': {
    id: 'portland-sea-dogs',
    name: 'Delta Dental Park at Hadlock Field',
    team: 'Portland Sea Dogs',
    opened: 1994,
    capacity: 7368,
    overview: {
      description: 'The Portland Sea Dogs (Double-A affiliate of the Boston Red Sox) play their home schedule at Delta Dental Park at Hadlock Field in Portland, Maine, a 7,368-capacity open-air natural grass ballpark that opened in 1994. With a measured 14° (north-northeast) home-to-center-field bearing from aerial orthophoto measurements, 1:05 PM day games at Delta Dental Park at Hadlock Field shade earliest behind home plate and along the third-base side, then shift as the sun tracks west so the third-base side gains earlier relief for 4:05 PM and 7:05 PM starts. Mid-latitude sun geometry (43.7°N) gives Portland steep 67° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Plan for evening glare in peak summer when sunset stays as late as 8:17 PM; by mid-September sunset drops to 6:54 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Boston Red Sox',
        'Opened in 1994 with 7,368 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '14° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Portland, Maine (43.66°N)',
        'Mid-July sunset around 8:17 PM with 67° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate', 'Third base side'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate and along the third-base side',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and the third-base side and higher covered rows where the 14° (north-northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:17 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 55° in April to 67° in July at 43.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Lobster rolls', 'Blueberry pie', 'Whoopie pies', 'Sea Dog beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Allagash', 'Sea Dog', 'Shipyard']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Portland Sea Dogs game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Portland, sunset runs near 8:17 PM in mid-July, and by mid-September sunset drops to 6:54 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 43.7°N, midday sun climbs from 55° in April to 67° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Delta Dental Park at Hadlock Field\'s 14° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Delta Dental Park at Hadlock Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Portland, ME',
      description: 'Portland Sea Dogs home dates bring fans to Portland, Maine across a five-month Double-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Portland, Maine',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Portland'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1994,
          event: 'Delta Dental Park at Hadlock Field opens in Portland, ME'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Portland, Maine',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Delta Dental Park at Hadlock Field (14° north-northeast), seats behind home plate and the third-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:17 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 67°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'reading-fightin-phils': {
    id: 'reading-fightin-phils',
    name: 'FirstEnergy Stadium',
    team: 'Reading Fightin Phils',
    opened: 1951,
    capacity: 9000,
    overview: {
      description: 'FirstEnergy Stadium in Reading, Pennsylvania is the 9,000-seat open-air home of the Reading Fightin Phils, Double-A affiliate of the Philadelphia Phillies. Opened in 1951 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate at FirstEnergy Stadium faces northeast (39°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. At 40.4°N in the Northeast and Mid-Atlantic, midsummer midday sun rises near 70° while April starts sit closer to 59°, shifting sharply from cool spring afternoons to warm July day games. Plan for evening glare in peak summer when sunset stays as late as 8:29 PM; by mid-September dusk arrives near 7:15 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the Philadelphia Phillies',
        'Opened in 1951 with 9,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '39° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Reading, Pennsylvania (40.37°N)',
        'Mid-July sunset around 8:29 PM with 70° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side', 'Seating behind home plate'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 39° (northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:29 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 59° in April to 70° in July at 40.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheesesteaks', 'Soft pretzels', 'Yuengling beer', 'Whoopie pies'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Yuengling', 'Victory', 'Troegs']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Reading Fightin Phils game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Multiple locations']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:29 PM; by mid-September dusk arrives near 7:15 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 40.4°N, midday sun climbs from 59° in April to 70° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across FirstEnergy Stadium\'s 39° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official FirstEnergy Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Reading, PA',
      description: 'FirstEnergy Stadium sits in Reading, Pennsylvania (40.37°N). Plan arrival around local traffic and seasonal Pennsylvania weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Reading, Pennsylvania',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Reading'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1951,
          event: 'FirstEnergy Stadium opens in Reading, PA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Reading, Pennsylvania',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at FirstEnergy Stadium (39° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:29 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 70°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'richmond-flying-squirrels': {
    id: 'richmond-flying-squirrels',
    name: 'CarMax Park',
    team: 'Richmond Flying Squirrels',
    opened: 2026,
    capacity: 12134,
    overview: {
      description: 'CarMax Park in Richmond, Virginia opened in 2026 as the 12,134-seat open-air home of the Richmond Flying Squirrels, Double-A affiliate of the San Francisco Giants in the Eastern League. Designed with a natural grass field, it marks a modern new era for professional baseball in Virginia\'s capital. Because CarMax Park opened in 2026 and its home-plate-to-center-field compass axis is still pending post-construction aerial survey, the surest daytime sun relief comes from rows tucked beneath upper overhangs or shaded concourse areas rather than guessing a foul-line side. At 37.6°N across the Southeast, July midday sun reaches about 73°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:28 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:20 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the San Francisco Giants',
        'Opened in 2026 in Richmond, VA (12,134 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Home-plate-to-center-field compass axis pending post-construction aerial survey'
      ],
      uniqueFeatures: [
        'Located in Richmond, Virginia (37.57°N)',
        'Mid-July sunset around 8:28 PM with 73° midday solar altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: [],
        afternoon: [],
        evening: []
      },
      coveredSeating: ['Rows beneath upper overhangs and roof canopies', 'Covered concourse areas'],
      shadeTips: [
        'Field orientation for CarMax Park is pending post-construction aerial survey; rely on covered overhang seating for daytime games',
        'Use the game-time lookup above for exact local sunset timing'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store and enclosed concourse spaces'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered lower-bowl rows during midsummer midday sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: 'Covered Overhang Rows',
          tip: 'Because CarMax Park\'s compass axis is still pending aerial survey after opening in 2026, upper rows beneath roof or press-box overhangs offer the most dependable shade for 1:05 PM day games.',
          category: 'shade'
        },
        {
          section: 'Evening Start Timing',
          tip: 'Summer sunset in Richmond stays as late as 8:28 PM in mid-July, so bring sunglasses for early innings of 7:05 PM starts before shade spreads naturally across the bowl.',
          category: 'view'
        }
      ]
    },
    concessions: {
      signature: [],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: []
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Richmond Flying Squirrels game-day parking guidance before arriving',
        tip: 'Arrive early for weekend and holiday dates'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['ADA seating across seating bowl'],
        entrance: 'Main gates',
        elevators: ['Available to upper concourse/suite levels where present']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Main concourse'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: 'Accessible spaces in ballpark parking areas'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:28 PM; by mid-September dusk arrives near 7:20 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 73° in Richmond; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Check the venue lookup above for local sunset timing and prioritize covered seating while CarMax Park\'s post-construction aerial orientation survey is pending.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official CarMax Park bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Central Richmond, VA',
      description: 'CarMax Park sits in central Richmond, Virginia, hosting Eastern League baseball from April through September amid humid mid-Atlantic summers and warm early-evening starts.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Richmond, Virginia',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Richmond'
      },
      rideShare: {
        pickupZone: 'Near main ballpark entrance',
        dropoffZone: 'Near main ballpark entrance',
        surgePricing: 'Possible immediately after games'
      }
    },
    history: {
      timeline: [
        {
          year: 2026,
          event: 'CarMax Park opens in Richmond, VA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league baseball in Richmond, Virginia',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'Prioritize covered rows beneath structural overhangs for 1:05 PM day games while CarMax Park\'s post-construction orientation survey is pending',
        'Mid-July sunset in Richmond arrives around 8:28 PM, so sunglasses help during the opening innings of summer night starts'
      ],
      avoidThese: ['Uncovered sun-exposed seats without hat and sunscreen during 73° midsummer midday sun'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'somerset-patriots': {
    id: 'somerset-patriots',
    name: 'TD Bank Ballpark',
    team: 'Somerset Patriots',
    opened: 1999,
    capacity: 6100,
    overview: {
      description: 'Located in Bridgewater, New Jersey, TD Bank Ballpark serves as the Double-A home ballpark for the Somerset Patriots, an affiliate of the New York Yankees. Built in 1999 with seating for 6,100 fans on a natural grass diamond, it plays entirely open to the sky. Home plate at TD Bank Ballpark faces southeast (125°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade along the first-base side, extending across seats behind home plate by 4:05 PM, and favoring seats behind home plate during 7:05 PM twilight innings. At 40.6°N in the Northeast and Mid-Atlantic, midsummer midday sun rises near 70° while April starts sit closer to 58°, shifting sharply from cool spring afternoons to warm July day games. Mid-July sunset arrives around 8:24 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:10 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the New York Yankees',
        'Opened in 1999 with 6,100 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '125° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Bridgewater, New Jersey (40.56°N)',
        'Mid-July sunset around 8:24 PM with 70° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate', 'First base side'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 125° (southeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor seats behind home plate for twilight glare relief before midsummer sunset around 8:24 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 58° in April to 70° in July at 40.6°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Pork roll sandwiches', 'Salt water taffy', 'Disco fries', 'Italian hot dogs'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Somerset Patriots game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:24 PM; by mid-September dusk arrives near 7:10 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 40.6°N, midday sun climbs from 58° in April to 70° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across TD Bank Ballpark\'s 125° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official TD Bank Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Bridgewater, NJ',
      description: 'Set in Bridgewater, New Jersey, TD Bank Ballpark is an open-air Double-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Bridgewater, New Jersey',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Bridgewater'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1999,
          event: 'TD Bank Ballpark opens in Bridgewater, NJ'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Bridgewater, New Jersey',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at TD Bank Ballpark (125° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:24 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 70°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'birmingham-barons': {
    id: 'birmingham-barons',
    name: 'Regions Field',
    team: 'Birmingham Barons',
    opened: 2013,
    capacity: 8500,
    overview: {
      description: 'Home to the Birmingham Barons (Chicago White Sox Double-A affiliate), Regions Field has welcomed fans in Birmingham, Alabama since 2013. The open-air natural grass ballpark seats 8,500 and sees shifting sun exposure across spring, summer, and late-season dates. Home plate faces east-southeast (104° via aerial orthophoto measurements), meaning seats behind home plate and the first-base side tend to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to seats behind home plate through 4:05 PM and 7:05 PM games. Warm southeastern humidity amplifies direct sun during Birmingham afternoon games, where July sun angles peak near 77° compared with a gentler 65° in April. Plan for evening glare in peak summer when sunset stays as late as 7:55 PM; by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Chicago White Sox',
        'Opened in 2013 with 8,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '104° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Birmingham, Alabama (33.51°N)',
        'Mid-July sunset around 7:55 PM with 77° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate', 'First base side'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate and along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing east-southeast (104°), seats behind home plate and the first-base side get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 7:55 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 77° in July at 33.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['BBQ pulled pork', 'Fried chicken', 'Banana pudding', 'Sweet home fries'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Birmingham Barons game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Multiple locations']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Birmingham, sunset runs near 7:55 PM in mid-July, and by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 77° in Birmingham; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Regions Field\'s 104° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Regions Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Birmingham, AL',
      description: 'Located in Birmingham, Alabama, Regions Field hosts Birmingham Barons home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Birmingham, Alabama',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Birmingham'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2013,
          event: 'Regions Field opens in Birmingham, AL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Birmingham, Alabama',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Regions Field (104° east-southeast), seats behind home plate and the first-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 7:55 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 77°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'biloxi-shuckers': {
    id: 'biloxi-shuckers',
    name: 'Keesler Federal Park',
    team: 'Biloxi Shuckers',
    opened: 2015,
    capacity: 6000,
    overview: {
      description: 'Home to the Biloxi Shuckers (Milwaukee Brewers Double-A affiliate), Keesler Federal Park has welcomed fans in Biloxi, Mississippi since 2015. The open-air natural grass ballpark seats 6,000 and sees shifting sun exposure across spring, summer, and late-season dates. Measured at 135° (southeast) via aerial orthophoto measurements, shade at Keesler Federal Park begins along the first-base side at 1:05 PM, broadens into seats behind home plate for 4:05 PM late-afternoon games, and leaves seats behind home plate with the sun at their backs for 7:05 PM starts. At 30.4°N, midday summer sun climbs to roughly 80° overhead, compressing roof shadows and pairing high UV with humid Gulf and subtropical heat. Mid-July sunset arrives around 7:57 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset drops to 7:03 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Milwaukee Brewers',
        'Opened in 2015 with 6,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '135° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Biloxi, Mississippi (30.40°N)',
        'Mid-July sunset around 7:57 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate', 'First base side'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 135° (southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 7:57 PM), seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 68° in April to 80° in July at 30.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['BBQ ribs', 'Catfish po\'boys', 'Fried green tomatoes', 'Sweet tea'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: true,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Biloxi Shuckers game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Biloxi, sunset runs near 7:57 PM in mid-July, and by mid-September sunset drops to 7:03 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Biloxi; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Keesler Federal Park\'s 135° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Keesler Federal Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Biloxi, MS',
      description: 'Located in Biloxi, Mississippi, Keesler Federal Park hosts Biloxi Shuckers home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Biloxi, Mississippi',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Biloxi'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2015,
          event: 'Keesler Federal Park opens in Biloxi, MS'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Biloxi, Mississippi',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Keesler Federal Park (135° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 7:57 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'chattanooga-lookouts': {
    id: 'chattanooga-lookouts',
    name: 'Erlanger Park',
    team: 'Chattanooga Lookouts',
    opened: 2026,
    capacity: 6340,
    overview: {
      description: 'Erlanger Park in Chattanooga, Tennessee opened in 2026 as the 6,340-seat open-air home of the Chattanooga Lookouts, Double-A affiliate of the Cincinnati Reds in the Southern League. Featuring a natural grass field in Chattanooga\'s South Broad district, the new ballpark brings modern Southern League amenities to the Tennessee Valley. The exact home-to-center-field orientation for Erlanger Park has not yet been measured on post-construction aerial imagery, so fans attending day games should prioritize covered seating beneath structural overhangs. Midsummer 1:05 PM sun climbs near 73° in Chattanooga, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 8:53 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:50 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Cincinnati Reds',
        'Opened in 2026 in Chattanooga, TN (6,340 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Home-plate-to-center-field compass axis pending post-construction aerial survey'
      ],
      uniqueFeatures: [
        'Located in Chattanooga, Tennessee (35.03°N)',
        'Mid-July sunset around 8:53 PM with 73° midday solar altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: [],
        afternoon: [],
        evening: []
      },
      coveredSeating: ['Rows beneath upper overhangs and roof canopies', 'Covered concourse areas'],
      shadeTips: [
        'Field orientation for Erlanger Park is pending post-construction aerial survey; rely on covered overhang seating for daytime games',
        'Use the game-time lookup above for exact local sunset timing'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store and enclosed concourse spaces'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered lower-bowl rows during midsummer midday sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: 'Covered Overhang Rows',
          tip: 'Because Erlanger Park\'s compass axis is still pending aerial survey after opening in 2026, upper rows beneath roof or press-box overhangs offer the most dependable shade for 1:05 PM day games.',
          category: 'shade'
        },
        {
          section: 'Evening Start Timing',
          tip: 'Summer sunset in Chattanooga stays as late as 8:53 PM in mid-July, so bring sunglasses for early innings of 7:05 PM starts before shade spreads naturally across the bowl.',
          category: 'view'
        }
      ]
    },
    concessions: {
      signature: [],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: []
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Chattanooga Lookouts game-day parking guidance before arriving',
        tip: 'Arrive early for weekend and holiday dates'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['ADA seating across seating bowl'],
        entrance: 'Main gates',
        elevators: ['Available to upper concourse/suite levels where present']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Main concourse'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: 'Accessible spaces in ballpark parking areas'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Chattanooga, sunset runs near 8:53 PM in mid-July, and by mid-September sunset shifts earlier to about 7:50 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 73° in Chattanooga; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Check the venue lookup above for local sunset timing and prioritize covered seating while Erlanger Park\'s post-construction aerial orientation survey is pending.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Erlanger Park bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'South Broad, Chattanooga, TN',
      description: 'Erlanger Park anchors Chattanooga\'s South Broad area along the Tennessee Valley, where humid southeastern summers and a late Eastern Time sunset keep evening sunlight active deep into 7:05 PM starts.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Chattanooga, Tennessee',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Chattanooga'
      },
      rideShare: {
        pickupZone: 'Near main ballpark entrance',
        dropoffZone: 'Near main ballpark entrance',
        surgePricing: 'Possible immediately after games'
      }
    },
    history: {
      timeline: [
        {
          year: 2026,
          event: 'Erlanger Park opens in Chattanooga, TN'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league baseball in Chattanooga, Tennessee',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'Prioritize covered rows beneath structural overhangs for 1:05 PM day games while Erlanger Park\'s post-construction orientation survey is pending',
        'Mid-July sunset in Chattanooga arrives around 8:53 PM, so sunglasses help during the opening innings of summer night starts'
      ],
      avoidThese: ['Uncovered sun-exposed seats without hat and sunscreen during 73° midsummer midday sun'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'columbus-clingstones': {
    id: 'columbus-clingstones',
    name: 'Synovus Park',
    team: 'Columbus Clingstones',
    opened: 2025,
    capacity: 5000,
    overview: {
      description: 'Synovus Park in Columbus, Georgia opened in 2025 as the renovated 5,000-seat open-air home of the Columbus Clingstones, Double-A affiliate of the Atlanta Braves in the Southern League. With a natural grass field near the Chattahoochee River, the ballpark brings Double-A baseball back to west-central Georgia. With a measured 88° (east) home-to-center-field bearing from Sentinel-2 satellite imagery, 1:05 PM day games at Synovus Park shade earliest along the first-base side and behind home plate, then shift as the sun tracks west so seats behind home plate gain earlier relief for 4:05 PM and 7:05 PM starts. Midsummer 1:05 PM sun climbs near 75° in Columbus, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 8:46 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:48 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Atlanta Braves',
        'Opened in 2025 in Columbus, GA (5,000 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Measured 88° (east) home-to-center-field orientation via Sentinel-2 satellite imagery'
      ],
      uniqueFeatures: [
        'Located in Columbus, Georgia (32.45°N)',
        'Mid-July sunset around 8:46 PM with 75° midday solar altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side', 'Seating behind home plate'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side and behind home plate',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize the first-base side and seats behind home plate and higher covered rows where the 88° (east) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor seats behind home plate for twilight glare relief before midsummer sunset around 8:46 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 75° in July at 32.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: [],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: []
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Columbus Clingstones game-day parking guidance before arriving',
        tip: 'Arrive early for weekend and holiday dates'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['ADA seating across seating bowl'],
        entrance: 'Main gates',
        elevators: ['Available to upper concourse/suite levels where present']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Main concourse'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: 'Accessible spaces in ballpark parking areas'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Columbus, sunset runs near 8:46 PM in mid-July, and by mid-September sunset shifts earlier to about 7:48 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 75° in Columbus; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Synovus Park\'s 88° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Synovus Park bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Columbus, GA',
      description: 'Synovus Park sits near the Chattahoochee Riverfront in Columbus, Georgia, where Deep South summer heat and humidity reward shaded daytime seats and evening starts near the western edge of Eastern Time.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Columbus, Georgia',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Columbus'
      },
      rideShare: {
        pickupZone: 'Near main ballpark entrance',
        dropoffZone: 'Near main ballpark entrance',
        surgePricing: 'Possible immediately after games'
      }
    },
    history: {
      timeline: [
        {
          year: 2025,
          event: 'Synovus Park opens in Columbus, GA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league baseball in Columbus, Georgia',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Synovus Park (88° east), the first-base side and seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:46 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 75°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'montgomery-biscuits': {
    id: 'montgomery-biscuits',
    name: 'Riverwalk Stadium',
    team: 'Montgomery Biscuits',
    opened: 2004,
    capacity: 7000,
    overview: {
      description: 'Home to the Montgomery Biscuits (Tampa Bay Rays Double-A affiliate), Riverwalk Stadium has welcomed fans in Montgomery, Alabama since 2004. The open-air natural grass ballpark seats 7,000 and sees shifting sun exposure across spring, summer, and late-season dates. Based on aerial orthophoto measurements showing a 14° (north-northeast) field axis, early-afternoon shade starts along the third-base side and behind home plate at 1:05 PM and favors the third-base side across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. Midsummer 1:05 PM sun climbs near 78° in Montgomery, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 7:51 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset drops to 6:53 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Tampa Bay Rays',
        'Opened in 2004 with 7,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '14° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Montgomery, Alabama (32.38°N)',
        'Mid-July sunset around 7:51 PM with 78° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Third base side', 'Seating behind home plate'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the third-base side and behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing north-northeast (14°), the third-base side and seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 7:51 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 66° in April to 78° in July at 32.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['BBQ pulled pork', 'Fried chicken', 'Banana pudding', 'Sweet home fries'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Montgomery Biscuits game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Montgomery, sunset runs near 7:51 PM in mid-July, and by mid-September sunset drops to 6:53 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 78° in Montgomery; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Riverwalk Stadium\'s 14° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Riverwalk Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Montgomery, AL',
      description: 'Located in Montgomery, Alabama, Riverwalk Stadium hosts Montgomery Biscuits home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Montgomery, Alabama',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Montgomery'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2004,
          event: 'Riverwalk Stadium opens in Montgomery, AL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Montgomery, Alabama',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Riverwalk Stadium (14° north-northeast), the third-base side and seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 7:51 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 78°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'pensacola-blue-wahoos': {
    id: 'pensacola-blue-wahoos',
    name: 'Blue Wahoos Stadium',
    team: 'Pensacola Blue Wahoos',
    opened: 2012,
    capacity: 5038,
    overview: {
      description: 'Blue Wahoos Stadium in Pensacola, Florida is the 5,038-seat open-air home of the Pensacola Blue Wahoos, Double-A affiliate of the Miami Marlins. Opened in 2012 with a natural grass field, the ballpark hosts Double-A baseball from April through September. With a measured 124° (southeast) home-to-center-field bearing from aerial orthophoto measurements, 1:05 PM day games at Blue Wahoos Stadium shade earliest along the first-base side, then shift as the sun tracks west so seats behind home plate gain earlier relief for 4:05 PM and 7:05 PM starts. In Pensacola\'s humid subtropical summer, a steep 80° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 7:50 PM; by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Miami Marlins',
        'Opened in 2012 with 5,038 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '124° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Pensacola, Florida (30.40°N)',
        'Mid-July sunset around 7:50 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 124° (southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 7:50 PM), seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 68° in April to 80° in July at 30.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cuban sandwiches', 'Key lime pie', 'Conch fritters', 'Grouper sandwiches'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Pensacola Blue Wahoos game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 7:50 PM; by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Pensacola; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Blue Wahoos Stadium\'s 124° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Blue Wahoos Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Pensacola, FL',
      description: 'Blue Wahoos Stadium sits in Pensacola, Florida (30.40°N). Plan arrival around local traffic and seasonal Florida weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Pensacola, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Pensacola'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2012,
          event: 'Blue Wahoos Stadium opens in Pensacola, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Pensacola, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Blue Wahoos Stadium (124° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 7:50 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'rocket-city-trash-pandas': {
    id: 'rocket-city-trash-pandas',
    name: 'Toyota Field',
    team: 'Rocket City Trash Pandas',
    opened: 2020,
    capacity: 7500,
    overview: {
      description: 'Located in Madison, Alabama, Toyota Field serves as the Double-A home ballpark for the Rocket City Trash Pandas, an affiliate of the Los Angeles Angels. Built in 2020 with seating for 7,500 fans on a natural grass diamond, it plays entirely open to the sky. Home plate faces east-southeast (121° via aerial orthophoto measurements), meaning the first-base side tends to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to seats behind home plate through 4:05 PM and 7:05 PM games. At 34.7°N across the Southeast, July midday sun reaches about 76°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 7:58 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Double-A affiliate of the Los Angeles Angels',
        'Opened in 2020 with 7,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '121° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Madison, Alabama (34.68°N)',
        'Mid-July sunset around 7:58 PM with 76° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 121° (east-southeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor seats behind home plate for twilight glare relief before midsummer sunset around 7:58 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 64° in April to 76° in July at 34.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['BBQ pulled pork', 'Fried chicken', 'Banana pudding', 'Sweet home fries'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: true,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Rocket City Trash Pandas game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 7:58 PM; by mid-September sunset drops to 6:56 PM, placing 7:05 PM games under lights right from first pitch.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 76° in Madison; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Toyota Field\'s 121° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Toyota Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Madison, AL',
      description: 'Set in Madison, Alabama, Toyota Field is an open-air Double-A venue where local seasonal weather and Central Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Madison, Alabama',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Madison'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2020,
          event: 'Toyota Field opens in Madison, AL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Madison, Alabama',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Toyota Field (121° east-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 7:58 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'knoxville-smokies': {
    id: 'knoxville-smokies',
    name: 'Covenant Health Park',
    team: 'Knoxville Smokies',
    opened: 2025,
    capacity: 7000,
    overview: {
      description: 'Covenant Health Park in downtown Knoxville, Tennessee opened in 2025 as the 7,000-seat open-air home of the Knoxville Smokies, Double-A affiliate of the Chicago Cubs in the Southern League. Built with a natural grass playing surface in Knoxville\'s Old City district, it returned minor league baseball to the heart of Knoxville. Home plate faces southeast (142° via Sentinel-2 satellite imagery), meaning the first-base side tends to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to seats behind home plate and the first-base side through 4:05 PM and 7:05 PM games. At 36.0°N across the Southeast, July midday sun reaches about 73°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:50 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:45 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Chicago Cubs',
        'Opened in 2025 in Knoxville, TN (7,000 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Measured 142° (southeast) home-to-center-field orientation via Sentinel-2 satellite imagery'
      ],
      uniqueFeatures: [
        'Located in Knoxville, Tennessee (35.97°N)',
        'Mid-July sunset around 8:50 PM with 73° midday solar altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['First base side', 'Seating behind home plate'],
        evening: ['Seating behind home plate', 'First base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate and the first-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing southeast (142°), the first-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate and the first-base side keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:50 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 73° in July at 36.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: [],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: []
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Knoxville Smokies game-day parking guidance before arriving',
        tip: 'Arrive early for weekend and holiday dates'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['ADA seating across seating bowl'],
        entrance: 'Main gates',
        elevators: ['Available to upper concourse/suite levels where present']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Main concourse'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: 'Accessible spaces in ballpark parking areas'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Knoxville, sunset runs near 8:50 PM in mid-July, and by mid-September sunset shifts earlier to about 7:45 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 73° in Knoxville; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Covenant Health Park\'s 142° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Covenant Health Park bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Old City, Downtown Knoxville, TN',
      description: 'Covenant Health Park anchors Knoxville\'s Old City and downtown corridor in East Tennessee, combining walkable urban access with warm, humid Tennessee Valley summers and late Eastern Time sunsets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Knoxville, Tennessee',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Knoxville'
      },
      rideShare: {
        pickupZone: 'Near main ballpark entrance',
        dropoffZone: 'Near main ballpark entrance',
        surgePricing: 'Possible immediately after games'
      }
    },
    history: {
      timeline: [
        {
          year: 2025,
          event: 'Covenant Health Park opens in Knoxville, TN'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league baseball in Knoxville, Tennessee',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Covenant Health Park (142° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the first-base side while sunset holds until roughly 8:50 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'amarillo-sod-poodles': {
    id: 'amarillo-sod-poodles',
    name: 'HODGETOWN',
    team: 'Amarillo Sod Poodles',
    opened: 2019,
    capacity: 6631,
    overview: {
      description: 'HODGETOWN in Amarillo, Texas is the 6,631-seat open-air home of the Amarillo Sod Poodles, Double-A affiliate of the Arizona Diamondbacks. Opened in 2019 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate at HODGETOWN faces northeast (54°, verified via aerial orthophoto measurements), putting early shade behind home plate through both 1:05 PM and 4:05 PM starts before expanding to the third-base side and seats behind home plate during 7:05 PM twilight innings. Sitting around 3,605 feet above sea level in a dry western climate brings sharper UV intensity under 72° midsummer sun and crisp temperature drops once dusk settles in. Plan for evening glare in peak summer when sunset stays as late as 9:00 PM; by mid-September sunset shifts earlier to about 7:56 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Arizona Diamondbacks',
        'Opened in 2019 with 6,631 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '54° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Amarillo, Texas (35.21°N)',
        'Mid-July sunset around 9:00 PM with 72° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate'],
        evening: ['Third base side', 'Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side and seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 54° (northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side and seats behind home plate for twilight glare relief before midsummer sunset around 9:00 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 72° in July at 35.2°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Brisket', 'Tex-Mex nachos', 'Frito pie', 'Shiner Bock beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: true,
        localBreweries: ['Shiner', 'Karbach', 'Saint Arnold']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Amarillo Sod Poodles game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 9:00 PM; by mid-September sunset shifts earlier to about 7:56 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'High-Altitude UV (3,605 ft)',
          description: 'At 3,605 feet elevation, direct midday sun feels noticeably stronger during afternoon starts, while evening air cools rapidly once the sun drops.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across HODGETOWN\'s 54° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official HODGETOWN bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Amarillo, TX',
      description: 'HODGETOWN sits in Amarillo, Texas (35.21°N). Plan arrival around local traffic and seasonal Texas weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Amarillo, Texas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Amarillo'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2019,
          event: 'HODGETOWN opens in Amarillo, TX'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Amarillo, Texas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at HODGETOWN (54° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 9:00 PM in mid-July',
        'Pack a light layer for night games at 3,605 ft elevation—temperatures drop quickly once the sun sets'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 72°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'arkansas-travelers': {
    id: 'arkansas-travelers',
    name: 'Dickey-Stephens Park',
    team: 'Arkansas Travelers',
    opened: 2007,
    capacity: 7200,
    overview: {
      description: 'Dickey-Stephens Park in North Little Rock, Arkansas is the 7,200-seat open-air home of the Arkansas Travelers, Double-A affiliate of the Seattle Mariners. Opened in 2007 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate faces southeast (146° via aerial orthophoto measurements), meaning the first-base side tends to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to seats behind home plate and the first-base side through 4:05 PM and 7:05 PM games. At 34.8°N across the Southeast, July midday sun reaches about 76°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:20 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:18 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the Seattle Mariners',
        'Opened in 2007 with 7,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '146° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in North Little Rock, Arkansas (34.76°N)',
        'Mid-July sunset around 8:20 PM with 76° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['First base side', 'Seating behind home plate'],
        evening: ['Seating behind home plate', 'First base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate and the first-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing southeast (146°), the first-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate and the first-base side keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:20 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 64° in April to 76° in July at 34.8°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheese dip', 'Fried catfish', 'Possum pie', 'BBQ beef'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Arkansas Travelers game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:20 PM; by mid-September dusk arrives near 7:18 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 76° in North Little Rock; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Dickey-Stephens Park\'s 146° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Dickey-Stephens Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'North Little Rock, AR',
      description: 'Dickey-Stephens Park sits in North Little Rock, Arkansas (34.76°N). Plan arrival around local traffic and seasonal Arkansas weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'North Little Rock, Arkansas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in North Little Rock'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2007,
          event: 'Dickey-Stephens Park opens in North Little Rock, AR'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in North Little Rock, Arkansas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Dickey-Stephens Park (146° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the first-base side while sunset holds until roughly 8:20 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'corpus-christi-hooks': {
    id: 'corpus-christi-hooks',
    name: 'Whataburger Field',
    team: 'Corpus Christi Hooks',
    opened: 2005,
    capacity: 7014,
    overview: {
      description: 'Home to the Corpus Christi Hooks (Houston Astros Double-A affiliate), Whataburger Field has welcomed fans in Corpus Christi, Texas since 2005. The open-air natural grass ballpark seats 7,014 and sees shifting sun exposure across spring, summer, and late-season dates. Measured at 44° (northeast) via aerial orthophoto measurements, shade at Whataburger Field begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. Southern latitude (27.8°N) pushes July 1:05 PM sun altitude near 80°, keeping shadows tight under overhangs until late afternoon. Because midsummer sunset holds until about 8:26 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Houston Astros',
        'Opened in 2005 with 7,014 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '44° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Corpus Christi, Texas (27.81°N)',
        'Mid-July sunset around 8:26 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side', 'Seating behind home plate'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 44° (northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:26 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 27.8°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Brisket', 'Tex-Mex nachos', 'Frito pie', 'Shiner Bock beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Shiner', 'Karbach', 'Saint Arnold']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Corpus Christi Hooks game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Corpus Christi, sunset runs near 8:26 PM in mid-July, and by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Corpus Christi; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Whataburger Field\'s 44° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Whataburger Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Corpus Christi, TX',
      description: 'Located in Corpus Christi, Texas, Whataburger Field hosts Corpus Christi Hooks home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Corpus Christi, Texas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Corpus Christi'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2005,
          event: 'Whataburger Field opens in Corpus Christi, TX'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Corpus Christi, Texas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Whataburger Field (44° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:26 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'frisco-roughriders': {
    id: 'frisco-roughriders',
    name: 'Riders Field',
    team: 'Frisco RoughRiders',
    opened: 2003,
    capacity: 10316,
    overview: {
      description: 'Located in Frisco, Texas, Riders Field serves as the Double-A home ballpark for the Frisco RoughRiders, an affiliate of the Texas Rangers. Built in 2003 with seating for 10,316 fans on a natural grass diamond, it plays entirely open to the sky. Home plate faces northeast (46° via aerial orthophoto measurements), meaning seats behind home plate tend to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to the third-base side and seats behind home plate through 4:05 PM and 7:05 PM games. Open plains sunshine climbs near 76° at 1:05 PM in mid-July across Frisco, so summer day games favor shaded rows and hydration while April (65°) brings lower angles and longer shadows. Plan for evening glare in peak summer when sunset stays as late as 8:35 PM; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Texas Rangers',
        'Opened in 2003 with 10,316 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '46° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Frisco, Texas (33.10°N)',
        'Mid-July sunset around 8:35 PM with 76° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate', 'Third base side'],
        evening: ['Third base side', 'Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side and seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing northeast (46°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side and seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:35 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 76° in July at 33.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Brisket', 'Tex-Mex nachos', 'Frito pie', 'Shiner Bock beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Shiner', 'Karbach', 'Saint Arnold']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Frisco RoughRiders game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Multiple locations']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '50+ spaces'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:35 PM; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 33.1°N, midday sun climbs from 65° in April to 76° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Riders Field\'s 46° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Riders Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Frisco, TX',
      description: 'Set in Frisco, Texas, Riders Field is an open-air Double-A venue where local seasonal weather and Central Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Frisco, Texas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Frisco'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2003,
          event: 'Riders Field opens in Frisco, TX'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Frisco, Texas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Riders Field (46° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 8:35 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'midland-rockhounds': {
    id: 'midland-rockhounds',
    name: 'Momentum Bank Ballpark',
    team: 'Midland RockHounds',
    opened: 2002,
    capacity: 6669,
    overview: {
      description: 'The Midland RockHounds (Double-A affiliate of the Athletics) play their home schedule at Momentum Bank Ballpark in Midland, Texas, a 6,669-capacity open-air natural grass ballpark that opened in 2002. Measured at 120° (east-southeast) via aerial orthophoto measurements, shade at Momentum Bank Ballpark begins along the first-base side at 1:05 PM, broadens into seats behind home plate for 4:05 PM late-afternoon games, and leaves seats behind home plate with the sun at their backs for 7:05 PM starts. At roughly 2,784 feet elevation, thin dry air intensifies direct sun during Midland afternoon games before evenings cool rapidly after sunset. Plan for evening glare in peak summer when sunset stays as late as 8:53 PM; by mid-September sunset shifts earlier to about 7:56 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Athletics',
        'Opened in 2002 with 6,669 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '120° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Midland, Texas (31.99°N)',
        'Mid-July sunset around 8:53 PM with 74° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate', 'First base side'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing east-southeast (120°), the first-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:53 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 74° in July at 32.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Brisket', 'Tex-Mex nachos', 'Frito pie', 'Shiner Bock beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Shiner', 'Karbach', 'Saint Arnold']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Midland RockHounds game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['Designated areas'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Throughout'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Midland, sunset runs near 8:53 PM in mid-July, and by mid-September sunset shifts earlier to about 7:56 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'High-Altitude UV (2,784 ft)',
          description: 'At 2,784 feet elevation, direct midday sun feels noticeably stronger during afternoon starts, while evening air cools rapidly once the sun drops.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Momentum Bank Ballpark\'s 120° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Momentum Bank Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Midland, TX',
      description: 'Midland RockHounds home dates bring fans to Midland, Texas across a five-month Double-A calendar. Factor in Central Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Midland, Texas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Midland'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2002,
          event: 'Momentum Bank Ballpark opens in Midland, TX'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Midland, Texas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Momentum Bank Ballpark (120° east-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:53 PM in mid-July',
        'Pack a light layer for night games at 2,784 ft elevation—temperatures drop quickly once the sun sets'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'northwest-arkansas-naturals': {
    id: 'northwest-arkansas-naturals',
    name: 'Arvest Ballpark',
    team: 'Northwest Arkansas Naturals',
    opened: 2008,
    capacity: 7305,
    overview: {
      description: 'Home to the Northwest Arkansas Naturals (Kansas City Royals Double-A affiliate), Arvest Ballpark has welcomed fans in Springdale, Arkansas since 2008. The open-air natural grass ballpark seats 7,305 and sees shifting sun exposure across spring, summer, and late-season dates. Based on aerial orthophoto measurements showing a 57° (east-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side and seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. At 36.2°N across the Southeast, July midday sun reaches about 74°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:31 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:26 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Kansas City Royals',
        'Opened in 2008 with 7,305 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '57° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Springdale, Arkansas (36.16°N)',
        'Mid-July sunset around 8:31 PM with 74° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate', 'Third base side'],
        evening: ['Third base side', 'Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side and seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'With home plate pointing east-northeast (57°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side and seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:31 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 63° in April to 74° in July at 36.2°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Cheese dip', 'Fried catfish', 'Possum pie', 'BBQ beef'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Northwest Arkansas Naturals game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Springdale, sunset runs near 8:31 PM in mid-July, and by mid-September sunset shifts earlier to about 7:26 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 74° in Springdale; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Arvest Ballpark\'s 57° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Arvest Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Springdale, AR',
      description: 'Located in Springdale, Arkansas, Arvest Ballpark hosts Northwest Arkansas Naturals home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Springdale, Arkansas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Springdale'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2008,
          event: 'Arvest Ballpark opens in Springdale, AR'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Springdale, Arkansas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Arvest Ballpark (57° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 8:31 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'san-antonio-missions': {
    id: 'san-antonio-missions',
    name: 'Nelson W. Wolff Municipal Stadium',
    team: 'San Antonio Missions',
    opened: 1994,
    capacity: 9200,
    overview: {
      description: 'Nelson W. Wolff Municipal Stadium in San Antonio, Texas is the 9,200-seat open-air home of the San Antonio Missions, Double-A affiliate of the San Diego Padres. Opened in 1994 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate at Nelson W. Wolff Municipal Stadium faces southeast (134°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade along the first-base side, extending across seats behind home plate by 4:05 PM, and favoring seats behind home plate during 7:05 PM twilight innings. Southern latitude (29.4°N) pushes July 1:05 PM sun altitude near 78°, keeping shadows tight under overhangs until late afternoon. Because midsummer sunset holds until about 8:34 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:41 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the San Diego Padres',
        'Opened in 1994 with 9,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '134° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in San Antonio, Texas (29.41°N)',
        'Mid-July sunset around 8:34 PM with 78° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['Seating behind home plate', 'First base side'],
        evening: ['Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 134° (southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:34 PM), seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 68° in April to 78° in July at 29.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Brisket', 'Tex-Mex nachos', 'Frito pie', 'Shiner Bock beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Shiner', 'Karbach', 'Saint Arnold']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official San Antonio Missions game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'Main gate accessible',
        elevators: ['Multiple locations']
      },
      assistiveListening: false,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:34 PM; by mid-September sunset shifts earlier to about 7:41 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 78° in San Antonio; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Nelson W. Wolff Municipal Stadium\'s 134° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Nelson W. Wolff Municipal Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'San Antonio, TX',
      description: 'Nelson W. Wolff Municipal Stadium sits in San Antonio, Texas (29.41°N). Plan arrival around local traffic and seasonal Texas weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'San Antonio, Texas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in San Antonio'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 1994,
          event: 'Nelson W. Wolff Municipal Stadium opens in San Antonio, TX'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in San Antonio, Texas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Nelson W. Wolff Municipal Stadium (134° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:34 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 78°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'springfield-cardinals': {
    id: 'springfield-cardinals',
    name: 'Hammons Field',
    team: 'Springfield Cardinals',
    opened: 2004,
    capacity: 7986,
    overview: {
      description: 'Hammons Field in Springfield, Missouri is the 7,986-seat open-air home of the Springfield Cardinals, Double-A affiliate of the St. Louis Cardinals. Opened in 2004 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate at Hammons Field faces northeast (46°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. Open plains sunshine climbs near 73° at 1:05 PM in mid-July across Springfield, so summer day games favor shaded rows and hydration while April (62°) brings lower angles and longer shadows. Mid-July sunset arrives around 8:30 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:23 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Double-A affiliate of the St. Louis Cardinals',
        'Opened in 2004 with 7,986 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '46° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Springfield, Missouri (37.21°N)',
        'Mid-July sunset around 8:30 PM with 73° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate', 'Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'Seats behind home plate have the sun at their backs for 1:05 PM games at this 46° (northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:30 PM), the third-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 73° in July at 37.2°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['St. Louis ribs', 'Toasted ravioli', 'Gooey butter cake', 'Budweiser'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Springfield Cardinals game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: false,
        network: ''
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Multiple locations']
      },
      assistiveListening: true,
      signageAndBraille: false,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: '50+ spaces'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:30 PM; by mid-September dusk arrives near 7:23 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 37.2°N, midday sun climbs from 62° in April to 73° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Hammons Field\'s 46° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Hammons Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Springfield, MO',
      description: 'Hammons Field sits in Springfield, Missouri (37.21°N). Plan arrival around local traffic and seasonal Missouri weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Springfield, Missouri',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Springfield'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2004,
          event: 'Hammons Field opens in Springfield, MO'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Springfield, Missouri',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Hammons Field (46° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:30 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'tulsa-drillers': {
    id: 'tulsa-drillers',
    name: 'ONEOK Field',
    team: 'Tulsa Drillers',
    opened: 2010,
    capacity: 7833,
    overview: {
      description: 'Located in Tulsa, Oklahoma, ONEOK Field serves as the Double-A home ballpark for the Tulsa Drillers, an affiliate of the Los Angeles Dodgers. Built in 2010 with seating for 7,833 fans on a natural grass diamond, it plays entirely open to the sky. Home plate at ONEOK Field faces south-southeast (158°, verified via aerial orthophoto measurements), putting early shade along the first-base side through both 1:05 PM and 4:05 PM starts before expanding to the first-base side and seats behind home plate during 7:05 PM twilight innings. Open plains sunshine climbs near 74° at 1:05 PM in mid-July across Tulsa, so summer day games favor shaded rows and hydration while April (62°) brings lower angles and longer shadows. Mid-July sunset arrives around 8:38 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:34 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Los Angeles Dodgers',
        'Opened in 2010 with 7,833 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '158° (south-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Tulsa, Oklahoma (36.16°N)',
        'Mid-July sunset around 8:38 PM with 74° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['First base side'],
        afternoon: ['First base side'],
        evening: ['First base side', 'Seating behind home plate']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the first-base side',
        '7:05 PM starts favor the first-base side and seats behind home plate before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 158° (south-southeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the first-base side and seats behind home plate for twilight glare relief before midsummer sunset around 8:38 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 74° in July at 36.2°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Onion burgers', 'Chicken fried steak', 'Fried okra', 'Calf fries'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Tulsa Drillers game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:38 PM; by mid-September sunset shifts earlier to about 7:34 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 36.2°N, midday sun climbs from 62° in April to 74° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across ONEOK Field\'s 158° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official ONEOK Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Tulsa, OK',
      description: 'Set in Tulsa, Oklahoma, ONEOK Field is an open-air Double-A venue where local seasonal weather and Central Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Tulsa, Oklahoma',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Tulsa'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2010,
          event: 'ONEOK Field opens in Tulsa, OK'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Tulsa, Oklahoma',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at ONEOK Field (158° south-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the first-base side and seats behind home plate while sunset holds until roughly 8:38 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'wichita-wind-surge': {
    id: 'wichita-wind-surge',
    name: 'Equity Bank Park',
    team: 'Wichita Wind Surge',
    opened: 2020,
    capacity: 10025,
    overview: {
      description: 'Equity Bank Park in Wichita, Kansas is the 10,025-seat open-air home of the Wichita Wind Surge, Double-A affiliate of the Minnesota Twins. Opened in 2020 with a natural grass field, the ballpark hosts Double-A baseball from April through September. Home plate at Equity Bank Park faces northeast (43°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. Open plains sunshine climbs near 72° at 1:05 PM in mid-July across Wichita, so summer day games favor shaded rows and hydration while April (61°) brings lower angles and longer shadows. Because midsummer sunset holds until about 8:48 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:40 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Double-A affiliate of the Minnesota Twins',
        'Opened in 2020 with 10,025 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '43° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Wichita, Kansas (37.68°N)',
        'Mid-July sunset around 8:48 PM with 72° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate', 'Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor the third-base side before twilight'
      ],
      sunProtection: {
        shadedConcourses: ['Main concourse'],
        indoorAreas: ['Team store', 'Enclosed concourse areas'],
        sunscreenStations: ['Guest services']
      },
      worstSunExposure: ['Uncovered seats facing the afternoon and twilight sun'],
      monthlyPatterns: []
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [],
        suites: {
          levels: [],
          amenities: []
        },
        specialAreas: []
      },
      budgetOptions: [],
      familySections: [],
      standingRoom: [],
      partyAreas: [],
      tips: [
        {
          section: '1:05 PM Day Games',
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 43° (northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:48 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 61° in April to 72° in July at 37.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Kansas City BBQ', 'Burnt ends', 'Bierocks', 'Boulevard beer'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: true,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Wichita Wind Surge game-day parking details before arrival',
        tip: 'Arrive early for weekend games'
      }
    },
    gates: [],
    amenities: {
      merchandise: [],
      firstAid: ['Guest services'],
      babyChanging: ['Family restrooms'],
      atms: [],
      wifi: {
        available: true,
        network: 'StadiumWiFi'
      },
      chargingStations: [],
      kidZones: []
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels via elevators'],
        entrance: 'All gates ADA compliant',
        elevators: ['Multiple locations']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Every level'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '50+ spaces'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:48 PM; by mid-September sunset shifts earlier to about 7:40 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 37.7°N, midday sun climbs from 61° in April to 72° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Equity Bank Park\'s 43° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Equity Bank Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Wichita, KS',
      description: 'Equity Bank Park sits in Wichita, Kansas (37.68°N). Plan arrival around local traffic and seasonal Kansas weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Wichita, Kansas',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Wichita'
      },
      rideShare: {
        pickupZone: 'Near main entrance',
        dropoffZone: 'Near main entrance',
        surgePricing: 'Possible postgame'
      }
    },
    history: {
      timeline: [
        {
          year: 2020,
          event: 'Equity Bank Park opens in Wichita, KS'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Double-A minor league ballpark in Wichita, Kansas',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Equity Bank Park (43° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:48 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 72°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  }
};
