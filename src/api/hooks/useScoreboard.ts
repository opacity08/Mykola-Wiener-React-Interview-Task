import { useQuery } from "@tanstack/react-query";
import type { League } from "../espnClient";
import { espnFetch, getScoreboardUrl } from "../espnClient";
import type { EspnScoreboardResponse } from "../types";

export function useScoreboard(league: League) {
  return useQuery({
    queryKey: ["scoreboard", league],
    queryFn: () => espnFetch<EspnScoreboardResponse>(getScoreboardUrl(league)),
    staleTime: 30_000, 
  });
}
