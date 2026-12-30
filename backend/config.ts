import "dotenv/config.js";


export const port = Number(process.env.PORT || "3000");

export const JWT_SECRET = process.env.JWT_SECRET!;