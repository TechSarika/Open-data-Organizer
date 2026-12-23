# Open Data Organizer

> **Turning Government Data Into Public Knowledge**

Open Data Organizer is a civic-tech web application that aggregates, organizes, and visualizes public government datasets in a clean, searchable interface designed for citizens, researchers, journalists, and students.

---

## Features

- **Home & Discovery**: Hero search bar, animated overview stats, category quick-filter cards (Health, Education, Economy, Environment, Infrastructure, Population, Justice, Agriculture), recently added datasets strip, and a 3-step Collect → Clean → Visualize overview.
- **Dataset Catalog**: Live keyword search, multi-select sidebar filters (category, format, source), grid/list layout toggle, sort selector, bookmarking, and quick-download actions.
- **Visualization Dashboard**: KPI summary cards, interactive Recharts visualizations (Education Enrollment bar chart, GDP Growth Trend line chart, Dataset Distribution donut chart), and a Data Freshness status table.
- **Dataset Detail View**: Full metadata panel (publisher, coverage, time period, row/column counts, license, tags), 10-row data preview table, auto-generated quick chart, download actions, and related datasets.
- **About & Impact**: Project mission, technology stack, team & mentor credits, and alignment with UN Sustainable Development Goals (**SDG 16** & **SDG 17**).

> **Note:** The current web application uses realistic mock datasets (`src/data/mockData.ts`) focused on Indian government sectors to simulate live public data portals.

---

## Tech Stack

### Web Application (`package.json`)
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix / Base UI-backed shadcn/ui primitives (`components/ui/`), Lucide icons
- **Routing**: React Router DOM 7
- **Charts**: Recharts
- **Animations & Feedback**: Motion, Sonner toast notifications

### Companion Data Pipeline (`requirements.txt`, optional)
- **Data Processing**: Python, Pandas, OpenPyXL
- **Scraping & Fetching**: Beautiful Soup 4, Requests
- **Exploration & Prototyping**: Plotly, Streamlit

*(Other tools documented in the project workflow: Google Sheets, Zapier.)*

---

## Project Structure

```text
.
├── components/
│   └── ui/                 # Reusable UI primitives (button, card, table, sheet, etc.)
├── lib/
│   └── utils.ts            # Classname merge helper
├── src/
│   ├── data/
│   │   └── mockData.ts     # Mock datasets, source freshness statuses, and chart series
│   ├── App.tsx             # Navigation, layout, and all page views
│   ├── index.css           # Tailwind CSS v4 import and theme variables
│   ├── main.tsx            # Application entry point
│   └── types.ts            # Shared TypeScript interfaces
├── .editorconfig           # Consistent editor formatting rules
├── .env.example            # Example environment variables (no secrets)
├── .gitignore              # Ignored files and build outputs
├── CHANGELOG.md            # Release history
├── components.json         # shadcn/ui configuration
├── CONTRIBUTING.md         # Contribution guidelines
├── index.html              # HTML entry point and metadata
├── LICENSE                 # MIT License
├── metadata.json           # App name and description metadata
├── package.json            # Node.js dependencies and npm scripts
├── README.md               # Project documentation
├── requirements.txt        # Optional Python dependencies for data pipeline scripts
├── tsconfig.json           # TypeScript compiler configuration
└── vite.config.ts          # Vite configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20 LTS)
- **npm** 9+ (or Bun)
- *(Optional)* **Python** 3.10+ if you plan to run external data-cleaning scripts using `requirements.txt`

### Installation & Local Development

1. **Install frontend dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional)**
   Copy `.env.example` to `.env` if you plan to integrate external services or APIs:
   ```bash
   cp .env.example .env
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on port 3000 |
| `npm run build` | Builds the production bundle to `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes the `dist/` build directory |

### Optional Python Setup

The frontend runs completely on Node.js without Python. If you are adding or running data-ingestion scripts separately:

```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

---

## Design System

- **Primary**: Deep Navy (`#1E3A5F`)
- **Accent**: Electric Blue (`#2196F3`)
- **Background**: White (`#FFFFFF`)
- **Card Surface**: Soft Gray (`#F4F6F9`)
- **Typography**: Inter / system sans-serif

---

## SDG Alignment

- **SDG 16 — Peace, Justice & Strong Institutions**: Improves transparency and public access to government information.
- **SDG 17 — Partnerships for the Goals**: Encourages open data sharing and cross-sector collaboration.

---

## Team

- **Developers**: R. Lasya Devi, V. Sarika (CSE, IV-B)
- **Project Mentor**: Mr. P Suresh Kumar

---

## Contributing

Contributions are welcome! Please review [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

This project is licensed under the [MIT License](./LICENSE).
