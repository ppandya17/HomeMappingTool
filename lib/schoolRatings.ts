// /lib/schoolRatings.ts
// Hardcoded school district ratings for northern NJ districts (1-10 scale)

export const districtRatings: Record<string, number> = {
  "South Orange-Maplewood": 9,
  "Montclair": 8,
  "Glen Ridge": 9,
  "Millburn": 10,
  "West Orange": 7,
  "Livingston": 9,
  "Chatham": 9,
  "Summit": 9,
  "Westfield": 8,
  "Cranford": 7,
  "Clark": 6,
  "Rahway": 5,
  "Elizabeth": 3,
  "Newark": 2,
  "Hoboken": 8,
  "Jersey City": 6,
  "Bayonne": 5,
  "Bloomfield": 6,
  "Nutley": 7,
  "Belleville": 5,
  "Kearny": 5,
  "Secaucus": 7,
  "North Bergen": 6,
  "Weehawken": 8,
};

/**
 * Returns a hex color string based on the district rating.
 *  8-10: green
 *  6-7:  yellow
 *  4-5:  orange
 *  1-3:  red
 */
export function getRatingColor(rating: number): string {
  if (rating >= 8) return "#22c55e";
  if (rating >= 6) return "#eab308";
  if (rating >= 4) return "#f97316";
  return "#ef4444";
}
