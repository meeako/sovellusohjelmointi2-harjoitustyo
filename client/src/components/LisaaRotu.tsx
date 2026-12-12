import { type Metodi } from "../types/metodi";
import { type Rotu } from "../types/rotu";
import { type Haku } from "../types/haku";
import { useState, type Dispatch, type FormEvent, type SetStateAction} from "react";
import { useNavigate } from "react-router";
import Rotulomake from "./Rotulomake";

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    setViesti: Dispatch<SetStateAction<string | undefined>>;
}

function LisaaRotu(props : Props) {
    const [valittuNimi, setValittuNimi] = useState<string>("");
    const [valittuKoko, setValittuKoko] = useState<string>("");
    const [valittuRyhma, setValittuRyhma] = useState<string>("");
    const [valittuEnergisyys, setValittuEnergisyys] = useState<number>(0);
    const [valittuKoulutettavuus, setValittuKoulutettavuus] = useState<number>(0);
    const [valittuTurkinhoito, setValittuTurkinhoito] = useState<number>(0);
    const [valittuLapsiystavallisyys, setValittuLapsiystavallisyys] = useState<number>(0);
    const [valittuKuvaus, setValittuKuvaus] = useState<string>("");
    const navigate = useNavigate();

    const lisaaRotu = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const valinnat = [valittuEnergisyys, valittuKoulutettavuus,
            valittuLapsiystavallisyys, valittuTurkinhoito]
        if(valinnat.includes(0)) {
            return;
        } else {
            const uusiRotu = {
                id: 0,
                nimi: valittuNimi,
                koko: valittuKoko,
                roturyhma: valittuRyhma,
                energisyys: valittuEnergisyys || 0,
                koulutettavuus: valittuKoulutettavuus || 0,
                turkinhoito: valittuTurkinhoito || 0 ,
                lapsiystavallisyys: valittuLapsiystavallisyys || 0,
                kuvaus: valittuKuvaus
            };
            props.apiKutsu("POST", uusiRotu, undefined, undefined);
            props.setViesti(`Rodun ${valittuNimi} tiedot tallennettu onnistuneesti.`);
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
            <Rotulomake valittuNimi={valittuNimi} setValittuNimi={setValittuNimi}
            valittuKoko={valittuKoko} setValittuKoko={setValittuKoko} valittuRyhma={valittuRyhma}
            setValittuRyhma={setValittuRyhma} valittuEnergisyys={valittuEnergisyys}
            setValittuEnergisyys={setValittuEnergisyys} valittuKoulutettavuus={valittuKoulutettavuus}
            setValittuKoulutettavuus={setValittuKoulutettavuus} valittuTurkinhoito={valittuTurkinhoito}
            setValittuTurkinhoito={setValittuTurkinhoito} valittuLapsiystavallisyys={valittuLapsiystavallisyys}
            setValittuLapsiystavallisyys={setValittuLapsiystavallisyys} valittuKuvaus={valittuKuvaus}
            setValittuKuvaus={setValittuKuvaus} lahetaLomake={lisaaRotu}/>
        </>
    )
}

export default LisaaRotu;