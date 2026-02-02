import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Alert,
  Button,
  Skeleton,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import type { League } from "../../api/espnClient";
import { useGameSummary } from "../../api/hooks/useGameSummary";

type Props = {
  open: boolean;
  onClose: () => void;
  league: League;
  eventId: string | null;
};

export const GameDetailsDrawer = ({ open, onClose, league, eventId }: Props) => {
  const summary = useGameSummary(league, eventId);

  const competition = summary.data?.header?.competitions?.[0];
  const statusText =
    competition?.status?.type?.detail ??
    competition?.status?.type?.description ??
    "—";

  const competitors = competition?.competitors ?? [];
  const home =
    competitors.find((c) => c.homeAway === "home") ?? competitors[0];
  const away =
    competitors.find((c) => c.homeAway === "away") ?? competitors[1];

  const venue =
    competition?.venue?.fullName ??
    summary.data?.gameInfo?.venue?.fullName ??
    "—";

  const city =
    competition?.venue?.address?.city ??
    summary.data?.gameInfo?.venue?.address?.city;

  const state =
    competition?.venue?.address?.state ??
    summary.data?.gameInfo?.venue?.address?.state;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: "100%", sm: 420 } },
      }}
    >
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="h6" sx={{ flex: 1, fontWeight: 700 }}>
          Game details
        </Typography>
        <IconButton onClick={onClose} aria-label="close">
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        {/* Loading */}
        {summary.isLoading && (
          <Box sx={{ display: "grid", gap: 1 }}>
            <Skeleton variant="text" height={32} />
            <Skeleton variant="rounded" height={90} />
            <Skeleton variant="text" />
            <Skeleton variant="text" />
          </Box>
        )}

        {/* Error */}
        {summary.isError && (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => summary.refetch()}
              >
                Retry
              </Button>
            }
          >
            Error loading summary:{" "}
            {summary.error instanceof Error
              ? summary.error.message
              : "Unknown error"}
          </Alert>
        )}

        {/* Empty */}
        {!summary.isLoading && !summary.isError && !summary.data && (
          <Alert severity="info">No game data available.</Alert>
        )}

        {/* Data */}
        {!summary.isLoading && !summary.isError && summary.data && (
          <Box sx={{ display: "grid", gap: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {summary.data.header?.shortName ?? `Event ${eventId}`}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {statusText}
            </Typography>

            <Box sx={{ display: "grid", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                  src={away?.team?.logo}
                  sx={{ width: 28, height: 28 }}
                />
                <Typography sx={{ flex: 1 }}>
                  {away?.team?.abbreviation ?? away?.team?.displayName ?? "Away"}
                </Typography>
                <Typography sx={{ fontWeight: 700 }}>
                  {away?.score ?? "—"}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                  src={home?.team?.logo}
                  sx={{ width: 28, height: 28 }}
                />
                <Typography sx={{ flex: 1 }}>
                  {home?.team?.abbreviation ?? home?.team?.displayName ?? "Home"}
                </Typography>
                <Typography sx={{ fontWeight: 700 }}>
                  {home?.score ?? "—"}
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Venue
            </Typography>
            <Typography>
              {venue}
              {(city || state) ? ` — ${[city, state].filter(Boolean).join(", ")}` : ""}
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};
