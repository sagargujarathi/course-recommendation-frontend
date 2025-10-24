import { useState } from "react";
import { api } from "../api/client";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useAppSnackbar } from "../components/SnackbarProvider";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const show = useAppSnackbar();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      show({
        message: "Username and password are required",
        severity: "warning",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      // Persist token if backend returned one
      const token = (res as unknown as { token?: string }).token;
      if (token) {
        localStorage.setItem("authToken", token);
      }
      localStorage.setItem("isAuthed", String(res.success));
      show({ message: res.message, severity: "success" });
      const to = (location.state as unknown as { from?: string })?.from || "/";
      setTimeout(() => navigate(to), 800);
    } catch (err: unknown) {
      show({
        message: (err as Error).message || String(err),
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 420, mx: "auto", mt: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={2} color="primary">
        Welcome back
      </Typography>
      <Box
        component="form"
        display="flex"
        flexDirection="column"
        gap={2}
        onSubmit={onSubmit}
      >
        <TextField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoFocus
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? "Logging in…" : "Login"}
        </Button>
        {/* feedback via snackbar */}
      </Box>
    </Paper>
  );
}
