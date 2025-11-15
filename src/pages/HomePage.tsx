import {
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

import { useSearchGamesQuery } from "../services/rawgAPI";
import SearchResults from "../components/SearchResults";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, error, isLoading } = useSearchGamesQuery(searchTerm, {
    skip: searchTerm.length < 2,
  });

  return (
    <>
      <Box
        component="section"
        sx={{
          background: "rgba(0, 0, 0, 0.86)",
          minWidth: "100%",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography variant="h4" color="white" fontWeight="bold">
          Ready to fight?
        </Typography>
        <TextField
          label="First Game"
          variant="filled"
          fullWidth
          sx={{
            color: "white",
            background: "rgba(73, 73, 73, 1)",
            width: "600px",
            borderRadius: 5,
          }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <SearchResults results={data?.results} error={error} isLoading={isLoading} />
        <TextField
          label="Second Game"
          variant="filled"
          fullWidth
          sx={{
            color: "white",
            background: "rgba(73, 73, 73, 1)",
            width: "600px",
            borderRadius: 5,
          }}
        />
        <Button variant="contained" color="primary">
          versus
        </Button>
      </Box>
    </>
  );
};

export default HomePage;
