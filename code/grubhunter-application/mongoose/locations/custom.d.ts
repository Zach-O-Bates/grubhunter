import { Types } from "mongoose";

export type LocationByIdParams = {
  id: string | Types.ObjectId;
};

export type WishlistParams = {
  userId: string;
};