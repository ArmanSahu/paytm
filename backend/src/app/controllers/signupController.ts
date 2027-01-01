import type { Request, Response } from "express";
import { signinSchema, signupSchema } from "../types/type";
import { db } from "../../prisma/db";
import { hashPassword, isValidPassword } from "../helpers/password";
import { generateToken } from "../helpers/token";



export const signup = async(req: Request, res: Response) => {
    const parsedInput = signupSchema.safeParse(req.body);
    if(!parsedInput.success){
        return res.status(400).json({
            error: "Bad request",
            details: parsedInput.error
        });
    }
    const {email, firstName, lastName, password} = parsedInput.data;
    try{        
        const existingUser = await db.orm.public.User.whereUnique({email}).first();
        if(existingUser){
            return res.status(409).json({
                error: "User already exist"
            });
        }
        const hashedPassword = await hashPassword(password);
        const newUser = await db.orm.public.User.create({
            email,
            firstName,
            lastName,
            password: hashedPassword
        });
        const loginToken = generateToken(newUser.id);
        return res.status(200).json({
            message: "New user created",
            token: loginToken
        });
    }catch(error){
        return res.status(500).json({
            error: "Internal server error"
        });
    }
}

export const login = async(req: Request, res: Response) => {
    const parsedInput = signinSchema.safeParse(req.body);
    if(!parsedInput.success){
        return res.status(400).json({
            error: "Bad request",
            details: parsedInput.error
        });
    }
    const {email, password} = parsedInput.data;
    try{
        const user = await db.orm.public.User.whereUnique({email}).first();
        if(!user){
            return res.status(401).json({
                error: "Invalid username or password"
            });
        }
        const verifyPassword = await isValidPassword(password, user.password);
        if(!verifyPassword){
            return res.status(401).json({
                error: "Invalid username or password"
            });
        }
        const loginToken = generateToken(user.id);
        return res.status(200).json({
            message: "User login successful",
            token: loginToken
        });
    }catch(error){
        return res.status(500).json({
            error: "Internal server error",
        })
    }    
}


export const 
