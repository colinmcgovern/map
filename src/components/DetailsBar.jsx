import Typography from '@mui/material/Typography';

import CloseIcon from '@mui/icons-material/Close';

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import Image from 'next/image';

import styles from "@/app/constants/style";

import beachImage from "../../public/images/sunset.webp";

export default function DetailsBar({
    selectedRegion,
    setSelectedRegion,
}) {

    return (
        <>
            {
                selectedRegion !== null && (
                    <Box
                        sx={{
                            top: 0,
                            right: 0,
                            height: "100vh",
                            width: "400px",
                            position: "fixed",
                            zIndex: 1300, // Added zIndex to ensure it stays on top
                        }}
                    >
                        <Stack
                            direction="column"
                            spacing={2}
                            sx={{
                                width: "400px",
                                height: "100%",
                                padding: "1rem",
                                display: "flex",
                                justifyContent: "top",
                                alignItems: "center",
                                backgroundColor: styles["white"],             
                            }}
                        >
                            <Button
                                onClick={() => setSelectedRegion(null)}
                                sx={{
                                    color: styles["black"],
                                    position: "absolute",
                                    top: 0,
                                    right: 0,
                                    backgroundColor: "white",
                                    border: 0,
                                    "&:hover": {
                                        color: styles["blue"],
                                        backgroundColor: "white",
                                        
                                    },
                                }}
                            >
                                <CloseIcon />
                            </Button>
                            
                            <Typography variant="h1" sx={{ textAlign: "left !important" }}>
                                {selectedRegion.properties.neighborhoods[0].neighborhood}
                            </Typography>
                            <Image src={beachImage} alt="neighboorhood" width={300} height={200} />
                            <Stack sx={{ textAlign: "left"}} spacing={2}>
                                <Typography variant="h3">
                                    Median Income: ${Math.round(selectedRegion.properties.median_income)}
                                </Typography>
                                <Typography variant="h3">
                                    Median Rent: ${Math.round(selectedRegion.properties.median_rent)}
                                </Typography>
                                <Typography variant="h3">
                                    {Math.round(selectedRegion.properties.pct_poverty)}% of the population in this region lives in poverty.
                                </Typography>
                            </Stack>
                        </Stack>
                        
                    </Box>
                )
            }
        </>
    );
}