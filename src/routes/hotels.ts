import express from "express";
import register from "../controllers/hotels.js"

const router = express.Router();

router.post('/', hotels);

export default router;