# 🏀 Sports Dashboard (ESPN API)

A small sports dashboard application built as a technical test task. The project demonstrates application architecture, state management, and real API integration using modern React tooling.

---

## 🚀 Setup

### Prerequisites

* **Node.js** 18+
* **npm**

### Install dependencies

```bash
npm install
```

### Run the project

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 🧠 Architecture Notes

### Tech Stack

* **React 18 + TypeScript**
* **Vite** — build tool
* **Refine.dev** — application structure, routing, and layout
* **Material‑UI (MUI)** — UI components
* **Emotion** — CSS‑in‑JS styling
* **Redux Toolkit** — global UI state
* **React Query (@tanstack/react-query)** — server state and API caching

---

### Application Structure

#### Refine.dev

* Used for application layout, routing, and navigation
* Sidebar menu is generated from `resources`
* Custom `Header` and `Title` components are injected into `ThemedLayout`

---

### State Management

#### Redux Toolkit

* Used **only** for global UI state
* Stores selected league: `nba | nfl`

#### React Query

* Used for all server data (scoreboard, game summary, teams)
* Handles loading, error, and empty states
* Provides caching and refetching
* Query keys include the selected league to separate NBA and NFL data

---

### API Layer

* Uses the **public ESPN API** (no authentication required)
* All requests go through a small fetch wrapper (`espnClient`)
* Custom data hooks:

  * `useScoreboard`
  * `useGameSummary`
  * `useTeams`
* ESPN responses are mapped to UI‑friendly models via mapper functions

---

### UI

* Responsive layout using MUI `Grid` / `Box`
* Game and Team details displayed in **Drawers**
* Loading, error, and empty states implemented for all views
* At least one custom **Emotion‑styled component** (`StatusBadge`)
* MUI theme is shared with Emotion via module augmentation

---

## 📡 ESPN API Usage

* Public ESPN endpoints are used
* No API key or authentication required

### Example endpoints

* **Scoreboard**: `/scoreboard`
* **Game summary**: `/summary?event={id}`
* **Teams**: `/teams`

Requests are cached with React Query to avoid unnecessary refetching.

> **Note:** The ESPN API is unofficial and may change.
> Requests are kept minimal and cached responsibly.

---

## 📌 Assumptions

* Redux is intentionally limited to **UI state only**
* Server data is managed exclusively via React Query
* ESPN API responses are partially optional and loosely typed due to inconsistent structure
* Drawer components are preferred over modals for better mobile UX
* The project focuses on architecture, data flow, and correctness rather than visual polish
