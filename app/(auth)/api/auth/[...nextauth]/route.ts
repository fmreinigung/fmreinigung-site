import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Test",
      credentials: {},
      authorize: async () => ({ id: "1", name: "Test User" }),
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
