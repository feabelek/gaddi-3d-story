export const IMAGES = {
  hadsarShearing:
    '/data/states/himachal/images/Shearing_Hadsar_Adith_Gopala_Krishna.JPG',
  kugtiPassA:
    '/data/states/himachal/images/5A_Kugti_Pass_Atrijit_Das.jpg',
  kugtiPassB:
    '/data/states/himachal/images/5B_Kugti_Pass_Atrijit_Das.jpg',
  darchaA: '/data/states/himachal/images/7A_Darcha_Adith.JPG',
  darchaB:
    '/data/states/himachal/images/7B_Darcha_Adith_Gopala_Krishna.JPG',
  vidurDatt: '/data/states/himachal/images/10A_Vidur_Datt.jpg',
  jalsuPassA:
    '/data/states/himachal/images/11_Jalsu_Pass_Hashmat Singh.JPG',
  jalsuPassB:
    '/data/states/himachal/images/Jalsu_Pass_Hashmat Singh.JPG'
};


export const CASE_STUDIES = [
  {
    id: 'himachal',
    state: 'Himachal Pradesh',
    subtitle: 'Gaddis of Bharmour',
    center: [76.5326151804133, 32.4444683599394],
    active: true,
    storyId: 'himachal',
    labelOffset: [14, 30]
  },
  {
    id: 'ladakh',
    state: 'Ladakh',
    subtitle: 'Changpas of Korzok',
    center: [77.584, 34.1526],
    markerCenter: [77.6621398626827, 34.7165113373715],
    labelOffset: [15, -10],
    //Label offset determines the position of the label,
    // first value is X (adjusts left and right, increase moves it to the right, decrease moves it to the left)
    // second value is Y (adjusts top and down values, increasing it moves it upwards, decreasing it moves it down)
    active: false,
    overviewOnly: true,
    storyId: 'ladakh'
  },
  {
    id: 'arunachal',
    state: 'Arunachal Pradesh',
    subtitle: 'Brokpas of Nagazhur',
    center: [93.6053, 27.0844],
    markerCenter: [94.7, 28.6],
    labelOffset: [10, -30],
    active: false,
    overviewOnly: true,
    storyId: 'arunachal'
  }
];


export const CHAPTER_DIALOGUES = {
  himachal: {
    speaker: 'Mohanlal',
    role: 'Gaddi shepherd',
    quote: 'The route is not one road. It is the season changing under our feet.',
    conversation: [
      'Mohanlal: The route is not one road. It is the season changing under our feet.',
      'Interviewer: And the flock knows when it is time to move?',
      'Mohanlal: Before we do. They feel the grass, the cold, and the distance ahead.'
    ]
  },
  bharmour: {
    speaker: 'Mohanlal',
    role: 'Shepherd from Bharmour',
    quote: 'Before we climb, every animal has to be ready for the mountain.',
    conversation: [
      'Mohanlal: Before we climb, every animal has to be ready for the mountain.',
      'Mohanlal: We shear them, wash them, and check the flock one by one.'
    ]
  },
  kugti: {
    speaker: 'Mohanlal',
    role: 'On the route to the high pastures',
    quote: 'A familiar pass can still ask a new question every year.',
    conversation: [
      'Mohanlal: A familiar pass can still ask a new question every year.',
      'Mohanlal: The snow, the water, and the animals are never exactly the same.'
    ]
  },
  'kartik-swami-temple': {
    speaker: 'Mohanlal',
    role: 'At Kartik Swami Temple',
    quote: 'We pause here before the route opens toward the higher valleys.',
    conversation: [
      'Mohanlal: We pause here before the route opens toward the higher valleys.',
      'Mohanlal: A journey also needs prayer, not only provisions.'
    ]
  },
  tandi: {
    speaker: 'Mohanlal',
    role: 'At the valley crossing',
    quote: 'Here the flock can rest. The next climb will take everything from them again.',
    conversation: [
      'Mohanlal: Here the flock can rest. The next climb will take everything from them again.',
      'Interviewer: Is this where the landscape begins to feel different?',
      'Mohanlal: The land becomes wider, but the work becomes no lighter.'
    ]
  },
  darcha: {
    speaker: 'Mohanlal',
    role: 'In the summer pastures',
    quote: 'The flock spreads out here, but we still keep each other in sight.',
    conversation: [
      'Mohanlal: The flock spreads out here, but we still keep each other in sight.',
      'Mohanlal: These weeks are for grazing, lambing, and repairing what the journey has worn down.'
    ]
  },
  'summer-route-overview': {
    speaker: 'Mohanlal',
    role: 'Looking back on the annual cycle',
    quote: 'When we return, the path is changed by the time we have spent on it.',
    conversation: [
      'Mohanlal: When we return, the path is changed by the time we have spent on it.',
      'Mohanlal: We carry the mountain home with us, even when the flock comes down.'
    ]
  },
  'hadsar-autumn': {
    speaker: 'Mohanlal',
    role: 'On the autumn return',
    quote: 'The return follows the same mountains, but the flock is moving with the season now.',
    conversation: [
      'Mohanlal: The return follows the same mountains, but the flock is moving with the season now.',
      'Interviewer: Does the route feel different on the way down?',
      'Mohanlal: The valleys open differently when we are carrying summer back toward home.'
    ]
  },
  'gadderan-belt': {
    speaker: 'Mohanlal',
    role: 'At the Gadderan Belt',
    quote: 'Deol is a stopping point, but the whole belt is part of the passage home.',
    conversation: [
      'Mohanlal: From Bharmour through Holi and Deol, the route connects villages, markets, and pasture edges.',
      'Interviewer: So the marker is only one point in a wider landscape?',
      'Mohanlal: Exactly. The flock stops at Deol, but the journey belongs to the Gadderan Belt.'
    ]
  },
  'jalsu-pass': {
    speaker: 'Mohanlal',
    role: 'At Jalsu Pass',
    quote: 'Every pass is a negotiation between the flock, the weather, and the road ahead.',
    conversation: [
      'Mohanlal: Jalsu is a high crossing on the winter route.',
      'Mohanlal: We watch the animals closely here because the descent changes their pace.'
    ]
  },
  'sokhru-galua-tikkar': {
    speaker: 'Mohanlal',
    role: 'At the trade crossings',
    quote: 'The trade markets are part of the migration too; movement carries wool, animals, and news.',
    conversation: [
      'Mohanlal: Sokhru and Galua Tikkar are connected by the movement of people and goods.',
      'Interviewer: Is Galua Tikkar where the flock stops?',
      'Mohanlal: Yes, but the market story belongs to both places together.'
    ]
  },
  'sullah-dheeral-thural': {
    speaker: 'Mohanlal',
    role: 'On the lower transit route',
    quote: 'Some places are remembered as a short rest between longer days of walking.',
    conversation: [
      'Mohanlal: Sullah, Dheeral, and Thural are brief transit stops on the way down.',
      'Mohanlal: The flock settles at Thural before we continue toward the river crossing.'
    ]
  },
  'dehra-gopipur': {
    speaker: 'Mohanlal',
    role: 'At the river crossing',
    quote: 'At Dehra Gopipur, the river marks a change in the journey.',
    conversation: [
      'Mohanlal: We cross here together, keeping the flock close as the route changes direction.',
      'Mohanlal: Water is part of the journey even when the destination is still far away.'
    ]
  },
  ispur: {
    speaker: 'Mohanlal',
    role: 'At Ispur',
    quote: 'The winter destination is a place to rest, repair, and wait for the cycle to turn again.',
    conversation: [
      'Mohanlal: Ispur is where the flock settles after the long return from the high pastures.',
      'Interviewer: And when does the journey begin again?',
      'Mohanlal: When the next season calls us back toward the mountains.'
    ]
  },
  'full-route': {
    speaker: 'Mohanlal',
    role: 'Looking back across the annual cycle',
    quote: 'The full route is not a line between two places; it is a year lived across many landscapes.',
    conversation: [
      'Mohanlal: From Ispur to Darcha and back again, every stop is part of the same cycle.',
      'Mohanlal: The flock remembers the route through the seasons, and so do we.'
    ]
  },
  ambota: {
    speaker: 'Mohanlal',
    role: 'On the road through Ambota',
    quote: 'The roads bring opportunity, but they leave less room for the flock.',
    conversation: [
      'Mohanlal: We pass through Ambota quickly now.',
      'Mohanlal: There is less open ground for the animals to rest and graze.'
    ]
  },
  'shiv-bari': {
    speaker: 'Mohanlal',
    role: 'At the winter grazing grounds',
    quote: 'The bans give the flock room to graze as winter begins.',
    conversation: [
      'Mohanlal: Shiv Bari is our first winter halt.',
      'Mohanlal: We stay for a few weeks before moving on.'
    ]
  }
};


export const STORY = [
  {
    id: 'himachal',
    eyebrow: 'Case Study 01 · Western Himalaya',
    title: 'A Landscape Shaped by Movement',
    location: 'Himachal Pradesh',
    text: `Himachal Pradesh is a mountainous state in the western Himalaya. 
    Extreme cold at higher elevations and steep slopes across the state have combined to make much of the landscape suboptimal from an agricultural standpoint. 
    This is broadly true of most mountain regions in India and elsewhere. 
    In response, rural communities in mountainous regions have tended to develop mobile animal husbandry that aims to take advantage of seasonal availability of forage. 
    They will move to high elevation in summer and the monsoon to take advantage of a seasonal flush of highly nutritious forage.
     They will escape the harsh winters of the high Himalaya, by spending the winter months grazing forests and village commons in the lower lying Himalayan foothills. 
     It is a remarkable journey that historically involves the traversing of valleys and mountain ranges, across a 250 km migratory route. `,
    center: [77.655845, 31.90132],
    zoom: 7.26,
    pitch: 1,
    bearing: 0,
    routeProgress: 0,
    image: null,
    showLegend: false
  },
  {
    id: 'bharmour',
    eyebrow: 'Home Village',
    title: 'Where the Year Turns',
    location: 'BHARMOUR',
    text: `Our journey begins with Mohanlal in his village of Bharmour, where the days before migration are filled with activity. While he tends to the animals, his family harvests and stores wheat, barley, maize and potatoes, along with fodder and winter rations.
Before setting off, Mohanlal takes the herd to the village dipping site, where each animal is washed in a medicated solution to ward off disease along the way.
Between preparations, there is time to meet relatives, catch up with neighbours and gather strength for the long climb to the summer pastures.`,
    detail: ``,
    center: [76.547306, 32.440468],
    zoom: 13.5,
    pitch: 68,
    bearing: 128.7,
    routeProgress: 0.035,
    routeStop: [76.5326151804133, 32.4444683599394],
    image: null,
    secondImage: null,
    showLegend: true
  },
  // ----------------------------------------------------------
// 2 — HADSAR
// ----------------------------------------------------------

{
  id: 'hadsar',

  eyebrow: 'A Pause in The Ascent',

  title: 'En Route Summer Pastures',

  location: 'HADSAR',

  text: `On the way, Mohanlal stops along multiple halt locations, Hadsar is one of them. Here the climb eases for a while. The sheep are let loose to rest and graze, and Mohanlal catches a break before the flock sets off again. These short pauses are part of the rhythm of the summer route, giving both herder and animals time to recover before the next stretch of the climb.`,

  detail: ``,

  center: [
  76.618179,
  32.447575
],

zoom: 14.136,

pitch: 63,

bearing: 161.45,

  routeStop: [
    76.61126,
    32.45489
  ],

  routeProgressMin: 0,

  image: null,

  secondImage: null,

  showLegend: true
},



//KUGTI
  {
    id: 'kugti',
    eyebrow: 'The Forest Passage',
    title: 'Through the Sanctuary',
    location: 'KUGTI',
    text: `As Mohanlal and his flock approach Kugti, they enter a landscape of dense forests, alpine meadows and rugged mountain slopes, within the Kugti Wildlife Sanctuary.

These mountains shelter wildlife such as leopards, Himalayan black bears, wolves and martens. While many species pose little threat, predators can attack grazing flocks, particularly near forest clearings and water sources. Such encounters are becoming more frequent as expanding settlements and farmland bring wildlife closer to pastoral routes.`,
    detail: ``,
    center: [
  76.696903,
  32.470653
],

zoom: 14.01,

pitch: 53,

bearing: -59.46,
    routeProgress: 0.30,
    routeStop: [76.70291390105247, 32.46933363515453],
    showKugtiContext: true,
    image: null,
    secondImage: null,
    showLegend: true
  },

  //KARTIK SWAMI TEMPLE
  {
    id: 'kartik-swami-temple',
    eyebrow: 'Ritual and Belief',
    title: 'A Sheep for the Mountain',
    location: 'KARTIK SWAMI TEMPLE',
    text: `En route, we stop at Kartik Swami Temple, which serves as a cultural center and a spiritual anchor for the Gaddis. Here, animal sacrifices, prayers and seasonal festivals mark an important moment in the pastoralists’ migration journey. 
As part of his devotion, Mohanlal offers a sheep to the deity, a gesture of Bhakti passed down through generations. These rituals reaffirm community bonds, seek protection for the journey ahead, and honor the land and spirits that shepherds depend upon.
`,
    detail: '',
    center: [76.733215, 32.478799],
    zoom: 15.156,
    pitch: 50,
    bearing: 7.99,
    routeProgress: 0.34,
    routeStop: [76.73502, 32.47985],
    showKugtiContext: true,
    image: null,
    secondImage: null,
    showLegend: true
  },


  // KUGTI-JOT
  {
  id: 'kugti-jot',

  eyebrow: 'High Altitude Crossing',

  title: 'The Other Side of the Mountain',

  location: 'KUGTI PASS',

    text: `Rising above 5,000 metres, Kugti Pass is one of Himachal Pradesh’s highest and most formidable pastoral crossings. Linking the Chamba and Pangi valleys, it is both a physical challenge and a spiritual threshold beneath the sacred Manimahesh Kailash range.
For Mohanlal, this is the final test before reaching the summer pastures. Navigating steep ridges, unstable glaciers and unpredictable weather, he must carefully time the crossing to bring his flock safely across.`,

  detail: ``,

  center: [
  76.831513,
  32.532916
],

zoom: 13.613,

pitch: 68,

bearing: -101.59,

  routeStop: [
    76.83334,
    32.52980
  ],

  showKugtiContext: true,

  image: IMAGES.kugtiPassA,

  secondImage: IMAGES.kugtiPassB,

  showLegend: true
},

// TANDI
  {
    id: 'tandi',
    eyebrow: 'The River Confluence',
    title: 'Where Rivers Meet the Route',
    location: 'TANDI',
    text: `Beyond the mountain passes, Mohanlal enters the high-altitude cold desert of Lahaul, where sparse grasses, herbs and low shrubs dot the rugged slopes.
At Tandi, where the Chandra and Bhaga rivers meet to form the Chenab, he reaches an important junction linking the migration routes to Leh, Killar and Kaza. Its gentler slopes offer Mohanlal and his flock a welcome pause to rest and graze before the final ascent to the summer pastures.`,
    detail: `
    `,
    center: [76.983644, 32.557597],
    zoom: 13.2,
    pitch: 50,
    bearing: 74.76,
    routeProgress: 0.72,
    routeStop: [76.98164016179844, 32.55070214186458],
    showKugtiContext: true,
    image: null,
    secondImage: null,
    showLegend: true
  },

  //DARCHA
  {
    id: 'darcha',
    eyebrow: 'Alpine Summer Pastures',
    title: 'What the Climb Was For',
    location: 'DARCHA',
    text: `At last, Mohanlal reaches the alpine meadows of the summer pastures. As the snow melts, the valleys turn lush and green, offering abundant grazing for his flock and space for him to rest and tend to his equipment.
From June to September, the flock grazes here, while lambing season brings new life to the herd. Mohanlal watches over the newborns, protecting them from predators and harsh weather.
After months on the move, the summer pastures give Mohanlal and his flock a few months of grazing and respite before the journey home begins.`,
    detail: ``,
    center: [77.198028, 32.671213],
    zoom: 13.5,
    pitch: 52,
    bearing: -71.24,
    routeProgress: 1,
    routeStop: [77.19755939568283, 32.67493238488826],
    showKugtiContext: true,
    image: IMAGES.darchaA,
    secondImage: null,
    gallery: [
      IMAGES.darchaA,
      IMAGES.darchaB
    ],
    showLegend: true
  },

  // SUMMER ROUTE OVERVIEW
  {
    id: 'summer-route-overview',
    season: 'summer',
    eyebrow: 'The Migration · Summer Route',
    title: 'Tracing the Ascent',
    location: 'From Bharmour to Darcha',
    text: `Before turning back, we pause to look at how far Mohanlal and his flock have travelled. From Bharmour, they have climbed towards the high pastures of Lahaul, following the retreating snow and the emergence of fresh grass.
The route unfolds in stages, through valleys, forests and river crossings, each stop shaped by the seasons and the pastures ahead. Together, these stops trace one half of an annual cycle followed by herders for generations. With the summer journey complete, it is time to retrace their steps towards the winter grounds.`,
    detail: ``,
    center: [76.923171, 32.542367],
    zoom: 10.042,
    pitch: 30.5,
    bearing: -68.06,
    routeProgress: 1,
    showKugtiContext: true,
    showLegend: true
  },

  // WINTER RETURN
  {
    id: 'hadsar-autumn',
    migrationPhase: 'autumn-return',
    eyebrow: 'Shearing and Rest',
    title: 'As the Season Turns',
    location: 'HADSAR',
    text: `As summer draws to a close, Mohanlal and his flock begin their descent from the high pastures of Darcha, retracing their route towards Bharmour. The return journey also marks a shift in the pastoral calendar. At Hadsar, the flock pauses for wool shearing, an important seasonal activity that takes place as the sheep make their way back to the winter grounds. With the shearing complete, Mohanlal continues the journey home.`,
    detail: ``,
    center: [76.61323, 32.450849],
    zoom: 14.119,
    pitch: 54.5,
    bearing: -85.73,
    routeStop: [76.61125696114797, 32.4548878877319],
    image: IMAGES.hadsarShearing,
    showLegend: true
  },
  {
    id: 'gadderan-belt',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Gaddi Homelands',
    title: 'The Gadderan',
    location: 'Gadderan Belt · Bharmour · Holi · Deol',
    text: `Nestled in the mid-elevation valleys of the Ravi and its tributaries, villages like Deol, Holi and Bharmour form the heartland of Gaddi pastoral life, a region known as the Gadderan. For generations, these settlements have been home to Gaddi families, with wood-and-stone houses, terraced fields and ancient temples dotting the landscape.
Connected by winding mountain paths, these villages are more than home. They are vital stopping points along the migration route, where herders rest their animals, replenish supplies and reconnect with family before setting out towards the summer pastures or winter grazing grounds.`,
    detail: ``,
    center: [76.50124, 32.398823],
    zoom: 11.823,
    pitch: 49,
    bearing: 105.61,
    routeStop: [76.5871364, 32.3045906],
    image: IMAGES.vidurDatt,
    showLegend: true
  },
  {
    id: 'jalsu-pass',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Autumn Crossing',
    title: 'Jalsu Pass',
    location: 'JALSU PASS',
    text: `For Mohanlal, a mountain pass is more than a point on a map; it is a bridge between seasons and grazing grounds. Jalsu Pass, known as the “Gateway to Chamba”, sits above 3,000 metres and connects the Kangra and Chamba valleys across the Dhauladhar range.
The crossing is a race against the sun. Mohanlal sets out before sunrise, while the snow is still frozen and firm. As temperatures rise, the path grows slippery and dangerous. He must keep his flock moving, navigating loose rocks and unpredictable weather before the mountain becomes impassable.`,
    detail: ``,
    center: [76.682568, 32.204868],
    zoom: 13.105,
    pitch: 64.5,
    bearing: 154.76,
    routeStop: [76.68357, 32.184],
    image: IMAGES.jalsuPassA,
    secondImage: IMAGES.jalsuPassB,
    showLegend: true
  },
  {
    id: 'sokhru-galua-tikkar',
    migrationPhase: 'autumn-return',
    eyebrow: 'Trade Markets',
    title: 'The Animals Change Hands',
    location: 'SOKHRU · GALUA TIKKAR',
    text: `Down the pass and onto the lower hills, Mohanlal stops along Sokhru and Galua Tikkar, markets where livestock have been bought and sold for centuries. Pastoralists here often sell their fully grown male sheep and goats, while keeping more females in the flock to maintain reproduction for the coming seasons. The income from these sales supports their households and helps sustain the seasonal migration.`,
    detail: ``,
    center: [76.626734, 32.10866],
    zoom: 13.595,
    pitch: 68,
    bearing: 66.56,
    routeStop: [76.61249719132908, 32.10622440376333],
    showLegend: true
  },
  {
    id: 'sullah-dheeral-thural',
    migrationPhase: 'autumn-return',
    eyebrow: 'Winter Migration · Transit Stops',
    title: 'A Night, Maybe Two',
    location: 'SULLAH · DHEERAL · THURAL',
    text: `Along the route, Mohanlal sometimes stops for just a day or two at a padav, or traditional halt point. These stops are chosen based on the availability of fodder and water, and the needs of the herding cycle.
But these familiar resting places are changing. In the foothills, plantations have replaced former grazing grounds, while concerns over livestock theft make herders reluctant to linger. Urban expansion, growing farmland and restrictions on forest access have further reduced access to pasture and water.
With fewer safe and suitable places to stop, Mohanlal is often left covering longer distances each day, moving his flock through areas where his community once found room to rest.`,
    detail: ``,
    center: [76.440984, 32.005587],
    zoom: 11.963,
    pitch: 22.48,
    bearing: -104.32,
    routeStop: [76.44270766632877, 31.94162869120387],
    showLegend: true
  },
  {
    id: 'dehra-gopipur',
    migrationPhase: 'autumn-return',
    eyebrow: 'A Passage Across the River',
    title: 'Crossing the Water',
    location: 'DEHRA GOPIPUR',
    text: `Rivers are constant companions on Mohanlal’s journey, offering fresh water, grazing and places to camp. But crossing them can be dangerous, especially when monsoon rains and melting snow swell the currents. Mohanlal must carefully time each crossing to keep his flock safe.
At Dehra Gopipur, a modern metal bridge offers a safer passage. Hundreds of sheep and goats cross above the rushing water, turning a once-risky crossing into a smoother part of the journey.`,
    detail: ``,
    center: [76.218881, 31.879169],
    zoom: 14.698,
    pitch: 68,
    bearing: -8.03,
    routeStop: [76.21485615145284, 31.881720353402354],
    showLegend: true
  },
  {
    id: 'ambota',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Settled Landscape',
    title: 'Where the Country Stops Feeling Ours',
    location: 'AMBOTA',
    text: `As Mohanlal passes through Ambota, the familiar landscape gives way to widening roads, tourist traffic and expanding settlements. While roads offer access to markets, veterinary care and supplies, they also bring the risk of accidents and leave less room for the flock to graze. With fewer open spaces and little reason to linger, Mohanlal moves through Ambota quickly, continuing along the route ahead.`,
    detail: ``,
    center: [76.049487, 31.671965],
    zoom: 14.5,
    pitch: 35,
    bearing: 0,
    routeStop: [76.049487, 31.671965],
    showLegend: true
  },
  {
    id: 'shiv-bari',
    migrationPhase: 'autumn-return',
    eyebrow: 'Winter Grazing Grounds',
    title: 'Grazing the Bans',
    location: 'SHIV BARI',
    text: `As Mohanlal moves south and downhill, winter grazing begins in earnest. He enters the bans, the winter grazing areas where his flock feeds without grazing fees. With forage scattered across different locations, the journey unfolds through a series of shorter stays, each lasting a few weeks.
The first of these winter halts is Shiv Bari. Here, Mohanlal settles with his flock for the next two to three weeks, allowing the animals to graze and rest before the journey continues.`,
    detail: ``,
    center: [76.083915, 31.637629],
    zoom: 14.5,
    pitch: 35,
    bearing: 0,
    routeStop: [76.08379387974247, 31.639537307180802],
    showLegend: true
  },
  {
    id: 'ispur',
    migrationPhase: 'autumn-return',
    eyebrow: 'Winter Grazing Grounds',
    title: 'Where the Journey Comes to Rest',
    location: 'ISPUR',
    text: `After months on the move, Mohanlal reaches Ispur, the final destination of his journey. Set in the fertile foothills, its river-fed valleys support extensive farming and grazing, offering a contrast to the high-altitude pastures he has left behind.
In the past, post-harvest fields allowed herders to pen their flocks for months, while manure enriched the farmers' soil. Today, such arrangements are increasingly rare. Grazing is harder to access and often comes at a cost, while wool prices continue to decline.
For now, the flock has reached its winter grounds. With the animals settled and the season's journey complete, Mohanlal begins preparing for the next cycle of migration.`,
    detail: ``,
    center: [76.189298, 31.503704],
    zoom: 15.994,
    pitch: 68,
    bearing: 141,
    routeStop: [76.18753, 31.5061],
    showLegend: true
  },
  {
    id: 'full-route',
    eyebrow: 'A Landscape of Many Journeys',
    title: 'One Route Among Many',
    location: '',
    text: `For centuries, pastoralism has shaped life in the Himalayas. Through seasonal migration, pastoralists move their herds between grazing grounds, sustaining their livelihoods through livestock, wool, milk and trade. These journeys connect people, animals and landscapes, making use of the varied resources of the mountains.
Yet shrinking pastures, expanding settlements and changing weather are making these journeys increasingly difficult. Protecting migration routes, grazing lands and traditional practices is essential to the future of pastoral communities and the Himalayan environment.
From the summer pastures of Darcha to the winter grounds of Ispur, we have followed Mohanlal through forests, rivers, mountain passes and growing towns. His journey is one of many undertaken each year by Gaddi pastoralists, whose seasonal movements continue to shape the landscapes and communities of Himachal Pradesh.`,
    detail: ``,
    center: [76.742734, 32.02601],
    zoom: 8.868,
    pitch: 24.01,
    bearing: 0,
    routeProgress: 1,
    showLegend: true
  },



];
