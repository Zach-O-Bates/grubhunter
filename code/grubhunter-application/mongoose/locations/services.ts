import { Location } from "./model";
import { LocationByIdParams, WishlistParams } from "./custom";


export async function findAllLocations() {
  return await Location.find();
}

export const getLocationById = ({ id }: LocationByIdParams) => {
    return Location.findOne({ location_id: id });
  };
  
  export const getWishlist = ({ userId }: WishlistParams) => {
    const data = Location.find({ on_wishlist: userId }).lean();
    return data;
  };

  export const updateWishlist = async (
    user_id: string,
    location_id: string
  ) => {

const result = await Location.findOneAndUpdate(
  { location_id: location_id },
  { $addToSet: { on_wishlist: user_id } },
  { new: true }
);
  
    return result;
  };
  
  export const removeFromWishlist = async (
    user_id: string,
    location_id: string
  ) => {
    return await Location.findOneAndUpdate(
      { location_id: location_id },
      { $pull: { on_wishlist: user_id } },
      { new: true }
    );
  };