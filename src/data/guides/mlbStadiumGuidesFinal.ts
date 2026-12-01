import { StadiumGuide } from '../stadiumGuides';

export const mlbStadiumGuidesFinal: Record<string, StadiumGuide> = {
  'astros': {
    id: 'astros',
    name: 'Daikin Park',
    team: 'Houston Astros',
    opened: 2000,
    capacity: 41168,
    overview: {
      description: 'Daikin Park (formerly Minute Maid Park) in downtown Houston features a retractable roof and the famous train that runs along the left field wall. This unique ballpark combines Houston\'s railroad history with modern amenities, including the iconic Tal\'s Hill (now removed) and distinctive architecture.',
      highlights: [
        'Retractable roof for Houston weather',
        'Train runs on 800-foot track',
        'Downtown Houston skyline views',
        'Crawford Boxes in left field'
      ],
      uniqueFeatures: [
        'Union Station facade integration',
        'Train with coal tender on left field wall',
        'Crawford Boxes short porch',
        'Gas pump beyond center field'
      ],
      renovations: [
        { year: 2016, description: 'Tal\'s Hill removed, center field renovated' },
        { year: 2017, description: 'New video boards' },
        { year: 2023, description: 'Club level upgrades' }
      ],
      previousNames: ['Enron Field (2000-2002)']
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['All sections (roof typically closed)', 'Club Level', 'Diamond Club'],
        afternoon: ['All sections (roof closed for heat)', 'Mezzanine third base if open', 'Upper deck'],
        evening: ['First base side if roof open', 'Sections 105-120', 'Club level']
      },
      coveredSeating: ['All seats when roof closed', 'Club Level', 'Diamond Club'],
      shadeTips: [
        'Roof usually closed April-October',
        'AC keeps stadium at 73°F',
        'Even with roof open, upper levels covered',
        'No sun worries with roof closed'
      ],
      sunProtection: {
        sunscreenStations: ['Guest Services locations'],
        shadedConcourses: ['All concourses covered'],
        indoorAreas: ['Entire stadium when roof closed', 'Club areas', 'Team Store']
      },
      worstSunExposure: ['Crawford Boxes when roof open', 'Outfield sections if open'],
      monthlyPatterns: [
        { month: 'April', avgTemp: 75, avgHumidity: 75, rainChance: 25, typicalConditions: 'Mild, roof varies', shadeTip: 'Usually comfortable' },
        { month: 'May', avgTemp: 82, avgHumidity: 75, rainChance: 30, typicalConditions: 'Getting humid', shadeTip: 'Roof often closed' },
        { month: 'June', avgTemp: 88, avgHumidity: 75, rainChance: 35, typicalConditions: 'Hot and humid', shadeTip: 'AC essential' },
        { month: 'July', avgTemp: 91, avgHumidity: 75, rainChance: 40, typicalConditions: 'Peak heat', shadeTip: 'Roof always closed' },
        { month: 'August', avgTemp: 91, avgHumidity: 75, rainChance: 35, typicalConditions: 'Extremely humid', shadeTip: 'Indoor comfort crucial' },
        { month: 'September', avgTemp: 86, avgHumidity: 75, rainChance: 30, typicalConditions: 'Still hot', shadeTip: 'Roof provides relief' }
      ]
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [
          { name: 'Diamond Club', perks: ['All-inclusive food/drinks', 'Padded seats', 'Waitstaff'], access: 'Behind home plate' },
          { name: 'Club Level', perks: ['Upscale dining', 'Private bars', 'Climate control'], access: 'Club level' }
        ],
        suites: {
          levels: ['Suite Level', 'Party Suites'],
          amenities: ['Private entrance', 'Catering', 'HDTV', 'Climate control']
        },
        specialAreas: [
          { name: 'Budweiser Brew House', description: 'Left field bar', capacity: 100 },
          { name: 'Home Run Pump', description: 'Center field platform' }
        ]
      },
      budgetOptions: ['View Deck 400s', 'Outfield Deck', 'Standing room'],
      familySections: ['Sections 401-403', 'Family Deck'],
      standingRoom: ['Budweiser Brew House', 'Outfield areas'],
      partyAreas: [
        { name: 'Home Run Alley', capacity: '200', amenities: ['All-inclusive packages'] },
        { name: 'Torchy\'s Tacos Deck', description: 'Left field party area', capacity: '150', amenities: ['Tacos', 'Bar service', 'Group seating'] }
      ],
      tips: [
        { section: 'Diamond Club', tip: 'Ultimate luxury with AC comfort', category: 'experience' },
        { section: 'View Deck 420-430', tip: 'Best value seats', category: 'value' },
        { section: 'Crawford Boxes', tip: 'Unique left field experience', category: 'experience' },
        { section: 'Sections 125-135', tip: 'Great views, always comfortable', category: 'view' }
      ]
    },
    concessions: {
      signature: ['Torchy\'s Tacos', 'Killen\'s BBQ', 'Jackson Street BBQ', 'Pluckers Wings'],
      local: ['Killen\'s', 'Torchy\'s', 'Saint Arnold Brewing', 'Pappas BBQ'],
      healthy: ['Fresh salads', 'Grilled options', 'Fruit cups'],
      vegetarian: ['Veggie tacos', 'Beyond Burger', 'Salads'],
      glutenFree: ['GF buns available', 'Rice bowls'],
      kidsFriendly: ['Kids meals', 'Dippin Dots', 'Cotton candy'],
      alcohol: {
        beer: ['Saint Arnold', 'Karbach', '8th Wonder', 'Southern Star'],
        wine: true,
        cocktails: true,
        localBreweries: ['Saint Arnold', 'Karbach', '8th Wonder', 'Buffalo Bayou']
      },
    },
    parking: {
      lots: [
        { name: 'Diamond Lot', distance: 'Adjacent', price: '$25', shadedSpots: false, covered: false, tip: 'Closest to stadium' },
        { name: 'Lot C', distance: '5 min walk', price: '$15', shadedSpots: false, covered: false, tip: 'Good value' },
        { name: 'Downtown garages', distance: '10 min walk', price: '$10-20', shadedSpots: true, covered: true, tip: 'Covered options' }
      ],
      streetParking: {
        available: true,
        restrictions: 'Meters and time limits',
        tip: 'Very limited on game days'
      },
      alternativeTransport: {
        publicTransit: ['METRORail Red Line to Convention District', 'Multiple bus routes'],
        rideShare: 'Crawford Street designated zones',
        bicycle: 'Houston BCycle stations'
      },
    },
    gates: [
      { name: 'Union Station Entry', location: 'Home plate', bestFor: ['Main entrance'], openTime: '2 hours before', tip: 'Historic entrance' },
      { name: 'Left Field Entry', location: 'Left field', bestFor: ['Crawford Boxes'], openTime: '90 minutes before' },
      { name: 'Center Field Entry', location: 'Center field', bestFor: ['Outfield sections'], openTime: '90 minutes before' },
      { name: 'Right Field Entry', location: 'Right field', bestFor: ['Right side sections'], openTime: '90 minutes before' }
    ],
    amenities: {
      merchandise: [
        { location: 'Team Store - Main', exclusive: ['Authentics', 'Custom jerseys'] },
        { location: 'Outfield shops', exclusive: ['Unique items'] }
      ],
      firstAid: ['Section 126', 'Section 226', 'Section 405'],
      babyChanging: ['All family restrooms'],
      nursingRooms: ['Guest Services behind Section 126'],
      atms: ['All entrances', 'Throughout concourses'],
      wifi: { available: true, network: 'MinuteMaid_WiFi', freeZones: ['All areas'] },
      chargingStations: ['Club Level', 'Budweiser Brew House'],
      kidZones: [
        { name: 'Squeeze Play', location: 'Center field', activities: ['Play area', 'Games'] }
      ]
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels have ADA seating'],
        entrance: 'All gates accessible',
        elevators: ['All entrances have elevators']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['All levels'],
      accessibleConcessions: ['All main stands'],
      parkingSpaces: 'Diamond Lot has ADA spaces'
    },
    transportation: {
      address: '501 Crawford Street, Houston, TX 77002',
      publicTransit: {
        train: [
          { lines: ['METRORail Green/Purple Lines'], station: 'Convention District', walkTime: '10 minutes' }
        ]
      },
      driving: {
        majorRoutes: ['Local roads'],
        typicalTraffic: 'Moderate on game days',
        bestApproach: 'Taxi stand on Texas Avenue'
      },
      rideShare: {
        pickupZone: 'Crawford Street',
        dropoffZone: 'Crawford Street',
        surgePricing: 'Common during games'
      },
    },
    gameDay: {
      typicalSchedule: {
        gatesOpen: '90 minutes before first pitch',
        firstPitch: '7:10 PM weekdays, various weekend times',
        rushHours: ['30 minutes before first pitch', 'End of game']
      },
      tips: [
        { title: 'Early Arrival', description: 'Gates open 90 minutes before first pitch', category: 'arrival' },
        { title: 'Sun Protection', description: 'Bring sunscreen for day games', category: 'shade' },
        { title: 'Local Food', description: 'Try the stadium signature items', category: 'food' },
        { title: 'Beat Traffic', description: 'Leave early or stay late to avoid congestion', category: 'departure' }
      ],
      security: {
        allowedBags: 'Soft-sided bags under 16"x16"x8"',
        prohibitedItems: ['Hard coolers', 'Glass bottles', 'Weapons', 'Drones'],
        metalDetectors: true,
        clearBagPolicy: false
      }
      },
    neighborhood: {
      name: 'Downtown Houston',
      description: 'Urban center with restaurants, bars, and entertainment',
      beforeGame: ['8th Wonder Brewery', 'Truck Yard Houston', 'Rodeo Goat', 'Biggio\'s'],
      afterGame: ['Downtown bars', 'Main Street nightlife', 'Midtown district'],
      radius: '0.5 miles to downtown core'
    },
    proTips: {
      insiderTips: [
        'Train runs on 800-foot track',
        'Crawford Boxes are MLB\'s shortest',
        'Union Station entrance is historic',
        'Roof usually closed for comfort'
      ],
      bestValue: [
        'View Deck affordable',
        'Standing room good option',
        'Tuesday deals throughout'
      ],
      hiddenGems: [
        'Gas pump in center field',
        'Train filled with oranges',
        'Bobby Dynamite train conductor'
      ],
      avoidThese: [
        'Driving without prepaid parking',
        'Crawford Boxes on rare sunny days',
        'Missing the train after home runs'
      ],
      photoSpots: [
        'Stadium entrance sign',
        'Statues and monuments',
        'City skyline views',
        'Unique stadium features'
      ]
    },
    history: {
      timeline: [
        { year: 2000, event: 'Enron Field opens' },
        { year: 2002, event: 'Renamed Minute Maid Park' },
        { year: 2025, event: 'Renamed Daikin Park' },
        { year: 2017, event: 'Astros win World Series' },
        { year: 2022, event: 'Astros win World Series' }
      ],
      traditions: [
        { name: 'Train', description: 'Runs after home runs' },
        { name: 'Orbit', description: 'Green alien mascot' },
        { name: 'Deep in the Heart of Texas', description: '7th inning stretch' }
      ],
      retired: [
        { number: '5', player: 'Jeff Bagwell', year: 2007 },
        { number: '7', player: 'Craig Biggio', year: 2008 },
        { number: '24', player: 'Jimmy Wynn', year: 2011 },
        { number: '25', player: 'Jose Cruz', year: 1992 },
        { number: '32', player: 'Jim Umbricht', year: 1965 },
        { number: '33', player: 'Mike Scott', year: 1992 },
        { number: '34', player: 'Nolan Ryan', year: 1996 },
        { number: '40', player: 'Don Wilson', year: 1975 },
        { number: '42', player: 'Jackie Robinson', year: 1997 },
        { number: '49', player: 'Larry Dierker', year: 2002 }
      ]
    },
    fanExperience: {
      atmosphere: 'Electric atmosphere with passionate fans',
      bestExperiences: [
        'Pre-game festivities on the plaza',
        'Signature food and drink options',
        'Team traditions and chants'
      ],
      traditions: [
        'Seventh inning stretch',
        'Rally songs and chants',
        'Mascot interactions'
      ],
      music: 'Classic ballpark organ and modern hits',
      mascot: {
        name: 'Team Mascot',
        description: 'Beloved character entertaining fans'
      },
      fanGroups: [
        { name: 'Supporter Section', section: 'Bleachers', description: 'Dedicated fan section' }
      ]
    },
  },

  'athletics': {
    id: 'athletics',
    name: 'Sutter Health Park',
    team: 'Athletics',
    opened: 2000,
    capacity: 14014,
    overview: {
      description: 'Sutter Health Park in West Sacramento, California, serves as the Athletics\' home ballpark alongside the Triple-A Sacramento River Cats. The intimate, open-air ballpark features views of the Tower Bridge and downtown Sacramento skyline with close-to-the-field seating and an outfield lawn.',
      highlights: [
        'Intimate 14,014-capacity ballpark with close sightlines',
        'Views of the Sacramento River and Tower Bridge beyond left field',
        'Outfield grass berm and family seating',
        'Hot Central Valley summer afternoons make shade planning essential'
      ],
      uniqueFeatures: [
        'Single-deck main bowl with club/suite level above',
        'Outfield lawn seating beyond right-center field',
        'Open concourse with field sightlines',
        'Major League clubhouse and lighting upgrades completed for 2025'
      ],
      renovations: [
        { year: 2025, description: 'MLB clubhouse, turf, and broadcast upgrades for Athletics games' }
      ],
      previousNames: ['Raley Field']
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['Upper rows under the press box and club overhang'],
        afternoon: ['Third-base side and seats behind home plate'],
        evening: ['Most of the seating bowl as the sun drops behind third base']
      },
      coveredSeating: ['Club level overhang', 'Press box overhang rows'],
      shadeTips: [
        'Sacramento summers frequently top 95°F — prioritize covered back rows for day games',
        'The third-base side shades earliest in the afternoon',
        'Outfield lawn and right-field seats stay in full sun longest',
        'Check the exact game start time on the interactive shade map'
      ],
      sunProtection: {
        sunscreenStations: ['Guest Services'],
        shadedConcourses: ['Main concourse beneath club overhang'],
        indoorAreas: ['Solon Club', 'Team Store']
      },
      worstSunExposure: ['Outfield lawn', 'First-base lower rows during afternoon starts'],
      monthlyPatterns: [
        { month: 'April', avgTemp: 72, avgHumidity: 50, rainChance: 15, typicalConditions: 'Mild spring days, cool evenings', shadeTip: 'Comfortable afternoon conditions' },
        { month: 'May', avgTemp: 80, avgHumidity: 45, rainChance: 5, typicalConditions: 'Warm and dry', shadeTip: 'Seek third-base or covered rows for day games' },
        { month: 'June', avgTemp: 88, avgHumidity: 40, rainChance: 2, typicalConditions: 'Hot, dry sunshine', shadeTip: 'Covered seating strongly recommended for afternoon starts' },
        { month: 'July', avgTemp: 93, avgHumidity: 38, rainChance: 1, typicalConditions: 'Very hot afternoons, cooling Delta breeze at night', shadeTip: 'Choose evening games or shaded upper rows' },
        { month: 'August', avgTemp: 92, avgHumidity: 40, rainChance: 1, typicalConditions: 'Peak Central Valley heat', shadeTip: 'Bring water, hat, and sunscreen for day games' },
        { month: 'September', avgTemp: 87, avgHumidity: 42, rainChance: 3, typicalConditions: 'Warm late summer', shadeTip: 'Lower sun angle brings earlier afternoon shade' }
      ]
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [
          { name: 'Solon Club', perks: ['Air-conditioned lounge', 'Full bar', 'Upgraded concessions'], access: 'Club level behind home plate' }
        ],
        suites: {
          levels: ['Suite Level'],
          amenities: ['Air-conditioned indoor seating', 'Catering', 'Private restrooms']
        },
        specialAreas: [
          { name: 'Outfield Lawn', description: 'General admission grass berm beyond outfield', capacity: 3000 }
        ]
      },
      budgetOptions: ['Outfield lawn seating', 'Corner infield sections'],
      familySections: ['Outfield lawn', 'Third-base side sections'],
      standingRoom: ['Main concourse drink rails'],
      partyAreas: [
        { name: 'Home Run Terrace', description: 'Group picnic area in left field', capacity: '150', amenities: ['Group food options', 'Field views'] }
      ],
      tips: [
        { section: 'Behind Home Plate (back rows)', tip: 'Closest access to overhead overhang shade', category: 'view' },
        { section: 'Third-Base Side', tip: 'Shades earlier during afternoon games', category: 'value' },
        { section: 'Outfield Lawn', tip: 'Bring a blanket and sun protection for day games', category: 'experience' }
      ]
    },
    concessions: {
      signature: ['Tri-tip sandwiches', 'Garlic fries', 'Local craft beer', 'Ballpark classics'],
      local: ['Sacramento-area breweries', 'Regional BBQ options'],
      healthy: ['Fresh salads', 'Grilled options'],
      vegetarian: ['Veggie options', 'Salads', 'Nachos'],
      glutenFree: ['GF options available at select stands'],
      kidsFriendly: ['Hot dogs', 'Chicken tenders', 'Ice cream'],
      alcohol: {
        beer: ['Local Sacramento craft beers', 'Domestic options'],
        wine: true,
        cocktails: true,
        localBreweries: ['Track 7', 'Urban Roots', 'Drake\'s']
      },
    },
    parking: {
      lots: [
        { name: 'Sutter Health Park Lots', distance: 'Adjacent to ballpark', price: 'Varies by game', shadedSpots: false, covered: false, tip: 'Pre-purchase parking for weekend games' }
      ],
      streetParking: {
        available: false,
        restrictions: 'Limited nearby street parking in West Sacramento',
        tip: 'Use official ballpark lots or walk across Tower Bridge from downtown Sacramento'
      },
      alternativeTransport: {
        publicTransit: ['SacRT Light Rail (walk across Tower Bridge from downtown Sacramento)', 'Yolobus routes'],
        rideShare: 'Designated drop-off zone along Riverfront Street',
        bicycle: 'Bike racks near main gates'
      },
    },
    gates: [
      { name: 'Home Plate Gate', location: 'Behind home plate', bestFor: ['Infield seating', 'Club level'], openTime: '90 minutes before first pitch' },
      { name: 'Right Field Gate', location: 'Right field plaza', bestFor: ['Outfield lawn', 'First-base side'], openTime: '90 minutes before first pitch' }
    ],
    amenities: {
      merchandise: [
        { location: 'Team Store behind home plate', exclusive: ['Athletics gear and ballpark exclusives'] }
      ],
      firstAid: ['Main concourse'],
      babyChanging: ['Family restrooms on main concourse'],
      nursingRooms: ['Guest Services'],
      atms: ['Main entrance'],
      wifi: { available: true, network: 'SutterHealthPark_WiFi', freeZones: ['Concourse and seating bowl'] },
      chargingStations: ['Guest Services'],
      kidZones: [
        { name: 'Kids Play Area', location: 'Outfield concourse', activities: ['Family games and activities'] }
      ]
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['ADA seating across main bowl and club level'],
        entrance: 'All gates accessible',
        elevators: ['Elevator access to club and suite level']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['Main concourse and club level'],
      accessibleConcessions: ['Main concourse'],
      parkingSpaces: 'Designated ADA parking near gates'
    },
    transportation: {
      address: '400 Ballpark Dr, West Sacramento, CA 95691',
      publicTransit: {
        train: [
          { lines: ['SacRT Light Rail'], station: 'Downtown Sacramento / Capitol Mall', walkTime: '15 minutes across Tower Bridge' }
        ]
      },
      driving: {
        majorRoutes: ['I-5', 'US-50', 'I-80 Business'],
        typicalTraffic: 'Moderate before first pitch',
        bestApproach: 'Exit Jefferson Blvd or Tower Bridge Gateway'
      },
      rideShare: {
        pickupZone: 'Riverfront Street',
        dropoffZone: 'Riverfront Street',
        surgePricing: 'Common after games'
      },
    },
    gameDay: {
      typicalSchedule: {
        gatesOpen: '90 minutes before first pitch',
        firstPitch: '6:40 PM weekdays, afternoon weekend games',
        rushHours: ['30 minutes before first pitch', 'End of game']
      },
      tips: [
        { title: 'Plan for Central Valley heat', description: 'Bring sealed water (per stadium policy) and sunscreen for summer starts', category: 'shade' },
        { title: 'Walk across Tower Bridge', description: 'Downtown Sacramento restaurants are a short walk across the river', category: 'arrival' },
        { title: 'Evening Delta breeze', description: 'Night games cool down quickly after sunset', category: 'experience' }
      ],
      security: {
        allowedBags: 'Clear bag policy — check current ballpark bag guidelines before arrival',
        prohibitedItems: ['Hard coolers', 'Glass bottles', 'Weapons', 'Drones'],
        metalDetectors: true,
        clearBagPolicy: true
      }
      },
    neighborhood: {
      name: 'West Sacramento / Bridge District',
      description: 'Riverfront district across the Tower Bridge from Old Sacramento and downtown',
      beforeGame: ['Old Sacramento waterfront', 'Bridge District taprooms and restaurants'],
      afterGame: ['Downtown Sacramento (10–15 min walk across Tower Bridge)'],
      radius: 'Dining and hotels within 1 mile across Tower Bridge'
    },
    proTips: {
      insiderTips: [
        'Summer day games are among the hottest in MLB — pick covered rows or night starts',
        'Walking from downtown Sacramento via Tower Bridge avoids ballpark lot queues',
        'Every seat is close to the field in the single-deck bowl'
      ],
      bestValue: [
        'Outfield lawn for night games',
        'Third-base infield sections for afternoon shade'
      ],
      hiddenGems: [
        'Views of the golden Tower Bridge behind left field',
        'Delta breeze cooling down evening games'
      ],
      avoidThese: [
        'Outfield lawn without sun protection during midday July/August games',
        'Arriving right at first pitch on weekend sellouts'
      ],
      photoSpots: [
        'Tower Bridge view from the concourse',
        'Main plaza entrance'
      ]
    },
    history: {
      timeline: [
        { year: 2000, event: 'Ballpark opens as Raley Field in West Sacramento' },
        { year: 2019, event: 'Renamed Sutter Health Park' },
        { year: 2025, event: 'Becomes the Athletics\' MLB home ballpark' }
      ],
      traditions: [
        { name: 'Tower Bridge Walk', description: 'Fans walking over the Sacramento River from downtown before first pitch' }
      ],
      retired: [
        { number: '9', player: 'Reggie Jackson', year: 2004 },
        { number: '24', player: 'Rickey Henderson', year: 2009 },
        { number: '27', player: 'Catfish Hunter', year: 1991 },
        { number: '34', player: 'Rollie Fingers', year: 1992 },
        { number: '42', player: 'Jackie Robinson', year: 1997 },
        { number: '43', player: 'Dennis Eckersley', year: 2005 }
      ]
    },
    fanExperience: {
      atmosphere: 'Electric atmosphere with passionate fans',
      bestExperiences: [
        'Pre-game festivities on the plaza',
        'Signature food and drink options',
        'Team traditions and chants'
      ],
      traditions: [
        'Seventh inning stretch',
        'Rally songs and chants',
        'Mascot interactions'
      ],
      music: 'Classic ballpark organ and modern hits',
      mascot: {
        name: 'Team Mascot',
        description: 'Beloved character entertaining fans'
      },
      fanGroups: [
        { name: 'Supporter Section', section: 'Bleachers', description: 'Dedicated fan section' }
      ]
    },
  },

  'diamondbacks': {
    id: 'diamondbacks',
    name: 'Chase Field',
    team: 'Arizona Diamondbacks',
    opened: 1998,
    capacity: 48686,
    overview: {
      description: 'Chase Field in downtown Phoenix was the first stadium built with a retractable roof and air conditioning, essential for baseball in the Arizona desert. The park features a swimming pool beyond the outfield fence and maintains a comfortable environment even during extreme summer heat.',
      highlights: [
        'Retractable roof with AC',
        'Swimming pool in right field',
        'Downtown Phoenix location',
        'Climate-controlled comfort'
      ],
      uniqueFeatures: [
        'Swimming pool and hot tub suite',
        'Retractable roof opens in 4.5 minutes',
        'Natural grass with roof',
        'Sandlot brewery'
      ],
      renovations: [
        { year: 2017, description: 'New video boards and sound' },
        { year: 2019, description: 'Upgraded seating and concourses' },
        { year: 2024, description: 'New premium areas' }
      ],
      previousNames: ['Bank One Ballpark (BOB)']
    },
    shadeGuide: {
      bestShadedSections: {
        morning: ['All sections (roof closed)', 'Climate controlled'],
        afternoon: ['All sections (roof always closed for heat)', 'AC throughout'],
        evening: ['All sections (roof may open after sunset)', 'First base if open']
      },
      coveredSeating: ['All seats when roof closed', 'Always covered in summer'],
      shadeTips: [
        'Roof closed April-September for heat',
        'AC maintains 75°F when closed',
        'Roof sometimes opens for evening games',
        'No sun exposure concerns in summer'
      ],
      sunProtection: {
        sunscreenStations: ['Not needed when roof closed'],
        shadedConcourses: ['All areas covered'],
        indoorAreas: ['Entire stadium when roof closed']
      },
      worstSunExposure: ['None when roof closed', 'Outfield if roof open (rare)'],
      monthlyPatterns: [
        { month: 'April', avgTemp: 84, avgHumidity: 25, rainChance: 5, typicalConditions: 'Warm and dry', shadeTip: 'Roof often closed' },
        { month: 'May', avgTemp: 93, avgHumidity: 20, rainChance: 3, typicalConditions: 'Getting hot', shadeTip: 'AC essential' },
        { month: 'June', avgTemp: 103, avgHumidity: 15, rainChance: 2, typicalConditions: 'Extreme heat', shadeTip: 'Roof always closed' },
        { month: 'July', avgTemp: 106, avgHumidity: 30, rainChance: 10, typicalConditions: 'Monsoon season', shadeTip: 'Indoor comfort crucial' },
        { month: 'August', avgTemp: 104, avgHumidity: 35, rainChance: 12, typicalConditions: 'Hot with storms', shadeTip: 'AC paradise' },
        { month: 'September', avgTemp: 98, avgHumidity: 30, rainChance: 8, typicalConditions: 'Still very hot', shadeTip: 'Roof provides relief' }
      ]
    },
    seatingGuide: {
      premiumSeating: {
        clubs: [
          { name: 'Legends Suite', perks: ['All-inclusive food/drinks', 'Padded seats', 'Private entrance'], access: 'Behind home plate' },
          { name: 'Infield Suite', perks: ['Upscale dining', 'Private bar', 'Climate control'], access: 'Infield level' }
        ],
        suites: {
          levels: ['Suite Level', 'Pool Suite'],
          amenities: ['Private entrance', 'Catering', 'HDTV', 'Climate control']
        },
        specialAreas: [
          { name: 'Pool Suite', description: 'Swimming pool and hot tub', capacity: 35 },
          { name: 'Draft Room', description: 'Left field bar and restaurant' }
        ]
      },
      budgetOptions: ['Upper Level 300s', 'Bleachers', 'All You Can Eat seats'],
      familySections: ['Sections 301-303', 'Family Zone'],
      standingRoom: ['Draft Room', 'Outfield areas'],
      partyAreas: [
        { name: 'Pool Suite', capacity: '35', amenities: ['Pool', 'Hot tub', 'Private patio'] },
        { name: 'Game Seven Grill', description: 'Restaurant with field views', capacity: '200', amenities: ['Full dining', 'Bar', 'Field views'] }
      ],
      tips: [
        { section: 'Legends Suite', tip: 'Ultimate luxury with AC comfort', category: 'experience' },
        { section: 'Upper 315-325', tip: 'Best value seats', category: 'value' },
        { section: 'Pool Suite', tip: 'Unique MLB experience', category: 'experience' },
        { section: 'Sections 115-125', tip: 'Great views, always cool', category: 'view' }
      ]
    },
    concessions: {
      signature: ['Sonoran hot dog', 'Churro dog', 'Asada nachos', 'Street tacos'],
      local: ['Lo-Lo\'s Chicken & Waffles', 'Pork on a Fork', 'Gonzo\'s Grill', 'Four Peaks Brewing'],
      healthy: ['Fresh salads', 'Grilled options', 'Fruit cups'],
      vegetarian: ['Veggie tacos', 'Beyond Burger', 'Salads'],
      glutenFree: ['GF buns and options available'],
      kidsFriendly: ['Kids meals', 'Dippin Dots', 'Cotton candy'],
      alcohol: {
        beer: ['Four Peaks', 'SanTan', 'Huss Brewing', 'Modelo'],
        wine: true,
        cocktails: true,
        localBreweries: ['Four Peaks', 'SanTan', 'Huss', 'Arizona Wilderness']
      },
    },
    parking: {
      lots: [
        { name: 'Chase Field Garage', distance: 'Adjacent', price: '$25', shadedSpots: true, covered: true, tip: 'Covered and closest' },
        { name: 'East Garage', distance: '5 min walk', price: '$15', shadedSpots: true, covered: true, tip: 'Good value covered' },
        { name: 'Downtown lots', distance: '10 min walk', price: '$10', shadedSpots: false, covered: false, tip: 'Budget options' }
      ],
      streetParking: {
        available: true,
        restrictions: 'Meters until 10 PM',
        tip: 'Limited on game days'
      },
      alternativeTransport: {
        publicTransit: ['Valley Metro Light Rail', 'Downtown buses'],
        rideShare: 'Jefferson Street designated zones',
        bicycle: 'Grid Bike Share stations'
      },
    },
    gates: [
      { name: 'Home Plate Gate', location: 'Behind home plate', bestFor: ['Main entrance'], openTime: '2 hours before' },
      { name: 'Left Field Gate', location: 'Left field', bestFor: ['Left side sections'], openTime: '90 minutes before' },
      { name: 'Right Field Gate', location: 'Right field', bestFor: ['Right side sections', 'Pool'], openTime: '90 minutes before' },
      { name: 'Rotunda Gate', location: 'Center field', bestFor: ['Bleachers'], openTime: '90 minutes before' }
    ],
    amenities: {
      merchandise: [
        { location: 'Team Shop - Main', exclusive: ['Authentics', 'Custom jerseys'] },
        { location: 'Desert Shop', exclusive: ['Unique desert designs'] }
      ],
      firstAid: ['Section 115', 'Section 215', 'Section 315'],
      babyChanging: ['All family restrooms'],
      nursingRooms: ['Guest Services behind home plate'],
      atms: ['All gates', 'Throughout concourses'],
      wifi: { available: true, network: 'ChaseField_WiFi', freeZones: ['All areas'] },
      chargingStations: ['Legends Suite area', 'Draft Room'],
      kidZones: [
        { name: 'Sandlot', location: 'Right field', activities: ['Play area', 'Wiffle ball field'] }
      ]
    },
    accessibility: {
      wheelchairAccess: {
        available: true,
        sections: ['All levels have ADA seating'],
        entrance: 'All gates accessible',
        elevators: ['All gates have elevators']
      },
      assistiveListening: true,
      signageAndBraille: true,
      serviceAnimals: true,
      companionSeats: true,
      accessibleRestrooms: ['All levels'],
      accessibleConcessions: ['All main stands'],
      parkingSpaces: 'Chase Field Garage has ADA spaces'
    },
    transportation: {
      address: '401 E Jefferson Street, Phoenix, AZ 85004',
      publicTransit: {
        train: [
          { lines: ['Valley Metro Light Rail'], station: '3rd St/Jefferson', walkTime: '10 minutes' }
        ]
      },
      driving: {
        majorRoutes: ['Local roads'],
        typicalTraffic: 'Moderate on game days',
        bestApproach: 'Taxi stand on Jefferson Street'
      },
      rideShare: {
        pickupZone: 'Jefferson Street',
        dropoffZone: 'Jefferson Street',
        surgePricing: 'Common during games'
      },
    },
    gameDay: {
      typicalSchedule: {
        gatesOpen: '90 minutes before first pitch',
        firstPitch: '7:10 PM weekdays, various weekend times',
        rushHours: ['30 minutes before first pitch', 'End of game']
      },
      tips: [
        { title: 'Early Arrival', description: 'Gates open 90 minutes before first pitch', category: 'arrival' },
        { title: 'Sun Protection', description: 'Bring sunscreen for day games', category: 'shade' },
        { title: 'Local Food', description: 'Try the stadium signature items', category: 'food' },
        { title: 'Beat Traffic', description: 'Leave early or stay late to avoid congestion', category: 'departure' }
      ],
      security: {
        allowedBags: 'Soft-sided bags under 16"x16"x8"',
        prohibitedItems: ['Hard coolers', 'Glass bottles', 'Weapons', 'Drones'],
        metalDetectors: true,
        clearBagPolicy: false
      }
      },
    neighborhood: {
      name: 'Downtown Phoenix',
      description: 'Urban center with growing entertainment district',
      beforeGame: ['Majerle\'s Sports Grill', 'Alice Cooper\'stown', 'The Arrogant Butcher', 'Tilted Kilt'],
      afterGame: ['Downtown bars', 'Roosevelt Row', 'CityScape complex'],
      radius: '0.5 miles to entertainment'
    },
    proTips: {
      insiderTips: [
        'Pool must be reserved in advance',
        'Roof opens occasionally for perfect weather',
        'Sandlot great for kids',
        'Friday fireworks popular'
      ],
      bestValue: [
        'Upper level affordable',
        'All You Can Eat seats',
        'Student discounts with ID'
      ],
      hiddenGems: [
        'Gonzo Memorial', 
        'World Series trophy display',
        'Desert sunset from upper deck (roof open)'
      ],
      avoidThese: [
        'Parking without shade in summer',
        'Forgetting sweater (AC is cold)',
        'Missing pregame roof opening (when it happens)'
      ],
      photoSpots: [
        'Swimming pool',
        'Randy Johnson statue',
        'Rotunda entrance',
        'Desert landscape views'
      ]
    },
    history: {
      timeline: [
        { year: 1998, event: 'Bank One Ballpark opens' },
        { year: 1999, event: 'Hosts NLDS in second season' },
        { year: 2001, event: 'Win World Series' },
        { year: 2011, event: 'Hosts MLB All-Star Game' }
      ],
      traditions: [
        { name: 'D. Baxter the Bobcat', description: 'Team mascot' },
        { name: 'The D-backs Swing', description: 'Rally tradition' },
        { name: 'Pool celebration', description: 'Players jump in after clinching' }
      ],
      retired: [
        { number: '20', player: 'Luis Gonzalez', year: 2010 },
        { number: '42', player: 'Jackie Robinson', year: 1997 },
        { number: '51', player: 'Randy Johnson', year: 2015 }
      ]
    },
    fanExperience: {
      atmosphere: 'Electric atmosphere with passionate fans',
      bestExperiences: [
        'Pre-game festivities on the plaza',
        'Signature food and drink options',
        'Team traditions and chants'
      ],
      traditions: [
        'Seventh inning stretch',
        'Rally songs and chants',
        'Mascot interactions'
      ],
      music: 'Classic ballpark organ and modern hits',
      mascot: {
        name: 'Team Mascot',
        description: 'Beloved character entertaining fans'
      },
      fanGroups: [
        { name: 'Supporter Section', section: 'Bleachers', description: 'Dedicated fan section' }
      ]
    },
  }
};