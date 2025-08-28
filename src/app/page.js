"use client"; // top to the file

import dynamic from "next/dynamic";

import MainFilters from "@/components/MainFilters"
import ResultsBar from "@/components/ResultsBar"
import DetailsBar from "@/components/DetailsBar"
import TopBar from "@/components/TopBar"
// import MapComponent from "@/components/MapComponent"

import { useState } from "react";
import { createTheme } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';

import styles from "@/app/constants/style";

const DynamicMap = dynamic(() => import("@/components/MapComponent"), { ssr: false });

export default function Home() {

  const [results, setResults] = useState(null);
  const [isResultsShowing, setIsResultsShowing] = useState(true);
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [numTimesFiltersLaunched, setNumTimesFiltersLaunched] = useState(0);

  const theme = createTheme({
    components: {
      MuiTypography: {
        styleOverrides: {
          h1: {
            color: styles["black"],
            fontSize: "32px",
          },
          h2: {
            color: styles["lightBlack"],
            fontSize: "18px",
          },
          h3: {
            color: styles["black"],
            fontSize: "16px",
            fontWeight: "bold"
          },
          body: {
            color: styles["black"],
            fontSize: "14px",
          },
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            color: "white",
            backgroundColor: styles["blue"],
            border: `1px solid ${styles["blue"]}`,
            "&:hover": {
                color: styles["blue"],
                backgroundColor: "white",
            },
          },
        },
      },
    }
  });
  
  return (
    <ThemeProvider theme={theme}>
      <title>Jax to the Max</title>
      <TopBar
        setIsShowing={setResults}
        setNumTimesFiltersLaunched={setNumTimesFiltersLaunched}
      />
      <ResultsBar
        results={results}
        isShowing={isResultsShowing}
        setIsShowing={setIsResultsShowing}
        setHoveredRegion={setHoveredRegion}
        setSelectedRegion={setSelectedRegion}
      />
      <DetailsBar
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      <MainFilters
        results={results}
        setResults={setResults}
        numTimesLaunched={numTimesFiltersLaunched}
      />
      <DynamicMap
      hoveredRegion={hoveredRegion}
      selectedRegion={selectedRegion}
        setHoveredRegion={setHoveredRegion}
        setSelectedRegion={setSelectedRegion}
      />
    </ThemeProvider>
  );
}
