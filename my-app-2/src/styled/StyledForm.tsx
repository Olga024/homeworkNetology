import { styled } from "@mui/material";

export const StyledForm = styled("div")({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    "& > *": {
        marginBottom:'25px !important'
    }

});