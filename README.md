# FlowPilot UI Prototype

FlowPilot is a Business Process Optimization Engine. This repository contains the frontend implementation based on the UI & Prototype Specification.

## Tech Stack

- **React 18+** (Vite)
- **Tailwind CSS** (Styling)
- **bpmn-js** (BPMN 2.0 Rendering)
- **Chart.js** (KPI & Analytics Charts)
- **Axios** (API Interaction)
- **React Router v6** (Routing)

## Project Structure

```text
src/
├── api/          # Axios configuration & interceptors
├── components/   # Reusable UI components (AppShell, TopNavBar, etc.)
├── context/      # Shared state (AuthContext)
├── pages/        # Screen implementations (SCR-01 to SCR-07)
├── styles/       # Global CSS & Tailwind imports
└── App.jsx       # Routing & Protected Routes
```

## Setup & Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Configuration**
    Create a `.env` file in the root directory (optional, defaults to http://localhost:8000/api/v1):
    ```env
    VITE_API_URL=your_api_url
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```

4.  **Build for Production**
    ```bash
    npm run build
    ```

## Key Features Implemented

- **SCR-01 Login**: JWT-based authentication flow.
- **SCR-02 Dashboard**: Overview of datasets, stats, and project milestones.
- **SCR-03 Upload**: Event log (CSV/XES) upload with client-side column validation.
- **SCR-04 Model Viewer**: Interactive BPMN diagram rendering with zoom/pan.
- **SCR-05 Analytics**: KPI cards and bottleneck analysis heatmap.
- **SCR-06 Simulation**: What-if resource simulation with impact prediction.
- **SCR-07 Datasets**: Management list for all uploaded process logs.
