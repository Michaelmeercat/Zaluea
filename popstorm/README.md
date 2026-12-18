# POPSTORM

A 3D balloon-popping sky shooter, made for phones first. The full design is in
[`../GAME_PLAN.md`](../GAME_PLAN.md).

The built game lives in `Site/games/popstorm/` and is listed on the site's
Games page.

## How to play

- **Fly:** drag anywhere on the screen (on a computer: WASD or the arrow keys).
  Your quills fire by themselves and aim at the nearest balloon.
- **Dash:** the DASH button (Space). You can't be hit while dashing.
- **Quill Storm:** the STORM button (E) when its ring is full.
- Pop balloons before they float past you, or the Breeze Meter runs out.
- Spend confetti in the **Workshop** to upgrade your gear. Each item has two
  upgrade paths, and you can switch between paths for free.

## What's in this version

- World 1 (Meadow Isles): 6 stages and a secret bonus stage.
- Two bosses: Duke Quackers (mid-boss) and Big Bobbina (four layers).
- Four pieces of gear, each with an 8-upgrade tree: Quill Blaster, Needle Pod,
  Frost Pod and Missile Rack.
- Stars, Golden Pins, a world map, settings and save codes. Progress is saved
  on the device.

## Phone-first choices

- The camera adjusts to the screen shape. A tall phone shows a deeper sky, and
  the game speeds things up to match, so it plays the same held either way.
- The playfield starts below the top bar, so balloons are never hidden under it.
  On a sideways phone the bar shrinks to one slim row.
- Large thumb buttons sit in the bottom corners. Settings can swap them to the
  other side.
- Graphics quality drops on its own if the frame rate falls.
- The game pauses when you leave the tab or turn the phone.

## Working on it

```sh
cd popstorm
npm install
npm run dev        # local server with hot reload
npm run typecheck  # TypeScript check
npm run build      # writes the game to ../Site/games/popstorm
```

Commit the build output along with the source, since the site serves the built
files directly.
