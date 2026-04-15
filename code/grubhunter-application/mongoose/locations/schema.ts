import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  address: String,
  zipcode: String,
  borough: String,
  cuisine: String,
  grade: String,
  name: String,
  on_wishlist: {
   type: [String],
   default: [],
  },
  location_id: String ,
});
export type LocationType = mongoose.InferSchemaType<typeof locationSchema>;

export default locationSchema;