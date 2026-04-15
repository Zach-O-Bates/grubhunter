"use client";

import { ApolloProvider } from "@apollo/client/react";
import { client } from "@/graphql/custom.gql";

import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ApolloProvider client={client}>
        {children}
      </ApolloProvider>
    </SessionProvider>
  );
}