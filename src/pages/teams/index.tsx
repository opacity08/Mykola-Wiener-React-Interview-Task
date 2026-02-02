import { useState } from "react";
import {
  Box,
  Typography,
  Alert,
  Skeleton,
} from "@mui/material";

import { useAppSelector } from "../../store/hooks";
import { useTeams } from "../../api/hooks/useTeams";
import { mapEspnTeam } from "../../api/mappers/teams";
import { TeamCard } from "../../components/teams/TeamCard";
import { TeamDetailsDrawer } from "../../components/teams/TeamDetailsDrawer";

export const TeamsPage = () => {
  const league = useAppSelector((state) => state.league.league);
  const teamsQuery = useTeams(league);

  const [selectedTeam, setSelectedTeam] = useState<null | ReturnType<
    typeof mapEspnTeam
  >>(null);

  const teams =
    teamsQuery.data?.sports?.[0]?.leagues?.[0]?.teams
      ?.map((t) => mapEspnTeam(t.team))
      .filter(Boolean) ?? [];

  return (
    <Box p={2}>
      <Typography variant="h5">Teams</Typography>
      <Typography sx={{ mt: 1 }}>Current league: {league}</Typography>

      <Box sx={{ mt: 2 }}>
        {teamsQuery.isLoading && (
          <Box sx={{ display: "grid", gap: 1 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" height={80} />
            ))}
          </Box>
        )}

        {teamsQuery.isError && (
          <Alert severity="error">Failed to load teams</Alert>
        )}

        {!teamsQuery.isLoading && !teamsQuery.isError && teams.length === 0 && (
          <Alert severity="info">No teams</Alert>
        )}

        {!teamsQuery.isLoading && !teamsQuery.isError && teams.length > 0 && (
          <Box
            sx={{
              display: "grid",
              gap: 1,
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            }}
          >
            {teams.map((team) => (
              <TeamCard
                key={team!.id}
                team={team!}
                onClick={() => setSelectedTeam(team!)}
              />
            ))}
          </Box>
        )}
      </Box>

      <TeamDetailsDrawer
        open={Boolean(selectedTeam)}
        onClose={() => setSelectedTeam(null)}
        team={selectedTeam}
      />
    </Box>
  );
};
