import type {Request, Response} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../../models/user.js';

async function login(req: Request, res: Response) {
   try{
        const { email, password, isAdmin } = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "invalid user"
            })
        }

        const existingUser = await User.findOne({ email });
            if(!existingUser){
                return res.status(404).json({
                    success: false,
                    message: "Invalid email or password"
                })
            }

        const isPasswordValid = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const JWT_SECRET = process.env.JWT_SECRET;

        if (!JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined');
        }

        const token = jwt.sign({
            userId: existingUser._id.toString() ,
            isAdmin: existingUser.isAdmin,
         },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: existingUser._id,
                    username: existingUser.username,
                    email: existingUser.email,
                    isAdmin: existingUser.isAdmin
                },
                token
            }
            
        });
   }catch (error) {
     return res.status(500).json({
            success: false,
            message: 'Unable to login'
        });
    }
 }

export default login