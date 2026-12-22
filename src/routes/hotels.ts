import express from "express";
import {hotels, updateHotel, getHotels,getAHotel, deleteHotel} from "../controllers/hotels.js"

const router = express.Router();

router.post('/', hotels);
router.put<{id: string}>('/:id', updateHotel);
router.get('/', getHotels);
router.get<{id: string}>('/:id', getAHotel);
router.delete<{id: string}>('/:id', deleteHotel);

export default router;