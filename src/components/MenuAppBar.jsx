import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import { Link } from "react-router";

export default function MenuAppBar({ onMenuClick }) {
  return (
    <Box sx={{ width: "100%", flexShrink: 0, display: "flex" }}>
      <AppBar
        position="sticky"
        sx={{ top: 0, left: 0, backgroundColor: "#f8faf9" }}
      >
        <Toolbar sx={{ px: { xs: 1, sm: 3 } }}>
          <IconButton
            size="large"
            edge="start"
            color="black"
            aria-label="Toggle sidebar"
            onClick={onMenuClick}
            sx={{ mr: { xs: 0, sm: 2 }, flexShrink: 0 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="body1"
            component="div"
            sx={{
              flexGrow: 1,
              minWidth: 0,
              fontSize: { xs: "0.8rem", sm: "1rem", md: "1.2rem" },
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline", color: "black" } }}
            >
              Library Management System
            </Box>
            <Box
              component="span"
              sx={{ display: { xs: "inline", sm: "none" }, color: "black" }}
            >
              Library
            </Box>
          </Typography>

          <Button
            color="inherit"
            component={Link}
            to="/"
            variant="outlined"
            endIcon={<HomeIcon />}
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              flexShrink: 0,
              color: "black",
              borderColor: "black",
              "&:hover": { borderColor: "green", color: "green" },
            }}
          >
            Back to library
          </Button>

          <IconButton
            component={Link}
            to="/"
            color="black"
            aria-label="Back to library"
            sx={{
              display: { xs: "inline-flex", sm: "none" },
              flexShrink: 0,
              "&:hover": { color: "green" },
            }}
          >
            <HomeIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
