import styles from "./index.module.css";
import { LocationType } from "@/mongoose/locations/schema";

interface Props {
  location: LocationType | null;
}

const LocationDetails = ({ location }: Props) => {
  if (!location) return <p>Location not found</p>;

  return (
    <ul className={styles.root}>
      <li className={styles.item}><strong>Address:</strong> {location.address}</li>
      <li className={styles.item}><strong>Zipcode:</strong> {location.zipcode}</li>
      <li className={styles.item}><strong>Borough:</strong> {location.borough}</li>
      <li className={styles.item}><strong>Cuisine:</strong> {location.cuisine}</li>
      <li className={styles.item}><strong>Grade:</strong> {location.grade}</li>
    </ul>
  );
};

export default LocationDetails;