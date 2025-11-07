import { Box, Button, List, ListItem, TextField, Typography } from "@mui/material";
import { useState } from "react";

import { useSearchGamesQuery } from "../services/rawgAPI";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, error, isLoading } = useSearchGamesQuery(searchTerm, {
    skip: searchTerm.length < 2,
  });

  interface Game {
    id: number;
    name: string;
  }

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
        {isLoading && <Typography color="white" >Loading...</Typography>}
        {error && <Typography color='white'>Error fetching data!</Typography>}
        {data && (
          <List>
            {data.results.map((game: Game) => (
              <ListItem key={game.id}>
                <Typography color="white">{game.name}</Typography>
              </ListItem>
            ))}
          </List>
        )}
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
