import type { Request, Response, NextFunction } from 'express';

export const verifyUser = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Not authenticated'
        });
    }

    if (req.user.userId === req.params.id || req.user.isAdmin) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'You are not authorized'
    });
};

export const verifyAdmin = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Not authenticated'
        });
    }

    if (req.user.isAdmin) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'You are not authorized'
    });
};