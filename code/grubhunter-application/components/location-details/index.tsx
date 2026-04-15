"use client";

import { useMutation } from "@apollo/client/react";
import { ADD_WISHLIST, REMOVE_WISHLIST } from "@/graphql/locations/mutations.gql";
import styles from "./index.module.css";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import Button from "@/components/button";

interface Props {
  location: any;
}

const LocationDetails = ({ location }: Props) => {
  const { data: session } = useSession();

  const [addWishlist] = useMutation(ADD_WISHLIST);
  const [removeWishlist] = useMutation(REMOVE_WISHLIST); 

  const [onWishlist, setOnWishlist] = useState(false);
  const [loading, setLoading] = useState(false);
  

  useEffect(() => {
    const userId = session?.user?.fdlst_private_userId;
    if (userId) {
      setOnWishlist((location as any).on_wishlist.includes(userId));
    }
  }, [session, location]);

  async function wishlistAction(locationId: string, userId: string) {
    if (loading) return;

  
    setLoading(true);
  
    try {
      if (onWishlist) {
        await removeWishlist({
          variables: {
            user_id: userId,
            location_id: locationId,
          },
        });
      } else {
        await addWishlist({
          variables: {
            user_id: userId,
            location_id: locationId,
          },
        });
      }
  
      setOnWishlist(!onWishlist);
    } catch (err) {
      console.error(err);
    }
  
    setLoading(false);
  }

  if (!location) return <p>Location not found</p>;

  return (
    <div className={styles.root}>
      <li><strong>Address:</strong> {location.address}</li>
      <li><strong>Zipcode:</strong> {location.zipcode}</li>
      <li><strong>Borough:</strong> {location.borough}</li>
      <li><strong>Cuisine:</strong> {location.cuisine}</li>
      <li><strong>Grade:</strong> {location.grade}</li>

      {session?.user?.fdlst_private_userId && (
        <Button
          disabled={loading}
          clickHandler={() =>
            wishlistAction(
              (location as any).location_id,
              session.user.fdlst_private_userId
            )
          }
        >
          {onWishlist
            ? "Remove from your Wishlist"
            : "Add to your Wishlist"}
        </Button>
      )}
    </div>
  );
};

export default LocationDetails;