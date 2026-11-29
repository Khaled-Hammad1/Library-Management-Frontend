import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import { Box, Drawer, useMediaQuery, useTheme } from "@mui/material";

import Sidebar from "../components/Sidebar";
import MenuAppBar from "../components/MenuAppBar";

const SIDEBAR_WIDTH = 240;
const COLLAPSED_SIDEBAR_WIDTH = 76;

export default function AdminLayout() {
  const [showSidebar, setShowSidebar] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = useTheme();
  const location = useLocation();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  function handleMenuClick() {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setShowSidebar((prev) => !prev);
    }
  }

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, isMobile]);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Box
          sx={{
            width: showSidebar ? SIDEBAR_WIDTH : COLLAPSED_SIDEBAR_WIDTH,

            flexShrink: 0,
            overflow: "hidden",

            position: "sticky",
            top: 0,
            height: "100dvh",

            transition: theme.transitions.create("width", {
              duration: theme.transitions.duration.shorter,
            }),
          }}
        >
          <Sidebar collapsed={!showSidebar} />
        </Box>
      )}

      {/* Mobile Sidebar */}
      {isMobile && (
        <Drawer
          anchor="left"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          slotProps={{
            paper: {
              sx: {
                width: SIDEBAR_WIDTH,
                maxWidth: "85vw",
                backgroundColor: "#142b27",
                border: 0,
              },
            },
          }}
        >
          <Sidebar />
        </Drawer>
      )}

      {/* AppBar */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            position: "sticky",
            top: 0,
            zIndex: theme.zIndex.appBar,
            flexShrink: 0,
          }}
        >
          <MenuAppBar onMenuClick={handleMenuClick} />
        </Box>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            maxWidth: "100%",
            p: {
              xs: 1.5,
              sm: 2,
              md: 3,
            },
            overflowX: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
