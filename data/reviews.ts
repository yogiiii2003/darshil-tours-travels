/**
 * Real customer reviews ONLY (copy from Google / WhatsApp with the customer's permission).
 * The Reviews section stays hidden on the website until at least one review is added here.
 *
 * Example:
 * { name: "Priya S.", city: "Mumbai", trip: "Classic Lonavala Day", text: "Driver was super friendly…", rating: 5 },
 */
export type Review = { name: string; city: string; trip: string; text: string; rating: 1 | 2 | 3 | 4 | 5 };

export const reviews: Review[] = [];
