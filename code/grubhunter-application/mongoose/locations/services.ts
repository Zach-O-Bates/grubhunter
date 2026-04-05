import { Location } from "./model";
import { LocationByIdParams, WishlistParams } from "./custom";

export async function findAllLocations() {
  return await Location.find();
}

export const getLocationById = ({ id }: LocationByIdParams) => {
    return Location.findOne({ location_id: id });
  };
  
  export const getWishlist = ({ userId }: WishlistParams) => {
    return Location.find({ on_wishlist: userId });
  };

  export async function updateWishlist({id,userId,}: {id: string;userId: string;}) {
    const location = await Location.findOne({ location_id: id });
  
    if (!location) return null;
    const index = location.on_wishlist.indexOf(userId);
    if (index === -1) {
      location.on_wishlist.push(userId);
    } else {
      location.on_wishlist.splice(index, 1);
    }
    await location.save();
    return location;
  }