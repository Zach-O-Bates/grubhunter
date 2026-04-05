import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../middleware/mongodb";
import { findAllLocations, getLocationById } from "../../mongoose/locations/services";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  await connectDB();

  const locations = await findAllLocations();

  res.status(200).json(locations);
}