import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { usersCollection, postsCollection } from "../db/mongo";
import { ObjectId } from "mongodb";

export const resolvers = {
    Query: {
        me: async (_: any, __: any, context: any) => {
            if (!context.user) return null;
            return await usersCollection().findOne({ _id: new ObjectId(context.user.id) });
        },

        posts: async () => {
            return await postsCollection().find().toArray();
        },

        post: async (_: any, { id }: any) => {
            return await postsCollection().findOne({ _id: new ObjectId(id) });
        }
    },

    Mutation: {

        register: async (_: any, { name, email, password }: any) => {
            const hashed = await bcrypt.hash(password, 10);
            const user = { name, email, password: hashed };

            await usersCollection().insertOne(user);
            return user;
        },

        login: async (_: any, { email, password }: any) => {
            const user = await usersCollection().findOne({ email });
            if (!user) throw new Error("Usuario no encontrado");

            const isValid = await bcrypt.compare(password, user.password);
            if (!isValid) throw new Error("Contraseña incorrecta");

            const token = jwt.sign(
                { id: user._id },
                process.env.JWT_SECRET!,
                { expiresIn: "7d" }
            );

            return { token };
        },

        createPost: async (_: any, { title, content }: any, context: any) => {
            if (!context.user) throw new Error("Token no proporcionado");

            const post = {
                title,
                content,
                authorId: new ObjectId(context.user.id),
                createdAt: new Date().toISOString()
            };

            await postsCollection().insertOne(post);
            return post;
        },

        updatePost: async (_: any, { id, title, content }: any, context: any) => {
            if (!context.user) throw new Error("Token no válido");

            await postsCollection().updateOne(
                { _id: new ObjectId(id), authorId: new ObjectId(context.user.id) },
                { $set: { title, content } }
            );

            return await postsCollection().findOne({ _id: new ObjectId(id) });
        },

        deletePost: async (_: any, { id }: any, context: any) => {
            if (!context.user) throw new Error("Token no válido");

            const result = await postsCollection().deleteOne({
                _id: new ObjectId(id),
                authorId: new ObjectId(context.user.id)
            });

            return result.deletedCount === 1;
        },
    }
};
