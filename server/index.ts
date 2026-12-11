import express, { type Application, type Request, type Response } from 'express';
import path from 'path';
import apiRodutRouter from './routes/apiRodut';

const app: Application = express();

const port: number = Number(process.env.PORT) || 3103;

app.use(express.static(path.join(import.meta.dirname, "public")));

app.use("/api/rotu", apiRodutRouter);

app.listen(port, () => {
    console.log(`Palvelin käynnistetty osoitteeseen: http://localhost:${port}`);
})