import { Box, Typography } from "@mui/material";
import { type InfoRowProps } from "../types/rawgResultsTypes";

const InfoRow = ({ label, value }: InfoRowProps) => (
  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
    <Typography sx={{ color: "#bbb", fontWeight: 500 }}>{label}</Typography>
    <Typography sx={{ color: "#fff", fontWeight: 600 }}>
      {value || "-"}
    </Typography>
  </Box>
);

export default InfoRow;