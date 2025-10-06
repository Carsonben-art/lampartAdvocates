// Navbar.jsx
import React from "react";
import {
  AppBar, Box, Toolbar, IconButton, Button, Drawer, List,
  ListItem, ListItemButton, ListItemText, Container, Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";

const PAGES = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Practice Areas", to: "/services" },
  { label: "Our Team", to: "/team" },
  { label: "Testimonials", to: "/#testimonials" }, // will scroll to #testimonials on Home
  { label: "Contacts", to: "/contacts" },
];

export default function Nav() {
  const [open, setOpen] = React.useState(false);
  const { pathname } = useLocation();
  const toggleDrawer = (state) => () => setOpen(state);

  const isActive = (to) => {
    // treat paths without hash as standard routes
    if (!to.includes("#")) return pathname === to;
    // for hash links, consider active when on the base path (e.g. "/")
    return pathname === to.split("#")[0];
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 72 }}>
            {/* Logo */}
            <Button
              component={RouterLink}
              to="/"
              sx={{ p: 0, minWidth: 0, display: "flex", alignItems: "center" }}
            >
              <Box component="img" src={logo} alt="J.K. Lampart & Co. Advocates" sx={{ height: 44, mr: 1 }} />
            </Button>

            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop links */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {PAGES.map((p) => (
                <Button
                  key={p.label}
                  component={RouterLink}
                  to={p.to}
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    px: 1.5,
                    color: isActive(p.to) ? "#6d0f16" : "#121212",
                    bgcolor: isActive(p.to) ? "action.hover" : "transparent",
                    "&:hover": { bgcolor: "action.hover" },
                  }}
                >
                  {p.label}
                </Button>
              ))}
            </Box>

            {/* Mobile menu button */}
            <IconButton
              edge="end"
              aria-label="open navigation"
              onClick={toggleDrawer(true)}
              sx={{ display: { xs: "inline-flex", md: "none" }, ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{ sx: { width: 300 } }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Box component={RouterLink} to="/" onClick={() => setOpen(false)} sx={{ display: "inline-flex" }}>
            <Box component="img" src={logo} alt="Logo" sx={{ height: 36 }} />
          </Box>
        </Box>
        <Divider />
        <List disablePadding>
          {PAGES.map((p) => (
            <ListItem key={p.label} disablePadding>
              <ListItemButton
                component={RouterLink}
                to={p.to}
                onClick={() => setOpen(false)}
                sx={{
                  ...(isActive(p.to) && {
                    color: "#6d0f16",
                    fontWeight: 700,
                    bgcolor: "action.hover",
                  }),
                }}
              >
                <ListItemText primary={p.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider sx={{ mt: "auto" }} />
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="contained"
            component={RouterLink}
            to="/contacts"
            onClick={() => setOpen(false)}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              bgcolor: "#6d0f16",
              "&:hover": { bgcolor: "#5b0c12" },
            }}
          >
            Book Free Consultation
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
