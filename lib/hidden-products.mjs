// Printify products kept off the site even though they're published in
// Printify (e.g. artwork with an error that needs fixing). Hidden products
// are left out of every listing, their pages show "not found", and checkout
// refuses them. Orders that were already paid still get fulfilled.
// To bring a product back, delete its line here and redeploy.
export const HIDDEN_PRODUCT_IDS = new Set([
  "6afc5d4562e5787ce6078ce0", // Latrodectus hesperus long sleeve: image error, awaiting fix
]);

export function isHiddenProduct(id) {
  return HIDDEN_PRODUCT_IDS.has(String(id));
}
