import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { UiTeam } from "../../api/mappers/teams";

type Props = {
  open: boolean;
  onClose: () => void;
  team: UiTeam | null;
};

export const TeamDetailsDrawer = ({ open, onClose, team }: Props) => {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: "100%", sm: 360 } } }}
    >
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="h6" sx={{ flex: 1, fontWeight: 700 }}>
          Team details
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider />

      {team && (
        <Box sx={{ p: 2, display: "grid", gap: 2 }}>
          <Avatar src={team.logo} sx={{ width: 80, height: 80 }} />
          <Typography variant="h6">{team.name}</Typography>
          <Typography color="text.secondary">{team.abbr}</Typography>
        </Box>
      )}
    </Drawer>
  );
};
