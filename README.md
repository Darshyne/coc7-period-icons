# CoC7 Period Icons

390 painted pictures of the 1920s to 1940s for the items of **Call of Cthulhu 7e** on Foundry VTT (V14, CoC7 9.2 or later):
75 weapons, 8 lights, 62 clothes, 222 gear, 14 vehicles, 9 spells.

These are the icons of [DAS · Cthulhu](https://github.com/Darshyne/das-cthulhu), on their own, for a table that wants the pictures without the
rest of the interface. When DAS · Cthulhu is active, this module does nothing: DAS · Cthulhu already shows them.

## Install

In Foundry, **Add-on Modules → Install Module**, paste this manifest URL:

```
https://github.com/Darshyne/coc7-period-icons/releases/latest/download/module.json
```

## What it does

- A weapon, a light source, a piece of clothing, a book, a piece of gear, a vehicle or a spell that still wears a stock icon
  (empty, `icons/…`, `systems/…` or an `.svg`) shows a picture of its own: on sheets, in chat cards and in
  compendium lists.
- An item is recognised by its CoC ID, then by its name in English or French; a weapon by its skill too. A spell shows
  the pentagram of its type: one colour and one sign for each.
- Nothing is written in the world: the item keeps its own picture in its data, and a picture you chose is never replaced.
- One world setting, **Period icons**, turns it all off.

## For authors

- `flags.coc7-period-icons.icon` on an item: `"none"` keeps its stock icon, a picture's name (`"auto-45"`) or a file path
  forces one. The same flag written for DAS · Cthulhu (`flags.das-cthulhu.icon`) is followed too.

## How it is made

Every file here is written by `tools/build-icons-module.mjs` of DAS · Cthulhu (version 0.9.1): do not edit
them by hand, run the script again.
