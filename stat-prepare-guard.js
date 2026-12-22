// RAVEN//OS — V13 Fixes
// Fix 6: injury penalties to MOVE (and any other stat change from an Active Effect) apply once,
// however often an actor is prepared.
//
// Problem: after a page load, a character with Broken Leg (MOVE -4) shows MOVE 2 instead of 6;
// Dismembered Leg and Collapsed Lung likewise. Walk, run and MOVE rolls use the wrong value until
// the actor is next changed. It happens on every client that loads (GM, Assistant GM, players).
//
// Cause: Pneuma Combat Tools (2.0.8-2.0.10, scripts/injury-notices.js) calls actor.prepareData()
// at "ready" on actors with those injuries, on data that is already prepared. Cyberpunk RED-Core
// 0.93.2's prepareBaseData resets its "bonuses" but not system.stats, so the Active Effects are
// applied a second time on top of the first. (actor.reset() would start from saved data.)
//
// Rule: at the start of RED's prepareBaseData, every system.stats value (and max) is put back to
// the actor's saved data, so Active Effects always start from the same base. This is exactly what
// a first preparation already sees, so a normal prepare is unchanged. Nothing is written to the
// database. This does not depend on Pneuma's code: if Combat Tools changes or drops that call,
// this stays correct.
//
// Ends when: RED-Core resets stats in prepareBaseData, or nothing calls prepareData() on prepared
// actors any more (Pneuma bug P7: Combat Tools should call actor.reset()).

import { fixEnabled, logDisabled } from "./settings.js";

const MODULE = "cpr-v13-fixes";
const PATCHED = Symbol.for("cpr-v13-fixes.statPrepareGuard");

function restoreStats(actor) {
  const saved = actor._source?.system?.stats;
  const stats = actor.system?.stats;
  if (!saved || !stats || typeof saved !== "object") return;
  for (const [key, src] of Object.entries(saved)) {
    const cur = stats[key];
    if (!src || typeof src !== "object" || !cur || typeof cur !== "object") continue;
    for (const field of ["value", "max"]) {
      if (field in src && cur[field] !== src[field]) cur[field] = src[field];
    }
  }
}

function wrapPrepareBase(cls) {
  const proto = cls?.prototype;
  if (!proto || !Object.hasOwn(proto, "prepareBaseData")) return false;
  if (Object.hasOwn(proto, PATCHED)) return true;
  const original = proto.prepareBaseData;
  proto.prepareBaseData = function (...args) {
    try {
      restoreStats(this);
    } catch (err) {
      console.warn(`${MODULE} | stat prepare guard: could not reset stats on ${this?.name}`, err);
    }
    return original.apply(this, args);
  };
  Object.defineProperty(proto, PATCHED, { value: true });
  return true;
}

export async function installStatPrepareGuard() {
  if (game.system.id !== "cyberpunk-red-core") return false;
  if (!fixEnabled("statPrepareGuard")) { logDisabled("statPrepareGuard"); return false; }
  const file = foundry.utils.getRoute(`systems/${game.system.id}/modules/actor`) + "/cpr-actor.js";
  let ok = false;
  try {
    ok = wrapPrepareBase((await import(file)).default);
  } catch (err) {
    console.warn(`${MODULE} | stat prepare guard: could not load RED's cpr-actor.js`, err);
  }
  if (ok) {
    console.log(`${MODULE} | stat prepare guard installed on CPRActor`);
  } else {
    const msg = `${MODULE}: stat prepare guard not installed (RED's actor code changed). Injury MOVE penalties may apply twice after a reload.`;
    console.warn(msg);
    Hooks.once("ready", () => { if (game.user.isGM) ui.notifications.warn(msg, { permanent: true }); });
  }
  return ok;
}

Hooks.once("init", installStatPrepareGuard);
