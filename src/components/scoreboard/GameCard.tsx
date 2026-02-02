import { Card, CardContent, Typography, Box, Avatar } from "@mui/material";
import type { UiGame } from "../../api/mappers/scoreboard";
import { StatusBadge } from "../ui/StatusBadge";

type Props = {
  game: UiGame;
  onClick?: (id: string) => void;
};

const getTone = (statusText: string): "neutral" | "success" | "warning" => {
  const s = statusText.toLowerCase();

  if (s.includes("final")) return "success";
  if (s.includes("q") || s.includes("half") || s.includes("in progress")) return "warning";

  return "neutral";
};

export const GameCard = ({ game, onClick }: Props) => {
  return (
    <Card
      variant="outlined"
      sx={{
        cursor: onClick ? "pointer" : "default",
        "&:hover": onClick ? { bgcolor: "action.hover" } : undefined,
      }}
      onClick={() => onClick?.(game.id)}
    >
      <CardContent>
        <Typography sx={{ fontWeight: 700 }}>{game.title}</Typography>
        <div style={{ marginBottom: 8 }}>
            <StatusBadge tone={getTone(game.statusText)}>{game.statusText}</StatusBadge>
        </div>

        <Box sx={{ display: "grid", gap: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src={game.away.logo}
              alt={game.away.abbr ?? game.away.name}
              sx={{ width: 28, height: 28 }}
            />
            <Typography sx={{ flex: 1 }}>
              {game.away.abbr ?? game.away.name}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>
              {game.away.score ?? "—"}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src={game.home.logo}
              alt={game.home.abbr ?? game.home.name}
              sx={{ width: 28, height: 28 }}
            />
            <Typography sx={{ flex: 1 }}>
              {game.home.abbr ?? game.home.name}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>
              {game.home.score ?? "—"}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
