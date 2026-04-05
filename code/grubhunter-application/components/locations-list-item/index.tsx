import Link from "next/link";
import styles from "./index.module.css";
import { LocationType } from "@/mongoose/locations/schema";

interface Props {
  location: LocationType;
}

const LocationsListItem = ({ location }: Props) => {
  return (
    <li className={styles.root}>
      <Link href={`/location/${location.location_id}`}>
        <h3>{location.name}</h3>
        <p>{location.cuisine}</p>
        <p>{location.borough}</p>
      </Link>
    </li>
  );
};

export default LocationsListItem;