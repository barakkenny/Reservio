import {Request, Response } from "express";
import Hotel from '../models/hotel.js';


export const hotels = async (req: Request, res: Response) => {
    try{
        const newHotel = new Hotel(req.body);

        const savedHotel = await newHotel.save();
        
        return res.status(201).json({
        success: true,
        message: "Hotel created successfully",
        data: savedHotel,
       })
    }catch(err){
       return res.status(500).json({
            success: false,
            message: "Failed to create hotel",
            err
        })
    }
}

export const getHotels = async (_req:Request, res:Response) =>{
    try{
        const getAllHotel = await Hotel.find();
        return res.status(200).json({
            success: true,
            message: "Successful",
            data: getAllHotel
        })
    }catch(err){
        console.error('Unable to find hotel:', err);
        
        return res.status(500).json({
            success: false,
            message: "Unable to find hotels",
            err
        })
    }
}

export const getAHotel = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const singleHotel = await Hotel.findById(id);

        if (!singleHotel) {
            return res.status(400).json({
                success: false,
                message: 'Hotel not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: "successful",
            data: singleHotel
        })
    }catch(err){
        console.error('Unable to find hotel:', err);

        return res.status(500).json({
            success: false,
            message: "Unable to find hotel",
            err
        })
    }
}

export const updateHotel = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const updateHotel = await Hotel.findByIdAndUpdate(id, {$set: req.body}, {returnDocument: 'after', runValidators: true});
        return res.status(200).json({
            success: true,
            message: "Update successful",
            data: updateHotel
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Update failed",
            err
        })
    }
}

export const deleteHotel = async (req:Request, res:Response) =>{
    try{
        const { id } = req.params;
        const deletedHotel = await Hotel.findByIdAndDelete(id, {$set: req.body}, {returnDocument: 'after', runValidators: true});
        return res.status(200).json({
            success: true,
            message: "Successfully deleted",
            data: deletedHotel
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Unable to delete hotel",
            err
        })
    }
}

