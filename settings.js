// RAVEN//OS — V13 Fixes: settings shared by every fix.
//
// One world setting per fix (GM only, on by default, reload to apply), so a group can switch off a
// fix that clashes with its setup. Each fix file asks fixEnabled("<key>") before it installs.
// A GM is warned once per RED-Core version when the running RED-Core is newer than the one these
// fixes were tested on; the fixes stay on.

export const MODULE = "cpr-v13-fixes";
export const TESTED_RED = "0.93.2";

export const FIXES = {
  ammoGuard: {
    name: "Keep spare ammo when a loaded gun is removed",
    hint: "RED-Core deletes the spare ammo stack a loaded gun points at when the gun is taken from a container, sold to a vendor, or deleted with its installed items. With this on, a stack that still has rounds is kept."
  },
  cyberwareGuard: {
    name: "Cyberware in gear containers doesn't block attacks",
    hint: "RED-Core's 'installed in actor' check crashes when cyberware sits inside a gear item (e.g. Memory Chips in a chip holder), which stops that character's sheet attacks with Pneuma Combat Tools."
  },
  actorCreateReturn: {
    name: "Creating an actor from code returns the new actor",
    hint: "RED-Core returns nothing when a module creates a container, mook, Black ICE or demon, which breaks modules that use the result (e.g. Pneuma Crew Tools' new headquarters)."
  },
  containerCreateDefaults: {
    name: "New containers keep the type and ownership asked for",
    hint: "RED-Core turns every container created by a module into a shop owned by all players. With this on, the creator's container type and ownership are kept. Containers made from the sidebar are unchanged."
  },
  statPrepareGuard: {
    name: "Injury penalties apply once",
    hint: "If an actor is prepared twice (Pneuma Combat Tools does this at startup), RED-Core applies Active Effects again, e.g. Broken Leg takes MOVE 10 to 2 instead of 6. With this on, stats start from saved data each time."
  }
};

let registered = false;

export function registerSettings() {
  if (registered) return;
  registered = true;
  for (const [key, fix] of Object.entries(FIXES)) {
    game.settings.register(MODULE, key, {
      name: fix.name,
      hint: fix.hint,
      scope: "world",
      config: true,
      type: Boolean,
      default: true,
      requiresReload: true
    });
  }
  game.settings.register(MODULE, "redVersionWarned", {
    scope: "world",
    config: false,
    type: String,
    default: ""
  });
}

/** True unless the GM switched this fix off. */
export function fixEnabled(key) {
  try {
    registerSettings();
    return game.settings.get(MODULE, key) !== false;
  } catch (err) {
    console.warn(`${MODULE} | could not read setting ${key}; fix stays on`, err);
    return true;
  }
}

/** Log that a fix was switched off in the settings. */
export function logDisabled(key) {
  console.log(`${MODULE} | ${FIXES[key]?.name ?? key}: switched off in the module settings`);
}

function checkRedVersion() {
  if (!game.user?.isGM || game.system.id !== "cyberpunk-red-core") return;
  const running = String(game.system.version ?? "").replace(/^v/i, "");
  if (!running || !foundry.utils.isNewerVersion(running, TESTED_RED)) return;
  if (game.settings.get(MODULE, "redVersionWarned") === running) return;
  ui.notifications.warn(
    `RAVEN//OS — V13 Fixes was tested on Cyberpunk RED-Core ${TESTED_RED}; this world runs ${running}. ` +
    "The fixes are still on but untested here. Check for a module update, or switch a fix off in Configure Settings → V13 Fixes.",
    { permanent: true }
  );
  game.settings.set(MODULE, "redVersionWarned", running);
}

Hooks.once("init", registerSettings);
Hooks.once("ready", checkRedVersion);
