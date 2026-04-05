import LocationDetails from "@/components/location-details";
import { getLocationById } from "@/mongoose/locations/services";
import { connectDB } from "@/middleware/mongodb";

interface Props {
  params: {
    location_id: string;
  };
}

export default async function LocationPage({ params }: Props) {
  await connectDB();

  const { location_id } = await params; 

  const location = await getLocationById({ id: location_id });

  if (!location) {
    return <h1>404 - Location Not Found</h1>;
  }

  return (
    <>
      <h1>{location.name}</h1>
      <LocationDetails location={location} />
    </>
  );
}