import { type Metodi } from "../types/metodi";
import { type Rotu } from "../types/rotu";
import { type Haku } from "../types/haku";
import { Box, Button, Dialog, Typography } from "@mui/material";
import { type Dispatch, type SetStateAction } from "react";
import CloseIcon from '@mui/icons-material/Close';

interface Props {
    apiKutsu: (
        metodi?: Metodi,
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ) => Promise<void>;
    valittuRotu: number | undefined;
    setValittuRotu: Dispatch<SetStateAction<number | undefined>>;
    avaa: boolean;
    setAvaa: Dispatch<SetStateAction<boolean>>;
}

function PoistaRotu(props :  Props) {
    const poistaTiedot = async (id : number | undefined) => {
        if(id == undefined) return;
        await props.apiKutsu("DELETE", undefined, id, undefined);
        props.setValittuRotu(undefined);
        props.setAvaa(false);
    }

    const suljeIkkuna = () => {
        props.setAvaa(false);
        props.setValittuRotu(undefined);
    }

    return (
        <>
            <Dialog open={props.avaa} onClick={() => props.setAvaa(false)} sx={{margin: "20px"}}>
                <Button onClick={() => suljeIkkuna()} sx={{justifyContent: "flex-end"}}>
                    <CloseIcon/>
                </Button>
                <Box sx={{margin: "20px", justifyContent: "center"}}>
                    <Typography variant="subtitle2">Haluatko varmasti poistaa rodun tiedot pysyvästi?</Typography>
                    <Button variant="contained" onClick={() => 
                        poistaTiedot(props.valittuRotu)} sx={{marginTop: "8px"}}>
                        Poista tiedot
                    </Button>
                </Box>
            </Dialog>
        </>
    )

}

export default PoistaRotu;