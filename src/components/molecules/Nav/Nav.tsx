import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Container,
  Button,
} from "@mui/material";


import type { IGenreType } from "../../../shared/types";
import { useState } from "react";

interface INavGenreType {
  genres: Array<IGenreType>;
}

export const Nav = ({ genres }: INavGenreType) => {
  const [text, setText ] = useState("");

  console.log(text)

  return (
    <AppBar position="static" sx={{backgroundColor: "black"}}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          ></Typography>

          <Box
            sx={{
              padding: "10px",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              justifyContent: "space-between",
            }}
          >
              {genres.map((genre) => (
              <Box key={genre.id}>
                <Button color='error' variant="contained">
                  {genre.name}
                </Button>
              </Box>
            ))}
          </Box>
          <input type="text"
           name="" id=""
           value={text}
           onChange={(e) => setText(e.target.value)}
           />
        </Toolbar>
      </Container>
    </AppBar>
  );
};
