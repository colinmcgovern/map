import React from "react";
import { Stack, Button } from "@mui/material";
import style from "@/app/constants/style";

export default function TopBar({ setIsShowing, setNumTimesFiltersLaunched }) {
    return (
        <Stack
            direction="column"
            alignItems="center"
            justifyContent="flex-start"
            sx={{
                left: 0,
                top: 0,
                width: "100vw",
                height: "32px",
                position: "fixed",
                zIndex: 1300, // Added zIndex to ensure it stays on top
                padding: "16px",
                
            }}
        >
            <Button
                variant="contained"
                onClick={() => {
                    setIsShowing(null)
                    setNumTimesFiltersLaunched((prev) => prev + 1);
                }}
            >
                Change Filter(s)
            </Button>
        </Stack>
    );
}