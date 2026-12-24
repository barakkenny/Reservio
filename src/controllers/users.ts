

import {Request, Response } from "express";
import User from '../models/user.js';


export const getUsers = async (_req:Request, res:Response) =>{
    try{
        const getAllUser = await User.find();
        return res.status(200).json({
            success: true,
            message: "Successful",
            data: getAllUser
        })
    }catch(err){
        console.error('Failed to get users:', err);
        
        return res.status(500).json({
            success: false,
            message: "Failed to get users",
            err
        })
    }
}

export const getUser = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const user = await User.findById(id);

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'user not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: "successful",
            data: user
        })
    }catch(err){
        console.error('user not found:', err);

        return res.status(500).json({
            success: false,
            message: "invalid user",
            err
        })
    }
}

export const updateUser = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const updateUser = await User.findByIdAndUpdate(id, {$set: req.body}, {returnDocument: 'after', runValidators: true});
        return res.status(200).json({
            success: true,
            message: "Update successful",
            data: updateUser
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: "failed to update user",
            err
        })
    }
}

export const deleteUser = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        return res.status(200).json({
            success: true,
            message: "User removed successfully",
            data: deletedUser
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Fail to delete",
            err
        })
    }
}


