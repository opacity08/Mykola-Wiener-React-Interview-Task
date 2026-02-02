export type EspnTeamsResponse = {
  sports?: Array<{
    leagues?: Array<{
      teams?: Array<{
        team?: EspnTeam;
      }>;
    }>;
  }>;
};

export type EspnTeam = {
  id?: string;
  displayName?: string;
  abbreviation?: string;
  logos?: Array<{ href?: string }>;
  color?: string;
  alternateColor?: string;
};
