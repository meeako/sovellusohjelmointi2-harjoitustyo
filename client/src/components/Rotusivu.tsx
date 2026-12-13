import { Link, useParams } from "react-router";
import type { ApiData } from "../App";
import type { Rotu } from "../types/rotu";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import alkukirjain from "../methods/alkukirjain";
import ContentCutRoundedIcon from '@mui/icons-material/ContentCutRounded';
import PetsRoundedIcon from '@mui/icons-material/PetsRounded';
import EscalatorWarningRoundedIcon from '@mui/icons-material/EscalatorWarningRounded';
import ElectricBoltRoundedIcon from '@mui/icons-material/ElectricBoltRounded';

interface Props {
    setApiData: Dispatch<SetStateAction<ApiData>>;
    valittuRotu: Rotu;
    setValittuRotu: Dispatch<SetStateAction<Rotu>>;
}

const API_URL = "/api/rotu";
const SUOSIKIT_URL = "/api/suosikit";

function Rotusivu(props : Props) {
    const { id } = useParams();
    const [suosikit, setSuosikit] = useState<number>(0);

    const haeTiedot = async() => {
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
    }

    const haeSuosikkienMaara = async() => {
        try {
            const yhteys = await fetch(`${SUOSIKIT_URL}/${props.valittuRotu.id}`)
            if(yhteys.ok) {
                const data = await yhteys.json();
                setSuosikit(data.maara);
            }
        } catch {
            console.log("Suosikkeja ei löytynyt");
        }
    }

    useEffect(() => {
        haeTiedot();
    }, [])

    useEffect(() => {
        if (props.valittuRotu.id) {
            haeSuosikkienMaara();
        }
    }, [props.valittuRotu.id]);

    return (
        <>
            <Button component={Link} to="/">Palaa aloitusnäkymään</Button>
            <Stack sx={{alignItems: "center", gap: "16px"}} spacing={2}>
                <Typography variant="h4">{alkukirjain(props.valittuRotu.nimi)}</Typography>
                <Box component="img" src={`/images/${props.valittuRotu.kuva}`}
                sx={{maxWidth: "300px", maxHeight: "500px"}}/>
                <Stack direction="row" spacing={2}>
                    <Stack direction="column" sx={{alignItems: "center", gap: "6px"}}>
                        <ElectricBoltRoundedIcon sx={{fontSize: "40px"}}/>
                        <Typography variant="caption">Energisyys</Typography>
                        <Typography variant="subtitle2">{props.valittuRotu.energisyys}</Typography>
                    </Stack>
                    <Stack direction="column" sx={{alignItems: "center", gap: "6px"}}>
                        <PetsRoundedIcon sx={{fontSize: "40px"}}/>
                        <Typography variant="caption">Koulutettavuus</Typography>
                        <Typography variant="subtitle2">{props.valittuRotu.koulutettavuus}</Typography>
                    </Stack>
                    <Stack direction="column" sx={{alignItems: "center", gap: "6px"}}>
                        <ContentCutRoundedIcon sx={{fontSize: "40px"}}/>
                        <Typography variant="caption">Turkinhoito</Typography>
                        <Typography variant="subtitle2">{props.valittuRotu.turkinhoito}</Typography>
                    </Stack>
                    <Stack direction="column" sx={{alignItems: "center", gap: "6px"}}>
                        <EscalatorWarningRoundedIcon sx={{fontSize: "40px"}}/>
                        <Typography variant="caption">Lapsiystävällisyys</Typography>
                        <Typography variant="subtitle2">{props.valittuRotu.lapsiystavallisyys}</Typography>
                    </Stack>
                </Stack>
                <Typography>{props.valittuRotu.kuvaus}</Typography>
                <Typography>{suosikit} suosikkia</Typography>
            </Stack>
        </>
    )
}

export default Rotusivu
