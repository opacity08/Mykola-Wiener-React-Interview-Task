import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import { useMediaQuery, useTheme } from "@mui/material";

import { useThemedLayoutContext } from "@refinedev/mui";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setLeague } from "../../store/leagueSlice";

export const AppHeader = () => {
  const league = useAppSelector((state) => state.league.league);
  const dispatch = useAppDispatch();

  // Layout context from Refine (controls sider)
  const {
    siderCollapsed,
    setSiderCollapsed,
    mobileSiderOpen,
    setMobileSiderOpen,
    } = useThemedLayoutContext();

    const handleToggleMenu = () => {
    if (isDesktop) {
        // Desktop: collapse/expand persistent sider
        setSiderCollapsed(!siderCollapsed);
    } else {
        // Mobile: open/close mobile drawer
        setMobileSiderOpen(!mobileSiderOpen);
    }
    };

  const handleLeagueChange = (event: SelectChangeEvent) => {
    dispatch(setLeague(event.target.value as "nba" | "nfl"));
  };

  const theme = useTheme();
const isDesktop = useMediaQuery(theme.breakpoints.up("md"));



  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        {/* Burger on all screens */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleToggleMenu}
          aria-label="toggle menu"
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
          ESPN Sports
        </Typography>

        <Box sx={{ flex: 1 }} />

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel 
            id="league-select-label"
            sx={{ color: "white", "&.Mui-focused": { color: "white", }}}>League</InputLabel>
          <Select
            labelId="league-select-label"
            value={league}
            label="League"
            onChange={handleLeagueChange}
            sx={{
                color: "white", 
                ".MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255,255,255,0.5)",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255,255,255,0.5)",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255,255,255,0.5)",
                },
                ".MuiSvgIcon-root": {
                    color: "white",
                },
            }}
          >
            <MenuItem value="nba">NBA</MenuItem>
            <MenuItem value="nfl">NFL</MenuItem>
          </Select>
        </FormControl>
      </Toolbar>
    </AppBar>
  );
};
