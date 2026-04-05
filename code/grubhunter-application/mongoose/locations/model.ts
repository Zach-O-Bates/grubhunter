import mongoose from "mongoose";
import locationSchema from "./schema";

export const Location =
  mongoose.models.Location ||
  mongoose.model("Location", locationSchema);