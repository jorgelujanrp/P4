import { ObjectId } from "mongodb";

export interface PostModel {
    _id?: ObjectId;
    title: string;
    content: string;
    authorId: ObjectId;
    createdAt: string;
}
