import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext.js";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Button,
  Tooltip,
} from "@mui/material";

import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PeopleIcon from "@mui/icons-material/People";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const menuItems = [
  {
    text: "Dashboard",
    path: "/admin",
    icon: <DashboardIcon />,
  },
  {
    text: "Items",
    path: "/admin/items",
    icon: <MenuBookIcon />,
  },
  {
    text: "Members",
    path: "/admin/members",
    icon: <PeopleIcon />,
  },
  {
    text: "Borrowings",
    path: "/admin/borrowings",
    icon: <HistoryIcon />,
  },
];

export default function Sidebar({ collapsed = false }) {
  const { token, logout } = useContext(AuthContext);

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        height: "100%",
        flexShrink: 0,
        backgroundColor: "#1c4e21",
        color: "white",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 1.5,
          p: collapsed ? 2 : 3,
        }}
      >
        <LocalLibraryIcon
          sx={{
            fontSize: 34,
            color: "rgb(175, 163, 51)",
            flexShrink: 0,
          }}
        />

        {!collapsed && (
          <Box>
            <Typography variant="h5" fontSize={25} fontWeight="bold" sx={{ color: "white" }}>
              LibraryMS
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ borderColor: "#3a554e" }} />

      {/* Main Menu */}
      {!collapsed && (
        <Typography
          sx={{
            px: 3,
            pt: 3,
            pb: 1,
            fontSize: 11,
            fontWeight: 600,
            color: "#9db5af",
            letterSpacing: 1,
          }}
        >
          MAIN MENU
        </Typography>
      )}

      <List
        sx={{
          px: collapsed ? 1 : 1.5,
          pt: collapsed ? 2 : 1,
        }}
      >
        {menuItems.map((item) => (
          <Tooltip
            key={item.path}
            title={collapsed ? item.text : ""}
            placement="right"
            arrow
          >
            <ListItemButton
              component={NavLink}
              to={item.path}
              aria-label={item.text}
              end
              sx={{
                borderRadius: 2,
                mb: 0.5,
                py: 1.2,
                px: collapsed ? 1 : 2,
                color: "#d1d5db",
                transition: "0.2s",

                justifyContent: collapsed
                  ? "center"
                  : "flex-start",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                },

                "&:hover": {
                  backgroundColor: "#25483e",
                  color: "white",
                },

                "&.active": {
                  backgroundColor: "#176c51",
                  color: "white",
                  fontWeight: "bold",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 40,
                  justifyContent: collapsed
                    ? "center"
                    : "flex-start",
                }}
              >
                {item.icon}
              </ListItemIcon>

              {!collapsed && (
                <ListItemText primary={item.text} />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      {/* Bottom Section */}
      <Box sx={{ mt: "auto", p: collapsed ? 1 : 2 }}>
        <Divider
          sx={{
            mb: 2,
            borderColor: "#3a554e",
          }}
        />

        {/* User Information */}
        {token && (
          <Tooltip
            title={collapsed ? "Administrator" : ""}
            placement="right"
            arrow
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: collapsed
                  ? "center"
                  : "flex-start",
                gap: 1.5,
                mb: 2,
                px: collapsed ? 0 : 1,
              }}
            >
              <AccountCircleIcon
                sx={{
                  fontSize: 36,
                  color: "#9db5af",
                  flexShrink: 0,
                }}
              />

              {!collapsed && (
                <Box>
                  <Typography fontSize={14} fontWeight={600}>
                    Administrator
                  </Typography>

                  <Typography fontSize={11} color="#9db5af">
                    Library Admin
                  </Typography>
                </Box>
              )}
            </Box>
          </Tooltip>
        )}

        {/* Login / Logout */}
        {token ? (
          <Tooltip
            title={collapsed ? "Logout" : ""}
            placement="right"
            arrow
          >
            <Button
              fullWidth
              aria-label="Logout"
              startIcon={<LogoutIcon />}
              onClick={logout}
              sx={{
                justifyContent: collapsed
                  ? "center"
                  : "flex-start",

                minWidth: 0,
                color: "#fca5a5",
                textTransform: "none",
                px: collapsed ? 0 : 2,
                py: 1,

                "& .MuiButton-startIcon": {
                  margin: collapsed ? 0 : undefined,
                },

                "&:hover": {
                  backgroundColor: "#442c2c",
                },
              }}
            >
              {!collapsed && "Logout"}
            </Button>
          </Tooltip>
        ) : (
          <Tooltip
            title={collapsed ? "Login" : ""}
            placement="right"
            arrow
          >
            <Button
              component={NavLink}
              to="/login"
              fullWidth
              aria-label="Login"
              startIcon={<LoginIcon />}
              sx={{
                justifyContent: collapsed
                  ? "center"
                  : "flex-start",

                minWidth: 0,
                color: "#6ee7b7",
                textTransform: "none",
                px: collapsed ? 0 : 2,
                py: 1,

                "& .MuiButton-startIcon": {
                  margin: collapsed ? 0 : undefined,
                },

                "&:hover": {
                  backgroundColor: "#25483e",
                },
              }}
            >
              {!collapsed && "Login"}
            </Button>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}