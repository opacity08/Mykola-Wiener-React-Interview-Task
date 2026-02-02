const ESPN_BASE_URL = "https://site.api.espn.com/apis/site/v2/sports";

export type League = "nba" | "nfl";

const sportByLeague: Record<League, string> = {
  nba: "basketball",
  nfl: "football",
};

// fetch-wrapper
export async function espnFetch<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`ESPN API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

// helpers for URL
export function getScoreboardUrl(league: League): string {
  const sport = sportByLeague[league];
  return `${ESPN_BASE_URL}/${sport}/${league}/scoreboard`;
}

export function getSummaryUrl(
  league: League,
  eventId: string
): string {
  const sport = sportByLeague[league];
  return `${ESPN_BASE_URL}/${sport}/${league}/summary?event=${eventId}`;
}

export function getTeamsUrl(league: League): string {
  const sport = sportByLeague[league];
  return `${ESPN_BASE_URL}/${sport}/${league}/teams`;
}
