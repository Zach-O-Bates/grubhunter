import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { createHash } from "crypto";

function createUserId(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export default NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token }) {
      if (token.email && !token.fdlst_private_userId) {
        token.fdlst_private_userId = createUserId(token.email);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user?.email && !session.user.fdlst_private_userId) {
        session.user.fdlst_private_userId = createUserId(session.user.email);
      }
      return session;
    },
  },
});