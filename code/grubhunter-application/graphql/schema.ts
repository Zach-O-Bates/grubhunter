import gql from "graphql-tag";
import { locationType } from "./locations/custom.gql";
import { querySchema } from "./locations/queries.gql";
import { mutationSchema } from "./locations/mutations.gql";

export const typeDefs = gql`
  ${locationType}

  type Query {
    ${querySchema}
  }

  type Mutation {
    ${mutationSchema}
  }
`;