import { Card, CardContent, Typography, Avatar, Box } from "@mui/material";
import type { UiTeam } from "../../api/mappers/teams";

type Props = {
  team: UiTeam;
  onClick?: (id: string) => void;
};

export const TeamCard = ({ team, onClick }: Props) => {
  return (
    <Card
      variant="outlined"
      sx={{
        cursor: onClick ? "pointer" : "default",
        "&:hover": onClick ? { bgcolor: "action.hover" } : undefined,
      }}
      onClick={() => onClick?.(team.id)}
    >
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Avatar src={team.logo} alt={team.abbr ?? team.name} />
          <Box>
            <Typography sx={{ fontWeight: 700 }}>{team.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {team.abbr}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
