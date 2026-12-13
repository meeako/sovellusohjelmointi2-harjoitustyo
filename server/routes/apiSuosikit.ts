import express, { type Request, type Response, type Router } from 'express';
import { prisma } from '../lib/prisma';
import { Prisma } from "../generated/prisma/client";
import { Virhe } from '../errors/virhekasittelija';
import tarkistaRooli from '../middleware/tarkistaToken';
import tarkistaToken from '../middleware/tarkistaToken';

const apiSuosikitRouter: Router = express.Router();
apiSuosikitRouter.use(express.json());

apiSuosikitRouter.delete("/:rotuId", tarkistaRooli, async (req: Request, res: Response) => {
    if(!req.params.rotuId) {
        throw new Virhe(404, "Valittua rotua ei löytynyt suosikeista");
    }
    
    const poistettu = await prisma.suosikki.deleteMany({
        where: {
            kayttajaId: res.locals.kayttajaId,
            rotuId: Number(req.params.rotuId),
        }
    })
    
    if(poistettu.count === 0) {
        throw new Virhe(404, "Suosikkia ei löytynyt");
    }

    res.json(poistettu);
})

apiSuosikitRouter.post("/", tarkistaRooli, async (req: Request, res: Response) => {
    const olemassa = await prisma.suosikki.findFirst({
        where: {
            kayttajaId: res.locals.kayttajaId,
            rotuId: Number(req.body.rotuId)
        }
    })

    if(olemassa) {
        throw new Virhe(409, "Suosikki on jo olemassa");
    }

    const suosikit = await prisma.suosikki.create({
        data: {
            kayttajaId: res.locals.kayttajaId,
            rotuId: Number(req.body.rotuId)
        }
    });
    res.json(suosikit);
})

apiSuosikitRouter.get("/", tarkistaToken, async (req: Request, res: Response) => {
    const suosikit = await prisma.suosikki.findMany({
        where: {
            kayttajaId: res.locals.kayttajaId
        },
        include: {
            rotu: true
        }
    })
    res.json(suosikit);
})

apiSuosikitRouter.get("/:rotuId", async (req: Request, res: Response) => {
    if(!Number(req.params.rotuId)) {
        throw new Virhe(404, "Suosikkeja ei löytynyt");
    }
    
    const maara = await prisma.suosikki.count({
        where: {
            rotuId: Number(req.params.rotuId)
        }
    });

    res.json({maara});
})

export default apiSuosikitRouter;