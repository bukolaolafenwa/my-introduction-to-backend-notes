import "dotenv/config";
import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET ?? "";
if (!/^[a-f0-9]{64}$/i.test(secret)) throw new Error("Configure a random JWT_SECRET");

export function generateToken(id: string, email: string, sessionVersion: number) {
    return jwt.sign({ id, email, sessionVersion }, secret, {
        algorithm: "HS256", expiresIn: "1h"
    });
}

export function verifyToken(token: string) {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
    if (typeof payload === "string" ||
        typeof payload.id !== "string" ||
        !/^[a-f0-9]{24}$/i.test(payload.id) ||
        typeof payload.email !== "string" ||
        typeof payload.exp !== "number" ||
        !Number.isSafeInteger(payload.sessionVersion) || payload.sessionVersion < 0) {
        throw new Error("Invalid token");
    }
    return payload;
}