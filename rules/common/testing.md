# Testing
- New logic ships with tests; bug fixes ship with a regression test.
- Test behavior, not implementation details.
- Tests must be deterministic: no real network, fixed seeds, frozen time.
- Run the narrowest relevant tests while working, the full suite before done.
- Never delete or skip a failing test to get green without the user's OK.
