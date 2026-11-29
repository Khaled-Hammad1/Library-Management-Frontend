import { useContext, useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { AuthContext } from "../context/AuthContext";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import HistoryIcon from "@mui/icons-material/History";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import Home from "../pages/Home";

export default function PublicLayout() {
  const { token, logout, role } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLogout() {
    setMobileMenuOpen(false);
    logout();
    navigate("/");
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f7f9f8",
        width: "100%",
        minWidth: 0,
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ backgroundColor: "#1c4e21" }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 64, sm: 75 },
            gap: { xs: 1, sm: 2 },
            px: { xs: 2, sm: 3 },
          }}
        >
          <MenuBookIcon
            sx={{
              fontSize: { xs: 30, sm: 35 },
              color: "#75dfbe",
              flexShrink: 0,
            }}
          />

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "1.1rem", sm: "1.25rem" },
                whiteSpace: "nowrap",
              }}
            >
              LibraryMS
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "#a6c4b9",
                fontSize: { xs: "0.65rem", sm: "0.75rem" },
                display: "block",
                whiteSpace: "nowrap",
              }}
            >
              Discover. Read. Learn.
            </Typography>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 2 }}>
            <Button color="inherit" component={Link} to="/">
              Home
            </Button>

            {token && role === "Member" ? (
              <>
                <Button
                  color="inherit"
                  component={Link}
                  to="/history"
                  startIcon={<HistoryIcon />}
                >
                  My Borrowings
                </Button>
                <Button
                  color="inherit"
                  variant="outlined"
                  startIcon={<LogoutIcon />}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : token && role === "Admin" ? (
              <>
                <Button color="inherit" component={Link} to="/admin">
                  Admin panel
                </Button>
                <Button
                  color="inherit"
                  variant="outlined"
                  startIcon={<LogoutIcon />}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                variant="contained"
                component={Link}
                to="/login"
                startIcon={<LoginIcon />}
                sx={{
                  bgcolor: "#176b51",
                  px: 3,
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#218568" },
                }}
              >
                Login
              </Button>
            )}
          </Box>

          <IconButton
            color="inherit"
            edge="end"
            aria-label="open navigation menu"
            aria-controls="public-mobile-menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            sx={{ display: { xs: "inline-flex", md: "none" }, flexShrink: 0 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        id="public-mobile-menu"
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: { xs: "min(280px, 85vw)", sm: 280 },
            boxSizing: "border-box",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            LibraryMS
          </Typography>
        </Box>
        <Divider />
        <List>
          <ListItemButton component={Link} to="/" onClick={() => setMobileMenuOpen(false)}>
            <ListItemIcon><HomeIcon /></ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>

          {token && role === "Member" && (
            <ListItemButton component={Link} to="/history" onClick={() => setMobileMenuOpen(false)}>
              <ListItemIcon><HistoryIcon /></ListItemIcon>
              <ListItemText primary="My Borrowings" />
            </ListItemButton>
          )}

          {token && role === "Admin" && (
            <ListItemButton component={Link} to="/admin" onClick={() => setMobileMenuOpen(false)}>
              <ListItemIcon><AdminPanelSettingsIcon /></ListItemIcon>
              <ListItemText primary="Admin panel" />
            </ListItemButton>
          )}

          {token ? (
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon><LogoutIcon /></ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          ) : (
            <ListItemButton component={Link} to="/login" onClick={() => setMobileMenuOpen(false)}>
              <ListItemIcon><LoginIcon /></ListItemIcon>
              <ListItemText primary="Login" />
            </ListItemButton>
          )}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          p: { xs: 2, sm: 3 },
          width: "100%",
          minWidth: 0,
          boxSizing: "border-box",
        }}
      >
        {location.pathname === "/login" && <Home />}
        {location.pathname === "/signup" && <Home />}
        <Outlet />
      </Box>
    </Box>
  );
}
