import { MongoClient, Db } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

let db: Db;

export const connectDB = async () => {
    const client = new MongoClient(process.env.MONGO_URI!);
    await client.connect();
    db = client.db("gql_posts");
    console.log("MongoDB conectado");
};

export const usersCollection = () => db.collection("users");
export const postsCollection = () => db.collection("posts");
