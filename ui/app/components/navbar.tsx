"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import { ThemeProvider } from "@mui/material/styles";

import { defaultTheme } from "./theme";
import logo from "../../public/openodha-icon.png";

import { isAuthenticated, getCurrentUser } from "../ts/auth";

const pages = [
  ["Home", "/home"],
  ["About", "/"],
  ["Blog", "/"],
  ["Github", ""],
];
const settingsLoggedOut = [
  ["Login", "/login"],
  ["Sign Up", "/signup"],
  ["Help", "/"],
];
const settingsLoggedIn = [
  ["Dashboard", "/home"],
  ["Profile", "/"],
  ["Logout", "/logout"],
];

export default function Navbar() {
  // let settings = settingsLoggedOut;

  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(settingsLoggedOut);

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
      setSettings(settingsLoggedIn);
      // console.log(settings);
    } else {
      setSettings(settingsLoggedOut);
    }
  }, [auth]);

  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = (event: any, url: string) => {
    setAnchorElNav(null);
    if (url !== "backdropClick") window.location.href = url;
  };

  const handleCloseUserMenu = (event: any, url: string) => {
    // console.log(url);
    setAnchorElUser(null);
    if (url !== "backdropClick") window.location.href = url;
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <AppBar
        position="sticky"
        color="transparent"
        sx={{
          p: 0.4,
          borderBottom: 2,
          borderColor: "secondary.main",
          backdropFilter: "blur(8px)",
        }}
      >
        <Container maxWidth={false} sx={{}}>
          <Toolbar disableGutters>
            <Avatar
              alt="Openodha"
              src={logo.src}
              sx={{
                display: { xs: "none", md: "flex" },
                mr: 2,
                width: 35,
                height: 35,
              }}
            />
            <Typography
              variant="h5"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                color: "inherit",
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 30,
              }}
            >
              Openodha
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                  display: { xs: "block", md: "none" },
                }}
              >
                {pages.map(([page, url]) => (
                  <MenuItem
                    key={page}
                    onClick={(event) => handleCloseUserMenu(event, url)}
                  >
                    <Typography textAlign="center">{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <Avatar
              alt="Openodha"
              src={logo.src}
              sx={{
                display: { xs: "flex", md: "none" },
                mr: 1,
                width: 35,
                height: 35,
              }}
            />
            <Typography
              variant="h5"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: { xs: "flex", md: "none" },
                flexGrow: 1,
                color: "inherit",
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 25,
              }}
            >
              Openodha
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {pages.map(([page, url]) => (
                <Button
                  key={page}
                  onClick={(event) => handleCloseUserMenu(event, url)}
                  sx={{ my: 2, color: "white", display: "block", margin: 1 }}
                >
                  {page}
                </Button>
              ))}
            </Box>

            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="User">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <AccountCircleRoundedIcon
                    fontSize="large"
                    sx={{ my: 2, color: "white", margin: 1 }}
                  />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "45px" }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map(([setting, url]) => (
                  <MenuItem
                    autoFocus={true}
                    key={setting}
                    onClick={(event) => handleCloseUserMenu(event, url)}
                  >
                    <Typography textAlign="center">{setting}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
  );
}
