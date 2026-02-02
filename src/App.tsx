import { Routes, Route, Outlet } from "react-router";
import { ThemedLayout } from "@refinedev/mui";
import { AppTitle } from "./components/layout/Title";
import { AppHeader } from "./components/layout/Header";

import { DashboardPage } from "./pages/dashboard";
import { TeamsPage } from "./pages/teams";

function App() {
  return (
    <Routes>
      <Route
        element={
          <ThemedLayout Title={AppTitle} Header={AppHeader}>
            <Outlet />
          </ThemedLayout>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/teams" element={<TeamsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
