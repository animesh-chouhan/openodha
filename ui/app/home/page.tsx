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

import { isAuthenticated, getCurrentUser } from "../ts/auth";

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
      getCurrentUser().then((result) => {
        if (result) setUser(result);
      });
    }
  }, [auth]);

  useEffect(() => {
    if (user) {
      console.log(user);
      toast(`Welcome ${user["username"]}!`, {
        icon: "❤️",
      });
    }
  }, [user]);

  return (
    <ThemeProvider theme={defaultTheme}>
      <Toaster />
      <Navbar />
      <Container component="main" maxWidth="sm">
        <CssBaseline />

        {user != null && (
          <Box
            sx={{
              marginTop: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "left",
              p: 2.2,
              borderStyle: "solid",
              borderWidth: 1,
              borderRadius: 2,
              borderColor: "text.secondary",
              minHeight: "55vh",
            }}
          >
            <Avatar
              sx={{ marginTop: 3 }}
              alt={user.username.toUpperCase()}
              src="/static/images/avatar/1.jpg"
            ></Avatar>
            <Typography
              variant="h5"
              sx={{
                marginTop: 4,
                marginBottom: 4,
                display: { xs: "flex", sm: "flex" },
              }}
            >
              {user.username}
            </Typography>
          </Box>
        )}
        {auth === false && user == null && (
          <Box
            sx={{
              marginTop: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 2.2,
              // borderStyle: "solid",
              borderWidth: 1,
              borderRadius: 2,
              borderColor: "text.secondary",
              minHeight: "55vh",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                marginTop: 4,
                marginBottom: 4,
                display: { xs: "flex", sm: "flex" },
              }}
            >
              You are not authenticated. Please login.
            </Typography>
            <Button
              variant="contained"
              href="/login"
              size="medium"
              color="secondary"
              sx={{
                marginTop: 1,
                width: "25%",
                display: { xs: "none", sm: "flex" },
              }}
              style={{ fontWeight: "bold" }}
            >
              Login
            </Button>
            <Button
              variant="contained"
              href="/login"
              size="medium"
              color="secondary"
              sx={{
                marginTop: 1,
                minWidth: "50%",
                display: { xs: "flex", sm: "none" },
              }}
              style={{ fontWeight: "bold" }}
            >
              Login
            </Button>
          </Box>
        )}

        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}
