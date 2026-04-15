import { removeFromWishlist, updateWishlist } from "@/mongoose/locations/services";
import { authGuard } from "@/middleware/auth-guard";

export const mutationResolvers = {
  addWishlist: async (_: any, params: any, context: any) => {
    const user_id = authGuard(context);
    

    return updateWishlist(user_id, params.location_id);
  },

  removeWishlist: async (_: any, params: any, context: any) => {
    const user_id = authGuard(context);

    return removeFromWishlist(user_id, params.location_id);
  },
};