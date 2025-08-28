import Image from 'next/image';

import { useState, useEffect } from "react";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import React from "react";
import Dialog from "@mui/material/Dialog";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import Slider from "@mui/material/Slider";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";

import style from "@/app/constants/style";

import logoImage from "../../public/images/logo_new_color.png";

export default function mainFilters({
    results,
    setResults,

    numTimesLaunched,
}){
    const ITEM_HEIGHT = 48;
    const ITEM_PADDING_TOP = 8;
    const MenuProps = {
        PaperProps: {
            style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
            },
        },
    };

    const [levels, setLevels] = React.useState([]);
    const [funs, setFuns] = React.useState([]);

    const handleLevelChange = (event) => {
      const {
        target: { value },
      } = event;
      setLevels(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value,
      );
    };

    const handleFunChange = (event) => {
        const {
          target: { value },
        } = event;
        setFuns(
          // On autofill we get a stringified value.
          typeof value === 'string' ? value.split(',') : value,
        );
      };

    const [numRequested, setNumRequested] = useState(0)
    const [incomeLow, setIncomeLow] = useState(0)
    const [incomeHigh, setIncomeHigh] = useState(0)
    useEffect(() => {
        fetch('https://dx77bhqunmblbyoaxsdjli5a6m0whtuz.lambda-url.us-east-1.on.aws/search?incomeLow='+incomeLow+"&incomeHigh="+incomeHigh)
            .then((data) => {
                console.log('Success:', data);
                data.json().then((jsonData) => {
                    console.log('Parsed JSON:', jsonData);
                    setResults(jsonData.bestMatches)
                })
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, [numRequested])

    console.log("results")
    console.log(results)

    return (
        <Dialog
            maxWidth="xl"
            fullWidth={true}
            open={results === null || results === undefined}
            onClose={() => results(null)}
        > 
            <Stack
                direction="row"
                alignItems="center"
                justifyItems="flex-end"
                sx={{
                    height: "100%",
                    display: "flex",
                }}
            >
                <Stack
                    direction="column"
                    spacing={3}
                    sx={{ width: "100%", padding: "2rem" }}
                    alignItems="center"
                    justifyContent="center"
                >
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "center"}}>
                        <Image src={logoImage} alt="neighboorhood" width={150}/>
                        <Typography variant="h1" sx={{ fontSize: "64px" }}>
                            <b>Jax to<br/>the Max</b>
                        </Typography>
                    </Stack>
                    <Typography variant="h1">
                        {
                            numTimesLaunched === 0 ? (
                                <>Nice to meet you! 😎</>
                            ) : (
                                <>Feel free to adjust filters! 🍹</>
                            )
                        }
                    </Typography>
                    
                    <Typography variant="h2">
                        Enter your information below and we'll find the best places so you can live <b>Jax to the Max!</b>
                    </Typography>
                    <Stack direction="row" alignItems="space-between" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            How old are you?
                        </Typography>
                        <Slider
                            valueLabelDisplay="auto"
                            min={0}
                            max={99}
                            marks={[
                                { value: 0, label: "0" },
                                { value: 99, label: "99+" },
                            ]}
                            sx={{ width: "40%" }}
                        />
                    </Stack>
                    <Stack direction="row" alignItems="space-between" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            What is your median household income?
                        </Typography>
                        <Slider
                            valueLabelDisplay="auto"
                            min={0}
                            max={500000}
                            marks={[
                                { value: 0, label: "$0" },
                                { value: 500000, label: "$500,000+" },
                            ]}
                            sx={{ width: "40%" }}
                            onChange={(e, value) => {
                                setIncomeLow(Number(value) * 0.9)
                                setIncomeHigh(Number(value) * 1.1)
                            }}
                        />
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            What is your level of education?
                        </Typography>
                        <Select
                            defaultValue=""
                            displayEmpty
                            sx={{ width: "40%" }}
                        >
                            <MenuItem value="" disabled>
                                Select Education Level
                            </MenuItem>
                            <MenuItem value="someHighSchool">Some High School</MenuItem>
                            <MenuItem value="highSchoolDiploma">High School Diploma</MenuItem>
                            <MenuItem value="someCollege">Some College</MenuItem>
                            <MenuItem value="associateDegree">Associate Degree</MenuItem>
                            <MenuItem value="bachelorDegree">Bachelor's Degree</MenuItem>
                            <MenuItem value="masterDegree">Master's Degree</MenuItem>
                            <MenuItem value="phd">PhD</MenuItem>
                        </Select>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            How many children do you have?
                        </Typography>
                        <TextField sx={{ width: "40%" }}
                            label="Enter # of children"
                        />
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            What are the school level(s) of your children?
                        </Typography>
                        <Select
                            labelId="label1"
                            id="checkbox1"
                            multiple
                            value={levels}
                            onChange={handleLevelChange}
                            input={<OutlinedInput label="Tag" />}
                            renderValue={(selected) => selected.join(', ')}
                            MenuProps={MenuProps}
                            sx={{ width: "40%" }}
                        >
                            {["Before School", "Elementary", "Middle", "High", "College/Moved Out"].map((label) => (
                                <MenuItem key={label} value={label}>
                                    <Checkbox checked={levels.includes(label)}/>
                                    {label}
                                </MenuItem>
                            ))}
                        </Select>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} justifyContent="space-between" sx={{ width: "45%"}}>
                        <Typography variant="h3">
                            What do you like to do for fun?
                        </Typography>
                        <Select
                            labelId="label1"
                            id="checkbox1"
                            multiple
                            value={funs}
                            onChange={handleFunChange}
                            input={<OutlinedInput label="Tag" />}
                            renderValue={(selected) => selected.join(', ')}
                            MenuProps={MenuProps}
                            sx={{ width: "40%" }}
                        >
                            {[
                                "Board game cafes",
                                "Fishing",
                                "Go to bars",
                                "Go to beach",
                                "Golf",
                                "Hike",
                                "Rock climbing",
                                "Watch sports",
                            ].map((label) => (
                                <MenuItem key={label} value={label}>
                                    <Checkbox  checked={funs.includes(label)}/>
                                    {label}
                                </MenuItem>
                            ))}
                        </Select>
                    </Stack>
                    <Button
                        onClick={() => setNumRequested((prev) => prev + 1)}
                    >
                        Find my top neighboorhoods
                    </Button>
                </Stack>
            </Stack>
        </Dialog>
    )
}