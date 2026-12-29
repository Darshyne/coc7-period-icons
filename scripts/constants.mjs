// Generated from DAS · Cthulhu 0.9.0 by its tools/build-icons-module.mjs: do not edit by hand.
export const MODULE_ID = "coc7-period-icons";
export const SYSTEM_ID = "CoC7";

export const t = (key, data) => (data ? game.i18n.format(`CPI.${key}`, data) : game.i18n.localize(`CPI.${key}`));
export const setting = key => game.settings.get(MODULE_ID, key);
