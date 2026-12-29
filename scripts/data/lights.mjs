// Generated from DAS · Cthulhu 0.9.1 by its tools/build-icons-module.mjs: do not edit by hand.
// Light sources carried in hand. An object is a light when it carries `flags.das-cthulhu.light`
// (a partial token light config) or when its name matches one of the presets below.
import { MODULE_ID, setting, t } from "../constants.mjs";

const WARM = "#ffc98a";
const FLAME = "#ffb066";

/** Radii in metres; converted to the scene's unit when lit. Order matters: the first match wins. */
const PRESETS = [
  { id: "flashlight", match: /lampe[ -]?torche|lampe de poche|(lampe|torche) [ée]lectrique|flashlight|electric (torch|lamp)|pocket (lamp|torch)/i,
    light: { bright: 6, dim: 14, angle: 55, color: "#ffd77a", alpha: 0.3, animation: { type: null } } },
  { id: "lantern", match: /lanterne|lampe[- ]temp[êe]te|lampe à (pétrole|huile)|lantern|oil lamp|kerosene/i,
    light: { bright: 4, dim: 9, angle: 360, color: WARM, alpha: 0.28, animation: { type: "torch", speed: 1, intensity: 1 } } },
  { id: "candle", match: /bougie|chandelle|chandelier|candle/i,
    light: { bright: 1, dim: 3.5, angle: 360, color: FLAME, alpha: 0.3, animation: { type: "torch", speed: 2, intensity: 3 } } },
  { id: "match", match: /allumette|briquet|(?<!(pour|de|du|un) )\bmatch(es)?\b(?! de )|lighter/i,
    light: { bright: 0.5, dim: 2, angle: 360, color: FLAME, alpha: 0.3, animation: { type: "torch", speed: 3, intensity: 4 } } },
  { id: "torch", match: /torche|flambeau|\btorch\b/i,
    light: { bright: 5, dim: 10, angle: 360, color: FLAME, alpha: 0.32, animation: { type: "flame", speed: 2, intensity: 3 } } },
  { id: "lamp", match: /\blampe\b(?! à souder)|\blamp\b/i,
    light: { bright: 4, dim: 9, angle: 360, color: WARM, alpha: 0.28, animation: { type: null } } }
];

const ICONS = { flashlight: "fa-flashlight", lantern: "fa-lightbulb", candle: "fa-fire-flame-simple", match: "fa-fire", torch: "fa-fire-flame-curved", lamp: "fa-lightbulb" };

/** Metres → the scene's distance unit (feet, yards or metres), from the unit label. */
function fromMetres(metres, scene) {
  const units = String(scene?.grid?.units ?? "").toLowerCase();
  if ( /^(ft|feet|foot|pi|pied|pieds)\.?$/.test(units) ) return Math.round(metres * 3.28);
  if ( /^(yd|yds|yard|yards|v)\.?$/.test(units) ) return Math.round(metres * 1.09 * 10) / 10;
  return metres;
}

/** The preset or custom light of an item, or null when the item is not a light. */
export function lightOf(item) {
  if ( !item || item.type === "weapon" ) return null;
  const custom = item.getFlag?.(MODULE_ID, "light");
  if ( custom && typeof custom === "object" ) return { id: "custom", icon: ICONS.lamp, light: custom, custom: true };
  const preset = PRESETS.find(entry => entry.match.test(item.name ?? ""));
  return preset ? { id: preset.id, icon: ICONS[preset.id], light: preset.light, custom: false } : null;
}
