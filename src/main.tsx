import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter } from "react-router";
import { Refine } from "@refinedev/core";
import routerProvider from "@refinedev/react-router";

import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { Provider } from "react-redux";
import { store } from "./store";

import SportsScoreIcon from "@mui/icons-material/SportsScore";
import GroupsIcon from "@mui/icons-material/Groups";

import "./index.css";
import App from "./App";

// Create a base MUI theme (default for now, will customize later)
const theme = createTheme({});

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <Refine
              routerProvider={routerProvider}
              resources={[
                { name: "scoreboard", list: "/", meta: { label: "Scoreboard", icon: <SportsScoreIcon />, } },
                { name: "teams", list: "/teams", meta: { label: "Teams", icon: <GroupsIcon />, } },
              ]}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
              }}
            >
              <App />
            </Refine>
          </BrowserRouter>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
