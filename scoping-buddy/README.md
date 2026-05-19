# scoping-buddy

Pomodoro scoping tool. Reads HANDOFF.md and ENGINEERING-HANDOFF.md from the project root, takes your intent for the session, and generates a scope card with a timebox, action list, and out-of-scope guardrails. Runs a countdown timer for the session.

**Not connected to Notion Kanban** — reads local handoff files only.

```
node scoping-buddy/server.mjs
```

Runs on **port 4321** → http://127.0.0.1:4321

**How it works:**
1. Pick a context file (HANDOFF.md or ENGINEERING-HANDOFF.md — sorted to the top)
2. Type your session intent
3. Get a scope card: timebox + actions + out-of-scope list
4. Start the timer — work only what's on the card
5. Card saved to `.vibebuddy/cards/` and `.vibebuddy/sessions/latest.md`
