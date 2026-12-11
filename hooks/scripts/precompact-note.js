#!/usr/bin/env node
// PreCompact hook: context is about to be compacted, the strongest signal that
// a session is running long. Remind the agent to keep HANDOFF.md current.
process.stdout.write("Context is being compacted. After compaction, update HANDOFF.md (handoff skill) before continuing.\n");
