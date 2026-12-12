import { Alert, Button, Container } from "@mui/material";
import Rotulista from "./Rotulista";
import { Link } from "react-router";
import type { Metodi } from "../types/metodi";
import type { Rotu } from "../types/rotu";
import type { Haku } from "../types/haku";
import type { ApiData } from "../App";
import type { Dispatch, SetStateAction } from "react";

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    apiData: ApiData;
    viesti?: string;
    valittuRotu: Rotu;
    setValittuRotu: Dispatch<SetStateAction<Rotu>>;
}

function Aloitus(props : Props) {
    return (
        <Container sx={{justifyContent: "center"}}>
            <Button component={Link} to="/lisaa" variant="contained">
                Lisää uusi rotu
            </Button>
            {props.viesti !== undefined && (<Alert severity="success">{props.viesti}</Alert>)}
            <Rotulista apiData={props.apiData} apiKutsu={props.apiKutsu} valittuRotu={props.valittuRotu}
            setValittuRotu={props.setValittuRotu}/>
        </Container>
    )
}

export default Aloitus;