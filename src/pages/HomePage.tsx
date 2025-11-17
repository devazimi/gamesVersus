import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Card,
  CardContent,
  Stack,
  Divider,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearchGamesQuery } from "../services/rawgAPI";
import FirstSearchResults from "../components/FirstSearchResults";
import SecondSearchResults from "../components/SecondSearchResults";
import { type Game } from "../types/rawgResultsTypes";

const HomePage = () => {
  const navigate = useNavigate();

  // First Search
  const [firstSearchTerm, setFirstSearchTerm] = useState("");
  const [showFirstResults, setShowFirstResults] = useState(false);
  const [firstGame, setFirstGame] = useState<Game | null>(null);
  const {
    data: firstData,
    error: firstError,
    isLoading: firstIsLoading,
  } = useSearchGamesQuery(firstSearchTerm, {
    skip: firstSearchTerm.length < 2,
  });

  // Second Search
  const [secondSearchTerm, setSecondSearchTerm] = useState("");
  const [showSecondResults, setShowSecondResults] = useState(false);
  const [secondGame, setSecondGame] = useState<Game | null>(null);
  const {
    data: secondData,
    error: secondError,
    isLoading: secondIsLoading,
  } = useSearchGamesQuery(secondSearchTerm, {
    skip: secondSearchTerm.length < 2,
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background: "#0b0b0b",
        py: { xs: 4, md: 8 },
        px: 2,
      }}
    >
      <Container maxWidth="md">
        {/* title */}
        <Typography
          variant="h3"
          sx={{
            color: "white",
            textAlign: "center",
            fontWeight: 800,
            mb: 4,
          }}
        >
          Ready to Fight?
        </Typography>

        {/* Main Card */}
        <Card
          sx={{
            background: "rgba(255,255,255,0.05)",
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: { xs: 2, md: 4 },
            boxShadow: "0 0 25px rgba(0,0,0,0.6)",
          }}
        >
          <CardContent>
            <Stack spacing={3}>
              {/* First Search*/}
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ color: "#aaa", mb: 1, fontWeight: 600 }}
                >
                  First Game
                </Typography>
                <TextField
                  placeholder="Type to search..."
                  variant="filled"
                  fullWidth
                  InputProps={{
                    sx: {
                      background: "rgba(60,60,60,0.8)",
                      borderRadius: 2,
                      "& input": { color: "white" },
                    },
                  }}
                  value={firstSearchTerm}
                  onChange={(e) => {
                    setFirstSearchTerm(e.target.value);
                    setShowFirstResults(true);
                  }}
                />
              </Box>

              {/* First Search Results*/}
              {firstSearchTerm.length >= 2 && showFirstResults && (
                <Box sx={{ mt: 1 }}>
                  <FirstSearchResults
                    results={firstData?.results}
                    error={firstError}
                    isLoading={firstIsLoading}
                    onSelect={(game) => {
                      setFirstGame(game);
                      setFirstSearchTerm(game.name);
                      setShowFirstResults(false);
                    }}
                  />
                </Box>
              )}

              {/* Divider Button*/}
              <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />

              {/* Second Search*/}
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ color: "#aaa", mb: 1, fontWeight: 600 }}
                >
                  Second Game
                </Typography>
                <TextField
                  placeholder="Type to search..."
                  variant="filled"
                  fullWidth
                  sx={{
                    background: "rgba(60,60,60,0.8)",
                    borderRadius: 2,
                    "& input": { color: "white" },
                  }}
                  value={secondSearchTerm}
                  onChange={(e) => {
                    setSecondSearchTerm(e.target.value);
                    setShowSecondResults(true);
                  }}
                />
              </Box>

              {secondSearchTerm.length >= 2 && showSecondResults && (
                <Box sx={{ mt: 1 }}>
                  <SecondSearchResults
                    results={secondData?.results}
                    error={secondError}
                    isLoading={secondIsLoading}
                    onSelect={(game) => {
                      setSecondGame(game);
                      setSecondSearchTerm(game.name);
                      setShowSecondResults(false);
                    }}
                  />
                </Box>
              )}

              {/* Versus Button*/}
              <Button
                variant="contained"
                size="large"
                onClick={() =>
                  navigate("/versus", {
                    state: {
                      firstId: firstGame?.id,
                      secondId: secondGame?.id,
                    },
                  })
                }
                sx={{
                  background: "linear-gradient(45deg, #009ffd, #2a2a72)",
                  borderRadius: 3,
                  py: 1.4,
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  mt: 2,
                  "&:hover": {
                    background: "linear-gradient(45deg, #0077cc, #1e1e5a)",
                  },
                }}
              >
                VERSUS
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default HomePage;
