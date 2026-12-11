import type { Haku } from "./Rotulista";
import type { Rotu } from "../types/rotu";
import type { Metodi } from "./Rotulista";
import { useState, type FormEvent } from "react";
import { IconButton, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        haku?: Haku
    ) => Promise<void>;
}

function Rotuhaku(props : Props) {
    const [hakuarvo, setHakuarvo] = useState<Haku>({
        nimi: "",
        koko: "",
        roturyhma: ""
    });
    
    const [valittuNimi, setValittuNimi] = useState<string>("");
    const [valittuKoko, setValittuKoko] = useState<string>("");
    const [valittuRyhma, setValittuRyhma] = useState<string>("");

        const haeRodut = (e : FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const uusiHaku = {
                nimi: valittuNimi,
                koko: valittuKoko,
                roturyhma: valittuRyhma
            }
            setHakuarvo(uusiHaku);
            props.apiKutsu("GET", undefined, uusiHaku);
        }
    
        const tyhjennaHaku = () => {
            setValittuNimi("");
            setValittuKoko("");
            setValittuRyhma("");
    
            setHakuarvo({
                nimi: "",
                koko: "",
                roturyhma: ""
            })
    
            props.apiKutsu();
        }
    return (
        <Stack sx={{gap: "10px", maxWidth: "300px"}}>
            <form onSubmit={haeRodut}>
                <Stack direction="column" sx={{gap: "10px"}}>
                    <Typography variant="caption">Hae rotua nimellä</Typography>
                    <TextField label="Rodun nimi" onChange={e => setValittuNimi((e.target.value).toLowerCase())}/>
                    <Typography variant="caption">Hae rotua koon tai roturyhmän perusteella</Typography>
                    <Select onChange={e => setValittuKoko(e.target.value)} value={valittuKoko} label="Hae rodun koolla">
                        <MenuItem value="pieni">Pieni</MenuItem>
                        <MenuItem value="keskikokoinen">Keskikokoinen</MenuItem>
                        <MenuItem value="suuri">Suuri</MenuItem>
                        <MenuItem value="jättikokoinen">Jättikokoinen</MenuItem>
                    </Select>
                    <Select onChange={e => setValittuRyhma(e.target.value)} value={valittuRyhma} label="Hae roturyhmällä">
                        <MenuItem value="seurakoirat">Seurakoirat</MenuItem>
                        <MenuItem value="">Paimenkoirat</MenuItem>
                        <MenuItem value="noutajat">Noutajat</MenuItem>
                        <MenuItem value="terrierit">Terrierit</MenuItem>
                        <MenuItem value="pystykorvat">Pystykorvat</MenuItem>
                        <MenuItem value="pohjoiset rekikoirat">Pohjoiset rekikoirat</MenuItem>
                    </Select>
                    <Stack direction="row">
                        <IconButton type="submit" sx={{width: "50%"}}><SearchIcon/></IconButton>
                        <IconButton onClick={tyhjennaHaku} sx={{width: "50%"}}><ClearIcon/></IconButton>
                    </Stack>
                </Stack>
            </form>
        </Stack>
    )
}

export default Rotuhaku;