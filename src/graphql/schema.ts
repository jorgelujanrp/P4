import { gql } from "apollo-server";

export const typeDefs = gql`

    type User {
        _id: ID!
        name: String!
        email: String!
    }

    type Post {
        _id: ID!
        title: String!
        content: String!
        authorId: ID!
        createdAt: String!
    }

    type Query {
        me: User
        posts: [Post]
        post(id: ID!): Post
    }

    type Token {
        token: String!
    }

    type Mutation {
        register(name: String!, email: String!, password: String!): User
        login(email: String!, password: String!): Token

        createPost(title: String!, content: String!): Post
        updatePost(id: ID!, title: String, content: String): Post
        deletePost(id: ID!): Boolean
    }
`;
