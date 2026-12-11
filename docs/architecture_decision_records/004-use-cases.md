# Architecture Decision Record ADR-004: Use Cases for the Game Rules

## Status

Exploratory

## Date

2026-12-11

## Context

The session part of the `home` bounded context is modeled with ports and an immutable domain, but the game rules were not:

- The victory rule was written twice, in `PixelGridQueryService.checkVictory` and in `PixelGridEventStore._checkVictory`
- The 20 second level completion timer and the move to the next level lived in the in-memory event store and in a callback in `index.ts`
- The command and query services were placed in `adapters/out` and depended on the concrete event store
- Nothing protected the rule "a level is only completed if the grid is still solved": undoing a pixel after a victory did not cancel the timer

## Decision

Game rules move to the domain, and each user intention becomes a use case:

- Pure functions in `domain/pixel-grid.ts` hold the rules on the grid (`isPixelGridSolved`, `applyGuess`, `clearWrongGuesses`, `almostSolvePixelGrid`)
- A use case is a function, not a class, taking a single object that merges its input and its dependencies
- One use case per route: `playPixelGuess`, `resetPixelGrid`, `clearWrongGuesses`, `almostSolvePixelGrid`, `completeLevel`, and `getGameBoard` for reads
- Use cases depend on ports only (`PixelGridRepository`, `LevelRepository`, `LevelCompletionScheduler`), declared in `domain/service_provider_interfaces`
- `domain/usecases/index.ts` injects the dependencies once; the composition root (`index.ts`) provides the adapters, and controllers call the injected use cases with their input only
- The event store goes back to a technical role: hold state and notify subscribers

## Consequences

### Positive

- Each rule exists once and is unit tested without Hono, SSE or timers
- Reading `domain/usecases` lists what a player can do
- The level completion timer is cancelled by the same rule that schedules it

### Negative

- More files for a small game
- The session part still uses command and query services; it should follow the same shape (`joinGame`, `signalPresence`, `customizePlayer`, `expireInactiveSessions`)
- Use cases are synchronous because the stores are in memory; a real database would make them async

## Alternatives Considered

- **Classes with constructor injection**: kept for adapters, rejected for use cases to keep them small and composable
- **An `application/` layer next to `domain/`**: equally valid in hexagonal architecture; `domain/usecases` was chosen to match the convention of the Pix monorepo
