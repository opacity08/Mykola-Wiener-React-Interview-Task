import { useQuery } from "@tanstack/react-query";
import type { League } from "../espnClient";
import { espnFetch, getTeamsUrl } from "../espnClient";
import type { EspnTeamsResponse } from "../teamTypes";

export function useTeams(league: League) {
  return useQuery({
    queryKey: ["teams", league],
    queryFn: () => espnFetch<EspnTeamsResponse>(getTeamsUrl(league)),
    staleTime: 5 * 60_000,
  });
}
