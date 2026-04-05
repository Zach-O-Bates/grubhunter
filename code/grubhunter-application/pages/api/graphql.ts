import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { typeDefs } from "@/graphql/schema";
import { resolvers } from "@/graphql/resolvers";
import { connectDB } from "@/middleware/mongodb";

const server = new ApolloServer({
    typeDefs,
    resolvers,
  });
  
  export default startServerAndCreateNextHandler(server, {
    context: async () => {
      await connectDB(); 
      return {};
    },
  });