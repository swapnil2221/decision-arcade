# Decision Arcade

An interactive simulation platform where players make real business and life decisions under time pressure, then receive detailed analysis of their decision-making style.

## Product Purpose

Decision Arcade presents players with realistic multi-round scenarios — launching a coffee brand, negotiating a raise, managing a PR crisis — and challenges them to allocate limited resources across five dimensions: Money, Time, Energy, Trust, and Growth. After completing a simulation, players receive a personalised report covering their outcome, score, decision personality, strongest skill, and blind spot. The platform is designed for individual learning, classroom use, and team workshops.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS Variables |
| Charts | Recharts |
| Icons | Lucide React |
| Storage | Browser localStorage (no backend) |
| Deployment | Vercel (recommended) |

---

## Folder Structure

```
src/
  app/                      # Next.js App Router pages
    page.tsx                # Home
    simulations/            # Simulation library
    simulate/[id]/          # Simulation runner
    results/                # My Results history
    how-it-works/           # Explainer page
    about/                  # About page
    for-educators/          # Educator landing page
    for-teams/              # Teams landing page
    privacy/                # Privacy policy
    terms/                  # Terms of use
    beta-terms/             # Beta-specific terms
    educational-disclaimer/ # Educational disclaimer
  components/
    layout/
      Header.tsx            # Nav with beta banner + dynamic CTA
      Footer.tsx            # Footer with all links
    simulate/
      FinalReport.tsx       # Post-simulation report
      ResourceDashboard.tsx # Resource meters
      ConsequenceScreen.tsx # Post-decision consequence view
    simulations/
      SimulationCard.tsx    # Card in the library grid
      FilterBar.tsx         # Category/difficulty/duration filters
    home/                   # Homepage sections
    FormButton.tsx          # Button that opens an external form URL
    ThemeToggle.tsx         # Dark/light mode toggle
  hooks/
    useSimulation.ts        # Simulation state machine
    useTimer.ts             # Timer for Quick Challenge mode
    useLocalStorage.ts      # Generic localStorage hook
  lib/
    engine/
      types.ts              # All shared TypeScript types
      engine.ts             # Core simulation logic
      seededRandom.ts       # Seeded random (kept but not used for percentiles)
    data/
      simulations.ts        # Exports all 12 simulations
      coffeeSimulation.ts   # Coffee Brand Launch (7 rounds)
      sims/                 # 11 additional simulations
    storage/
      types.ts              # StorageAdapter interface
      local-storage-adapter.ts  # localStorage implementation
      index.ts              # Singleton export: storage
    analytics/
      types.ts              # AnalyticsEvent union type
      console-adapter.ts    # Dev-mode console logger
      vercel-adapter.ts     # Vercel Web Analytics adapter
      index.ts              # Singleton export: track()
    classroom/
      types.ts              # Future classroom data models (not yet implemented)
    forms.ts                # External form URL helpers
    utils.ts                # Shared utilities (formatCash, difficultyColor)
```

---

## How to Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## How Simulations Are Defined

Each simulation is a TypeScript object implementing the `Simulation` type from `src/lib/engine/types.ts`.

```typescript
const mySimulation: Simulation = {
  id: "my-sim",          // URL slug: /simulate/my-sim
  title: "...",
  category: "Business",
  description: "...",    // Short — used in library card
  longDescription: "...", // Used on intro screen
  duration: "20-30 min",
  difficulty: "Medium",
  decisions: 6,          // Number of rounds
  initialState: { ... }, // Starting resource values
  rounds: [...],         // SimulationRound[]
  resultRules: [...],    // ResultRule[] — determines outcome label
};
```

Add it to `src/lib/data/simulations.ts` to include it in the library.

### Rounds

Each round has a situation (the scenario text), a context (optional background), and 3-4 choices. Each choice has `immediateEffects` (applied now) and optional `delayedEffects` (applied at a specified future round index).

### Result Rules

Result rules are evaluated in priority order. The first rule whose `condition(finalState)` returns true determines the player's outcome label and description.

---

## How Scoring Works

```
score = (resourceScore × 0.30) + (cashScore × 0.25) + (customerScore × 0.25) + (satisfactionScore × 0.20)
```

- `resourceScore` = average of Money, Time, Energy, Trust, Growth (0–100 each)
- `cashScore` = min(100, cash / 50000 × 80)
- `customerScore` = min(100, customers × 1.2)
- `satisfactionScore` = satisfaction (0–100)

Scores are deterministic — the same decisions always produce the same score. There is no randomness in scoring.

---

## How Storage Works

All data is stored in `localStorage` under versioned keys (`da:v1:results`, `da:v1:progress`). The `StorageAdapter` interface in `src/lib/storage/types.ts` defines the contract. The `LocalStorageAdapter` in `src/lib/storage/local-storage-adapter.ts` implements it. Import `storage` from `src/lib/storage/index.ts` everywhere.

---

## How to Add a New Simulation

1. Create `src/lib/data/sims/myNewSim.ts` implementing `Simulation`
2. Import and add it to the array in `src/lib/data/simulations.ts`
3. Ensure `rounds.length > 0` and `resultRules.length > 0`
4. The simulation is automatically unlocked once coffee-brand is completed

---

## Environment Variables

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_BETA_FORM_URL` | URL for beta signup form | No |
| `NEXT_PUBLIC_FEEDBACK_FORM_URL` | URL for feedback form | No |
| `NEXT_PUBLIC_EDUCATOR_FORM_URL` | URL for educator pilot form | No |
| `NEXT_PUBLIC_TEAM_FORM_URL` | URL for team pilot form | No |
| `NEXT_PUBLIC_VERCEL_ANALYTICS` | Set to `"1"` to enable Vercel analytics | No |

All variables are optional. When a form URL is not set, the form button shows an alert instead of opening a link.

---

## Deployment

Deploy to Vercel by connecting the repository. No build configuration required — Next.js is auto-detected.

```bash
npm run build   # Verify build locally before deploying
```

---

## Known Limitations

- **No accounts or backend** — all data is stored in localStorage and is device/browser-specific
- **No percentile comparison** — the fake percentile was removed in v1; beta benchmark unavailable
- **Timer only records in Quick mode** — Practice mode does not capture timing data
- **Decision Personality scoring** — currently keyed to Coffee Brand choice IDs only; personality labels may be less accurate for other simulations
- **No reflection prompts** — the educator debrief prompts feature is not yet implemented
- **No cohort dashboard** — classroom aggregate results require a backend (not built)

---

## Backend Roadmap

The following features require a central backend with authentication:

- User accounts and cross-device sync
- Cohort dashboard for educators
- Aggregate analytics and percentile benchmarking
- Custom scenario authoring

---

## Classroom Roadmap

See `src/lib/classroom/types.ts` for the data model design. Implementation requires:

1. Authentication system (email or SSO)
2. Database for storing results server-side
3. Classroom creation and invite flow
4. Assignment management
5. Aggregate result views for instructors

No timeline is confirmed for these features.
