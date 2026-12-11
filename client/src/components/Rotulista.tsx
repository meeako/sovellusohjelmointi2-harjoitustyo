import { useEffect, useState } from "react";
import type { Rotu } from "../types/rotu"
import { Alert, Avatar, List, ListItem, ListItemAvatar, 
    ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import alkukirjain from "../methods/alkukirjain";
import Rotuhaku from './Rotuhaku';

interface ApiData {
    rodut: Rotu[];
    virhe: string;
}

export type Metodi = "GET" | "POST" | "PUT" | "DELETE";
const API_URL = "/api/rotu";

export interface Haku {
    nimi?: string;
    koko?: string;
    roturyhma?: string;
}

function Rotulista() {
    const [apiData, setApiData] = useState<ApiData>({
        rodut: [],
        virhe: "",
    })

    const apiKutsu = async (
        metodi: Metodi = "GET",
        rotu?: Rotu,
        haku?: Haku
    ): Promise<void> => {
        const params = new URLSearchParams();
        if(haku !== undefined && (haku?.nimi !== "" || haku?.roturyhma !== "" || haku?.koko !== "")) {
            if(haku.nimi !== "") {
                params.append("nimi", haku.nimi || "")
            }
            if(haku.koko != "") {
                params.append("koko", haku.koko || "")
            }
            if(haku.roturyhma !== "") {
                params.append("roturyhma", haku.roturyhma || "")
            }
        }

        let url = params ? `${API_URL}?${params.toString()}` : API_URL;

        try {
            const yhteys = await fetch(url);
            if(yhteys.ok) {
                const rodut: Rotu[] = await yhteys.json();
                if(rodut.length === 0) {
                    setApiData({
                        rodut: rodut,
                        virhe: "Ei tuloksia. Kokeile toista hakukriteeriä."
                    });
                } else {
                    setApiData({
                        rodut: rodut,
                        virhe: ""
                    });
                }
            } else {
                let viesti: string = "";
                switch(yhteys.status) {
                    case 400:
                        viesti = "Virhe pyynnön tiedoissa";
                        break;
                    default:
                        viesti = "Odottamaton virhe palvelimella";
                        break;
                }
                setApiData((edellinen : ApiData) => ({
                    ...edellinen,
                    virhe: viesti
                }))
            }
        } catch {
            setApiData((edellinen : ApiData) => ({
                ...edellinen,
                virhe: "Palvelimeen ei saada yhteyttä"
            }));
        }
    };

    useEffect(() => {
        apiKutsu();
    }, []);

    return (
        <>
            <Rotuhaku apiKutsu={apiKutsu}/>
            {apiData.virhe !== "" && (<Alert severity="error">{apiData.virhe}</Alert>)}
            <List>
                {apiData.rodut.map((rotu : Rotu) => {
                    return (
                        <ListItemButton>
                            <ListItem key={rotu.id}>
                                <ListItemAvatar>
                                    <Avatar alt={`${rotu.nimi}`} src={`/images/${rotu.kuva}`}/>
                                </ListItemAvatar>
                                <ListItemText primary={alkukirjain(rotu.nimi)} secondary={alkukirjain(rotu.roturyhma)}/>
                                <ListItemIcon><EditIcon/></ListItemIcon>
                                <ListItemIcon><DeleteIcon/></ListItemIcon>
                            </ListItem>
                        </ListItemButton>
                    )
                })}
            </List>
        </>
    )
}

export default Rotulista