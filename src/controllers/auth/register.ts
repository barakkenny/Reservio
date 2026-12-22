
import type { Request, Response } from "express"
import User from '../../models/user.js';
import bcrypt from "bcryptjs";

async function register(req: Request, res: Response) {
    try{

    const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            success: false,
            message: "Invalid entry",
        })
    }

    const existingUser = await User.findOne({ email });
    if(existingUser){
        return res.status(400).json({
            success: false,
            message: "invalid user",
        })
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const registeredUser = await User.create({
        username,
        email,
        password: hashedPassword,
    })

    if(!registeredUser){
        return res.status(500).json({
            success: false,
            message: "Unable to create user",
        })
    }
   

    return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: registeredUser,
    })
 }catch(err){
    return res.status(400).json({
        success: false,
        message: "Unable to register user",
    })
 }


}

export default register
