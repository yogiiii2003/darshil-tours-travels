/** Nearby places beyond the town. Some are in the bigger packages (data/packages.ts); for custom plans they cost extra by distance. */
export type Extra = { slug: string; name: string; kind: string; line: string; image?: string };

export const extras: Extra[] = [
  { slug: "karla-caves", name: "Karla Caves", kind: "Heritage", line: "2,000-year-old rock-cut Buddhist caves with a grand chaitya hall.", image: "nearby/karla-caves" },
  { slug: "bhaja-caves", name: "Bhaja Caves", kind: "Heritage", line: "Ancient caves with carved stupas and monsoon waterfalls.", image: "nearby/bhaja-caves" },
  { slug: "lohagad-fort", name: "Lohagad Fort", kind: "Fort", line: "The 'Iron Fort' — massive gates and the famous Vinchu Kata ridge.", image: "nearby/lohagad-fort" },
  { slug: "pawna-lake", name: "Pawna Lake", kind: "Lake", line: "Lakeside camping, stargazing and sunsets over the water.", image: "nearby/pawna-lake" },
  { slug: "kune-falls", name: "Kune Falls", kind: "Waterfall", line: "One of India's tallest waterfalls, roaring in the monsoon." },
  { slug: "della-adventure", name: "Della Adventure", kind: "Adventure park", line: "Zip-lines, swings and adventure activities for thrill-seekers." },
  { slug: "imagicaa", name: "Imagicaa", kind: "Theme park", line: "Theme & water park day out for the whole family." },
];
