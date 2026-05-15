# n0agency – Agent Instructions

## Installation
- `npm install`

## Development
- `npm run dev`
- `npm run build`
- `npm run start`

## Testing
- `npm run typecheck`
- `npm run lint`
- `npm run test`

## Code conventions
- TypeScript strict mode.
- App Router for Next.js routes.
- Zod validation for inputs/outputs.
- Server-only logic for OpenAI and external APIs.
- No direct OAuth/management of user Google accounts.

## Project structure
- `app/` routes and UI
- `components/` shared UI components
- `lib/` services and core domain logic
- `types/` shared types
- `db/` SQL migrations and seeds
- `docs/` architecture and subsystem docs
- `tests/` unit tests

## n0agency non-negotiable product rules
- Copy/paste guided only for Google Business / Google Ads / Search Console.
- Never modify user Google accounts directly.
- Google APIs used only with n0agency server keys.
- AI generation by module/pack (not mission-by-mission).
- Store AI outputs in DB, display mission-by-mission.
- Roadmap progression ordered/locked by prerequisites.
- Admin can manage modules, missions, prompts, packs and roadmap rules.

## Security
- Keep API keys server-side.
- Validate request payloads with Zod.
- Enforce user/admin role checks on admin routes.
- Add basic rate limit for AI generation routes.

## AI / copy-paste rules
- Prompt templates versioned and admin-manageable.
- JSON-only AI outputs with schema validation.
- Save raw and normalized outputs.
- Provide click paths/checklists/validation hints per mission.
