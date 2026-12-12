import express, { type Request, type Response, type Router } from 'express';
import { prisma } from '../lib/prisma';
import { Prisma } from "../generated/prisma/client";
import { Virhe } from '../errors/virhekasittelija';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const JWT_SALAISUUS = process.env.JWT_SALAISUUS;

const apiLoginRouter: Router = express.Router();
apiLoginRouter.use(express.json());

apiLoginRouter.post("/login", async (req: Request, res: Response) => {
    const { tunnus, salasana } = req.body ?? {};
    if(typeof tunnus !== "string" || typeof salasana !== "string") {
        throw new Virhe(400, "Virheellinen pyyntö");
    }

    const kayttaja = await prisma.kayttaja.findFirst({
        where: {tunnus: tunnus}
    })

    const hash = crypto.createHash("SHA256").update(salasana).digest("hex");
    console.log()
    if(kayttaja && hash === kayttaja.salasana) {
        if(!JWT_SALAISUUS) { return res.status(500).json()}
        const token = jwt.sign({
            id: kayttaja.id,
            rooli: kayttaja.rooli
        }, JWT_SALAISUUS);
        console.log(token);
        res.json({ token ,
            kayttaja: {
                id: kayttaja.id,
                rooli: kayttaja.rooli
            }
        });    
    } else {
        throw new Virhe(401, "Virheellinen käyttäjätunnus tai salasana");
    }
})

export default apiLoginRouter;