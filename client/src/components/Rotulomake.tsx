import { Box, Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material"
import { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { Link } from "react-router"

interface Props {
    lahetaLomake: (e: FormEvent<HTMLFormElement>) => void;
    valittuNimi: string;
    setValittuNimi: Dispatch<SetStateAction<string>>;
    valittuKoko: string;
    setValittuKoko: Dispatch<SetStateAction<string>>;
    valittuRyhma: string;
    setValittuRyhma: Dispatch<SetStateAction<string>>;
    valittuEnergisyys: number;
    setValittuEnergisyys: Dispatch<SetStateAction<number>>;
    valittuKoulutettavuus: number;
    setValittuKoulutettavuus: Dispatch<SetStateAction<number>>;
    valittuTurkinhoito: number;
    setValittuTurkinhoito: Dispatch<SetStateAction<number>>;
    valittuLapsiystavallisyys: number;
    setValittuLapsiystavallisyys: Dispatch<SetStateAction<number>>;
    valittuKuvaus: string;
    setValittuKuvaus: Dispatch<SetStateAction<string>>;
}

function Rotulomake(props : Props) {
    return (
        <Box sx={{maxWidth: "500px"}}>
            <Button component={Link} to="/">Palaa aloitusnäkymään</Button>
            <form onSubmit={props.lahetaLomake}>
                <Stack spacing={2}>
                    <TextField label="Nimi" value={props.valittuNimi} fullWidth sx={{flex: 2}}
                    onChange={e => props.setValittuNimi(e.target.value)}/>
                    <Stack spacing={2} sx={{width: "100%"}} direction="row">
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Valitse roturyhmä</InputLabel>
                            <Select value={props.valittuRyhma} onChange={e => props.setValittuRyhma(e.target.value)}>
                                    <MenuItem value="seurakoirat">Seurakoirat</MenuItem>
                                    <MenuItem value="paimenkoirat">Paimenkoirat</MenuItem>
                                    <MenuItem value="noutajat">Noutajat</MenuItem>
                                    <MenuItem value="terrierit">Terrierit</MenuItem>
                                    <MenuItem value="pystykorvat">Pystykorvat</MenuItem>
                                    <MenuItem value="pohjoiset rekikoirat">Pohjoiset rekikoirat</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Valitse kokoluokka</InputLabel>
                            <Select value={props.valittuKoko} onChange={e => props.setValittuKoko(e.target.value)}>
                                <MenuItem value="pieni">Pieni</MenuItem>
                                <MenuItem value="keskikokoinen">Keskikokoinen</MenuItem>
                                <MenuItem value="suuri">Suuri</MenuItem>
                                <MenuItem value="jättikokoinen">Jättikokoinen</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                    <Stack spacing={2} sx={{width: "100%"}} direction="row">
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Energisyys (1-5)</InputLabel>
                            <Select label="Energisyys" value={props.valittuEnergisyys} 
                            onChange={e => props.setValittuEnergisyys(e.target.value)}>
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                                <MenuItem value={3}>3</MenuItem>
                                <MenuItem value={4}>4</MenuItem>
                                <MenuItem value={5}>5</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Koulutettavuus (1-5)</InputLabel>
                            <Select label="Koulutettavuus" value={props.valittuKoulutettavuus}
                            onChange={e => props.setValittuKoulutettavuus(e.target.value)}>
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                                <MenuItem value={3}>3</MenuItem>
                                <MenuItem value={4}>4</MenuItem>
                                <MenuItem value={5}>5</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                    <Stack spacing={2} sx={{width: "100%"}} direction="row">
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Turkinhoidon tarve (1-5)</InputLabel>
                            <Select label="Turkinhoito" value={props.valittuTurkinhoito}
                            onChange={e => props.setValittuTurkinhoito(e.target.value)}>
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                                <MenuItem value={3}>3</MenuItem>
                                <MenuItem value={4}>4</MenuItem>
                                <MenuItem value={5}>5</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl sx={{flex: 1}}>
                            <InputLabel>Lapsiystävällisyys (1-5)</InputLabel>
                            <Select label="Lapsiystävällisyys" value={props.valittuLapsiystavallisyys}
                            onChange={e => props.setValittuLapsiystavallisyys(e.target.value)}>
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                                <MenuItem value={3}>3</MenuItem>
                                <MenuItem value={4}>4</MenuItem>
                                <MenuItem value={5}>5</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                    <TextField label="Lyhyt kuvaus rodusta" value={props.valittuKuvaus} fullWidth
                    onChange={e => props.setValittuKuvaus(e.target.value)}/>
                    <Button variant="contained" type="submit">Tallenna</Button>
                </Stack>
            </form>
        </Box>
    )
}

export default Rotulomake