/** Places beyond the classic 9 — available on request at an extra charge (depends on distance). */
export type Extra = { slug: string; name: string; kind: string; line: string; image?: string };

export const extras: Extra[] = [
  { slug: "karla-caves", name: "Karla Caves", kind: "Heritage", line: "2,000-year-old rock-cut Buddhist caves with a grand chaitya hall.", image: "nearby/karla-caves" },
  { slug: "bhaja-caves", name: "Bhaja Caves", kind: "Heritage", line: "Ancient caves with carved stupas and monsoon waterfalls.", image: "nearby/bhaja-caves" },
  { slug: "lohagad-fort", name: "Lohagad Fort", kind: "Fort", line: "The 'Iron Fort' — massive gates and the famous Vinchu Kata ridge.", image: "nearby/lohagad-fort" },
  { slug: "pawna-lake", name: "Pawna Lake", kind: "Lake", line: "Lakeside camping, stargazing and sunsets over the water.", image: "nearby/pawna-lake" },
  { slug: "lions-point", name: "Lion's Point", kind: "Viewpoint", line: "A wide valley viewpoint famous for monsoon clouds.", image: "nearby/lions-point" },
  { slug: "kune-falls", name: "Kune Falls", kind: "Waterfall", line: "One of India's tallest waterfalls, roaring in the monsoon." },
  { slug: "della-adventure", name: "Della Adventure", kind: "Adventure park", line: "Zip-lines, swings and adventure activities for thrill-seekers." },
  { slug: "imagicaa", name: "Imagicaa", kind: "Theme park", line: "Theme & water park day out for the whole family." },
];
