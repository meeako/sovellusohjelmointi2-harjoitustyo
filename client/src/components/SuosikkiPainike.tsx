import FavoriteTwoToneIcon from '@mui/icons-material/FavoriteTwoTone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { IconButton } from '@mui/material';
import type Suosikki from '../types/suosikki';
import { type Dispatch, type SetStateAction } from 'react';

interface Props {
    suosikit: Suosikki[];
    setSuosikit: Dispatch<SetStateAction<Suosikki[]>>;
    lisaaSuosikkeihin: (rotuId: number) => Promise<void>;
    poistaSuosikki: (rotuId: number) => Promise<void>;
    rotuId: number;
}

function SuosikkiPainike(props : Props) {
    const onSuosikeissa = props.suosikit.some(suosikki => suosikki.rotuId === props.rotuId);

    return (
        <>
            {onSuosikeissa ? (
                <IconButton onClick={() => props.poistaSuosikki(props.rotuId)}>
                    <FavoriteIcon/>
                </IconButton>) :
                (<IconButton onClick={() => props.lisaaSuosikkeihin(props.rotuId)}>
                    <FavoriteTwoToneIcon/>
                </IconButton>)}
        </>
    )
}

export default SuosikkiPainike