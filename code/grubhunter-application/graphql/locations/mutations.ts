import { updateWishlist } from "@/mongoose/locations/services";

export const mutationResolvers = {
  addWishlist: async (_: any, { user_id, location_id }: any) =>
    await updateWishlist({ id: location_id, userId: user_id }),

  removeWishlist: async (_: any, { user_id, location_id }: any) =>
    await updateWishlist({ id: location_id, userId: user_id }),
};