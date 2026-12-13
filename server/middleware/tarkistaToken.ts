import { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
const JWT_SALAISUUS = process.env.JWT_SALAISUUS;

const tarkistaToken = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json();
    }
    
    try {
        const token: string | undefined = header.split(" ")[1];
        if (!token || !JWT_SALAISUUS) { return res.status(500).json() }
        const purettu = jwt.verify(token, JWT_SALAISUUS, { algorithms: ["HS256"] });
        if(typeof purettu === "object" && typeof purettu.id === "number") {
            res.locals.kayttajaId = purettu.id;
        }
    } catch {
        res.status(401).json();
    }
    next();
};

export default tarkistaToken