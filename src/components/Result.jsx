import Typography from '@mui/material/Typography';

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

import Image from 'next/image';
import beachImage from "../../public/images/sunset.webp";

import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

import style from "@/app/constants/style"; 

import statesData from "@/app/constants/duval.js";

export default function Result({
    rank,
    result,
    setHoveredRegion,
    setSelectedRegion,
}) {

    const matches = ["Average Age","Median Income","Avg. Education", "Number of Children", "Schools", "Hobbies"]

    return (
        <>
            {
                result && (
                    <Stack direction="column" alignItems="center" sx={{padding: "16px", border: '1px solid '+style["lightGrey"],  '&:hover': { 
                                            boxShadow: '0px 4px 10px '+style["blue"], 
                                            cursor: 'pointer' 
                                        } }}
                        onMouseEnter={() => {
                            const region = statesData.features.find(feature => feature.properties.neighborhoods[0].neighborhood === result.name);
                            setHoveredRegion(region);
                        }}
                        onMouseLeave={() => {
                            setHoveredRegion(null);
                        }}
                        onClick={() => {
                            const region = statesData.features.find(feature => feature.properties.neighborhoods[0].neighborhood === result.name);
                            setSelectedRegion(region);
                        }}                    
                    >
                        <Typography variant="h2" sx={{ textAlign: "left !important" }}>
                            {rank}. {result?.name}
                        </Typography>
                        <Image src={beachImage} alt="neighboorhood" width={300} height={200} />
                        <br/>
                        {
                            matches.map((x, index) =>
                                ( <Stack key={index} direction="row" sx={{ textAlign: "left" }} spacing={2}>
                                    {
                                            rank % (index + 1) === 0 || rank % (index + 1) === 1 ? (
                                                <CheckIcon sx={{ marginRight: "8px", color: style["green"] }} />
                                            ) : (
                                                <CloseIcon sx={{ marginRight: "8px", color: style["red"] }} />
                                            )
                                    }
                                    <Typography variant="h3">{x}</Typography>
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