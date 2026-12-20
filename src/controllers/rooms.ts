import {Request, Response} from "express";

const users = (req: Request, res:Response) => {
    res.json({message: 'server is working'})
}

export default users