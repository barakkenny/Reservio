import express from "express";
import rooms from "../controllers/rooms.js"

const router = express.Router();

router.post('/', rooms);

export default router;