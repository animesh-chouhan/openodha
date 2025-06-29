import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";

import Container from "@mui/material/Container";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";

import { defaultTheme } from "./components/theme";
import Navbar from "./components/navbar";
import Copyright from "./components/copyright";

import bg from "../public/background.jpg";

export default function Home() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Toaster />
      <div
        style={{
          // backgroundImage: `url(${bg.src})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right top",
          width: "100%",
          height: "100%",
          minHeight: "100vh",
        }}
      >
        <Navbar />
        <Container component="main" maxWidth="md">
          <CssBaseline />
          <Box
            sx={{
              marginTop: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "left",
              p: 2.2,
              // borderStyle: "solid",
              borderWidth: 1,
              borderRadius: 2,
              borderColor: "text.secondary",
              minHeight: "60vh",
            }}
          >
            <Typography
              variant="h3"
              sx={{ marginTop: 2, display: { xs: "none", sm: "flex" } }}
            >
              Open-source <br></br>Stock Exchange
            </Typography>
            <Typography
              variant="h4"
              sx={{ marginTop: "20px", display: { xs: "flex", sm: "none" } }}
            >
              Open-source <br></br>Stock Exchange
            </Typography>
            <Typography variant="body1" sx={{ marginTop: 1 }}>
              This is the demo website for an open-source stock exchange built
              using React, MUI and FastAPI.
            </Typography>
            <Typography variant="body1" sx={{ marginTop: 1 }}>
              Currently signup and authentication has been successfully
              implemented and the exchange engine is undergoing development and
              testing.
            </Typography>
            <Typography variant="body1" sx={{ marginTop: 2 }}>
              Features implemented:
            </Typography>
            <List sx={{ listStyleType: "disc", pl: 4 }}>
              <ListItem disableGutters sx={{ display: "list-item", p: 0 }}>
                Cookie-based authentication
              </ListItem>
              <ListItem disableGutters sx={{ display: "list-item", p: 0 }}>
                React-hot-toast based notifications
              </ListItem>
            </List>

            <Button
              variant="contained"
              href="/signup"
              size="medium"
              color="secondary"
              sx={{
                marginTop: 1,
                width: "220px",
                display: { xs: "none", sm: "flex" },
              }}
              style={{ fontWeight: "bold" }}
            >
              Get Started
            </Button>
            <Button
              variant="contained"
              href="/signup"
              size="medium"
              color="secondary"
              sx={{
                marginTop: 1,
                display: { xs: "flex", sm: "none" },
              }}
              style={{ fontWeight: "bold" }}
            >
              Get Started
            </Button>
            <Link
              href="/login"
              sx={{ color: "primary.main", fontWeight: "bold", marginTop: 1 }}
            >
              Already a user? Login
            </Link>
          </Box>
          <Copyright sx={{ mt: 4, mb: 4 }} />
        </Container>
      </div>
    </ThemeProvider>
  );
}
