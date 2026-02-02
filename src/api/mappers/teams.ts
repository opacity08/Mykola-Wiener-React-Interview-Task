import type { EspnTeam } from "../teamTypes";

export type UiTeam = {
  id: string;
  name: string;
  abbr?: string;
  logo?: string;
};

export function mapEspnTeam(team?: EspnTeam): UiTeam | null {
  if (!team?.id) return null;

  return {
    id: team.id,
    name: team.displayName ?? "Unknown",
    abbr: team.abbreviation,
    logo: team.logos?.[0]?.href,
  };
}