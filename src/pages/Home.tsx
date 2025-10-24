import { Link } from "react-router-dom";
import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
} from "@mui/material";

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 6 }}>
      <Box
        sx={{
          py: 6,
          px: 4,
          textAlign: "center",
          mb: 6,
        }}
      >
        <Typography
          variant="h3"
          fontWeight={700}
          color="primary"
          gutterBottom
          sx={{ mb: 2 }}
        >
          Student Course Recommendation
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          mb={4}
          sx={{ maxWidth: 600, mx: "auto" }}
        >
          Predict grades and discover personalized course suggestions based on
          your academic profile.
        </Typography>
        <Box display="flex" justifyContent="center" gap={2} flexWrap="wrap">
          <Button
            component={Link}
            to="/recommend"
            variant="contained"
            color="primary"
            size="large"
          >
            Get recommendations
          </Button>
          <Button
            component={Link}
            to="/predict"
            variant="outlined"
            color="secondary"
            size="large"
          >
            Predict grade
          </Button>
        </Box>
      </Box>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            component={Link}
            to="/predict"
            sx={{
              textDecoration: "none",
              height: "100%",
              transition: "all 0.2s ease",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Predict ➜
              </Typography>
              <Typography color="text.secondary">
                Estimate a student’s grade for a specific course.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            component={Link}
            to="/recommend"
            sx={{
              textDecoration: "none",
              height: "100%",
              transition: "all 0.2s ease",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Recommend ➜
              </Typography>
              <Typography color="text.secondary">
                Get top course picks by roll number with insights.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
