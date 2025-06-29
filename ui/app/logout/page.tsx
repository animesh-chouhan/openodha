"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { ThemeProvider } from "@mui/material/styles";

import { defaultTheme } from "../components/theme";
import Navbar from "../components/navbar";
import Copyright from "../components/copyright";

import { isAuthenticated, getCurrentUser, logout } from "../ts/auth";

export default function Home() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    isAuthenticated().then((result) => {
      setAuth(result);
    });
  }, []);

  useEffect(() => {
    // console.log(auth);
    if (auth) {
      logout().then((result) => {
        console.log(result.status);
        window.location.href = "/login";
      });
    } else {
      console.log("Already logged out");
    }
  }, [auth]);

  return (
    <ThemeProvider theme={defaultTheme}>
      <Toaster />
      <Navbar />
      <Container component="main" maxWidth="xs">
        <CssBaseline />

        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}
