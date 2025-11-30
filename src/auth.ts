import jwt from "jsonwebtoken";

export const authenticate = (token?: string) => {
    if (!token) return null;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        return decoded;
    } catch {
        return null;
    }
};
