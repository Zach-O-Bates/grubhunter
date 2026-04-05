export const mutationSchema = `
  addWishlist(user_id: String, location_id: String): [Location]
  removeWishlist(user_id: String, location_id: String): [Location]
`;