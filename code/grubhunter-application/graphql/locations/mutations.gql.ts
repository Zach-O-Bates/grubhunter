import { gql } from "graphql-tag";

export const mutationSchema = `
  addWishlist(user_id: String, location_id: String): Location 
  removeWishlist(user_id: String, location_id: String): Location
`;

export const ADD_WISHLIST = gql`
  mutation AddWishlist($user_id: String!, $location_id: String!) {
    addWishlist(user_id: $user_id, location_id: $location_id) {
      location_id
      name
    }
  }
`;

export const REMOVE_WISHLIST = gql`
  mutation RemoveWishlist($user_id: String!, $location_id: String!) {
    removeWishlist(user_id: $user_id, location_id: $location_id) {
      location_id
      name
    }
  }
`;