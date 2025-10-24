import { useState } from "react";
import { api } from "../api/client";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  Card,
} from "@mui/material";

export default function Predict() {
  const [rollNumber, setRollNumber] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    grade: string | number;
    message?: string;
  } | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!rollNumber || !courseCode) {
      setError("Roll number and course code are required");
      return;
    }
    setLoading(true);
    try {
      const res = await api.predict({ rollNumber, courseCode });
      setResult(res);
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 420, mx: "auto", mt: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={2} color="primary">
        Predict Grade
      </Typography>
      <Box
        component="form"
        display="flex"
        flexDirection="column"
        gap={2}
        onSubmit={onSubmit}
      >
        <TextField
          label="Roll Number"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          placeholder="e.g., 21CS123"
          required
        />
        <TextField
          label="Course Code"
          value={courseCode}
          onChange={(e) => setCourseCode(e.target.value)}
          placeholder="e.g., CS101"
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? "Predicting…" : "Predict"}
        </Button>
        {error && <Alert severity="error">{error}</Alert>}
      </Box>
      {result && (
        <Card sx={{ mt: 3, p: 2 }}>
          <Typography variant="h6">Result</Typography>
          <Typography>
            <strong>Predicted Grade:</strong> {String(result.grade)}
          </Typography>
          {result.message && <Typography>{result.message}</Typography>}
        </Card>
      )}
    </Paper>
  );
}
