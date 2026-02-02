export type EspnGameSummaryResponse = {
  header?: {
    id?: string;
    shortName?: string;
    competitions?: Array<{
      id?: string;
      competitors?: Array<{
        homeAway?: "home" | "away";
        score?: string;
        team?: {
          displayName?: string;
          abbreviation?: string;
          logo?: string;
        };
      }>;
      status?: {
        type?: {
          detail?: string;
          description?: string;
        };
      };
      venue?: {
        fullName?: string;
        address?: {
          city?: string;
          state?: string;
        };
      };
    }>;
  };
  gameInfo?: {
    venue?: {
      fullName?: string;
      address?: { city?: string; state?: string };
    };
  };
};
