import { type Metodi } from "../types/metodi";
import { type Rotu } from "../types/rotu";
import { type Haku } from "../types/haku";
import { useEffect, useState, type Dispatch, type FormEvent, type SetStateAction} from "react";
import { useNavigate, useParams } from "react-router";
import Rotulomake from "./Rotulomake";
import { Typography } from "@mui/material";
import type { ApiData } from "../App";

const API_URL = "/api/rotu";

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    setViesti: Dispatch<SetStateAction<string | undefined>>;
    valittuRotu: Rotu;
    setValittuRotu: Dispatch<SetStateAction<Rotu>>;
    setApiData: Dispatch<SetStateAction<ApiData>>;
}

function MuokkaaRotua(props : Props) {
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const haeTiedot = async () => {
            try {
                const yhteys = await fetch(`${API_URL}/${id}`)
                if(yhteys.ok) {
                    const data: Rotu = await yhteys.json();
                    props.setValittuRotu(data);
                }
            } catch {
                props.setApiData((edellinen : ApiData) => ({
                    ...edellinen,
                    virhe: "Palvelimeen ei saada yhteyttä"
                }));
            }
        };

        if(id) {
            void haeTiedot()
        }
    }, [id])

    const [valittuNimi, setValittuNimi] = useState<string>(props.valittuRotu.nimi);
    const [valittuKoko, setValittuKoko] = useState<string>(props.valittuRotu.koko);
    const [valittuRyhma, setValittuRyhma] = useState<string>(props.valittuRotu.roturyhma);
    const [valittuEnergisyys, setValittuEnergisyys] = useState<number>(props.valittuRotu.energisyys);
    const [valittuKoulutettavuus, setValittuKoulutettavuus] = useState<number>(props.valittuRotu.koulutettavuus);
    const [valittuTurkinhoito, setValittuTurkinhoito] = useState<number>(props.valittuRotu.koulutettavuus);
    const [valittuLapsiystavallisyys, setValittuLapsiystavallisyys] = useState<number>(props.valittuRotu.lapsiystavallisyys);
    const [valittuKuvaus, setValittuKuvaus] = useState<string>(props.valittuRotu.kuvaus);

    useEffect(() => {
        if (props.valittuRotu.id === Number(id)) {
            setValittuNimi(props.valittuRotu.nimi);
            setValittuKoko(props.valittuRotu.koko);
            setValittuRyhma(props.valittuRotu.roturyhma);
            setValittuEnergisyys(props.valittuRotu.energisyys);
            setValittuKoulutettavuus(props.valittuRotu.koulutettavuus);
            setValittuTurkinhoito(props.valittuRotu.turkinhoito);
            setValittuLapsiystavallisyys(props.valittuRotu.lapsiystavallisyys);
            setValittuKuvaus(props.valittuRotu.kuvaus);
        }
    }, [props.valittuRotu, id]);

    const muokkaaRotua = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const valinnat = [valittuEnergisyys, valittuKoulutettavuus,
            valittuLapsiystavallisyys, valittuTurkinhoito]
        if(valinnat.includes(0)) {
            return;
        } else {
            const muokattuRotu : Rotu = {
                id: Number(id),
                nimi: valittuNimi,
                koko: valittuKoko,
                roturyhma: valittuRyhma,
                energisyys: valittuEnergisyys || 0,
                koulutettavuus: valittuKoulutettavuus || 0,
                turkinhoito: valittuTurkinhoito || 0 ,
                lapsiystavallisyys: valittuLapsiystavallisyys || 0,
                kuvaus: valittuKuvaus
            };
            props.apiKutsu("PUT", muokattuRotu, Number(id), undefined);
            props.setViesti(`Rodun ${valittuNimi} tiedot päivitetty onnistuneesti.`);
            setValittuNimi("");
            setValittuKoko("");
            setValittuRyhma("");
            setValittuEnergisyys(0);
            setValittuKoulutettavuus(0);
            setValittuTurkinhoito(0);
            setValittuLapsiystavallisyys(0);
            navigate("/");
        }
    }

    return (
        <>
            <Typography variant="h6">Muokkaa rodun tietoja</Typography>
            <Typography variant="caption">
                Syötä kenttiin tarvittavat muutokset ja paina lopuksi tallenna.
                Tallentamattomat muutokset menetetään.
            </Typography>
            <br></br>
            <Rotulomake valittuNimi={valittuNimi} setValittuNimi={setValittuNimi}
            valittuKoko={valittuKoko} setValittuKoko={setValittuKoko} valittuRyhma={valittuRyhma}
            setValittuRyhma={setValittuRyhma} valittuEnergisyys={valittuEnergisyys}
            setValittuEnergisyys={setValittuEnergisyys} valittuKoulutettavuus={valittuKoulutettavuus}
            setValittuKoulutettavuus={setValittuKoulutettavuus} valittuTurkinhoito={valittuTurkinhoito}
            setValittuTurkinhoito={setValittuTurkinhoito} valittuLapsiystavallisyys={valittuLapsiystavallisyys}
            setValittuLapsiystavallisyys={setValittuLapsiystavallisyys} valittuKuvaus={valittuKuvaus}
            setValittuKuvaus={setValittuKuvaus} lahetaLomake={muokkaaRotua}/>
        </>
    )
}

export default MuokkaaRotua;