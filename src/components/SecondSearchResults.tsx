import { Typography, Grid, Card, CardContent, CardMedia } from "@mui/material";
import type { Game, Props } from "../types/rawgResultsTypes";

const SecondSearchResults = ({ results, error, isLoading, onSelect }: Props) => {
  if (isLoading) {
    return <Typography color="white">Loading...</Typography>;
  }

  if (error) {
    return <Typography color="white">Error fetching data!</Typography>;
  }

  if (!Array.isArray(results) || results.length === 0) {
    return (
      <Typography color="gray" sx={{ mt: 3 }} align="center">
        no results !
      </Typography>
    );
  }

  return (
    <>
      <Grid container spacing={3}>
        {results.map((game: Game) => (
          <Grid key={game.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <Card
              onClick={() => onSelect(game.name)}
              sx={{
                backgroundColor: "#1e1e1e",
                borderRadius: 3,
                overflow: "hidden",
                transition: "all 0.3s ease",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: "scale(1.04)",
                  boxShadow: "0 0 20px rgba(0,188,212,0.4)",
                  cursor: 'pointer'
                },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={
                  game.background_image ||
                  "https://via.placeholder.com/400x225?text=No+Image"
                }
                alt={game.name}
                sx={{ objectFit: "cover" }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  variant="subtitle1"
                  noWrap
                  sx={{ color: "#fff", fontWeight: 600 }}
                >
                  {game.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "gray", mt: 0.5 }}>
                  {game.released
                    ? game.released.split("-")[0]
                    : "unknown released date"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default SecondSearchResults;
