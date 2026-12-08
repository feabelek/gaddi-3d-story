export const IMAGES = {
  bharmour: '/data/states/himachal/images/Bharmour.png',
  dipping: '/data/states/himachal/images/Bharmour_goat_dipping.png',
  jalsu: '/data/states/himachal/images/jalsu_pass.png',
  temple: '/data/states/himachal/images/kartik_swami_temple.png',
  darcha: '/data/states/himachal/images/Darcha.jpg'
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
  'ambota-shiv-bari': {
    speaker: 'Mohanlal',
    role: 'On the final winter approach',
    quote: 'Ambota and Shiv Bari bring the flock closer to the winter destination.',
    conversation: [
      'Mohanlal: These two places belong to one stretch of the return journey.',
      'Mohanlal: By Shiv Bari, the animals know the long descent is almost complete.'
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
  }
};


export const STORY = [
  {
    id: 'himachal',
    eyebrow: 'Case Study 01 · Western Himalaya',
    title: 'A landscape shaped by movement',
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
    text: `Our journey follows Mohanlal, whose journey begins at his village, in Bharmour.
Bharmour represents both a pause and a flurry of activity before the long climb to the summer pastures. 
With Mohanlal focusing on the animals, his family tends to their small plots of wheat, barley, maize, and potatoes, which are carefully stored alongside fodder, fuel, and rations for the migrations and the upcoming winter. 
Before departing for the summer grounds, Mohanlal leads his sheep and goats to the village dipping site, where each animal is washed in a medicated solution. It is a routine that is never skipped, as disease could threaten the herd’s health during the months of migration.
Life in Bharmour is busy, yet it is also a time for gathering with the community, spending time with relatives, sharing news and gathering the energy needed for the climb ahead.
`,
    detail: ``,
    center: [76.547306, 32.440468],
    zoom: 13.5,
    pitch: 68,
    bearing: 128.7,
    routeProgress: 0.035,
    routeStop: [76.5326151804133, 32.4444683599394],
    image: IMAGES.bharmour,
    secondImage: IMAGES.dipping,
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

  text: `En route Darcha, Mohanlal stops along multiple halt locations, 
  Hadsar is one of them. Here the climb eases for a while. 
  The sheep are let loose to rest and graze, and Mohanlal catches a break before the flock sets off again. 
  These short pauses are part of the rhythm of the summer route, giving both herder and animals time to recover before the next stretch of the climb.`,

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
    text: `As Mohanlal and his flock move towards Kugti, they enter a landscape of forests, alpine meadows, and rugged mountain slopes.
This region is part of the Kugti Wildlife Sanctuary, a protected landscape that provides habitat for Himalayan wildlife alongside the seasonal grazing routes used by pastoral communities.
The mountains surrounding Kugti support a diversity of wildlife, including species such as Leopards, Himalayan black bears, wolves, martens, and weasels, well-adapted to the challenging conditions of the Western Himalaya.
Some of these animals pose no threat, but predators can attack the flock, especially in forest clearings or near water sources. In recent years, such incidents have become more common, not only in these forests but also in winter grazing grounds, as expanding towns and farmland push wildlife closer to pastoral routes.
`,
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
    image: IMAGES.jalsu,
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
    image: IMAGES.temple,
    secondImage: null,
    showLegend: true
  },


  // KUGTI-JOT
  {
  id: 'kugti-jot',

  eyebrow: 'High Altitude Crossing',

  title: 'The Other Side of the Mountain',

  location: 'KUGTI PASS',

  text: `Kugti Pass, rising over 5,000 meters, is one of the highest and most formidable pastoral passes in Himachal Pradesh. Linking the Chamba and Pangi valleys and shadowed by the sacred Manimahesh Kailash range, the pass is both a physical challenge and a spiritual threshold. 
For Mohanlal, it marks the final test before reaching the lush alpine grasslands. Every step is carefully timed to avoid snowmelt or storms, and the risks of glacier collapse and steep ridges make the crossing a true test of endurance for both him and his flock.
High above summer pastures, amidst tall mountains lie glaciers. Vast and slow-moving bodies of ice, they feed the main rivers and their streams, sustaining life as we know it. In places like Kugti Pass, shepherds come across these giants, which appear white under the blazing sun. For pastoralists, glaciers are important landmarks. They indicate the edge of the grazing land. 
The journey over Kugti is a challenging but important part of his seasonal migration, marking the transition to the high summer pastures.
`,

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

  image: null,

  secondImage: null,

  showLegend: true
},

// TANDI
  {
    id: 'tandi',
    eyebrow: 'The River Confluence',
    title: 'Where the Rivers Meet',
    location: 'TANDI',
    text: `As Mohanlal moves beyond the challenging mountain passes, the landscape rises into the higher elevations of Lahaul, ranging from 3,500 to 5,500 meters. This cold desert region is open and sparse, with grasses, herbs, stunted blue pines, and low shrubs scattered across the slopes. 
Tandi, at the confluence of the Chandra and Bhaga rivers forming the Chenab, has historically been an important tri-junction on the migration route connecting Leh, Killar, and Kaza. The gentle slopes here give Mohanlal and his flock a chance to rest and graze before the final journey into the higher summer pastures.
`,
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
    text: `And at last, Mohanlal reaches the wide valleys of the high-altitude summer pastures. These broad, flat basins allow the flock to spread out and graze freely, giving him moments to rest, repair equipment, and prepare for the weeks ahead. The expansive alpine meadows, blanketed in snow for half the year, transform into lush green grazing grounds as the snow melts in early summer, fed by streams flowing from surrounding peaks.
`,
    detail: `From June to September, Mohanlal’s flock grazes these meadows intensively. It is also lambing season, when the sheep and goats give birth to their young. Mohanlal carefully tends to the newborns, ensuring they are protected from predators and sudden changes in weather, while making the most of the rich pastures. 
`,
    center: [77.198028, 32.671213],
    zoom: 13.5,
    pitch: 52,
    bearing: -71.24,
    routeProgress: 1,
    routeStop: [77.19755939568283, 32.67493238488826],
    showKugtiContext: true,
    image: IMAGES.darcha,
    secondImage: null,
    showLegend: true
  },

  // SUMMER ROUTE OVERVIEW
  {
    id: 'summer-route-overview',
    season: 'summer',
    eyebrow: 'The Migration · Summer Route',
    title: 'Tracing the Ascent',
    location: 'From Bharmour to Darcha',
    text: `Before the journey turns back, we see where we started and where we reached. From Bharmour, Mohanlal and his flock have climbed towards the high pastures of Lahaul, following the snow as it retreats and the grass as it appears.
The route is not a straight line. It rises in stages, through valleys, forests and river crossings, with each stop timed to the season and the pasture ahead..
Seen together, the stops form a single ascent, one half of a yearly cycle that the herders have followed for generations. Now, with the summer route traced, we turn back and retrace our steps towards the winter grounds.
`,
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
    text: `As summer draws to a close, the shepherds begin
      their return from the high-altitude grazing grounds
      of Lahaul. The route is familiar, but the flock and
      the landscape are moving into a different season.`,
    detail: `From Hadsar onward, the story turns toward the
      winter migration and the lower valleys.`,
    center: [76.61323, 32.450849],
    zoom: 14.119,
    pitch: 54.5,
    bearing: -85.73,
    routeStop: [76.61125696114797, 32.4548878877319],
    showLegend: true
  },
  {
    id: 'gadderan-belt',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Gaddi Homelands',
    title: 'The Gadderan',
    location: 'Gadderan Belt · Bharmour · Holi · Deol',
    text: `The home villages of the Gaddi pastoralists lie in the mid-elevations, offering both shelter and strategic location along their migration routes. Settlements like Deol, Holi, Bharmour, and others are tucked into the valleys of the Ravi River and its tributaries in the eastern region of Chamba district, often known as the Gadderan. For generations, this has been the heartland of Gaddi life.
Here, families maintain houses built of wood and stone, surrounded by terraced fields and guarded by ancient temples. Narrow mountain paths connect one village to the next, weaving through pine forests and across the sound of rushing rivers. This belt is more than a resting point; it is a major pit stop before the herders move towards the high summer pastures or descend to the winter grazing lands. It is where animals are rested, supplies are restocked and gathered, and family ties renewed before the long seasonal journeys continue.
`,
    detail: ``,
    center: [76.50124, 32.398823],
    zoom: 11.823,
    pitch: 49,
    bearing: 105.61,
    routeStop: [76.5871364, 32.3045906],
    showLegend: true
  },
  {
    id: 'jalsu-pass',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Autumn Crossing',
    title: 'Jalsu Pass',
    location: 'JALSU PASS',
    text: `For Mohanlal, a pass is more than a point on a map, it is the true bridge between seasons. Mountain passes link entire valleys and grazing grounds. Known as the “Gateway to Chamba,” sitting at an altitude of over 3000 m, Jalsu Pass connects the Kangra and Chamba valleys. It marks the start of the Dhauladhar range. 
Crossing, however, is a race against the day. Mohanlal starts before sunrise, knowing the frozen snow at the top will begin to soften once the sun is up, making the path slippery and dangerous. There is no time to linger; man and flock must move quickly before melting snow, loose rock, or sudden weather closes the way. Only when he stands safely on the other side does he allow himself to breathe.
`,
    detail: ``,
    center: [76.682568, 32.204868],
    zoom: 13.105,
    pitch: 64.5,
    bearing: 154.76,
    routeStop: [76.68357, 32.184],
    showLegend: true
  },
  {
    id: 'sokhru-galua-tikkar',
    migrationPhase: 'autumn-return',
    eyebrow: 'Trade Markets',
    title: 'The Animals Change Hands',
    location: 'SOKHRU · GALUA TIKKAR',
    text: `Down the pass and onto the lower hills, Mohanlal stops along Sokhru and Galua Tikkar, markets where livestock have been bought and sold for centuries. 
    Pastoralists here often sell their fully grown male sheep and goats, while keeping more females in the flock to maintain reproduction for the coming seasons. 
    The income from these sales supports their households and helps sustain the seasonal migration.`,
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
    text: `On parts of his journey, Mohanlal halts only for a day or two before moving on. A padav, or a halt, is an essential part of the journey and never picked fresh. These shortstops depend on the availability of fodder and water and are often made to keep pace with the herding cycle. 
In recent years, land use changes have altered many of these traditional halt points. In the foothills, some of the former pasturelands have been replaced with plantations, leaving less space for animals to graze. At the same time, theft has become a growing concern, with reports of animals being taken in large numbers. These risks make herders wary, encouraging them to move through such areas quickly rather than stay.
With urban growth, expanding farmland, and restrictions on forest access, good pasture and water access is now harder to find, often forcing Mohanlal to cover more distance each day. 
`,
    detail: ``,
    center: [76.440984, 32.005587],
    zoom: 12.48,
    pitch: 22.48,
    bearing: -104.32,
    routeStop: [76.44270766632877, 31.94162869120387],
    showLegend: true
  },
  {
    id: 'kalapani',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Ban Lands',
    title: 'Into the Forest',
    location: 'KALAPANI',
    text: `From here, Mohanlal enters forest country, and winter grazing begins in earnest. On his way south and downhill, he passes through dense forests. The grazing areas here are called ban, the winter pastures, and no payments are made for grazing in them.
His route runs through the Kalatop Khajjiar Wildlife Sanctuary, where he can stay only a few nights in one place as wildlife is close, so the journey is mostly steady, with only short pauses.
Each camp is packed up almost as soon as it is set. The journey here is less a march than a steady rotation of grazing, resting and moving on again.
`,
    detail: ``,
    center: [76.278057, 31.939055],
    zoom: 14.999,
    pitch: 61,
    bearing: 78.34,
    routeStop: [76.28003, 31.93961],
    showLegend: true
  },
  {
    id: 'dehra-gopipur',
    migrationPhase: 'autumn-return',
    eyebrow: 'A Passage Across the River',
    title: 'Crossing the Water',
    location: 'DEHRA GOPIPUR',
    text: `For Mohanlal, rivers are a constant presence on the journey. From the green banks of the Beas in Kangra to the cold, rushing waters of the Chenab in Lahaul, they mark important stopping points, and many campsites are set up on riverbanks where the water is fresh and grazing is plentiful.
Crossings are where the river becomes a risk. In summer, rain and snowmelt make the current fast and strong, and a flock can be swept away. Mohanlal keeps alternate crossing points in mind, times his crossings for early morning or evening to avoid the midday swell, and prepares in advance for the worst.
At Dehra Gopipur, a large, modern metal bridge changes this. The sight is striking: hundreds of sheep and goats moving in a steady stream over steel, high above the water.
For herders, such bridges have changed the nature of the crossing. Where the flock once had to wait for the water to drop, or risk fording a swollen channel, a bridge offers safe passage in almost any season. Animals are less likely to be lost, and time once spent searching for a safe place can go into the journey itself. The old routes remain, but modern infrastructure now makes them easier to follow.
`,
    detail: ``,
    center: [76.218881, 31.879169],
    zoom: 14.698,
    pitch: 68,
    bearing: -8.03,
    routeStop: [76.21485615145284, 31.881720353402354],
    showLegend: true
  },
  {
    id: 'ambota-shiv-bari',
    migrationPhase: 'autumn-return',
    eyebrow: 'The Settled Landscape',
    title: 'Where the Country Fills In',
    location: 'AMBOTA · SHIV BARI',
    text: `As Mohanlal moves forward, the path begins to pass near towns and growing settlements. Roads bring both opportunity and risk. They make it easier to reach markets, veterinary care and supply points, but heavy traffic and tourist vehicles are a constant danger, and livestock losses in accidents are not uncommon.
Urban expansion and dense road networks, while beneficial for many, have become obstacles in the age-old rhythm of seasonal movement.  As towns and roads spread, open grazing land shrinks, pushing herders onto longer routes and leaving less fodder for the flock. Mohanlal moves through both Shivbari and Ambota quickly, with little reason to linger in the country that keeps filling in around him.
`,
    detail: ``,
    center: [76.071902, 31.655893],
    zoom: 13.9,
    pitch: 47.95,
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
    text: `After months on the move, Mohanlal reaches Ispur, the last destination of his journey. Here, in the foothills between 300 and 1,500 metres, he arrives in some of the most fertile and densely settled parts of the state. Heavy irrigation and river systems feed wide valleys rich in sediment, supporting both farming and varied vegetation.
Post-harvest fields once offered secure penning for months at a time, with warmth, protection and crop stubble for the flock. The manure enriched the farmers' soil, a reciprocal arrangement between cultivators and herders. Today such long-term agreements are rare. Grazing is thinner and mostly paid for, and herders graze opportunistically in open fields, fallow patches and forest edges, while wool earns less every year and the knowledge of old breeds and grazing systems grows harder to pass on.
Even so, the journey still pays, and the call of the mountains endures. It is how Mohanlal earns, but it is also a way of life. His route is one among many, from Kangra, Kullu and Kinnaur, some reaching Ladakh, Uttarakhand or Punjab. As the weather shifts and the mountains change, uncertainty remains the one constant, and the herders have always found their way through it.
`,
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
    text: `In the Himalayas, pastoralism is a way of life that has taken shape over centuries. By moving seasonally with their herds, pastoralists make use of different grazing areas, keep their animals healthy, and support their families through livestock, wool, milk, and trade. Their journeys are not only practical but also cultural, weaving together people, animals, and landscapes in a way that sustains both livelihoods and ecosystems. These seasonal movements help maintain a balance between humans and the fragile mountain environment, ensuring that resources are used without being exhausted.In the Himalayas, pastoralism is a way of life that has taken shape over centuries. By moving seasonally with their herds, pastoralists make use of different grazing areas, keep their animals healthy, and support their families through livestock, wool, milk, and trade. Their journeys are not only practical but also cultural, weaving together people, animals, and landscapes in a way that sustains both livelihoods and ecosystems. These seasonal movements help maintain a balance between humans and the fragile mountain environment, ensuring that resources are used without being exhausted.
Yet shrinking pastures, expanding towns and changing weather make this way of life harder to continue. Protecting migration routes, grazing lands and traditional practices is vital, not only for pastoral communities but for the resilience of the wider Himalayan environment.
From the high pastures of Darcha to the winter grounds of the foothills in Ispur, we have walked alongside Mohanlal through forests, rivers, roads and towns. Mohanlal's journey is one of many followed each year by the Gaddi pastoralists of Himachal Pradesh.
By making these migrations visible through maps and stories, we can ensure the value of pastoralism is recognised in conversations about sustainability, culture and the future of the Himalayas. The atlas that follows begins with that view.
`,
    detail: ``,
    center: [76.742734, 32.02601],
    zoom: 8.868,
    pitch: 24.01,
    bearing: 0,
    routeProgress: 1,
    showLegend: true
  },



];
