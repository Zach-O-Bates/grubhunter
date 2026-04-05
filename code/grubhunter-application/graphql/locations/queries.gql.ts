export const querySchema = `
  allLocations: [Location]
  locationsById(location_ids: [String]): [Location]
  onUserWishlist(user_id: String): [Location]
`;