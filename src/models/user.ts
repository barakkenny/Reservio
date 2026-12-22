import mongoose, { Schema } from "mongoose"
import type { IUser } from '../types/interface.js'

const UserSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
},{ timestamps: true});


export default mongoose.model<IUser>("User", UserSchema);