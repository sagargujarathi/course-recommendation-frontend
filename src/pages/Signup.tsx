import { useState } from "react";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useAppSnackbar } from "../components/SnackbarProvider";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const show = useAppSnackbar();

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
      const res = await api.signup({
        username,
        password,
        email: email || undefined,
      });
      show({ message: res.message, severity: "success" });
      setTimeout(() => navigate("/login"), 800);
    } catch (err: unknown) {
      const m = (err as Error).message || String(err);
      show({ message: m, severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 420, mx: "auto", mt: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={2} color="primary">
        Create your account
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
          placeholder="jane_doe"
          required
          autoFocus
        />
        <TextField
          label="Email (optional)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jane@univ.edu"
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
          {loading ? "Signing up…" : "Sign up"}
        </Button>
        {/* feedback via snackbar */}
      </Box>
    </Paper>
  );
}
