# Contributing to Open Data Organizer

Thank you for your interest in improving Open Data Organizer!

## Development Workflow

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app locally:
   ```bash
   npm run dev
   ```
4. Before submitting a pull request, make sure type-checking and the production build succeed:
   ```bash
   npm run lint
   npm run build
   ```

## Guidelines

- Keep TypeScript types strict and defined in `src/types.ts` when shared across views.
- Follow the existing design palette (Deep Navy `#1E3A5F`, Electric Blue `#2196F3`, White `#FFFFFF`, Soft Gray `#F4F6F9`).
- Reuse UI primitives from `components/ui/` instead of duplicating base controls.
- Never commit secrets or `.env` files — update `.env.example` with placeholder values instead.
- If adding new mock datasets, place them in `src/data/mockData.ts` and include realistic source, coverage, format, and license metadata.

## Reporting Issues

Open an issue with a short summary, steps to reproduce, expected vs. actual behavior, and screenshots if relevant.
