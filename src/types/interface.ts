import { Document } from 'mongoose';

export interface JwtPayload {
    userId: string;
    isAdmin: boolean;
}

export interface IHotel extends Document {
    name: string;
    type: string;
    city: string;
    address: string;
    distance: string;
    title: string;
    photos: string[];
    desc: string;
    rating?: number;
    rooms: string[];
    cheapestPrice: number;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    isAdmin: boolean;
}