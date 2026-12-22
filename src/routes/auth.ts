import express from "express";
import register from "../controllers/auth/register.js";
import login from "../controllers/auth/login.js";
import validation from "../middleware/auth.js";
import { registerSchemaValidation, loginSchema} from "../utils/authValidation.js";

const router = express.Router();

router.post('/register', validation(registerSchemaValidation), register);
router.post('/login', validation(loginSchema), login);


export default router;
