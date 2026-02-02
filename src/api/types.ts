export type EspnScoreboardResponse = {
  events?: EspnEvent[];
};

export type EspnEvent = {
  id: string;
  name?: string;
  shortName?: string;
  date?: string; // ISO string
  status?: {
    type?: {
      name?: string;        // e.g. "STATUS_FINAL"
      description?: string; // e.g. "Final"
      detail?: string;      // e.g. "Final" / "Q4 02:13"
      state?: string;       // e.g. "pre" | "in" | "post"
    };
  };
  competitions?: Array<{
    competitors?: EspnCompetitor[];
  }>;
};

export type EspnCompetitor = {
  homeAway?: "home" | "away";
  score?: string;
  team?: {
    id?: string;
    displayName?: string;
    abbreviation?: string;
    logo?: string;
  };
};
