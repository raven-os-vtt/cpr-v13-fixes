# RAVEN//OS — V13 Fixes

Small fixes for **Cyberpunk RED-Core 0.93** on **Foundry VTT V13**, found while moving a long-running campaign to V13. Each fix is one file, can be switched off on its own, and steps aside with a warning to the GM if RED-Core's code has changed under it.

Several of these bugs also break **Pneuma's Combat Tools and Crew Tools**, so the fixes help there too.

## Install

In Foundry: **Add-on Modules → Install Module**, paste this manifest URL, then enable the module in your world:

```
https://github.com/raven-os-vtt/cpr-v13-fixes/releases/latest/download/module.json
```

Tested on Foundry 13.351 with Cyberpunk RED-Core 0.93.2. On a newer RED-Core the GM gets a one-time warning; the fixes stay on.

## The fixes

Every fix is on by default. Switch any of them off in **Configure Settings → V13 Fixes** (GM only; the world reloads).

| Setting | What it fixes | Removed when |
|---|---|---|
| Keep spare ammo when a loaded gun is removed | A loaded gun points at a spare ammo stack. Taking that gun out of a container, selling it to a vendor, or deleting it with its installed items deletes the whole stack (we lost 24 rounds from a locker). Stacks with rounds left are now kept and only unlinked. | RED-Core fixes [#1483](https://gitlab.com/cyberpunk-red-team/fvtt-cyberpunk-red-core/-/work_items/1483) |
| Cyberware in gear containers doesn't block attacks | Cyberware stored inside a gear item (e.g. Memory Chips in a chip holder) makes RED's "installed in actor" check crash, and that character can't attack from the sheet with Pneuma Combat Tools. | RED-Core fixes it |
| Creating an actor from code returns the new actor | `Actor.implementation.create` returns nothing for containers, mooks, Black ICE and demons, so modules that use the result fail (e.g. Pneuma Crew Tools' new headquarters). | RED-Core fixes [#1484](https://gitlab.com/cyberpunk-red-team/fvtt-cyberpunk-red-core/-/work_items/1484) |
| New containers keep the type and ownership asked for | Every container a module creates comes out as a shop owned by all players (e.g. Crew Tools' HQ storage, or a duplicated stash). The creator's choices are now kept. Containers made from the sidebar are unchanged. | RED-Core fixes [#1485](https://gitlab.com/cyberpunk-red-team/fvtt-cyberpunk-red-core/-/work_items/1485) |
| Injury penalties apply once | If an actor is prepared twice, Active Effects stack: Broken Leg takes MOVE 10 to 2 instead of 6 after a page reload (Dismembered Leg, Collapsed Lung too). Pneuma Combat Tools 2.0.8–2.0.10 prepares injured actors again at startup. Stats now start from saved data each time. | RED-Core fixes [#1486](https://gitlab.com/cyberpunk-red-team/fvtt-cyberpunk-red-core/-/work_items/1486) and Combat Tools stops re-preparing |

## Reporting

Each RED-Core bug above is reported to the RED-Core team; the links in the table go to those reports.


Found a problem, or a fix that's no longer needed? Open an issue: https://github.com/raven-os-vtt/cpr-v13-fixes/issues

## For maintainers

One file per fix, named for what it fixes, with a header comment: problem, cause, rule, end condition. Each fix asks `fixEnabled("<key>")` (`settings.js`) before installing. A new fix bumps the middle version number, a change to a fix bumps the last.

Releases: on GitHub, **Draft a new release** with tag `v<version>` matching `module.json`, then Publish; the workflow attaches `module.json` and `module.zip`. Untested versions go out as **pre-releases**.

---

Part of the [RAVEN//OS modules](https://github.com/raven-os-vtt). MIT licensed.
Unofficial fan-made module. Not affiliated with or endorsed by R. Talsorian Games, the Cyberpunk RED-Core system team, or Foundry VTT.
