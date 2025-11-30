import { ApolloServer } from "apollo-server";
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";
import { connectDB } from "./db/mongo";
import { authenticate } from "./auth";

const start = async () => {
    await connectDB();

    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context: ({ req }) => {
            const token = req.headers.authorization || "";
            const user = authenticate(token.replace("Bearer ", ""));
            return { user };
        }
    });

    server.listen().then(({ url }) => {
        console.log(`Servidor listo en ${url}`);
    });
};

start();
