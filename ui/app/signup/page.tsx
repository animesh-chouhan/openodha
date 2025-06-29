"use client";
import React from "react";
import { useRouter } from "next/navigation";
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

export default function SignUp() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log({
      email: data.get("username"),
      password: data.get("password"),
      confirm_password: data.get("confirm-password"),
    });

    if (data.get("password") == data.get("confirm-password")) {
      let payload = JSON.stringify({
        username: data.get("username"),
        password: data.get("password"),
      });

      let config = {
        method: "post",
        url: "/auth/users",
        headers: {
          "Content-Type": "application/json",
        },
        data: payload,
      };

      axios
        .request(config)
        .then((response) => {
          const SUCCESS_DURATION = 1500;
          const REDIRECT_DURATION = 1000;

          console.log(JSON.stringify(response.data));
          toast.success("Account created!", { duration: SUCCESS_DURATION });
          sleep(SUCCESS_DURATION).then(() => {
            toast.loading("Redirecting...");
          });

          sleep(SUCCESS_DURATION + REDIRECT_DURATION + 500).then(() => {
            window.location.href = "/login";
          });
        })
        .catch((error) => {
          console.log(error);
          console.log(error.response.data);
          toast.error(error.response.data.detail);
        });
    } else {
      toast.error("Password doesn't match!");
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Toaster position="top-center" />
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
            Sign up
          </Typography>
          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit}
            sx={{ mt: 3 }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="username"
                  label="Username"
                  name="username"
                  autoComplete="username"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  id="password"
                  autoComplete="new-password"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  name="confirm-password"
                  label="Confirm Password"
                  type="password"
                  id="confirm-password"
                  autoComplete="new-password"
                />
              </Grid>
            </Grid>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign Up
            </Button>
            <Grid container justifyContent="flex-end">
              <Grid item>
                <Link
                  href="/login"
                  variant="body2"
                  sx={{ color: "primary.main", fontWeight: "bold" }}
                >
                  Already have an account? Login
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
