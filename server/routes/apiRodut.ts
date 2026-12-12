import express, { type Request, type Response, type Router } from 'express';
import { prisma } from '../lib/prisma';
import { Prisma } from "../generated/prisma/client";
import { Virhe } from '../errors/virhekasittelija';
import tarkistaRooli from '../middleware/tarkistaRooli';

const apiRodutRouter: Router = express.Router();
apiRodutRouter.use(express.json());

const tarkistaArvo = (arvo: number, min: number, max: number) => {
    return (arvo >= min && arvo <= max);
}

const tarkistaMerkkijono = (arvo: any) => {
    return typeof arvo === "string";
}

apiRodutRouter.delete("/:id", tarkistaRooli, async (req: Request, res: Response) => {
    const valinta = await prisma.rotu.count({
        where: {id: Number(req.params.id)}
    }) === 1;

    await prisma.rotu.delete({
        where: {id: Number(req.params.id)}
    });
    res.json(await prisma.rotu.findMany());
})

apiRodutRouter.post("/", tarkistaRooli, async (req: Request, res: Response) => {
    const hyvaksyttyArvo = [req.body.energisyys, req.body.koulutettavuus,
        req.body.turkinhoito, req.body.lapsiystavallisyys
    ].every((i) => tarkistaArvo(i, 1, 5));

    const hyvaksyttyMerkkijono = [req.body.nimi, req.body.koko, req.body.roturyhma,
        req.body.kuvaus
    ].every((i) => tarkistaMerkkijono(i));

    if(!hyvaksyttyArvo) {
        throw new Virhe(400, "Virheellinen pyynnön body: Arvojen tulee olla välillä 1-5.")
    }

    if(!hyvaksyttyMerkkijono) {
        throw new Virhe(400, "Virheellinen pyynnön body: Nimi, koko, roturyhmä ja kuvaus tulee olla merkkijonoja.")
    }

    await prisma.rotu.create({
        data: {
            nimi: req.body.nimi,
            koko: req.body.koko,
            roturyhma: req.body.roturyhma,
            energisyys: req.body.energisyys,
            koulutettavuus: req.body.koulutettavuus,
            turkinhoito: req.body.turkinhoito,
            lapsiystavallisyys: req.body.lapsiystavallisyys,
            kuvaus: req.body.kuvaus
        }
    })

    res.json(await prisma.rotu.findMany());

})

apiRodutRouter.put("/:id", tarkistaRooli, async (req: Request, res: Response) => {
    const valinta = await prisma.rotu.count({
        where: {id : Number(req.params.id)}
    }) === 1;

    if(!valinta) {
        throw new Virhe(404, "Rotua ei löytynyt");
    }

    const hyvaksyttyArvo = [req.body.energisyys, req.body.koulutettavuus,
        req.body.turkinhoito, req.body.lapsiystavallisyys
    ].every((i) => tarkistaArvo(i, 1, 5) || i === undefined);

    const hyvaksyttyMerkkijono = [req.body.nimi, req.body.koko, req.body.roturyhma,
        req.body.kuvaus
    ].every((i) => tarkistaMerkkijono(i) || i === undefined);

    if(!hyvaksyttyArvo || !hyvaksyttyMerkkijono) {
        throw new Virhe(400, "Virheellinen pyynnön body");
    }

    await prisma.rotu.update({
        where: {id: Number(req.params.id)},
        data: {
            nimi: req.body.nimi ?? Prisma.skip,
            koko: req.body.koko ?? Prisma.skip,
            roturyhma: req.body.roturyhma ?? Prisma.skip,
            energisyys: req.body.energisyys ?? Prisma.skip,
            koulutettavuus: req.body.koulutettavuus ?? Prisma.skip,
            turkinhoito: req.body.turkinhoito?? Prisma.skip,
            lapsiystavallisyys: req.body.lapsiystavallisyys?? Prisma.skip,
            kuvaus: req.body.kuvaus ?? Prisma.skip,
            kuva: req.body.kuva ?? Prisma.skip
        }
    })
    
    res.json(await prisma.rotu.findMany());
})

apiRodutRouter.get("/", async (req: Request, res: Response) => {
    if(Object.keys(req.query).length > 0 ) {
            const nimi = req.query.nimi as string
            const koko = req.query.koko as string
            const roturyhma = req.query.roturyhma as string
            const where: any = {};
            if(nimi) {
                where.nimi = nimi;
            }
            if(koko) {
                where.koko = koko;
            }
            if(roturyhma) {
                where.roturyhma = roturyhma;
            }
            res.json(await prisma.rotu.findMany({where}));
    } else {
        res.json(await prisma.rotu.findMany());
    }
})

apiRodutRouter.get("/:id", async (req: Request, res: Response) => {
    const valinta = await prisma.rotu.count({
        where: {id : Number(req.params.id)}
    }) === 1;

    if(!valinta) {
        throw new Virhe(404, "Rotua ei löytynyt");
    }

    res.json(await prisma.rotu.findUnique({
        where: {id: Number(req.params.id)}
    }));
})

export default apiRodutRouter;