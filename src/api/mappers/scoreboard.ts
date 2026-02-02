import type { EspnEvent } from "../types";

export type UiGame = {
  id: string;
  title: string;
  statusText: string;
  date?: string;
  home: { name: string; abbr?: string; score?: string; logo?: string };
  away: { name: string; abbr?: string; score?: string; logo?: string };
};

export function mapEventToUiGame(event: EspnEvent): UiGame {
  const competition = event.competitions?.[0];
  const competitors = competition?.competitors ?? [];

  const home =
    competitors.find((c) => c.homeAway === "home") ?? competitors[0];
  const away =
    competitors.find((c) => c.homeAway === "away") ?? competitors[1];

  const homeTeam = home?.team;
  const awayTeam = away?.team;

  return {
    id: event.id,
    title: event.shortName ?? event.name ?? `Event ${event.id}`,
    statusText:
      event.status?.type?.detail ??
      event.status?.type?.description ??
      "—",
    date: event.date,
    home: {
      name: homeTeam?.displayName ?? "Home",
      abbr: homeTeam?.abbreviation,
      score: home?.score,
      logo: homeTeam?.logo,
    },
    away: {
      name: awayTeam?.displayName ?? "Away",
      abbr: awayTeam?.abbreviation,
      score: away?.score,
      logo: awayTeam?.logo,
    },
  };
}
