import { useState, type Dispatch, type SetStateAction } from "react";
import type { Rotu } from "../types/rotu"
import { Alert, Avatar, List, ListItem, ListItemAvatar, 
    ListItemButton, ListItemText, Stack} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import alkukirjain from "../methods/alkukirjain";
import Rotuhaku from './Rotuhaku';
import PoistaRotu from "./PoistaRotu";
import type { Metodi } from "../types/metodi";
import type { Haku } from "../types/haku";
import { Link } from "react-router";
import type { LoginTiedot } from "../App";
import SuosikkiPainike from "./SuosikkiPainike";
import type Suosikki from "../types/suosikki";

interface ApiData {
    rodut: Rotu[];
    virhe: string;
}

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    apiData: ApiData;
    valittuRotu: Rotu;
    setValittuRotu: Dispatch<SetStateAction<Rotu>>;
    loginTiedot: LoginTiedot;
    suosikit: Suosikki[];
    setSuosikit: Dispatch<SetStateAction<Suosikki[]>>;
    lisaaSuosikkeihin: (rotuId: number) => Promise<void>;
    poistaSuosikki: (rotuId: number) => Promise<void>;
}

function Rotulista(props : Props) {
    const [avaa, setAvaa] = useState<boolean>(false);
    const [valittuRotu, setValittuRotu] = useState<number | undefined>(undefined);

    const avaaIkkuna = (id : number) => {
        setAvaa(true);
        setValittuRotu(id);
    }

    return (
        <>
            <Rotuhaku apiKutsu={props.apiKutsu}/>
            {props.apiData.virhe !== "" && (<Alert severity="error">{props.apiData.virhe}</Alert>)}
            <List sx={{maxWidth: "500px"}}>
                {props.apiData.rodut.map((rotu : Rotu) => {
                    return (
                        <>
                            <ListItem key={rotu.id}>
                                <ListItemButton component={Link} to={`/${rotu.id}`}>
                                    <ListItemAvatar>
                                        <Avatar alt={`${rotu.nimi}`} src={`/images/${rotu.kuva}`}/>
                                    </ListItemAvatar>
                                    <ListItemText primary={alkukirjain(rotu.nimi)} secondary={alkukirjain(rotu.roturyhma)}/>
                                </ListItemButton>
                                {props.loginTiedot.rooli !== undefined && (
                                    <SuosikkiPainike suosikit={props.suosikit} setSuosikit={props.setSuosikit}
                                        lisaaSuosikkeihin={props.lisaaSuosikkeihin} poistaSuosikki={props.poistaSuosikki}
                                        rotuId={rotu.id}/>
                                )}
                                {props.loginTiedot.rooli === "admin" && (
                                    <Stack sx={{width: "40px", justifyContent: "flex-end"}}>
                                        <ListItemButton component={Link} to={`/${rotu.id}/muokkaa`}>
                                            <EditIcon/>
                                        </ListItemButton>
                                        <ListItemButton onClick={() => avaaIkkuna(rotu.id)}><DeleteIcon/></ListItemButton>
                                    </Stack>
                                )}
                            </ListItem>
                        </>
                    )
                })}
            <PoistaRotu apiKutsu={props.apiKutsu} avaa={avaa} setAvaa={setAvaa} 
                valittuRotu={valittuRotu} setValittuRotu={setValittuRotu}/>
            </List>
        </>
    )
}

export default Rotulista