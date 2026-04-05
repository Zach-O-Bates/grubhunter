import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../middleware/mongodb";
import { getLocationById } from "mongoose/locations/services";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  await connectDB();
  const locations = await getLocationById({ id: "56018" });

  res.status(200).json(locations);
}