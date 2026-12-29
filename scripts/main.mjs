// Generated from DAS · Cthulhu 0.9.1 by its tools/build-icons-module.mjs: do not edit by hand.
// Period pictures in place of the stock icons of Call of Cthulhu 7e items. Display only: nothing is written in the world.
import { MODULE_ID, SYSTEM_ID } from "./constants.mjs";
import { refreshIcons, registerIcons } from "./data/icons.mjs";

Hooks.once("init", () => {
  if ( game.system.id !== SYSTEM_ID ) return;
  // DAS · Cthulhu carries the same pictures and the same code: it does the work when both are active.
  if ( game.modules.get("das-cthulhu")?.active ) {
    console.info(`${MODULE_ID} | DAS · Cthulhu is active and already shows the period icons: nothing to do.`);
    return;
  }
  game.settings.register(MODULE_ID, "periodIcons", {
    name: "CPI.Settings.PeriodIcons.Name", hint: "CPI.Settings.PeriodIcons.Hint",
    scope: "world", config: true, type: Boolean, default: true, onChange: () => refreshIcons()
  });
  registerIcons();
});
