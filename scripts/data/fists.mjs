// Generated from DAS · Cthulhu 0.9.1 by its tools/build-icons-module.mjs: do not edit by hand.
// Bare hands: the unarmed attack of a sheet, and a way to give it one when it has none.
import { SYSTEM_ID, t } from "../constants.mjs";

const BRAWL = "i.skill.fighting-brawl";
const PUNCH = "i.weapon.brawl";

const plain = text => String(text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const cocId = item => item?.flags?.[SYSTEM_ID]?.cocidFlag?.id ?? "";

// The whole name, so that brass knuckles ("coup de poing américain") stay a weapon of their own.
const FISTS = /^(punch|coups? de poings?|poings?|fists?|unarmed|sans arme|mains? nues?|brawl|bagarre|corps a corps|(fighting|combat rapproche)( \((brawl|unarmed|bagarre|corps a corps|mains nues)\))?)$/;
const BRAWL_NAME = /brawl|bagarre|corps a corps/;

/** Is this weapon the bare hands? By its name, else by its CoC ID (some knives were copied from it: damage tells). */
export function isFists(item) {
  if ( (item?.type !== "weapon") || item.system?.properties?.rngd ) return false;
  if ( FISTS.test(plain(item.name)) ) return true;
  return /^i\.weapon\..*brawl$/.test(cocId(item)) && /^1d3\b/i.test(item.system?.range?.normal?.damage ?? "");
}
