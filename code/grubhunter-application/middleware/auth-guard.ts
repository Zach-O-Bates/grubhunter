import { GraphQLError } from "graphql";
import { JWT } from "next-auth/jwt";

interface Context {
  token: JWT | null;
}

export function authGuard(context: any): string {
  if (!context.user_id) {
    throw new GraphQLError("Not authenticated", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }

  return context.user_id;
}