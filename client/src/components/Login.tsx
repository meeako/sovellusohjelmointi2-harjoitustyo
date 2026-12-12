import { Alert, Button, Dialog, FormControl, Stack, TextField } from "@mui/material"
import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react"
import type { LoginTiedot } from "../App";

interface Lomaketiedot {
    tunnus?: string;
    salasana?: string;
}

interface Props {
    loginIkkuna: boolean,
    setLoginIkkuna: Dispatch<SetStateAction<boolean>>;
    loginTiedot: LoginTiedot;
    setLoginTiedot: Dispatch<SetStateAction<LoginTiedot>>;
}

interface LoginVirheet extends Lomaketiedot {}

const API_URL = "api/auth/login";

function Login(props : Props) {
    const [virheet, setVirheet] = useState<LoginVirheet>({});
    const [virheViesti, setVirheViesti] = useState<string>();
    const [lomaketiedot, setLomaketiedot] = useState<Lomaketiedot>({
        tunnus: "",
        salasana: ""
    })

    const kirjaudu = async (e : FormEvent<HTMLFormElement>) : Promise<void> => {
        e.preventDefault();
        if(!lomaketiedot.tunnus || lomaketiedot.tunnus.trim() === "") {
            setVirheet((edellinen) => ({...edellinen, tunnus: "Virheellinen käyttäjätunnus"}));
        }

        if(!lomaketiedot.salasana || lomaketiedot.salasana.trim() === "") {
            setVirheet((edellinen) => ({...edellinen, salasana: "Virheellinen salasana"}));
        }

        try {
            const yhteys = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    tunnus: lomaketiedot.tunnus,
                    salasana: lomaketiedot.salasana
                }),
            });

            if(yhteys.ok) {
                let data = await yhteys.json();
                props.setLoginTiedot({
                    token: data.token,
                    rooli: data.kayttaja.rooli,
                })
                localStorage.setItem("token", data.token);
                localStorage.setItem("rooli", data.kayttaja.rooli);
                props.setLoginIkkuna(false);
            } else {
                let viesti: string = "";
                switch(yhteys.status) {
                    case 400:
                        viesti = "Virhe pyynnön tiedoissa";
                        break;
                    case 401:
                        viesti = "Käyttäjää ei löydy";
                        break;
                    default:
                        viesti = "Odottamaton virhe palvelimella";
                        break;
                }
                setVirheViesti(viesti);
            }
        } catch {
            setVirheViesti("Palvelimeen ei saatu yhteyttä")
        }
    }

    return (
        <>
            <Dialog open={props.loginIkkuna}>
            {virheViesti && (<Alert severity="error" onClose={() => setVirheViesti("")}>{virheViesti}</Alert>)}
                <form onSubmit={kirjaudu}>
                    <Stack direction="row" spacing={2} sx={{margin: "16px"}}>
                        <FormControl sx={{flex: 1}}>
                            <TextField label="Käyttäjätunnus" helperText={virheet.tunnus} required
                                onChange={(e) => {
                                    setLomaketiedot((edellinen) => ({
                                        ...edellinen, tunnus: e.target.value
                                    }));
                                }}/>
                        </FormControl>
                        <FormControl sx={{flex: 1}}>
                            <TextField label="Salasana" type="password" required
                            onChange={(e) => {
                                setLomaketiedot((edellinen) => ({
                                    ...edellinen, salasana: e.target.value
                                }));
                            }}/>  
                        </FormControl>
                        <Button type="submit" variant="contained">Kirjaudu</Button>
                    </Stack>
                </form>
            </Dialog>
        </>
    )
}

export default Login