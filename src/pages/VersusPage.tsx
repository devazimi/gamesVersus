import { Box, Typography, Grid } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useGameDetailsQuery } from "../services/rawgAPI";

import GameCard from "../components/GameCard";

const VersusPage = () => {
  const { state } = useLocation();
  const { firstId, secondId } = state || {};

  const { data: firstData, isLoading: loading1 } = useGameDetailsQuery(firstId);
  const { data: secondData, isLoading: loading2 } =
    useGameDetailsQuery(secondId);

  if (loading1 || loading2) {
    return (
      <Box sx={{ color: "white", p: 4, textAlign: "center" }}>
        <Typography variant="h4">Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#0b0b0b",
        p: { xs: 2, md: 6 },
      }}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          color: "white",
          fontWeight: 900,
          mb: 5,
          letterSpacing: 1,
        }}
      >
        {firstData.name} <span style={{ color: "#00bcd4" }}>VS</span>{" "}
        {secondData.name}
      </Typography>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <GameCard data={firstData} />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <GameCard data={secondData} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default VersusPage;
