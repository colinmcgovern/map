import Typography from '@mui/material/Typography';

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

import Image from 'next/image';
import beachImage from "../../public/images/beach.jpg";

import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

import style from "@/app/constants/style"; 

export default function Result({
    rank,
    result
}) {

    const matches = ["Average Age","Median Income","Avg. Education", "Number of Children", "Schools", "Hobbies"]

    return (
        <>
            {
                result && (
                    <Stack direction="column" alignItems="center">
                        <Typography variant="h1" sx={{ textAlign: "left !important" }}>
                            {rank}. {result?.name}
                        </Typography>
                        <Image src={beachImage} alt="neighboorhood" width={200} height={200} />
                        {
                            matches.map((x, index) =>
                                ( <Stack key={index} direction="row" sx={{ textAlign: "left" }} spacing={2}>
                                    {
                                            rank % (index + 1) === 0 ? (
                                                <CheckIcon sx={{ marginRight: "8px", color: style["green"] }} />
                                            ) : (
                                                <CloseIcon sx={{ marginRight: "8px", color: style["red"] }} />
                                            )
                                    }
                                    <Typography variant="h2">{x}</Typography>
                                </Stack>
                                )
                            )
                        }
                    </Stack>
                )
            }
        </>
    );
}