import { findAllLocations, getLocationById, getWishlist } from "@/mongoose/locations/services";

export const queryResolvers = {
  allLocations: async () => await findAllLocations(),
  locationsById: async (_: any, { location_ids }: any) =>
    await getLocationById(location_ids),
  onUserWishlist: async (_: any, { user_id }: any) =>
    await getWishlist(user_id),
};