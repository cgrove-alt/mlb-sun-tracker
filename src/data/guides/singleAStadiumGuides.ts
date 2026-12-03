import { StadiumGuide } from '../stadiumGuides';

export const singleAStadiumGuides: Record<string, StadiumGuide> = {
  'hickory-crawdads': {
    id: 'hickory-crawdads',
    name: 'L.P. Frans Stadium',
    team: 'Hickory Crawdads',
    opened: 1993,
    capacity: 5062,
    overview: {
      description: 'L.P. Frans Stadium in Hickory, North Carolina is the 5,062-seat open-air home of the Hickory Crawdads, Single-A affiliate of the Texas Rangers. Opened in 1993 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Home plate at L.P. Frans Stadium faces northeast (35°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. At 35.7°N across the Southeast, July midday sun reaches about 74°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:39 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:35 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Texas Rangers',
        'Opened in 1993 with 5,062 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '35° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Hickory, North Carolina (35.75°N)',
        'Mid-July sunset around 8:39 PM with 74° midday sun altitude'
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
          tip: 'With home plate pointing northeast (35°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:39 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 63° in April to 74° in July at 35.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Carolina BBQ', 'Hush puppies', 'Sweet tea', 'Cheerwine floats'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Highland', 'Wicked Weed', 'NoDa']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Hickory Crawdads game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:39 PM; by mid-September sunset shifts earlier to about 7:35 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 74° in Hickory; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across L.P. Frans Stadium\'s 35° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official L.P. Frans Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Hickory, NC',
      description: 'L.P. Frans Stadium sits in Hickory, North Carolina (35.75°N). Plan arrival around local traffic and seasonal North Carolina weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Hickory, North Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Hickory'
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
          year: 1993,
          event: 'L.P. Frans Stadium opens in Hickory, NC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Hickory, North Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at L.P. Frans Stadium (35° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:39 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'fresno-grizzlies': {
    id: 'fresno-grizzlies',
    name: 'Chukchansi Park',
    team: 'Fresno Grizzlies',
    opened: 2002,
    capacity: 10650,
    overview: {
      description: 'Chukchansi Park in Fresno, California is the 10,650-seat open-air home of the Fresno Grizzlies, Single-A affiliate of the Colorado Rockies. Opened in 2002 with a natural grass field, the ballpark hosts Single-A baseball from April through September. With a measured 100° (east) home-to-center-field bearing from Sentinel-2 satellite imagery, 1:05 PM day games at Chukchansi Park shade earliest along the first-base side and behind home plate, then shift as the sun tracks west so seats behind home plate gain earlier relief for 4:05 PM and 7:05 PM starts. Inland California summer sunshine is intense and largely cloud-free, reaching roughly 74° overhead at 1:05 PM in July before dry evening air cools comfortably after dusk. Mid-July sunset arrives around 8:15 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:09 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Colorado Rockies',
        'Opened in 2002 with 10,650 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '100° (east) home-to-center-field orientation verified via Sentinel-2 satellite imagery'
      ],
      uniqueFeatures: [
        'Located in Fresno, California (36.73°N)',
        'Mid-July sunset around 8:15 PM with 74° midday sun altitude'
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
          tip: 'With home plate pointing east (100°), the first-base side and seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:15 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 74° in July at 36.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Fresno Grizzlies game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:15 PM; by mid-September dusk arrives near 7:09 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 74° July midday sun keep daytime UV high in Fresno, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Chukchansi Park\'s 100° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Chukchansi Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Fresno, CA',
      description: 'Chukchansi Park sits in Fresno, California (36.73°N). Plan arrival around local traffic and seasonal California weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Fresno, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Fresno'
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
          event: 'Chukchansi Park opens in Fresno, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Fresno, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Chukchansi Park (100° east), the first-base side and seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:15 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'inland-empire-66ers': {
    id: 'inland-empire-66ers',
    name: 'San Manuel Stadium',
    team: 'Inland Empire 66ers',
    opened: 1996,
    capacity: 8000,
    overview: {
      description: 'Home to the Inland Empire 66ers (Los Angeles Angels Single-A affiliate), San Manuel Stadium has welcomed fans in San Bernardino, California since 1996. The open-air natural grass ballpark seats 8,000 and sees shifting sun exposure across spring, summer, and late-season dates. Measured at 45° (northeast) via aerial orthophoto measurements, shade at San Manuel Stadium begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. Dry, sunny afternoons around San Bernardino keep direct UV strong through late afternoon (76° July midday altitude), making shaded seating and hydration vital for day starts. Mid-July sunset arrives around 7:59 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset drops to 6:58 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Single-A affiliate of the Los Angeles Angels',
        'Opened in 1996 with 8,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '45° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in San Bernardino, California (34.10°N)',
        'Mid-July sunset around 7:59 PM with 76° midday sun altitude'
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
          tip: 'With home plate pointing northeast (45°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 7:59 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 76° in July at 34.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Inland Empire 66ers game-day parking details before arrival',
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
          description: 'In San Bernardino, sunset runs near 7:59 PM in mid-July, and by mid-September sunset drops to 6:58 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 76° July midday sun keep daytime UV high in San Bernardino, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across San Manuel Stadium\'s 45° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official San Manuel Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'San Bernardino, CA',
      description: 'Located in San Bernardino, California, San Manuel Stadium hosts Inland Empire 66ers home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'San Bernardino, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in San Bernardino'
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
          year: 1996,
          event: 'San Manuel Stadium opens in San Bernardino, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in San Bernardino, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at San Manuel Stadium (45° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 7:59 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'lake-elsinore-storm': {
    id: 'lake-elsinore-storm',
    name: 'Lake Elsinore Diamond',
    team: 'Lake Elsinore Storm',
    opened: 1994,
    capacity: 7866,
    overview: {
      description: 'Located in Lake Elsinore, California, Lake Elsinore Diamond serves as the Single-A home ballpark for the Lake Elsinore Storm, an affiliate of the San Diego Padres. Built in 1994 with seating for 7,866 fans on a natural grass diamond, it plays entirely open to the sky. Based on aerial orthophoto measurements showing a 62° (east-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side and seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. Inland California summer sunshine is intense and largely cloud-free, reaching roughly 77° overhead at 1:05 PM in July before dry evening air cools comfortably after dusk. Plan for evening glare in peak summer when sunset stays as late as 7:58 PM; by mid-September sunset drops to 6:58 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Single-A affiliate of the San Diego Padres',
        'Opened in 1994 with 7,866 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '62° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Lake Elsinore, California (33.65°N)',
        'Mid-July sunset around 7:58 PM with 77° midday sun altitude'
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
          tip: 'With home plate pointing east-northeast (62°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side and seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 7:58 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 77° in July at 33.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Lake Elsinore Storm game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 7:58 PM; by mid-September sunset drops to 6:58 PM, placing 7:05 PM games under lights right from first pitch.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 77° July midday sun keep daytime UV high in Lake Elsinore, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Lake Elsinore Diamond\'s 62° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Lake Elsinore Diamond bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Lake Elsinore, CA',
      description: 'Set in Lake Elsinore, California, Lake Elsinore Diamond is an open-air Single-A venue where local seasonal weather and Pacific Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Lake Elsinore, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Lake Elsinore'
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
          event: 'Lake Elsinore Diamond opens in Lake Elsinore, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Lake Elsinore, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Lake Elsinore Diamond (62° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 7:58 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 77°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'modesto-nuts': {
    id: 'modesto-nuts',
    name: 'ONT Field',
    team: 'Ontario Tower Buzzers',
    opened: 2026,
    capacity: 4000,
    overview: {
      description: 'ONT Field in Ontario, California opened in 2026 as the 4,000-seat open-air home of the Ontario Tower Buzzers, Single-A affiliate of the Seattle Mariners in the California League. The natural-grass ballpark anchors professional minor league baseball in Southern California\'s Inland Empire. The exact home-to-center-field orientation for ONT Field has not yet been measured on post-construction aerial imagery, so fans attending day games should prioritize covered seating beneath structural overhangs. Dry, sunny afternoons around Ontario keep direct UV strong through late afternoon (77° July midday altitude), making shaded seating and hydration vital for day starts. Mid-July sunset arrives around 8:00 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Single-A affiliate of the Seattle Mariners',
        'Opened in 2026 in Ontario, CA (4,000 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Home-plate-to-center-field compass axis pending post-construction aerial survey'
      ],
      uniqueFeatures: [
        'Located in Ontario, California (34.02°N)',
        'Mid-July sunset around 8:00 PM with 77° midday solar altitude'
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
        'Field orientation for ONT Field is pending post-construction aerial survey; rely on covered overhang seating for daytime games',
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
          tip: 'Because ONT Field\'s compass axis is still pending aerial survey after opening in 2026, upper rows beneath roof or press-box overhangs offer the most dependable shade for 1:05 PM day games.',
          category: 'shade'
        },
        {
          section: 'Evening Start Timing',
          tip: 'Summer sunset in Ontario stays as late as 8:00 PM in mid-July, so bring sunglasses for early innings of 7:05 PM starts before shade spreads naturally across the bowl.',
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
        restrictions: 'Check official Ontario Tower Buzzers game-day parking guidance before arriving',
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
          description: 'In Ontario, sunset runs near 8:00 PM in mid-July, and by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 77° July midday sun keep daytime UV high in Ontario, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Check the venue lookup above for local sunset timing and prioritize covered seating while ONT Field\'s post-construction aerial orientation survey is pending.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official ONT Field bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Ontario, CA',
      description: 'ONT Field serves Ontario in Southern California\'s Inland Empire, where dry, largely cloud-free summer afternoons bring intense UV before temperatures drop comfortably after dusk.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Ontario, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Ontario'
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
          event: 'ONT Field opens in Ontario, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league baseball in Ontario, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'Prioritize covered rows beneath structural overhangs for 1:05 PM day games while ONT Field\'s post-construction orientation survey is pending',
        'Mid-July sunset in Ontario arrives around 8:00 PM, so sunglasses help during the opening innings of summer night starts'
      ],
      avoidThese: ['Uncovered sun-exposed seats without hat and sunscreen during 77° midsummer midday sun'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'rancho-cucamonga-quakes': {
    id: 'rancho-cucamonga-quakes',
    name: 'LoanMart Field',
    team: 'Rancho Cucamonga Quakes',
    opened: 1993,
    capacity: 6615,
    overview: {
      description: 'Located in Rancho Cucamonga, California, LoanMart Field serves as the Single-A home ballpark for the Rancho Cucamonga Quakes, an affiliate of the Los Angeles Dodgers. Built in 1993 with seating for 6,615 fans on a natural grass diamond, it plays entirely open to the sky. Home plate at LoanMart Field faces northeast (45°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. Inland California summer sunshine is intense and largely cloud-free, reaching roughly 76° overhead at 1:05 PM in July before dry evening air cools comfortably after dusk. Mid-July sunset arrives around 8:00 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch.',
      highlights: [
        'Single-A affiliate of the Los Angeles Dodgers',
        'Opened in 1993 with 6,615 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '45° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Rancho Cucamonga, California (34.10°N)',
        'Mid-July sunset around 8:00 PM with 76° midday sun altitude'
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
          tip: 'With home plate pointing northeast (45°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:00 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 76° in July at 34.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: true,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Rancho Cucamonga Quakes game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:00 PM; by mid-September sunset drops to 6:59 PM, placing 7:05 PM games under lights right from first pitch.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 76° July midday sun keep daytime UV high in Rancho Cucamonga, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across LoanMart Field\'s 45° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official LoanMart Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Rancho Cucamonga, CA',
      description: 'Set in Rancho Cucamonga, California, LoanMart Field is an open-air Single-A venue where local seasonal weather and Pacific Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Rancho Cucamonga, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Rancho Cucamonga'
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
          year: 1993,
          event: 'LoanMart Field opens in Rancho Cucamonga, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Rancho Cucamonga, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at LoanMart Field (45° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:00 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'san-jose-giants': {
    id: 'san-jose-giants',
    name: 'Excite Ballpark',
    team: 'San Jose Giants',
    opened: 1942,
    capacity: 4200,
    overview: {
      description: 'Excite Ballpark in San Jose, California is the 4,200-seat open-air home of the San Jose Giants, Single-A affiliate of the San Francisco Giants. Opened in 1942 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Oriented at 196° (south-southwest) from home plate to center field per aerial orthophoto measurements, Excite Ballpark keeps the sun behind the first-base side across both 1:05 PM day games and 7:05 PM evening starts, making those sections the earliest to move into shade. Coastal marine air moderates afternoon highs in San Jose, though clear summer skies still deliver a strong 73° July sun angle during day games and brisk breezes after sundown. Mid-July sunset arrives around 8:25 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:17 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the San Francisco Giants',
        'Opened in 1942 with 4,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '196° (south-southwest) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in San Jose, California (37.32°N)',
        'Mid-July sunset around 8:25 PM with 73° midday sun altitude'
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
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 196° (south-southwest) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the first-base side for twilight glare relief before midsummer sunset around 8:25 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 62° in April to 73° in July at 37.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official San Jose Giants game-day parking details before arrival',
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
        entrance: 'Main gate accessible',
        elevators: ['Main entrance']
      },
      assistiveListening: false,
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:25 PM; by mid-September dusk arrives near 7:17 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 37.3°N, midday sun climbs from 62° in April to 73° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Excite Ballpark\'s 196° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Excite Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'San Jose, CA',
      description: 'Excite Ballpark sits in San Jose, California (37.32°N). Plan arrival around local traffic and seasonal California weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'San Jose, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in San Jose'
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
          year: 1942,
          event: 'Excite Ballpark opens in San Jose, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in San Jose, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Excite Ballpark (196° south-southwest), the first-base side shades earliest from the upper rows forward',
        'Mid-July sunset arrives around 8:25 PM in San Jose, giving summer evening games over an hour of low western sun before dusk'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'stockton-ports': {
    id: 'stockton-ports',
    name: 'Banner Island Ballpark',
    team: 'Stockton Ports',
    opened: 2005,
    capacity: 5200,
    overview: {
      description: 'The Stockton Ports (Single-A affiliate of the Athletics) play their home schedule at Banner Island Ballpark in Stockton, California, a 5,200-capacity open-air natural grass ballpark that opened in 2005. Measured at 121° (east-southeast) via aerial orthophoto measurements, shade at Banner Island Ballpark begins along the first-base side at 1:05 PM, broadens into seats behind home plate for 4:05 PM late-afternoon games, and leaves seats behind home plate with the sun at their backs for 7:05 PM starts. Dry, sunny afternoons around Stockton keep direct UV strong through late afternoon (73° July midday altitude), making shaded seating and hydration vital for day starts. Plan for evening glare in peak summer when sunset stays as late as 8:24 PM; by mid-September dusk arrives near 7:15 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Athletics',
        'Opened in 2005 with 5,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '121° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Stockton, California (37.96°N)',
        'Mid-July sunset around 8:24 PM with 73° midday sun altitude'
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
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 121° (east-southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:24 PM), seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 61° in April to 73° in July at 38.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Stockton Ports game-day parking details before arrival',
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
          description: 'In Stockton, sunset runs near 8:24 PM in mid-July, and by mid-September dusk arrives near 7:15 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 73° July midday sun keep daytime UV high in Stockton, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Banner Island Ballpark\'s 121° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Banner Island Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Stockton, CA',
      description: 'Stockton Ports home dates bring fans to Stockton, California across a five-month Single-A calendar. Factor in Pacific Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Stockton, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Stockton'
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
          event: 'Banner Island Ballpark opens in Stockton, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Stockton, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Banner Island Ballpark (121° east-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:24 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'visalia-rawhide': {
    id: 'visalia-rawhide',
    name: 'Valley Strong Ballpark',
    team: 'Visalia Rawhide',
    opened: 1946,
    capacity: 2468,
    overview: {
      description: 'The Visalia Rawhide (Single-A affiliate of the Arizona Diamondbacks) play their home schedule at Valley Strong Ballpark in Visalia, California, a 2,468-capacity open-air natural grass ballpark that opened in 1946. Based on aerial orthophoto measurements showing a 142° (southeast) field axis, early-afternoon shade starts along the first-base side at 1:05 PM and favors seats behind home plate and the first-base side across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. Dry, sunny afternoons around Visalia keep direct UV strong through late afternoon (74° July midday altitude), making shaded seating and hydration vital for day starts. Because midsummer sunset holds until about 8:12 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September dusk arrives near 7:07 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Arizona Diamondbacks',
        'Opened in 1946 with 2,468 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '142° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Visalia, California (36.33°N)',
        'Mid-July sunset around 8:12 PM with 74° midday sun altitude'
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
          tip: 'Seats behind home plate and the first-base side keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:12 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 63° in April to 74° in July at 36.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Fish tacos', 'Garlic fries', 'Craft beer', 'California rolls'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: false,
        localBreweries: ['Stone', 'Sierra Nevada', 'Lagunitas']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Visalia Rawhide game-day parking details before arrival',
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
          description: 'In Visalia, sunset runs near 8:12 PM in mid-July, and by mid-September dusk arrives near 7:07 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Dry Afternoon Sun & Evening Cool-Down',
          description: 'Clear skies and 74° July midday sun keep daytime UV high in Visalia, while dry evening air cools comfortably once twilight arrives.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Valley Strong Ballpark\'s 142° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Valley Strong Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Visalia, CA',
      description: 'Visalia Rawhide home dates bring fans to Visalia, California across a five-month Single-A calendar. Factor in Pacific Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Visalia, California',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Visalia'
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
          year: 1946,
          event: 'Valley Strong Ballpark opens in Visalia, CA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Visalia, California',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Valley Strong Ballpark (142° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the first-base side while sunset holds until roughly 8:12 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'augusta-greenjackets': {
    id: 'augusta-greenjackets',
    name: 'SRP Park',
    team: 'Augusta GreenJackets',
    opened: 2018,
    capacity: 4782,
    overview: {
      description: 'SRP Park in North Augusta, South Carolina is the 4,782-seat open-air home of the Augusta GreenJackets, Single-A affiliate of the Atlanta Braves. Opened in 2018 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Home plate faces southeast (140° via aerial orthophoto measurements), meaning the first-base side tends to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to seats behind home plate and the first-base side through 4:05 PM and 7:05 PM games. At 33.5°N across the Southeast, July midday sun reaches about 76°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:36 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Atlanta Braves',
        'Opened in 2018 with 4,782 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '140° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in North Augusta, South Carolina (33.48°N)',
        'Mid-July sunset around 8:36 PM with 76° midday sun altitude'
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
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 140° (southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:36 PM), seats behind home plate and the first-base side stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 76° in July at 33.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Mustard BBQ', 'Pimento cheese', 'Boiled peanuts', 'She-crab soup'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: true,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Augusta GreenJackets game-day parking details before arrival',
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
        sections: ['Designated areas'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Throughout'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:36 PM; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 76° in North Augusta; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across SRP Park\'s 140° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official SRP Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'North Augusta, SC',
      description: 'SRP Park sits in North Augusta, South Carolina (33.48°N). Plan arrival around local traffic and seasonal South Carolina weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'North Augusta, South Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in North Augusta'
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
          year: 2018,
          event: 'SRP Park opens in North Augusta, SC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in North Augusta, South Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at SRP Park (140° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the first-base side while sunset holds until roughly 8:36 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'carolina-mudcats': {
    id: 'carolina-mudcats',
    name: 'Wilson Ballpark',
    team: 'Wilson Warbirds',
    opened: 2026,
    capacity: 6500,
    overview: {
      description: 'Wilson Ballpark in Wilson, North Carolina opened in 2026 as the 6,500-seat open-air home of the Wilson Warbirds, Single-A affiliate of the Milwaukee Brewers in the Carolina League. Built with a natural grass field, the ballpark anchors summer baseball in eastern North Carolina. Because Wilson Ballpark opened in 2026 and its home-plate-to-center-field compass axis is still pending post-construction aerial survey, the surest daytime sun relief comes from rows tucked beneath upper overhangs or shaded concourse areas rather than guessing a foul-line side. Warm southeastern humidity amplifies direct sun during Wilson afternoon games, where July sun angles peak near 75° compared with a gentler 63° in April. Plan for evening glare in peak summer when sunset stays as late as 8:25 PM; by mid-September dusk arrives near 7:21 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Milwaukee Brewers',
        'Opened in 2026 in Wilson, NC (6,500 capacity)',
        'Open-air ballpark with a natural grass playing surface',
        'Home-plate-to-center-field compass axis pending post-construction aerial survey'
      ],
      uniqueFeatures: [
        'Located in Wilson, North Carolina (35.72°N)',
        'Mid-July sunset around 8:25 PM with 75° midday solar altitude'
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
        'Field orientation for Wilson Ballpark is pending post-construction aerial survey; rely on covered overhang seating for daytime games',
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
          tip: 'Because Wilson Ballpark\'s compass axis is still pending aerial survey after opening in 2026, upper rows beneath roof or press-box overhangs offer the most dependable shade for 1:05 PM day games.',
          category: 'shade'
        },
        {
          section: 'Evening Start Timing',
          tip: 'Summer sunset in Wilson stays as late as 8:25 PM in mid-July, so bring sunglasses for early innings of 7:05 PM starts before shade spreads naturally across the bowl.',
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
        restrictions: 'Check official Wilson Warbirds game-day parking guidance before arriving',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:25 PM; by mid-September dusk arrives near 7:21 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 75° in Wilson; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Check the venue lookup above for local sunset timing and prioritize covered seating while Wilson Ballpark\'s post-construction aerial orientation survey is pending.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM or 7:05 PM (check schedule for afternoon starts)',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Wilson Ballpark bag policy before game day',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Downtown Wilson, NC',
      description: 'Wilson Ballpark brings Carolina League baseball to Wilson, North Carolina, where warm, humid eastern coastal-plain summers make overhead shade and evening breezes especially valuable.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Wilson, North Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow game-day signage into Wilson'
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
          event: 'Wilson Ballpark opens in Wilson, NC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league baseball in Wilson, North Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'Prioritize covered rows beneath structural overhangs for 1:05 PM day games while Wilson Ballpark\'s post-construction orientation survey is pending',
        'Mid-July sunset in Wilson arrives around 8:25 PM, so sunglasses help during the opening innings of summer night starts'
      ],
      avoidThese: ['Uncovered sun-exposed seats without hat and sunscreen during 75° midsummer midday sun'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'charleston-riverdogs': {
    id: 'charleston-riverdogs',
    name: 'Joseph P. Riley Jr. Park',
    team: 'Charleston RiverDogs',
    opened: 1997,
    capacity: 7000,
    overview: {
      description: 'Joseph P. Riley Jr. Park in Charleston, South Carolina is the 7,000-seat open-air home of the Charleston RiverDogs, Single-A affiliate of the Tampa Bay Rays. Opened in 1997 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Oriented at 193° (south-southwest) from home plate to center field per aerial orthophoto measurements, Joseph P. Riley Jr. Park keeps the sun behind the first-base side across both 1:05 PM day games and 7:05 PM evening starts, making those sections the earliest to move into shade. Midsummer 1:05 PM sun climbs near 77° in Charleston, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 8:26 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:28 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Tampa Bay Rays',
        'Opened in 1997 with 7,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '193° (south-southwest) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Charleston, South Carolina (32.79°N)',
        'Mid-July sunset around 8:26 PM with 77° midday sun altitude'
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
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 193° (south-southwest) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:26 PM), the first-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 66° in April to 77° in July at 32.8°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Mustard BBQ', 'Pimento cheese', 'Boiled peanuts', 'She-crab soup'],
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
        restrictions: 'Check official Charleston RiverDogs game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:26 PM; by mid-September sunset shifts earlier to about 7:28 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 77° in Charleston; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Joseph P. Riley Jr. Park\'s 193° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Joseph P. Riley Jr. Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Charleston, SC',
      description: 'Joseph P. Riley Jr. Park sits in Charleston, South Carolina (32.79°N). Plan arrival around local traffic and seasonal South Carolina weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Charleston, South Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Charleston'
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
          event: 'Joseph P. Riley Jr. Park opens in Charleston, SC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Charleston, South Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Joseph P. Riley Jr. Park (193° south-southwest), the first-base side shades earliest from the upper rows forward',
        'Mid-July sunset arrives around 8:26 PM in Charleston, giving summer evening games over an hour of low western sun before dusk'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 77°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'columbia-fireflies': {
    id: 'columbia-fireflies',
    name: 'Segra Park',
    team: 'Columbia Fireflies',
    opened: 2016,
    capacity: 9077,
    overview: {
      description: 'Home to the Columbia Fireflies (Kansas City Royals Single-A affiliate), Segra Park has welcomed fans in Columbia, South Carolina since 2016. The open-air natural grass ballpark seats 9,077 and sees shifting sun exposure across spring, summer, and late-season dates. Measured at 118° (east-southeast) via aerial orthophoto measurements, shade at Segra Park begins along the first-base side at 1:05 PM, broadens into seats behind home plate for 4:05 PM late-afternoon games, and leaves seats behind home plate with the sun at their backs for 7:05 PM starts. At 34.0°N across the Southeast, July midday sun reaches about 76°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:34 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Kansas City Royals',
        'Opened in 2016 with 9,077 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '118° (east-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Columbia, South Carolina (34.02°N)',
        'Mid-July sunset around 8:34 PM with 76° midday sun altitude'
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
          tip: 'With home plate pointing east-southeast (118°), the first-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:34 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 64° in April to 76° in July at 34.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Mustard BBQ', 'Pimento cheese', 'Boiled peanuts', 'She-crab soup'],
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
        restrictions: 'Check official Columbia Fireflies game-day parking details before arrival',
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
          description: 'In Columbia, sunset runs near 8:34 PM in mid-July, and by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 76° in Columbia; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Segra Park\'s 118° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Segra Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Columbia, SC',
      description: 'Located in Columbia, South Carolina, Segra Park hosts Columbia Fireflies home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Columbia, South Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Columbia'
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
          year: 2016,
          event: 'Segra Park opens in Columbia, SC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Columbia, South Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Segra Park (118° east-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:34 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 76°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'delmarva-shorebirds': {
    id: 'delmarva-shorebirds',
    name: 'Arthur W. Perdue Stadium',
    team: 'Delmarva Shorebirds',
    opened: 1996,
    capacity: 5200,
    overview: {
      description: 'Home to the Delmarva Shorebirds (Baltimore Orioles Single-A affiliate), Arthur W. Perdue Stadium has welcomed fans in Salisbury, Maryland since 1996. The open-air natural grass ballpark seats 5,200 and sees shifting sun exposure across spring, summer, and late-season dates. Based on aerial orthophoto measurements showing a 90° (east) field axis, early-afternoon shade starts behind home plate and along the first-base side at 1:05 PM and favors seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. Mid-latitude sun geometry (38.4°N) gives Salisbury steep 72° summer day-game angles with tight shadows in July, easing into broader shade coverage during spring and September dates. Mid-July sunset arrives around 8:22 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:13 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Baltimore Orioles',
        'Opened in 1996 with 5,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '90° (east) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Salisbury, Maryland (38.37°N)',
        'Mid-July sunset around 8:22 PM with 72° midday sun altitude'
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
          tip: 'Seats behind home plate and the first-base side have the sun at their backs for 1:05 PM games at this 90° (east) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:22 PM), seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 61° in April to 72° in July at 38.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: false,
        cocktails: false,
        localBreweries: ['Flying Dog', 'Heavy Seas', 'Union Craft']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Delmarva Shorebirds game-day parking details before arrival',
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
          description: 'In Salisbury, sunset runs near 8:22 PM in mid-July, and by mid-September dusk arrives near 7:13 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Spring vs. Midsummer Conditions',
          description: 'At 38.4°N, midday sun climbs from 61° in April to 72° in July—pack a light jacket for cool spring evenings and sunscreen for summer day games.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Arthur W. Perdue Stadium\'s 90° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Arthur W. Perdue Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Salisbury, MD',
      description: 'Located in Salisbury, Maryland, Arthur W. Perdue Stadium hosts Delmarva Shorebirds home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Salisbury, Maryland',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Salisbury'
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
          year: 1996,
          event: 'Arthur W. Perdue Stadium opens in Salisbury, MD'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Salisbury, Maryland',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Arthur W. Perdue Stadium (90° east), seats behind home plate and the first-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate while sunset holds until roughly 8:22 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 72°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'fayetteville-woodpeckers': {
    id: 'fayetteville-woodpeckers',
    name: 'Segra Stadium',
    team: 'Fayetteville Woodpeckers',
    opened: 2019,
    capacity: 5200,
    overview: {
      description: 'Located in Fayetteville, North Carolina, Segra Stadium serves as the Single-A home ballpark for the Fayetteville Woodpeckers, an affiliate of the Houston Astros. Built in 2019 with seating for 5,200 fans on a natural grass diamond, it plays entirely open to the sky. Home plate at Segra Stadium faces northeast (43°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. Midsummer 1:05 PM sun climbs near 75° in Fayetteville, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 8:27 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September dusk arrives near 7:25 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Houston Astros',
        'Opened in 2019 with 5,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '43° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Fayetteville, North Carolina (35.06°N)',
        'Mid-July sunset around 8:27 PM with 75° midday sun altitude'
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
          tip: 'With home plate pointing northeast (43°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:27 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 64° in April to 75° in July at 35.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Carolina BBQ', 'Hush puppies', 'Sweet tea', 'Cheerwine floats'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: true,
        localBreweries: ['Highland', 'Wicked Weed', 'NoDa']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Fayetteville Woodpeckers game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:27 PM; by mid-September dusk arrives near 7:25 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 75° in Fayetteville; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Segra Stadium\'s 43° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Segra Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Fayetteville, NC',
      description: 'Set in Fayetteville, North Carolina, Segra Stadium is an open-air Single-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Fayetteville, North Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Fayetteville'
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
          event: 'Segra Stadium opens in Fayetteville, NC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Fayetteville, North Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Segra Stadium (43° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:27 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 75°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'fredericksburg-nationals': {
    id: 'fredericksburg-nationals',
    name: 'Virginia Credit Union Stadium',
    team: 'Fredericksburg Nationals',
    opened: 2020,
    capacity: 5000,
    overview: {
      description: 'The Fredericksburg Nationals (Single-A affiliate of the Washington Nationals) play their home schedule at Virginia Credit Union Stadium in Fredericksburg, Virginia, a 5,000-capacity open-air natural grass ballpark that opened in 2020. Measured at 67° (east-northeast) via aerial orthophoto measurements, Virginia Credit Union Stadium shades seats behind home plate earliest throughout 1:05 PM and 4:05 PM afternoon games, then favors seats behind home plate and the third-base side against low western glare during 7:05 PM starts. At 38.3°N across the Southeast, July midday sun reaches about 72°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:30 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September dusk arrives near 7:21 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Washington Nationals',
        'Opened in 2020 with 5,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '67° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Fredericksburg, Virginia (38.32°N)',
        'Mid-July sunset around 8:30 PM with 72° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate', 'Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor seats behind home plate and the third-base side before twilight'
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
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 67° (east-northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor seats behind home plate and the third-base side for twilight glare relief before midsummer sunset around 8:30 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 61° in April to 72° in July at 38.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Virginia ham', 'Peanuts', 'Brunswick stew', 'Apple cider donuts'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: true,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Fredericksburg Nationals game-day parking details before arrival',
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
        sections: ['Designated areas'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Throughout'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Fredericksburg, sunset runs near 8:30 PM in mid-July, and by mid-September dusk arrives near 7:21 PM, leaving only a brief window of twilight before stadium lights take over—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 72° in Fredericksburg; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Virginia Credit Union Stadium\'s 67° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Virginia Credit Union Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Fredericksburg, VA',
      description: 'Fredericksburg Nationals home dates bring fans to Fredericksburg, Virginia across a five-month Single-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Fredericksburg, Virginia',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Fredericksburg'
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
          event: 'Virginia Credit Union Stadium opens in Fredericksburg, VA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Fredericksburg, Virginia',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Virginia Credit Union Stadium (67° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the third-base side while sunset holds until roughly 8:30 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 72°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'kannapolis-cannon-ballers': {
    id: 'kannapolis-cannon-ballers',
    name: 'Atrium Health Ballpark',
    team: 'Kannapolis Cannon Ballers',
    opened: 2020,
    capacity: 4930,
    overview: {
      description: 'The Kannapolis Cannon Ballers (Single-A affiliate of the Chicago White Sox) play their home schedule at Atrium Health Ballpark in Kannapolis, North Carolina, a 4,930-capacity open-air artificial turf ballpark that opened in 2020. Measured at 42° (northeast) via aerial orthophoto measurements, shade at Atrium Health Ballpark begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. At 35.5°N across the Southeast, July midday sun reaches about 74°, keeping overhead shadows compact while summer humidity makes shaded seating noticeably cooler than exposed rows. Mid-July sunset arrives around 8:35 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:32 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Chicago White Sox',
        'Opened in 2020 with 4,930 seating capacity',
        'Open-air ballpark with artificial turf playing surface',
        '42° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Kannapolis, North Carolina (35.50°N)',
        'Mid-July sunset around 8:35 PM with 74° midday sun altitude'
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
          tip: 'Seats behind home plate have the sun at their backs for 1:05 PM games at this 42° (northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:35 PM), the third-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 63° in April to 74° in July at 35.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Carolina BBQ', 'Hush puppies', 'Sweet tea', 'Cheerwine floats'],
      local: [],
      healthy: [],
      vegetarian: [],
      glutenFree: [],
      kidsFriendly: [],
      alcohol: {
        beer: [],
        wine: false,
        cocktails: true,
        localBreweries: ['Highland', 'Wicked Weed', 'NoDa']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Kannapolis Cannon Ballers game-day parking details before arrival',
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
        sections: ['Designated areas'],
        entrance: 'All gates ADA compliant',
        elevators: ['Main entrance']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Throughout'],
      accessibleConcessions: ['All stands'],
      parkingSpaces: '20+ designated spots'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'In Kannapolis, sunset runs near 8:35 PM in mid-July, and by mid-September sunset shifts earlier to about 7:32 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 74° in Kannapolis; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Atrium Health Ballpark\'s 42° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Atrium Health Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: true,
        clearBagPolicy: true
      }
    },
    neighborhood: {
      name: 'Kannapolis, NC',
      description: 'Kannapolis Cannon Ballers home dates bring fans to Kannapolis, North Carolina across a five-month Single-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Kannapolis, North Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Kannapolis'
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
          event: 'Atrium Health Ballpark opens in Kannapolis, NC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Kannapolis, North Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Atrium Health Ballpark (42° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:35 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 74°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'lynchburg-hillcats': {
    id: 'lynchburg-hillcats',
    name: 'Bank of the James Stadium',
    team: 'Lynchburg Hillcats',
    opened: 1995,
    capacity: 4291,
    overview: {
      description: 'Located in Lynchburg, Virginia, Bank of the James Stadium serves as the Single-A home ballpark for the Lynchburg Hillcats, an affiliate of the Cleveland Guardians. Built in 1995 with seating for 4,291 fans on a natural grass diamond, it plays entirely open to the sky. With a measured 8° (north) home-to-center-field bearing from aerial orthophoto measurements, 1:05 PM day games at Bank of the James Stadium shade earliest behind home plate and along the third-base side, then shift as the sun tracks west so the third-base side gains earlier relief for 4:05 PM and 7:05 PM starts. Midsummer 1:05 PM sun climbs near 73° in Lynchburg, so daytime comfort depends heavily on sitting back under structural cover before shadows stretch out in late afternoon. Because midsummer sunset holds until about 8:34 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Cleveland Guardians',
        'Opened in 1995 with 4,291 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '8° (north) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Lynchburg, Virginia (37.39°N)',
        'Mid-July sunset around 8:34 PM with 73° midday sun altitude'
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
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and the third-base side and higher covered rows where the 8° (north) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side for twilight glare relief before midsummer sunset around 8:34 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 61° in April to 73° in July at 37.4°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Virginia ham', 'Peanuts', 'Brunswick stew', 'Apple cider donuts'],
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
        restrictions: 'Check official Lynchburg Hillcats game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:34 PM; by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 73° in Lynchburg; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Bank of the James Stadium\'s 8° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Bank of the James Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Lynchburg, VA',
      description: 'Set in Lynchburg, Virginia, Bank of the James Stadium is an open-air Single-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Lynchburg, Virginia',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Lynchburg'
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
          event: 'Bank of the James Stadium opens in Lynchburg, VA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Lynchburg, Virginia',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Bank of the James Stadium (8° north), seats behind home plate and the third-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:34 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'myrtle-beach-pelicans': {
    id: 'myrtle-beach-pelicans',
    name: 'Pelicans Ballpark',
    team: 'Myrtle Beach Pelicans',
    opened: 1999,
    capacity: 6599,
    overview: {
      description: 'Pelicans Ballpark in Myrtle Beach, South Carolina is the 6,599-seat open-air home of the Myrtle Beach Pelicans, Single-A affiliate of the Chicago Cubs. Opened in 1999 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Home plate at Pelicans Ballpark faces south-southeast (154°, verified via aerial orthophoto measurements), putting early shade along the first-base side through both 1:05 PM and 4:05 PM starts before expanding to the first-base side and seats behind home plate during 7:05 PM twilight innings. Warm southeastern humidity amplifies direct sun during Myrtle Beach afternoon games, where July sun angles peak near 77° compared with a gentler 65° in April. Plan for evening glare in peak summer when sunset stays as late as 8:24 PM; by mid-September dusk arrives near 7:24 PM, leaving only a brief window of twilight before stadium lights take over.',
      highlights: [
        'Single-A affiliate of the Chicago Cubs',
        'Opened in 1999 with 6,599 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '154° (south-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Myrtle Beach, South Carolina (33.71°N)',
        'Mid-July sunset around 8:24 PM with 77° midday sun altitude'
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
          tip: 'The first-base side has the sun at its back for 1:05 PM games at this 154° (south-southeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:24 PM), the first-base side and seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 65° in April to 77° in July at 33.7°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Mustard BBQ', 'Pimento cheese', 'Boiled peanuts', 'She-crab soup'],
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
        restrictions: 'Check official Myrtle Beach Pelicans game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:24 PM; by mid-September dusk arrives near 7:24 PM, leaving only a brief window of twilight before stadium lights take over.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 77° in Myrtle Beach; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Pelicans Ballpark\'s 154° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Pelicans Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Myrtle Beach, SC',
      description: 'Pelicans Ballpark sits in Myrtle Beach, South Carolina (33.71°N). Plan arrival around local traffic and seasonal South Carolina weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Myrtle Beach, South Carolina',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Myrtle Beach'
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
          event: 'Pelicans Ballpark opens in Myrtle Beach, SC'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Myrtle Beach, South Carolina',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Pelicans Ballpark (154° south-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the first-base side and seats behind home plate while sunset holds until roughly 8:24 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 77°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'salem-red-sox': {
    id: 'salem-red-sox',
    name: 'Carilion Clinic Field at Salem Memorial Ballpark',
    team: 'Salem RidgeYaks',
    opened: 1995,
    capacity: 6300,
    overview: {
      description: 'Carilion Clinic Field at Salem Memorial Ballpark in Salem, Virginia is the 6,300-seat open-air home of the Salem RidgeYaks, Single-A affiliate of the Boston Red Sox. Opened in 1995 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Home plate at Carilion Clinic Field at Salem Memorial Ballpark faces south-southeast (158°, verified via aerial orthophoto measurements), putting early shade along the first-base side through both 1:05 PM and 4:05 PM starts before expanding to the first-base side and seats behind home plate during 7:05 PM twilight innings. Warm southeastern humidity amplifies direct sun during Salem afternoon games, where July sun angles peak near 73° compared with a gentler 61° in April. Plan for evening glare in peak summer when sunset stays as late as 8:38 PM; by mid-September sunset shifts earlier to about 7:30 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Boston Red Sox',
        'Opened in 1995 with 6,300 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '158° (south-southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Salem, Virginia (37.29°N)',
        'Mid-July sunset around 8:38 PM with 73° midday sun altitude'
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
          tip: 'Midday sun climbs from roughly 61° in April to 73° in July at 37.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
          category: 'experience'
        }
      ]
    },
    concessions: {
      signature: ['Virginia ham', 'Peanuts', 'Brunswick stew', 'Apple cider donuts'],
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
        restrictions: 'Check official Salem RidgeYaks game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:38 PM; by mid-September sunset shifts earlier to about 7:30 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 73° in Salem; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Carilion Clinic Field at Salem Memorial Ballpark\'s 158° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Carilion Clinic Field at Salem Memorial Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Salem, VA',
      description: 'Carilion Clinic Field at Salem Memorial Ballpark sits in Salem, Virginia (37.29°N). Plan arrival around local traffic and seasonal Virginia weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Salem, Virginia',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Salem'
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
          event: 'Carilion Clinic Field at Salem Memorial Ballpark opens in Salem, VA'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Salem, Virginia',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Carilion Clinic Field at Salem Memorial Ballpark (158° south-southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the first-base side and seats behind home plate while sunset holds until roughly 8:38 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 73°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'bradenton-marauders': {
    id: 'bradenton-marauders',
    name: 'LECOM Park',
    team: 'Bradenton Marauders',
    opened: 1923,
    capacity: 8500,
    overview: {
      description: 'The Bradenton Marauders (Single-A affiliate of the Pittsburgh Pirates) play their home schedule at LECOM Park in Bradenton, Florida, a 8,500-capacity open-air natural grass ballpark that opened in 1923. Measured at 44° (northeast) via aerial orthophoto measurements, shade at LECOM Park begins behind home plate at 1:05 PM, broadens into the third-base side for 4:05 PM late-afternoon games, and leaves the third-base side with the sun at its back for 7:05 PM starts. At 27.5°N, midday summer sun climbs to roughly 80° overhead, compressing roof shadows and pairing high UV with humid Gulf and subtropical heat. Mid-July sunset arrives around 8:26 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:37 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Pittsburgh Pirates',
        'Opened in 1923 with 8,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '44° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Bradenton, Florida (27.49°N)',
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
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 27.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Bradenton Marauders game-day parking details before arrival',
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
          description: 'In Bradenton, sunset runs near 8:26 PM in mid-July, and by mid-September sunset shifts earlier to about 7:37 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Bradenton; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across LECOM Park\'s 44° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official LECOM Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Bradenton, FL',
      description: 'Bradenton Marauders home dates bring fans to Bradenton, Florida across a five-month Single-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Bradenton, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Bradenton'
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
          year: 1923,
          event: 'LECOM Park opens in Bradenton, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Bradenton, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at LECOM Park (44° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:26 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'clearwater-threshers': {
    id: 'clearwater-threshers',
    name: 'BayCare Ballpark',
    team: 'Clearwater Threshers',
    opened: 2004,
    capacity: 8500,
    overview: {
      description: 'Located in Clearwater, Florida, BayCare Ballpark serves as the Single-A home ballpark for the Clearwater Threshers, an affiliate of the Philadelphia Phillies. Built in 2004 with seating for 8,500 fans on a natural grass diamond, it plays entirely open to the sky. Home plate faces northeast (45° via aerial orthophoto measurements), meaning seats behind home plate tend to shade first at 1:05 PM before the lowering afternoon sun shifts earliest shade to the third-base side and seats behind home plate through 4:05 PM and 7:05 PM games. Southern latitude (28.0°N) pushes July 1:05 PM sun altitude near 80°, keeping shadows tight under overhangs until late afternoon. Because midsummer sunset holds until about 8:27 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:37 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Philadelphia Phillies',
        'Opened in 2004 with 8,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '45° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Clearwater, Florida (27.97°N)',
        'Mid-July sunset around 8:27 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Third base side', 'Seating behind home plate'],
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
          tip: 'Seats behind home plate have the sun at their backs for 1:05 PM games at this 45° (northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:27 PM), the third-base side and seats behind home plate stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 28.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Clearwater Threshers game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:27 PM; by mid-September sunset shifts earlier to about 7:37 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Clearwater; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across BayCare Ballpark\'s 45° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official BayCare Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Clearwater, FL',
      description: 'Set in Clearwater, Florida, BayCare Ballpark is an open-air Single-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Clearwater, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Clearwater'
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
          event: 'BayCare Ballpark opens in Clearwater, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Clearwater, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at BayCare Ballpark (45° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 8:27 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'daytona-tortugas': {
    id: 'daytona-tortugas',
    name: 'Jackie Robinson Ballpark',
    team: 'Daytona Tortugas',
    opened: 1914,
    capacity: 4200,
    overview: {
      description: 'The Daytona Tortugas (Single-A affiliate of the Cincinnati Reds) play their home schedule at Jackie Robinson Ballpark in Daytona Beach, Florida, a 4,200-capacity open-air natural grass ballpark that opened in 1914. With home plate facing north (352°, verified via aerial orthophoto measurements), the third-base side keeps the sun at its back from afternoon first pitch into 7:05 PM twilight innings, shading ahead of stands across the infield. Southern latitude (29.2°N) pushes July 1:05 PM sun altitude near 80°, keeping shadows tight under overhangs until late afternoon. Because midsummer sunset holds until about 8:23 PM, early innings of 7:05 PM games still catch low-angle glare across exposed stands, whereas by mid-September sunset shifts earlier to about 7:31 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Cincinnati Reds',
        'Opened in 1914 with 4,200 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '352° (north) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Daytona Beach, Florida (29.21°N)',
        'Mid-July sunset around 8:23 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Third base side'],
        afternoon: ['Third base side'],
        evening: ['Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest along the third-base side',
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
          tip: 'With home plate pointing north (352°), the third-base side gets first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:23 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 69° in April to 80° in July at 29.2°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        restrictions: 'Check official Daytona Tortugas game-day parking details before arrival',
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
          description: 'In Daytona Beach, sunset runs near 8:23 PM in mid-July, and by mid-September sunset shifts earlier to about 7:31 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Daytona Beach; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Jackie Robinson Ballpark\'s 352° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Jackie Robinson Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Daytona Beach, FL',
      description: 'Daytona Tortugas home dates bring fans to Daytona Beach, Florida across a five-month Single-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Daytona Beach, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Daytona Beach'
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
          year: 1914,
          event: 'Jackie Robinson Ballpark opens in Daytona Beach, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Daytona Beach, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Jackie Robinson Ballpark (352° north), the third-base side shades earliest from the upper rows forward',
        'Mid-July sunset arrives around 8:23 PM in Daytona Beach, giving summer evening games over an hour of low western sun before dusk'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'dunedin-blue-jays': {
    id: 'dunedin-blue-jays',
    name: 'TD Ballpark',
    team: 'Dunedin Blue Jays',
    opened: 1990,
    capacity: 8500,
    overview: {
      description: 'Home to the Dunedin Blue Jays (Toronto Blue Jays Single-A affiliate), TD Ballpark has welcomed fans in Dunedin, Florida since 1990. The open-air artificial turf ballpark seats 8,500 and sees shifting sun exposure across spring, summer, and late-season dates. With a measured 139° (southeast) home-to-center-field bearing from aerial orthophoto measurements, 1:05 PM day games at TD Ballpark shade earliest along the first-base side, then shift as the sun tracks west so seats behind home plate and the first-base side gain earlier relief for 4:05 PM and 7:05 PM starts. At 28.0°N, midday summer sun climbs to roughly 80° overhead, compressing roof shadows and pairing high UV with humid Gulf and subtropical heat. Mid-July sunset arrives around 8:27 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:38 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Toronto Blue Jays',
        'Opened in 1990 with 8,500 seating capacity',
        'Open-air ballpark with artificial turf playing surface',
        '139° (southeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Dunedin, Florida (28.00°N)',
        'Mid-July sunset around 8:27 PM with 80° midday sun altitude'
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
          tip: 'For 1:05 PM starts, prioritize the first-base side and higher covered rows where the 139° (southeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor seats behind home plate and the first-base side for twilight glare relief before midsummer sunset around 8:27 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 28.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Dunedin Blue Jays game-day parking details before arrival',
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
          description: 'In Dunedin, sunset runs near 8:27 PM in mid-July, and by mid-September sunset shifts earlier to about 7:38 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Dunedin; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across TD Ballpark\'s 139° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official TD Ballpark bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Dunedin, FL',
      description: 'Located in Dunedin, Florida, TD Ballpark hosts Dunedin Blue Jays home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Dunedin, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Dunedin'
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
          year: 1990,
          event: 'TD Ballpark opens in Dunedin, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Dunedin, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at TD Ballpark (139° southeast), the first-base side shades earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the first-base side while sunset holds until roughly 8:27 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'fort-myers-mighty-mussels': {
    id: 'fort-myers-mighty-mussels',
    name: 'Hammond Stadium',
    team: 'Fort Myers Mighty Mussels',
    opened: 1991,
    capacity: 9300,
    overview: {
      description: 'The Fort Myers Mighty Mussels (Single-A affiliate of the Minnesota Twins) play their home schedule at Hammond Stadium in Fort Myers, Florida, a 9,300-capacity open-air natural grass ballpark that opened in 1991. Based on aerial orthophoto measurements showing a 27° (north-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. In Fort Myers\'s humid subtropical summer, a steep 81° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 8:21 PM; by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Minnesota Twins',
        'Opened in 1991 with 9,300 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '27° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Fort Myers, Florida (26.54°N)',
        'Mid-July sunset around 8:21 PM with 81° midday sun altitude'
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
          tip: 'With home plate pointing north-northeast (27°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side keeps the lowering western sun at its back during 7:05 PM starts until sunset around 8:21 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 72° in April to 81° in July at 26.5°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Fort Myers Mighty Mussels game-day parking details before arrival',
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
          description: 'In Fort Myers, sunset runs near 8:21 PM in mid-July, and by mid-September sunset shifts earlier to about 7:33 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 81° in Fort Myers; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Hammond Stadium\'s 27° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Hammond Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Fort Myers, FL',
      description: 'Fort Myers Mighty Mussels home dates bring fans to Fort Myers, Florida across a five-month Single-A calendar. Factor in Eastern Time twilight hours and midsummer heat when picking afternoon versus evening tickets.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Fort Myers, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Fort Myers'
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
          year: 1991,
          event: 'Hammond Stadium opens in Fort Myers, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Fort Myers, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Hammond Stadium (27° north-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:21 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 81°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'jupiter-hammerheads': {
    id: 'jupiter-hammerheads',
    name: 'Roger Dean Chevrolet Stadium',
    team: 'Jupiter Hammerheads',
    opened: 1998,
    capacity: 6871,
    overview: {
      description: 'Located in Jupiter, Florida, Roger Dean Chevrolet Stadium serves as the Single-A home ballpark for the Jupiter Hammerheads, an affiliate of the Miami Marlins. Built in 1998 with seating for 6,871 fans on a natural grass diamond, it plays entirely open to the sky. Based on aerial orthophoto measurements showing a 59° (east-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side and seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. In Jupiter\'s humid subtropical summer, a steep 82° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 8:15 PM; by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Miami Marlins',
        'Opened in 1998 with 6,871 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '59° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Jupiter, Florida (26.89°N)',
        'Mid-July sunset around 8:15 PM with 82° midday sun altitude',
        'Shared Florida State League ballpark hosting both the Jupiter Hammerheads and Palm Beach Cardinals'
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
          tip: 'For 1:05 PM starts, prioritize seats behind home plate and higher covered rows where the 59° (east-northeast) orientation casts shadows first.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'Late-afternoon and 7:05 PM starts favor the third-base side and seats behind home plate for twilight glare relief before midsummer sunset around 8:15 PM.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 72° in April to 82° in July at 26.9°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Jupiter Hammerheads game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:15 PM; by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 82° in Jupiter; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Roger Dean Chevrolet Stadium\'s 59° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Roger Dean Chevrolet Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Jupiter, FL',
      description: 'Set in Jupiter, Florida, Roger Dean Chevrolet Stadium is an open-air Single-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Jupiter, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Jupiter'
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
          year: 1998,
          event: 'Roger Dean Chevrolet Stadium opens in Jupiter, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Jupiter, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Roger Dean Chevrolet Stadium (59° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 8:15 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 82°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'lakeland-flying-tigers': {
    id: 'lakeland-flying-tigers',
    name: 'Publix Field at Joker Marchant Stadium',
    team: 'Lakeland Flying Tigers',
    opened: 1966,
    capacity: 8500,
    overview: {
      description: 'Publix Field at Joker Marchant Stadium in Lakeland, Florida is the 8,500-seat open-air home of the Lakeland Flying Tigers, Single-A affiliate of the Detroit Tigers. Opened in 1966 with a natural grass field, the ballpark hosts Single-A baseball from April through September. Home plate at Publix Field at Joker Marchant Stadium faces northeast (38°, confirmed by aerial orthophoto measurements), placing early 1:05 PM shade behind home plate, extending across the third-base side by 4:05 PM, and favoring the third-base side during 7:05 PM twilight innings. In Lakeland\'s humid subtropical summer, a steep 80° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 8:24 PM; by mid-September sunset shifts earlier to about 7:34 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the Detroit Tigers',
        'Opened in 1966 with 8,500 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '38° (northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Lakeland, Florida (28.07°N)',
        'Mid-July sunset around 8:24 PM with 80° midday sun altitude'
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
          tip: 'Seats behind home plate have the sun at their backs for 1:05 PM games at this 38° (northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:24 PM), the third-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 28.1°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Lakeland Flying Tigers game-day parking details before arrival',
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
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:24 PM; by mid-September sunset shifts earlier to about 7:34 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Lakeland; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Publix Field at Joker Marchant Stadium\'s 38° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Publix Field at Joker Marchant Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Lakeland, FL',
      description: 'Publix Field at Joker Marchant Stadium sits in Lakeland, Florida (28.07°N). Plan arrival around local traffic and seasonal Florida weather—especially midday UV during summer day starts and dusk cooling after evening first pitch.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Lakeland, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Lakeland'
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
          year: 1966,
          event: 'Publix Field at Joker Marchant Stadium opens in Lakeland, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Lakeland, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Publix Field at Joker Marchant Stadium (38° northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:24 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'palm-beach-cardinals': {
    id: 'palm-beach-cardinals',
    name: 'Roger Dean Chevrolet Stadium',
    team: 'Palm Beach Cardinals',
    opened: 1998,
    capacity: 6871,
    overview: {
      description: 'Home to the Palm Beach Cardinals (St. Louis Cardinals Single-A affiliate), Roger Dean Chevrolet Stadium has welcomed fans in Jupiter, Florida since 1998. The open-air natural grass ballpark seats 6,871 and sees shifting sun exposure across spring, summer, and late-season dates. Based on aerial orthophoto measurements showing a 59° (east-northeast) field axis, early-afternoon shade starts behind home plate at 1:05 PM and favors the third-base side and seats behind home plate across late-afternoon (4:05 PM) and evening (7:05 PM) first pitches. In Jupiter\'s humid subtropical summer, a steep 82° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 8:15 PM; by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the St. Louis Cardinals',
        'Opened in 1998 with 6,871 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '59° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Jupiter, Florida (26.89°N)',
        'Mid-July sunset around 8:15 PM with 82° midday sun altitude',
        'Shared Florida State League ballpark hosting both the Jupiter Hammerheads and Palm Beach Cardinals'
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
          tip: 'With home plate pointing east-northeast (59°), seats behind home plate get first access to afternoon shade during 1:05 PM games, especially beneath overhead cover.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'The third-base side and seats behind home plate keep the lowering western sun at their backs during 7:05 PM starts until sunset around 8:15 PM in mid-July.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 72° in April to 82° in July at 26.9°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Palm Beach Cardinals game-day parking details before arrival',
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
          description: 'In Jupiter, sunset runs near 8:15 PM in mid-July, and by mid-September sunset shifts earlier to about 7:27 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 82° in Jupiter; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Roger Dean Chevrolet Stadium\'s 59° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Roger Dean Chevrolet Stadium bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Jupiter, FL',
      description: 'Located in Jupiter, Florida, Roger Dean Chevrolet Stadium hosts Palm Beach Cardinals home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Jupiter, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Jupiter'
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
          year: 1998,
          event: 'Roger Dean Chevrolet Stadium opens in Jupiter, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Jupiter, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Roger Dean Chevrolet Stadium (59° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side and seats behind home plate while sunset holds until roughly 8:15 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 82°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'st-lucie-mets': {
    id: 'st-lucie-mets',
    name: 'Clover Park',
    team: 'St. Lucie Mets',
    opened: 1988,
    capacity: 7000,
    overview: {
      description: 'Home to the St. Lucie Mets (New York Mets Single-A affiliate), Clover Park has welcomed fans in Port St. Lucie, Florida since 1988. The open-air natural grass ballpark seats 7,000 and sees shifting sun exposure across spring, summer, and late-season dates. With a measured 17° (north-northeast) home-to-center-field bearing from aerial orthophoto measurements, 1:05 PM day games at Clover Park shade earliest behind home plate and along the third-base side, then shift as the sun tracks west so the third-base side gains earlier relief for 4:05 PM and 7:05 PM starts. In Port St. Lucie\'s humid subtropical summer, a steep 82° midsummer noon sun angle limits early-afternoon shade to deeper covered rows. Plan for evening glare in peak summer when sunset stays as late as 8:17 PM; by mid-September sunset shifts earlier to about 7:28 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the New York Mets',
        'Opened in 1988 with 7,000 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '17° (north-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Port St. Lucie, Florida (27.32°N)',
        'Mid-July sunset around 8:17 PM with 82° midday sun altitude'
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
          tip: 'Seats behind home plate and the third-base side have the sun at their backs for 1:05 PM games at this 17° (north-northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:17 PM), the third-base side stays out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 71° in April to 82° in July at 27.3°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official St. Lucie Mets game-day parking details before arrival',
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
          description: 'In Port St. Lucie, sunset runs near 8:17 PM in mid-July, and by mid-September sunset shifts earlier to about 7:28 PM, limiting evening sun to the opening couple of innings—adjust hat and sunglasses plans by month.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 82° in Port St. Lucie; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across Clover Park\'s 17° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official Clover Park bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Port St. Lucie, FL',
      description: 'Located in Port St. Lucie, Florida, Clover Park hosts St. Lucie Mets home games from April through September. Allow extra arrival time on summer weekends and check game-day forecast and sun angles before choosing seats.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Port St. Lucie, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Port St. Lucie'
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
          year: 1988,
          event: 'Clover Park opens in Port St. Lucie, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Port St. Lucie, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at Clover Park (17° north-northeast), seats behind home plate and the third-base side shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward the third-base side while sunset holds until roughly 8:17 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 82°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  },
  'tampa-tarpons': {
    id: 'tampa-tarpons',
    name: 'George M. Steinbrenner Field',
    team: 'Tampa Tarpons',
    opened: 1996,
    capacity: 11026,
    overview: {
      description: 'Located in Tampa, Florida, George M. Steinbrenner Field serves as the Single-A home ballpark for the Tampa Tarpons, an affiliate of the New York Yankees. Built in 1996 with seating for 11,026 fans on a natural grass diamond, it plays entirely open to the sky. Home plate at George M. Steinbrenner Field faces east-northeast (62°, verified via aerial orthophoto measurements), putting early shade behind home plate through both 1:05 PM and 4:05 PM starts before expanding to seats behind home plate and the third-base side during 7:05 PM twilight innings. At 28.0°N, midday summer sun climbs to roughly 80° overhead, compressing roof shadows and pairing high UV with humid Gulf and subtropical heat. Mid-July sunset arrives around 8:26 PM, leaving 7:05 PM starts with roughly an hour or more of low western sun; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
      highlights: [
        'Single-A affiliate of the New York Yankees',
        'Opened in 1996 with 11,026 seating capacity',
        'Open-air ballpark with natural grass playing surface',
        '62° (east-northeast) home-to-center-field orientation verified via aerial orthophoto measurements'
      ],
      uniqueFeatures: [
        'Located in Tampa, Florida (27.98°N)',
        'Mid-July sunset around 8:26 PM with 80° midday sun altitude'
      ],
      renovations: []
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Seating behind home plate'],
        afternoon: ['Seating behind home plate'],
        evening: ['Seating behind home plate', 'Third base side']
      },
      coveredSeating: ['Covered upper-row overhangs', 'Shaded concourse areas'],
      shadeTips: [
        '1:05 PM day games shade earliest behind home plate',
        '7:05 PM starts favor seats behind home plate and the third-base side before twilight'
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
          tip: 'Seats behind home plate have the sun at their backs for 1:05 PM games at this 62° (east-northeast) ballpark, shading earliest from the upper rows forward.',
          category: 'shade'
        },
        {
          section: '7:05 PM Twilight Games',
          tip: 'During 7:05 PM twilight innings (July sunset near 8:26 PM), seats behind home plate and the third-base side stay out of direct western glare earliest while stands across the field face the setting sun.',
          category: 'shade'
        },
        {
          section: 'Seasonal Sun Angles',
          tip: 'Midday sun climbs from roughly 70° in April to 80° in July at 28.0°N, meaning midsummer shadows hug overhangs closely while spring and September games cast deeper shade.',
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
        wine: true,
        cocktails: false,
        localBreweries: ['Local craft beer']
      }
    },
    parking: {
      lots: [],
      streetParking: {
        available: false,
        restrictions: 'Check official Tampa Tarpons game-day parking details before arrival',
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
      parkingSpaces: '50+ spaces'
    },
    gameDay: {
      tips: [
        {
          title: 'Summer vs. Late-Season Sunset',
          description: 'Pack sunglasses for midsummer evening games when sunset holds until about 8:26 PM; by mid-September sunset shifts earlier to about 7:36 PM, limiting evening sun to the opening couple of innings.',
          category: 'weather'
        },
        {
          title: 'Peak Heat & Humidity Prep',
          description: 'July midday sun climbs near 80° in Tampa; bring sunscreen, breathable layers, and water for afternoon starts when overhead shadows stay shortest.',
          category: 'weather'
        },
        {
          title: 'Use the Game-Time Lookup',
          description: 'Select your exact game date and first-pitch time in the lookup above to track how sun angle shifts across George M. Steinbrenner Field\'s 62° field orientation.',
          category: 'arrival'
        }
      ],
      typicalSchedule: {
        gatesOpen: '1 hour before first pitch',
        firstPitch: '6:35 PM',
        rushHours: ['30 minutes before first pitch']
      },
      security: {
        allowedBags: 'Check official George M. Steinbrenner Field bag policy',
        prohibitedItems: ['Outside glass containers', 'Weapons'],
        metalDetectors: false,
        clearBagPolicy: false
      }
    },
    neighborhood: {
      name: 'Tampa, FL',
      description: 'Set in Tampa, Florida, George M. Steinbrenner Field is an open-air Single-A venue where local seasonal weather and Eastern Time sunset timing shape ballpark comfort from spring openers through September.',
      beforeGame: [],
      afterGame: [],
      radius: 'Surrounding area'
    },
    transportation: {
      address: 'Tampa, Florida',
      publicTransit: {},
      driving: {
        majorRoutes: [],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Follow ballpark signage in Tampa'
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
          year: 1996,
          event: 'George M. Steinbrenner Field opens in Tampa, FL'
        }
      ],
      traditions: [],
      retired: []
    },
    fanExperience: {
      atmosphere: 'Single-A minor league ballpark in Tampa, Florida',
      bestExperiences: [],
      traditions: []
    },
    proTips: {
      insiderTips: [
        'For 1:05 PM day starts at George M. Steinbrenner Field (62° east-northeast), seats behind home plate shade earliest from the upper rows forward',
        'For 7:05 PM evening games, shade shifts toward seats behind home plate and the third-base side while sunset holds until roughly 8:26 PM in mid-July'
      ],
      avoidThese: ['Skipping sun protection during midsummer afternoon games when midday solar altitude reaches 80°'],
      hiddenGems: [],
      photoSpots: [],
      bestValue: []
    }
  }
};
