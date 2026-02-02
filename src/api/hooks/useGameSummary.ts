import { useQuery } from "@tanstack/react-query";
import type { League } from "../espnClient";
import { espnFetch, getSummaryUrl } from "../espnClient";
import type { EspnGameSummaryResponse } from "../summaryTypes";

export function useGameSummary(league: League, eventId: string | null) {
  return useQuery({
    queryKey: ["gameSummary", league, eventId],
    queryFn: () =>
      espnFetch<EspnGameSummaryResponse>(
        getSummaryUrl(league, eventId!)
      ),
    enabled: Boolean(eventId),
    staleTime: 60_000,
  });
}
