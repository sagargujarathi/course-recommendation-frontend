import { useState } from "react";
import {
  api,
  type RecommendResponse,
  type RecommendPayload,
} from "../api/client";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  Card,
  Avatar,
  Chip,
  LinearProgress,
  Divider,
  Stack,
  CardContent,
  CardHeader,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

// local types for the recommend response pieces
type Student = {
  attendance?: number;
  branch?: string;
  cgpa?: number;
  name?: string;
  previous_avg?: number;
  roll_no?: string;
};

  type Analysis = {
    domain_scores?: Record<string, number>;
    strengths?: string[];
    weaknesses?: string[];
  };

  // Resource suggestion type
  type Resource = {
    title: string;
    url: string;
    note?: string;
  };

  type Course = {
    code?: string;
    name?: string;
    score?: number;
  };

  export default function Recommend() {
    const [rollNumber, setRollNumber] = useState("");
    const [topK, setTopK] = useState<number>(5);
    const [leetcodeRank, setLeetcodeRank] = useState<number | "">("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<RecommendResponse | null>(null);

    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setResult(null);
      if (!rollNumber) {
        setError("Roll number is required");
        return;
      }
      setLoading(true);
      try {
        const payload: RecommendPayload = { roll_no: rollNumber, top_n: topK };
        if (leetcodeRank !== "" && Number.isFinite(Number(leetcodeRank))) {
          const rankNum = Number(leetcodeRank);
          if (rankNum > 0) payload.leetcode_rank = rankNum;
        }
        const res = await api.recommend(payload);
        setResult(res);
      } catch (err: unknown) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    // typed views of result pieces
    const student = (result?.student as Student) || undefined;
    const analysis = (result?.analysis as Analysis) || undefined;
    const courses =
      result?.courses && Array.isArray(result.courses)
        ? (result.courses as Course[])
        : undefined;

    return (
      <Paper elevation={3} sx={{ p: 3, maxWidth: 980, mx: "auto", mt: 4 }}>
        <Typography variant="h5" fontWeight={600} mb={2} color="primary">
          Recommended Courses
        </Typography>

        <Box component="form" onSubmit={onSubmit}>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Box sx={{ flex: "1 1 320px", minWidth: 220 }}>
              <TextField
                label="Roll Number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g., 21CS123"
                required
                fullWidth
              />
            </Box>
            <Box sx={{ width: 120 }}>
              <TextField
                label="Top K"
                type="number"
                inputProps={{ min: 1, max: 20 }}
                value={topK}
                onChange={(e) => setTopK(Number(e.target.value))}
                required
                fullWidth
              />
            </Box>
            <Box sx={{ width: 160 }}>
              <TextField
                label="LeetCode Rank"
                type="number"
                inputProps={{ min: 1 }}
                value={leetcodeRank}
                onChange={(e) => {
                  const v = e.target.value;
                  setLeetcodeRank(v === "" ? "" : Number(v));
                }}
                helperText="Optional"
                fullWidth
              />
            </Box>
            <Box sx={{ width: 120 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                fullWidth
              >
                {loading ? "Fetching6hellip;" : "Get"}
              </Button>
            </Box>
          </Box>
          {error && (
            <Box mt={2}>
              <Alert severity="error">{error}</Alert>
            </Box>
          )}
        </Box>

        {result && (
          <Box mt={3}>
            <Box
              sx={{
                display: "grid",
                gap: 16,
                gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
              }}
            >
              {/* Student card */}
              {student && (
                <Card variant="outlined">
                  <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: "primary.main" }}>
                        {String(student.name || "?")
                          .split(" ")
                          .map((s) => s[0])
                          .slice(0, 2)
                          .join("")}
                      </Avatar>
                    }
                    title={String(student.name || "Unknown")}
                    subheader={String(student.roll_no || "")}
                  />
                  <CardContent>
                    <List dense>
                      <ListItem>
                        <ListItemText
                          primary={`Branch: ${String(student.branch || "-")}`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary={`CGPA: ${String(student.cgpa ?? "-")}`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary={`Attendance: ${String(
                            student.attendance ?? "-"
                          )}%`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary={`Previous Avg: ${String(
                            student.previous_avg ?? "-"
                          )}`}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              )}

              {/* Analysis column */}
              <Box>
                {analysis && (
                  <Card variant="outlined" sx={{ mb: 2 }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Analysis
                      </Typography>
                      <Stack spacing={1}>
                        {analysis.domain_scores &&
                          Object.entries(analysis.domain_scores).map(
                            ([domain, score]) => (
                              <Box key={domain}>
                                <Box
                                  display="flex"
                                  justifyContent="space-between"
                                  mb={0.5}
                                >
                                  <Typography
                                    variant="body2"
                                    color="text.primary"
                                  >
                                    {domain}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    {Number(score).toFixed(2)} / 10
                                  </Typography>
                                </Box>
                                <LinearProgress
                                  variant="determinate"
                                  value={Math.max(
                                    0,
                                    Math.min(100, (Number(score) / 10) * 100)
                                  )}
                                  sx={{ height: 8, borderRadius: 2 }}
                                />
                              </Box>
                            )
                          )}

                        <Box>
                          <Divider sx={{ my: 1 }} />
                          <Box display="flex" gap={1} flexWrap="wrap">
                            {Array.isArray(analysis.strengths) &&
                              analysis.strengths.map((s) => (
                                <Chip
                                  key={s}
                                  label={s}
                                  color="success"
                                  size="small"
                                />
                              ))}
                            {Array.isArray(analysis.weaknesses) &&
                              analysis.weaknesses.map((w) => (
                                <Chip
                                  key={w}
                                  label={w}
                                  color="error"
                                  size="small"
                                />
                              ))}
                          </Box>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                )}

                {/* Suggested Resources (replaces Trend) */}
                {analysis && (
                  <Card variant="outlined" sx={{ mb: 2 }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Suggested Resources
                      </Typography>
                      <ResourceList analysis={analysis} />
                    </CardContent>
                  </Card>
                )}

                {/* Courses grid */}
                {courses && (
                  <Box>
                    <Typography variant="h6" mb={1}>
                      Top Courses
                    </Typography>
                    <Box
                      sx={{
                        display: "grid",
                        gap: 2,
                        gridTemplateColumns: {
                          xs: "1fr",
                          sm: "1fr 1fr",
                          md: "repeat(3, 1fr)",
                        },
                      }}
                    >
                      {courses.map((c, i) => (
                        <Card key={i} variant="outlined" sx={{ height: "100%" }}>
                          <CardContent>
                            <Typography variant="subtitle1" fontWeight={600}>
                              {String(c.code || c.name || `Course ${i + 1}`)}
                            </Typography>
                            {(c.score || c.score === 0) && (
                              <Typography variant="body2" color="text.secondary">
                                Score: {c.score}
                              </Typography>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        )}
      </Paper>
    );
  }

  // ResourceList implementation
  function ResourceList({ analysis }: { analysis: Analysis }) {
    const mapDomainToResources: Record<string, Resource[]> = {
      algorithms: [
        { title: "Introduction to Algorithms (CLRS)", url: "https://mitpress.mit.edu/books/introduction-algorithms" },
        { title: "LeetCode - Algorithms", url: "https://leetcode.com/problemset/all/" },
      ],
      databases: [
        { title: "SQLBolt", url: "https://sqlbolt.com/" },
        { title: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
      ],
      systems: [
        { title: "Operating Systems: Three Easy Pieces", url: "http://pages.cs.wisc.edu/~remzi/OSTEP/" },
      ],
    };

    const suggested: Resource[] = [];

    // Add resources based on explicit weaknesses
    if (analysis.weaknesses) {
      analysis.weaknesses.forEach((w) => {
        const key = w.toLowerCase();
        if (mapDomainToResources[key]) {
          suggested.push(...mapDomainToResources[key]);
        } else {
          // generic suggestion for unrecognized weakness
          suggested.push({ title: `Study: ${w}`, url: "https://www.google.com/search?q=" + encodeURIComponent(w) });
        }
      });
    }

    // Also add resources for low domain scores (< 5 out of 10)
    if (analysis.domain_scores) {
      Object.entries(analysis.domain_scores).forEach(([domain, score]) => {
        if (Number(score) < 5) {
          const key = domain.toLowerCase();
          if (mapDomainToResources[key]) suggested.push(...mapDomainToResources[key]);
          else suggested.push({ title: `Brush up on ${domain}`, url: "https://www.google.com/search?q=" + encodeURIComponent(domain) });
        }
      });
    }

    // dedupe by url
    const deduped: Resource[] = [];
    const seen = new Set<string>();
    for (const r of suggested) {
      if (!seen.has(r.url)) {
        seen.add(r.url);
        deduped.push(r);
      }
    }

    if (deduped.length === 0) {
      return <Typography variant="body2">No specific resources suggested.</Typography>;
    }

    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {deduped.map((r, i) => (
          <Box key={i}>
            <a href={r.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <Typography variant="body2" color="primary">
                {r.title}
              </Typography>
            </a>
            {r.note && <Typography variant="caption">{r.note}</Typography>}
          </Box>
        ))}
      </Box>
    );
  }
