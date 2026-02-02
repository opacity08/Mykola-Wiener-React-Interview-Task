import { useState } from "react";
import {
  Box,
  Typography,
  Divider,
  Alert,
  Button,
  Skeleton,
} from "@mui/material";

import { useAppSelector } from "../../store/hooks";
import { useScoreboard } from "../../api/hooks/useScoreboard";
import { mapEventToUiGame } from "../../api/mappers/scoreboard";
import { GameCard } from "../../components/scoreboard/GameCard";
import { GameDetailsDrawer } from "../../components/scoreboard/GameDetailsDrawer";

export const DashboardPage = () => {
  const league = useAppSelector((state) => state.league.league);
  const scoreboard = useScoreboard(league);

  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const events = scoreboard.data?.events ?? [];
  const games = events.map(mapEventToUiGame);

  return (
    <Box p={2}>
      <Typography variant="h5">Dashboard</Typography>
      <Typography sx={{ mt: 1 }}>Current league: {league}</Typography>

      <Divider sx={{ my: 2 }} />

      {scoreboard.isLoading && (
        <Box sx={{ display: "grid", gap: 1 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={110} />
          ))}
        </Box>
      )}

      {scoreboard.isError && (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => scoreboard.refetch()}
            >
              Retry
            </Button>
          }
        >
          Failed to load games:{" "}
          {scoreboard.error instanceof Error
            ? scoreboard.error.message
            : "Unknown error"}
        </Alert>
      )}

      {!scoreboard.isLoading && !scoreboard.isError && games.length === 0 && (
        <Alert severity="info">No games to display.</Alert>
      )}

      {!scoreboard.isLoading && !scoreboard.isError && games.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gap: 1,
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          {games.slice(0, 20).map((g) => (
            <GameCard key={g.id} game={g} onClick={setSelectedEventId} />
          ))}
        </Box>
      )}

      <GameDetailsDrawer
        open={Boolean(selectedEventId)}
        onClose={() => setSelectedEventId(null)}
        league={league}
        eventId={selectedEventId}
      />
    </Box>
  );
};
