import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api, getApiBaseForDisplay } from "../api/client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

function HealthDot({ ok }: { ok: boolean | null }) {
  const color = ok === null ? "#999" : ok ? "#22c55e" : "#ef4444";
  const label = ok === null ? "checking" : ok ? "healthy" : "down";
  return (
    <Box
      title={`API: ${label}`}
      display="inline-flex"
      alignItems="center"
      gap={1}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: 9999,
          bgcolor: color,
          display: "inline-block",
        }}
      />
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: { xs: "none", sm: "inline" } }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function Navbar() {
  const [healthOk, setHealthOk] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const authed =
    typeof localStorage !== "undefined" &&
    localStorage.getItem("isAuthed") === "true";

  useEffect(() => {
    let ignore = false;
    setHealthOk(null);
    setError(null);
    api
      .health()
      .then(() => {
        if (!ignore) setHealthOk(true);
      })
      .catch((e) => {
        if (!ignore) {
          setHealthOk(false);
          setError(String(e?.message || e));
        }
      });
    return () => {
      ignore = true;
    };
  }, [pathname]);

  const onLogout = () => {
    localStorage.setItem("isAuthed", "false");
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{ mb: 2, borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar
        sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Typography
            component={Link}
            to="/"
            variant="h6"
            fontWeight={800}
            color="primary"
            sx={{ textDecoration: "none", letterSpacing: -1 }}
          >
            Course Recommender
          </Typography>
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1 }}>
            <Button component={NavLink} to="/predict" color="secondary">
              Predict
            </Button>
            <Button component={NavLink} to="/recommend" color="secondary">
              Recommend
            </Button>
          </Box>
          <IconButton
            sx={{ display: { sm: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Box>
        <Stack direction="row" alignItems="center" gap={2}>
          <Typography variant="caption" color="text.secondary">
            API: {getApiBaseForDisplay()}
          </Typography>
          <HealthDot ok={healthOk} />
          {error && (
            <Typography color="error" title={error} fontWeight={700}>
              !
            </Typography>
          )}
          {authed ? (
            <Button variant="outlined" color="secondary" onClick={onLogout}>
              Logout
            </Button>
          ) : (
            <>
              <Button component={Link} to="/login" color="secondary">
                Login
              </Button>
              <Button
                component={Link}
                to="/signup"
                variant="contained"
                color="primary"
              >
                Sign up
              </Button>
            </>
          )}
        </Stack>
      </Toolbar>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{ width: 260 }}
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <List>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/predict">
                <ListItemText primary="Predict" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/recommend">
                <ListItemText primary="Recommend" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/login">
                <ListItemText primary="Login" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/signup">
                <ListItemText primary="Sign up" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
