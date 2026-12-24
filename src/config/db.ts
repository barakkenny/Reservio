import mongoose from 'mongoose';

async function connectDB(connection: string) {
    try {
        const dbConnection = await mongoose.connect(connection);
        console.log("MongoDB connected successfully");
        return dbConnection;
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("Database connection failed:", error.message);
        }
        process.exit(1);
    }
    
}


export default connectDB;