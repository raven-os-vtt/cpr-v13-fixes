# RAVEN//OS — V13 Fixes (`cpr-v13-fixes`)

Small, self-contained hotfixes for a **Cyberpunk RED** world on **Foundry VTT V13** (RED-Core 0.93.x). One file per fix; each warns the GM and steps aside if it can't install.

| File | Fix | Ends when |
|---|---|---|
| `fixes.js` | Real Gregorian world calendar, so Pneuma Crew Tools dates match Simple Calendar Reborn. | Crew Tools / Foundry handle the calendar themselves. |
| `ammo-guard.js` | A spare ammo stack is never deleted together with the loaded gun that points at it. | RED-Core fixes this upstream. |
| `cyberware-guard.js` | Cyberware kept inside a gear container no longer blocks sheet attacks (Pneuma Combat Tools 2.0.8). | RED-Core fixes this upstream. |
| `actor-create-return.js` | `Actor.implementation.create` always returns the new actor (RED-Core 0.93.2 returns nothing for containers, mooks, Black ICE and demons; broke Pneuma Crew Tools' new-headquarters save). | RED-Core fixes this upstream. |
| `stat-prepare-guard.js` | Injury penalties to MOVE (Broken Leg, Dismembered Leg, Collapsed Lung) apply once, however often an actor is prepared. Pneuma Combat Tools re-prepares injured actors at startup, which applied them twice on every client. | RED-Core resets stats when preparing, or nothing re-prepares prepared actors (Combat Tools uses `actor.reset()`). |
| `container-create-defaults.js` | A new container keeps the ownership and container type its creator asked for (RED-Core made every new one a shop owned by all players). Sidebar-made containers are unchanged. | RED-Core fixes this upstream. |

Install manifest:

```
https://github.com/raven-os-vtt/cpr-v13-fixes/releases/latest/download/module.json
```

Versions: a new fix bumps the middle number, a change to a fix bumps the last. Releases: on GitHub, **Draft a new release** with tag `v<version>` matching `module.json`, then Publish; the workflow attaches the files. Untested versions go out as **pre-releases**. MIT licensed.
