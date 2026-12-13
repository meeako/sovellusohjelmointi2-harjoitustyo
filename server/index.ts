import express, { type Application, type Request, type Response } from 'express';
import path from 'path';
import apiRodutRouter from './routes/apiRodut';
import apiLoginRouter from './routes/apiLogin';
import apiSuosikitRouter from './routes/apiSuosikit';

const JWT_SALAISUUS = process.env.JWT_SALAISUUS;

const app: Application = express();

const port: number = Number(process.env.PORT) || 3103;

app.use(express.static(path.join(import.meta.dirname, "public")));

app.use("/api/rotu", apiRodutRouter);
app.use("/api/auth", apiLoginRouter);
app.use("/api/suosikit", apiSuosikitRouter);

app.listen(port, () => {
    console.log(`Palvelin käynnistetty osoitteeseen: http://localhost:${port}`);
})