import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';

import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

import Result from "@/components/Result"

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

import Image from 'next/image';

import styles from "@/app/constants/style";

import foodImage from "../../public/images/food.png";

export default function ResultsBar({
    results,
    isShowing,
    setIsShowing,
    setHoveredRegion,
    setSelectedRegion,
}) {
    return (
        <>
            {
                isShowing === false ? (
                    <Box
                        sx={{
                            width: "64px",
                            height: "64px",
                            backgroundColor: styles["lightGrey"],
                            color: styles["black"],
                            position: "absolute",
                            top: "calc(50% - 32px)",
                            left: "16px",
                            borderRadius: "50%",
                            display: "flex",
                            zIndex: 1300, // Added zIndex to ensure it stays on top
                            border: `1px solid ${styles["darkGrey"]}`,
                        }}
                        onClick={() => setIsShowing(!isShowing)}
                    >
                        <KeyboardArrowRightIcon sx={{ width: "100%", height: "100%"}}/>
                    </Box>
                ) : (
                    <Box
                        sx={{
                            left: 0,
                            top: 0,
                            height: "100vh",
                            width: "400px",
                            position: "fixed",
                            zIndex: 1300, // Added zIndex to ensure it stays on top
                        }}
                    >
                        <Box
                            sx={{
                                width: "64px",
                                height: "64px",
                                color: styles["black"],
                                backgroundColor: styles["lightGrey"],
                                position: "fixed",
                                top: "calc(50% - 32px)",
                                left: "calc(400px - 64px/2)",
                                borderRadius: "50%",
                                display: "flex",
                                border: `1px solid ${styles["darkGrey"]}`,
                            }}
                            onClick={() => setIsShowing(!isShowing)}
                        >
                            <KeyboardArrowLeftIcon sx={{ width: "100%", height: "100%"}}/>
                        </Box>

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
                                overflowY: "auto", // Added to make it scrollable
                            }}
                        >
                            <Typography variant="h1" sx={{ textAlign: "left !important" }}>
                                Best Matches
                            </Typography>
                            {
                                results && results.map((result, index) => (
                                    <Result
                                        key={index}
                                        result={result}
                                        rank={index+1}
                                        setHoveredRegion={setHoveredRegion}
                                        setSelectedRegion={setSelectedRegion}
                                    />
                                ))
                            }
                        </Stack>
                        
                    </Box>
                )
            }
        </>
    );
}