import express from "express";
import { getUsers, getUser, updateUser, deleteUser } from "../controllers/users.js"
import { verifyToken } from '../middleware/verifyToken.js'
import { verifyUser, verifyAdmin } from "../middleware/verifyUser.js"

const router = express.Router();

router.get("/checkauthentication", verifyToken, (req, res,next) => {
    res.status(200).json({
        success: true,
        message: "You are logged in"
    })
});

router.get<{id: string}>("/checkuser/:id", verifyToken, verifyUser, (req, res,next) => {
    res.status(200).json({
        success: true,
        message: "You are logged in and you can delete your account"
    });
});

router.get<{id: string}>("/checkadmin/:id", verifyToken, verifyAdmin, (req, res,next) => {
    res.status(200).json({
        success: true,
        message: "You are logged in and you can delete all accounts"
    });
});

router.put<{id: string}>('/:id', updateUser);
router.get('/', getUsers);
router.get<{id: string}>('/:id', getUser);
router.delete<{id: string}>('/:id', deleteUser);

export default router;