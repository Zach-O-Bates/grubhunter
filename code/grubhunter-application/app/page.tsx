import LocationsList from "@/components/locations-list";
import { findAllLocations } from "@/mongoose/locations/services";
import { connectDB } from "@/middleware/mongodb";

export default async function Home() {
  await connectDB();

  const locations = await findAllLocations();

  return (
    <>
      <h1>All Locations</h1>
      <LocationsList locations={locations} />
    </>
  );
}