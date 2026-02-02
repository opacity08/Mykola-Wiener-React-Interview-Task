import { Box } from "@mui/material";
import logo from "../../assets/logo.png";

export const AppTitle = () => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", g: 1 }}>
      <img
        src={logo}
        alt="Logo"
        style={{ width: "100%", maxWidth: 110 }}
      />      
    </Box>
  );
};
