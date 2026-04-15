"use client";
import { GetServerSideProps } from "next";
import { getWishlist } from "@/mongoose/locations/services";
import { useSession } from "next-auth/react";

export default function Wishlist({ locations, userId }: any) {
  const { data: session } = useSession();

  const isOwner =
    session?.user?.fdlst_private_userId === userId;

  return (
    <div>
      <h1>{isOwner ? "Your Wishlist" : "User Wishlist"}</h1>

      {locations.length === 0 && <p>No locations</p>}

      {locations.map((loc: any) => (
        <div key={loc.location_id}>
          {loc.name}
        </div>
      ))}
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
    const userId = context.query.userId as string;
  
    try {
        const locations = await getWishlist({ userId });
        
        return {
            props: {
                locations: JSON.parse(JSON.stringify(locations)),
                userId,
            },
        };
     } catch {
        return {
            props: {
                locations: [],
                userId,
            },
        };
    }
};