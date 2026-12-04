/**
 * The sightseeing places that have their own page (/places/<slug>/).
 * `order` = stop number on the usual route; `map` = position on the illustrated route map (not to scale).
 * Places outside the town loop (e.g. Dinosaur Park) have no `map`; they set `area` instead and stay off the route map.
 * Photo = assets/photos/places/<slug>.jpg  (run `npm run images` after replacing).
 */

export type Place = {
  slug: string;
  name: string;
  order: number;
  kind: string;
  tagline: string;
  short: string;
  about: string[];
  highlights: string[];
  bestTime: string;
  timeToSpend: string;
  idealFor: string;
  tip: string;
  image: string;
  map?: { x: number; y: number };
  /** For places off the town loop, shown instead of "Stop N", e.g. "Near Pawna Lake" */
  area?: string;
};

export const places: Place[] = [
  {
    slug: "narayani-dham",
    name: "Narayani Dham",
    order: 1,
    kind: "Temple",
    tagline: "White marble, calm courtyards",
    short: "A serene marble temple complex with landscaped gardens — the peaceful start to your day.",
    about: [
      "Narayani Dham is one of Lonavala's most visited temples — a gleaming white-marble shrine dedicated to Narayani Mata, set inside neat gardens and wide courtyards.",
      "Mornings here are quiet and cool, which makes it a lovely first stop before the viewpoints get busy. Families love the open spaces; photographers love the carved marble in soft light.",
    ],
    highlights: ["Carved white-marble architecture", "Landscaped gardens & fountains", "Peaceful morning darshan", "Easy walk for elders & kids"],
    bestTime: "Morning or evening aarti",
    timeToSpend: "20–30 min",
    idealFor: "Families, elders, peaceful start",
    tip: "Dress modestly and keep footwear in the car — your driver will park close by.",
    image: "places/narayani-dham",
    map: { x: 455, y: 262 },
  },
  {
    slug: "wax-museum",
    name: "Wax Museum",
    order: 2,
    kind: "Museum",
    tagline: "Selfies with the stars",
    short: "Sunil's Celebrity Wax Museum — life-size figures of film stars, leaders and legends.",
    about: [
      "Sunil's Celebrity Wax Museum brings together life-size wax figures of Bollywood icons, national leaders, sports stars and historical personalities — all under one roof on the old highway.",
      "It's an instant favourite with kids and a fun break from the outdoors on a rainy monsoon afternoon. Bring your phone fully charged — the photo ops are endless.",
    ],
    highlights: ["Life-size celebrity figures", "Great for kids & groups", "Indoor — perfect on rainy days", "Fun photo spots"],
    bestTime: "Any time — ideal on rainy afternoons",
    timeToSpend: "30–45 min",
    idealFor: "Kids, families, groups",
    tip: "Entry tickets are paid at the museum counter.",
    image: "places/wax-museum",
    map: { x: 520, y: 205 },
  },
  {
    slug: "mapro-garden",
    name: "Mapro Garden",
    order: 3,
    kind: "Food & Garden",
    tagline: "Strawberry everything",
    short: "Strawberry cream, fresh shakes, chocolates and a garden café on the Old Mumbai–Pune Highway.",
    about: [
      "Mapro Garden is the sweetest stop of the day — a leafy garden café known for strawberry-and-cream, thick shakes, fruit crushes, chocolates and Lonavala treats to carry home.",
      "Grab a table under the trees, recharge, and pick up gifts for family. It sits right on the Old Mumbai–Pune Highway, so it slips neatly into the route.",
    ],
    highlights: ["Famous strawberry & cream", "Shakes, crushes & chocolates", "Shady garden seating", "Take-home gift shop"],
    bestTime: "Late morning or snack time",
    timeToSpend: "30–40 min",
    idealFor: "Foodies, kids, gift shopping",
    tip: "Try the strawberry-with-cream in season (winter) — it sells out fast on weekends.",
    image: "places/mapro-garden",
    map: { x: 470, y: 140 },
  },
  {
    slug: "khandala-lake",
    name: "Khandala Lake Boating",
    order: 4,
    kind: "Lake & Boating",
    tagline: "Paddle across still water",
    short: "Calm water, mirror reflections and paddle boating near the old highway at Khandala.",
    about: [
      "Khandala Lake is a calm stretch of water near the Old Mumbai–Pune Highway where you can hop into a paddle boat and drift across mirror-still reflections of the hills.",
      "It's a relaxed, easy stop that kids and couples both love — especially in the early part of the day when the water is calm and the crowds haven't arrived.",
    ],
    highlights: ["Paddle boating", "Mirror reflections of the hills", "Relaxed lakeside walk", "Great for couples & kids"],
    bestTime: "Morning, when the water is calmest",
    timeToSpend: "30–45 min",
    idealFor: "Couples, kids, slow travellers",
    tip: "Boating charges are paid at the lake. Boating may pause in heavy rain.",
    image: "places/khandala-lake",
    map: { x: 190, y: 250 },
  },
  {
    slug: "rajmachi-point",
    name: "Rajmachi Point",
    order: 5,
    kind: "Viewpoint",
    tagline: "Forts, valleys & the expressway below",
    short: "A sweeping Khandala viewpoint facing Rajmachi Fort and the deep Sahyadri valleys.",
    about: [
      "From Rajmachi Point in Khandala you look straight across the valley to the historic twin-fort of Rajmachi, with layers of Sahyadri hills fading into the distance.",
      "Below, the Mumbai–Pune Expressway and the old ghat railway snake through tunnels and cliffs — a view that turns electric green in the monsoon and golden in winter.",
    ],
    highlights: ["View of Rajmachi Fort", "Deep Sahyadri valleys", "Expressway & railway tunnels below", "Monsoon waterfalls nearby"],
    bestTime: "Monsoon & winter, clear mornings",
    timeToSpend: "20–30 min",
    idealFor: "Photographers, nature lovers",
    tip: "Hold on to snacks and sunglasses — the local monkeys are quick!",
    image: "places/rajmachi-point",
    map: { x: 110, y: 160 },
  },
  {
    slug: "lonavala-lake",
    name: "Lonavala Lake",
    order: 6,
    kind: "Lake",
    tagline: "Mist on the water",
    short: "A wide monsoon-fed lake framed by hills — dreamy in the rains, peaceful in winter.",
    about: [
      "Lonavala Lake fills up with the first monsoon showers and turns into a wide, silvery sheet of water ringed by green hills and drifting clouds.",
      "It's a calm place to stretch your legs, breathe in the cool air and watch the mist roll over the hills — a favourite quiet stop between the busier viewpoints.",
    ],
    highlights: ["Wide lake views", "Clouds rolling over the hills", "Calm, open walking space", "Beautiful in the monsoon"],
    bestTime: "June to February",
    timeToSpend: "15–25 min",
    idealFor: "Everyone — easy, relaxed stop",
    tip: "In peak summer the water level drops — the monsoon is when it's at its best.",
    image: "places/lonavala-lake",
    map: { x: 320, y: 420 },
  },
  {
    slug: "bhushi-dam",
    name: "Bhushi Dam",
    order: 7,
    kind: "Dam & Waterfall steps",
    tagline: "Sit in the waterfall",
    short: "Lonavala's monsoon icon — water cascades over stone steps where everyone sits and splashes.",
    about: [
      "Bhushi Dam is the heart of the Lonavala monsoon. When the reservoir overflows, water rushes down a wide flight of stone steps — and everyone wades in to sit right in the flow.",
      "Add hot bhutta (roasted corn), cutting chai and clouds drifting through the hills and you have the most loved monsoon memory in Maharashtra.",
    ],
    highlights: ["Water flowing over the steps", "Hot bhutta & chai stalls", "Green hills & mist", "The classic monsoon experience"],
    bestTime: "July to September",
    timeToSpend: "30–45 min",
    idealFor: "Friends, families, monsoon lovers",
    tip: "Carry a spare set of clothes and slippers. Stay on the steps and follow local safety signs.",
    image: "places/bhushi-dam",
    map: { x: 395, y: 505 },
  },
  {
    slug: "tiger-point",
    name: "Tiger Point",
    order: 8,
    kind: "Cliff viewpoint",
    tagline: "Stand on the edge of the clouds",
    short: "Tiger's Leap — a dramatic cliff-top with a deep valley below and clouds at your feet.",
    about: [
      "Tiger Point (Tiger's Leap) is one of the highest viewpoints around Lonavala — a sheer cliff where the valley drops away dramatically and, in the monsoon, clouds sweep right past you.",
      "A seasonal waterfall tumbles nearby in the rains, and the stalls serve hot corn, vada pav and chai — the perfect view-with-a-snack moment.",
    ],
    highlights: ["Sheer cliff & deep valley", "Clouds at eye level in monsoon", "Seasonal waterfall", "Snack stalls with a view"],
    bestTime: "Monsoon & winter mornings",
    timeToSpend: "30–40 min",
    idealFor: "Couples, photographers, everyone",
    tip: "It gets windy and slippery in the rains — keep to the railings.",
    image: "places/tiger-point",
    map: { x: 290, y: 590 },
  },
  {
    slug: "lions-point",
    name: "Lions Point",
    order: 9,
    kind: "Valley viewpoint",
    tagline: "Waterfalls across the valley",
    short: "A wide valley viewpoint on the Aamby Valley road, famous for monsoon clouds and waterfalls on the cliffs opposite.",
    about: [
      "Lions Point sits on the road to Aamby Valley, about 12 km from Lonavala, past Bhushi Dam. From the edge, the valley opens wide, with green ridges rolling away to the horizon.",
      "In the monsoon, clouds drift through the valley and small waterfalls stream down the cliffs opposite. On clear evenings it's a lovely sunset spot, and the roadside stalls serve hot corn and chai.",
    ],
    highlights: ["Wide valley & ridge views", "Monsoon waterfalls on the cliffs", "Clouds drifting below you", "Roadside corn & chai stalls"],
    bestTime: "June to September, or clear winter evenings",
    timeToSpend: "30–45 min",
    idealFor: "Couples, families, photographers",
    tip: "In the rains, mist can hide the view for a few minutes, so wait it out. Steps get slippery, and keep snacks away from the monkeys.",
    image: "places/lions-point",
    map: { x: 180, y: 655 },
  },
  {
    slug: "sunset-point",
    name: "Sunset Point",
    order: 10,
    kind: "Viewpoint",
    tagline: "End the day in gold",
    short: "Watch the sun sink behind layered Sahyadri ridges — the golden finale of your tour.",
    about: [
      "Every great day needs a finale. At Sunset Point the sky turns orange, pink and gold as the sun drops behind ridge after ridge of the Sahyadris.",
      "Your driver times the route so you arrive for golden hour — then it's an easy, relaxed drive back to your hotel or villa.",
    ],
    highlights: ["Golden-hour views", "Layered Sahyadri ridges", "Perfect photo finale", "Relaxed end to the day"],
    bestTime: "30 minutes before sunset",
    timeToSpend: "30–45 min",
    idealFor: "Couples, families, photographers",
    tip: "October to February gives the clearest, most colourful sunsets.",
    image: "places/sunset-point",
    map: { x: 85, y: 565 },
  },
  {
    slug: "dinosaur-park",
    name: "Dinosaur Park",
    order: 11,
    area: "Near Pawna Lake",
    kind: "Theme park",
    tagline: "Walk among giants",
    short: "Life-size dinosaurs that move and roar, spread across a big park near Pawna Lake. A huge hit with kids.",
    about: [
      "Dinosaur Park, at Rainbow Land near Aundholi, is about 10 km from Lonavala on the way to Pawna Lake. More than 30 life-size dinosaur models stand across the grounds, and many of them move and roar as you walk past.",
      "Kids love it, and grown-ups enjoy the photo spots too. Some tickets also include small extra attractions like a mirror maze. It pairs well with Lohagad Fort, Bhaja Caves and Pawna Lake, which is why it's part of our Super Deluxe and Premium Deluxe packages.",
    ],
    highlights: ["30+ life-size dinosaurs", "Models that move & roar", "Great for kids & families", "Easy add-on to Pawna & Lohagad"],
    bestTime: "Morning or late afternoon",
    timeToSpend: "60–90 min",
    idealFor: "Kids, families, groups",
    tip: "Entry tickets are paid at the park, and there's a fair bit of walking, so wear comfortable shoes.",
    image: "places/dinosaur-park",
  },
];

/** Places on the town loop, drawn on the illustrated route map */
export const routePlaces = places.filter((p): p is Place & { map: { x: number; y: number } } => !!p.map);

export const getPlace = (slug: string) => places.find((p) => p.slug === slug);

/** Lonavala town position on the route map (start / end of the loop) */
export const mapStart = { x: 330, y: 310, label: "Lonavala" };
