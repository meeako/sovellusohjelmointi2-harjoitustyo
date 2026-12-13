import { Alert, Button, Stack } from "@mui/material";
import Rotulista from "./Rotulista";
import { Link } from "react-router";
import type { Metodi } from "../types/metodi";
import type { Rotu } from "../types/rotu";
import type { Haku } from "../types/haku";
import type { ApiData, LoginTiedot } from "../App";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import Login from "./Login";
import type Suosikki from "../types/suosikki";

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    apiData: ApiData;
    viesti?: string | undefined;
    setViesti: Dispatch<SetStateAction<string | undefined>>;
    valittuRotu: Rotu;
    setValittuRotu: Dispatch<SetStateAction<Rotu>>;
    loginTiedot: LoginTiedot;
    setLoginTiedot: Dispatch<SetStateAction<LoginTiedot>>;
    suosikit: Suosikki[];
    setSuosikit: Dispatch<SetStateAction<Suosikki[]>>;
    lisaaSuosikkeihin: (rotuId: number) => Promise<void>;
    poistaSuosikki: (rotuId: number) => Promise<void>;
}

function Aloitus(props : Props) {
    const [loginIkkuna, setLoginIkkuna] = useState<boolean>(false);

    const kirjauduUlos = () => {
        localStorage.clear();
        const uusiLoginTiedot : LoginTiedot = {
            token: "",
            rooli: undefined
        }
        props.setLoginTiedot(uusiLoginTiedot);
    }

    useEffect(() => {

    }, [props.loginTiedot])
    
    return (
        <Stack spacing={2} sx={{justifyContent: "center", maxWidth: "500px"}}>
            {props.loginTiedot.rooli === "admin" && (
                <Button component={Link} to="/lisaa" variant="contained">
                    Lisää uusi rotu
                </Button>
            )}
            {props.loginTiedot.rooli == undefined ? (
            <Button variant="contained" onClick={() => setLoginIkkuna(true)} sx={{maxWidth: "200px"}}>
                Kirjaudu Sisään
            </Button>
            ) : <Button variant="contained" onClick={() => kirjauduUlos()}>Kirjaudu ulos</Button>}
            <Login loginIkkuna={loginIkkuna} setLoginIkkuna={setLoginIkkuna}
            loginTiedot={props.loginTiedot} setLoginTiedot={props.setLoginTiedot}/>
            {props.viesti !== "" && (<Alert severity="success" onClose={() => props.setViesti("")}>
                {props.viesti}</Alert>)}
            <Rotulista apiData={props.apiData} apiKutsu={props.apiKutsu} valittuRotu={props.valittuRotu}
            setValittuRotu={props.setValittuRotu} loginTiedot={props.loginTiedot} suosikit={props.suosikit}
            setSuosikit={props.setSuosikit} lisaaSuosikkeihin={props.lisaaSuosikkeihin} poistaSuosikki={props.poistaSuosikki}/>
        </Stack>
    )
}

export default Aloitus;