"use client";
import * as React from "react";
import axios from "axios";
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

import { sleep } from "../ts/utils";

export default function Login() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // console.log({
    //   username: data.get("username"),
    //   password: data.get("password"),
    // });

    let payload = JSON.stringify({
      username: data.get("username"),
      password: data.get("password"),
    });

    let config = {
      method: "post",
      url: "/auth/login",
      headers: {
        "Content-Type": "application/json",
      },
      data: payload,
    };

    // axios
    //   .request(config)
    //   .then((response) => {
    //     console.log(JSON.stringify(response.data));
    //     toast.success("Logged in!");
    //     sleep(2500).then(() => {
    //       window.location.href = "/home";
    //     });
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //     console.log(error.response.data);
    //     toast.error(error.response.data.detail);
    //   });
    const SUCCESS_DURATION = 1500;
    const REDIRECT_DURATION = 1000;

    const login = axios.request(config);
    toast.promise(
      login,
      {
        loading: "Logging in...",
        success: (response) => {
          // console.log(JSON.stringify(response.data));
          sleep(SUCCESS_DURATION).then(() => {
            toast.loading("Redirecting...");
          });

          sleep(SUCCESS_DURATION + REDIRECT_DURATION + 500).then(() => {
            window.location.href = "/home";
          });
          return "Logged in!";
        },
        error: (error) => {
          return error.response.data.detail;
        },
      },
      {
        success: {
          duration: SUCCESS_DURATION,
        },
      }
    );
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Toaster />
      <Navbar />
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: 2,
            p: 3,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 2,
            borderColor: "text.secondary",
            minHeight: "55vh",
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign in
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ mt: 1 }}
          >
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
            />
            <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign In
            </Button>
            <Grid container>
              <Grid item xs>
                <Link
                  href="#"
                  variant="body2"
                  sx={{ color: "primary.main", fontWeight: "bold" }}
                >
                  Forgot password?
                </Link>
              </Grid>
              <Grid item>
                <Link
                  href="/signup"
                  variant="body2"
                  sx={{ color: "primary.main", fontWeight: "bold" }}
                >
                  Create Account
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Box>
        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}
