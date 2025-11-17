import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Chip,
} from "@mui/material";
import type { Game, GameCardProp } from "../types/rawgResultsTypes";

import InfoRow from "./InfoRow";

const GameCard = ({ data }: GameCardProp) => {
  return (
    <Card
      sx={{
        background: "rgba(255,255,255,0.05)",
        borderRadius: 4,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 0 25px rgba(0,0,0,0.6)",
      }}
    >
      <Grid container>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <CardMedia
            component="img"
            image={data.background_image}
            alt={data.name}
            sx={{ objectFit: "cover", maxWidth: "auto", height: "100%" }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 8, md: 7 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ color: "white", fontWeight: 800 }}>
              {data.name}
            </Typography>
            <Typography sx={{ color: "#999", mt: 0.5 }}>{data.slug}</Typography>

            <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.1)" }} />

            <InfoRow
              label="Developer"
              value={data.developers?.[0]?.name || "Unknown"}
            />
            <InfoRow
              label="Publisher"
              value={data.publishers?.[0]?.name || "Unknown"}
            />
            <InfoRow
              label="Release Year"
              value={data.released?.split("-")[0]}
            />
            <InfoRow label="Play Time" value={data.playtime + "h"} />
            <InfoRow label="Rating" value={data.rating} />
            <InfoRow label="Metacritic" value={data.metacritic} />

            <Box sx={{ mt: 2 }}>
              <Typography sx={{ color: "#bbb", mb: 1, fontWeight: 600 }}>
                Genres
              </Typography>
              {data.genres?.map((g: Game) => (
                <Chip
                  key={g.id}
                  label={g.name}
                  sx={{
                    mr: 1,
                    mb: 1,
                    background: "rgba(255,255,255,0.1)",
                    color: "white",
                  }}
                />
              ))}
            </Box>
          </CardContent>
        </Grid>

        <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.1)" }} />

        <Grid size={{ xs: 12, md: 12 }}>
          <CardContent sx={{ p: 3 }}>
            <Box>
              <Typography sx={{ color: "#bbb", fontWeight: 600, mb: 1 }}>
                Description
              </Typography>
              <Typography
                sx={{ color: "#ddd", fontSize: "0.9rem", lineHeight: 1.6 }}
              >
                {data.description_raw?.slice(0, 500) || "No Description"}...
              </Typography>
            </Box>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  );
};

export default GameCard;
