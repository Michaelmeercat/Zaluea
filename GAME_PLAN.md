# POPSTORM: Game Plan

*Working title · 3D balloon-popping sky shooter · Plan v1 · December 2026*

> **Fly a jet-powered pointy hero over a 3D world of floating islands, pop thousands of living balloons, and build a ridiculously overpowered loadout from 170+ upgrades.**

Genre inspiration: flying balloon-popping shooters like *Bloons Super Monkey 2*, plus classic vertical shoot-'em-ups. The characters, enemies, weapons, worlds, names and art in this plan are all original to this game.

---

## At a glance

- **Genre:** 3D top-down sky shooter with a deep upgrade system where you mix and match gear.
- **Heroes:** the **Sharp Squad**: a porcupine, a narwhal, a hummingbird, a rhino, a swordfish and a secret pufferfish. They're all pointy animals, because sharp things are what balloons fear.
- **Villain:** **King Blowhard** and his **Inflatable Empire**. His army is balloons, balloon animals, pool floats, blimps, bouncy castles and wacky waving tube-men, and they're sucking the wind out of the floating Breezelands.
- **3D:** fully 3D worlds and models, with a camera that follows a flight path through each level. The action happens on one flat layer that's easy to read, with a ground layer of turrets and machines below it.
- **The Rig:** Main Weapon + 2 Wing Pods + Backpack + Core + 3 Charms. There are **22 weapon families**, and each one upgrades T1 → T2 → **Path A or Path B** → a **Tier 5 Legendary**. That makes 176 upgrades, plus 18 charms and 10 hidden synergies.
- **Content:** 7 worlds · 49 stages · 27 enemy types plus elite variants · 6 mid-bosses · 7 bosses.
- **Modes:** Campaign, Test Range, Endless, Boss Rush, Daily Challenge.
- **Tech:** TypeScript + Three.js + Vite. Every model and sound is generated in code, so the download is small, the game works offline, and it runs on school Chromebooks. It goes into `Site/games/popstorm/` and the Zaluea games list.
- **Build order:** six milestones, and the game is playable after each one. M1 is a polished first slice of the game. M2 completes World 1.

## Contents

1. Vision & pillars
2. Story & setting
3. How it plays
4. Heroes: the Sharp Squad
5. The Rig: gear & upgrades
6. The Inflatable Empire: enemies & bosses
7. Worlds & stages
8. Progression & economy
9. Game modes
10. Look, sound & feel
11. Tech plan
12. Roadmap
13. Risks
14. Decisions for you

---

## 1. Vision & pillars

1. **Every pop feels amazing.** Popping is the main reward. Each pop gets a punchy sound whose pitch climbs with your combo, a burst of confetti and flying rubber shreds. Big pops shake the screen, and the game freezes for a split second when a boss layer bursts.
2. **You can see your build.** Every upgrade changes how your hero, gear or shots look. A Tier 5 weapon should look and sound like one.
3. **Chaos you can still read.** There can be hundreds of balloons on screen, but you can read them at a glance: **shape = enemy type, finish = material, magenta glow = danger.**
4. **Short stages, long goals.** A stage takes 3–5 minutes and the campaign takes about 5 hours. Stars, Golden Pins, synergies and Endless mode give reasons to keep playing.
5. **Runs anywhere.** It should run at 60 FPS on a school Chromebook, an old laptop or a phone, with nothing to install and no network needed once it has loaded.

## 2. Story & setting

The **Breezelands** are floating islands held up by the Great Breeze. One morning the wind stops. **King Blowhard**, a colossal parade balloon who is literally full of hot air, has brought his **Inflatable Empire** to vacuum up the Breeze and inflate an endless army. Without wind, the islands are sinking.

There's only one thing balloons fear: **sharp stuff**. Chisel, a beaver engineer, gathers the **Sharp Squad**, builds jet rigs for them, and sends them up to pop the Empire one balloon at a time. Every pop releases stolen air. On the world map, freed islands rise back up, windmills spin again and the kites come back.

**Tone:** bright, silly and kid-friendly. Balloons have painted faces. They flinch when a friend pops and blow raspberries when they escape. Short comic-panel scenes between worlds tell the story, and you can skip them.

## 3. How it plays

### 3.1 The 3D view

- **Camera:** a tilted top-down chase camera at about 55° that follows a **flight path** through each 3D level. It swoops around islands, through canyon arches and past ferris wheels. It tilts when you move sideways, pulls back for bosses, and makes cinematic sweeps at the start and end of each stage.
- **Three depth layers:**
  - **Sky:** clouds, distant islands and enemy airships, which move at different speeds to give depth.
  - **Action plane:** you, the balloons and every shot. Moving and aiming here work in 2D, so the action is always easy to follow.
  - **Ground layer:** terrain and **ground targets** such as tube-man turrets, pump stations and bouncy castles. Only gear marked as ground-capable can hit these: bombs, mortars, napalm and lightning strikes.
- **Balloons arrive in 3D.** They drift in from the horizon, swoop in from the sides, or **rise up from the ground**. A shadow and a rising marker show where a rising balloon will appear, and it can't be hit until it reaches the action plane.
- The camera fits the playfield to any screen shape: a 16:9 laptop, a 4:3 Chromebook or a phone held upright.

### 3.2 Controls

| Action | Keyboard + mouse/trackpad | Keyboard only | Gamepad | Touch |
|---|---|---|---|---|
| Move | WASD / arrows | WASD / arrows | Left stick | Drag on the left half of the screen (floating stick) |
| Aim | Mouse / trackpad | Aim assist (nearest threat) | Right stick | Aim assist, or drag on the right half |
| Fire | Auto-fire (default) or hold click | Auto | Auto or RT | Auto |
| Dash | Space / Shift | Space | A / RB | Dash button |
| Special | Right-click / E | E | Y / LT | Special button |
| Pause | Esc / P | Esc / P | Start | Pause button |

Auto-fire is on by default because holding a click on a trackpad while steering is miserable. You can switch to hold-to-fire in Settings.

### 3.3 Core loop

- **Every few seconds:** move, aim, dodge, pop, collect confetti, keep the combo going, and fire your Special.
- **Each stage (3–5 min):** fly the route → waves and set pieces → sometimes a mid-boss → finale → results screen with confetti, stars and unlocks.
- **Over hours:** spend confetti in the Workshop → set up a loadout for the next stage's threats → earn stars to open new worlds → unlock heroes, gear and modes.

**Twenty seconds of play:** You skim over a sunny meadow island. A V of Bobbers rises out of an orchard below, and you sweep your Fanfire quills across it: pop-pop-pop, each pop a little higher in pitch, confetti spraying into your magnet. A pack of Balloon Pups bounds in from the left. You dash through a spray of gumballs. Your Frost Pod freezes the lead pup and your Missile Rack blows it apart: **SYNERGY: Shatterpoint!** Its ice shards pop the rest of the pack. Combo ×5. A Gift Balloon runs off to the right. You pop it, grab **Giant Mode**, and plow through the next squad at giant size.

### 3.4 Hearts, the Breeze Meter and failing

- **Hearts:** enemy shots, hazards and touching big enemies cost you a heart. Ordinary small balloons only bump you. Lose every heart and you lose the stage.
- **Breeze Meter:** every balloon that escapes off the bottom of the screen steals some Breeze. Small balloons steal a little and heavies steal a lot. If the meter empties, the island sinks and you lose the stage. This rewards firepower and coverage, not just staying alive, and that's what your upgrades are for.
- **Failing still pays:** you keep all the confetti you collected, so a lost stage still helps you upgrade.
- After a hit you're briefly invulnerable. Your hitbox is a small glowing core in the middle of the hero, smaller than the model.

### 3.5 Combo, Dash and Special

- **Combo:** keep popping with no gap longer than 2.5 s. The multiplier steps up from ×1 to ×8 at 15 / 40 / 80 / 150 / 250 / 400 / 600 pops. It multiplies your confetti and Special charge, and the pop sound rises in pitch as it climbs. Taking a hit drops it two steps.
- **Dash:** a quick burst during which you can't be hit. You start with 1 charge and a 1.2 s cooldown, and both can be upgraded.
- **Special:** each hero's signature move, charged by popping.

### 3.6 Power-ups

Gift Balloons carry presents. Pop one to get a power-up:

| Power-up | Effect | Lasts |
|---|---|---|
| Frenzy | All gear fires twice as fast | 8 s |
| Mega Magnet | Pulls in every piece of confetti on screen | instant |
| Bubble | +1 temporary shield | until hit |
| Heart | +1 heart | — |
| Pop Bomb | Pops every small balloon on screen | instant |
| Giant Mode | Your hero grows to 2.5× size and pops balloons by touching them | 6 s |
| Twin | A hologram copy of you mirrors your moves and fires too | 10 s |
| Slow-Mo | Enemies and their shots move at half speed | 6 s |
| Golden Hour | Every pop drops double confetti | 10 s |

## 4. Heroes: the Sharp Squad

All heroes use the same Rig, so every weapon works with every hero. Each hero has their own hearts, speed, built-in perk and Special.

| Hero | Animal | Hearts | Speed | Built-in perk | Special | How to unlock |
|---|---|---|---|---|---|---|
| **Quill** | Porcupine | 4 | ●●●○○ | *Bristle Back*: when hit, fires a ring of quills | *Quill Storm*: 3 s of quills fired in every direction | Start |
| **Nori** | Narwhal | 4 | ●●●○○ | *Tusk Focus*: every Sharp shot pierces 1 more balloon | *Tusk Lance*: charge up, then fire a lance that pierces across the whole screen | Beat World 2 |
| **Zip** | Hummingbird | 3 | ●●●●● | *Tiny Target*: smaller hitbox, 2 dash charges, +20% fire rate | *Hyperflutter*: slows time to 40% for 4 s while you keep full speed | Beat World 3 |
| **Rhonda** | Rhino | 6 | ●●○○○ | *Horn Ram*: her dash pops everything it passes through, and small balloons pop when they touch her | *Stampede*: a charge across the screen during which she can't be hurt | Beat World 4 |
| **Marlo** | Swordfish | 4 | ●●●●○ | *Fin Slash*: a close-range slash on alt-fire and +50% damage up close | *Riptide*: a whirlpool that sucks in balloons and shreds them | Beat World 5 |
| **Puffy** | Pufferfish who defected from the Empire | 3 / 6 | varies | *Puff Up*: switch between small and fast, or huge, spiky and slow | *Spike Bomb*: puffs up all the way and fires spines everywhere | Secret / after the campaign |

**Hats:** every hero can wear cosmetic hats bought with Golden Pins, such as a party hat, propeller beanie, pirate tricorn or tiny crown.

## 5. The Rig: gear & upgrades

### 5.1 Slots

```
                    [ BACKPACK ]
                         |
   [ WING POD L ] -- [ HERO + MAIN WEAPON ] -- [ WING POD R ]
                         |
                      [ CORE ]            Charms: [ ] [ ] [ ]
```

| Slot | How it fires | Notes | Opens |
|---|---|---|---|
| Main Weapon | where you aim | your main source of damage | Start |
| Wing Pod L / R | automatically | two separate pods; you can put the same family on both sides, even with different paths | after stage 1-3 / 1-5 |
| Backpack | automatically, on a timer | heavy support: missiles, drones, shock waves, wind, mortars | after the World 1 boss |
| Core | always on, or when something happens | defense and utility | after the World 2 boss |
| Charms ×3 | always on | small effects that bend the rules | Worlds 3, 4 and 6 |

### 5.2 How upgrades work

```
                       +-- A3 -- A4 -- A5 (Legendary)
   Base -- T1 -- T2 ---+
                       +-- B3 -- B4 -- B5 (Legendary)
```

- T1 and T2 are shared. After T2 you pick a path. You can eventually buy both paths, but each slot uses one at a time, and switching in the Workshop is free. Trying things out costs nothing; only buying upgrades costs confetti.
- Every tier visibly changes the gear model, its projectiles and its sound.
- **Try before you buy:** the Test Range lets you fire any gear you own at practice balloons.
- The Workshop shows **coverage badges** (Sharp / Blast / Heat / Shock / Frost / Ground / Detect) so you can see what your build can handle. Each stage's intel tells you which balloon types are coming.

### 5.3 Damage types

| Type | Good at | Example gear |
|---|---|---|
| **Sharp** | most balloons; cheap and fast | Quill Blaster, Needle Pod, Orbit Blades |
| **Blast** | armor, crowds, ground targets | Firework Launcher, Missile Rack, Bomb Bay |
| **Heat** | damage over time; melts ice | Spark Beam, Flame Pod |
| **Shock** | jumps between balloons in a crowd; wrecks foil | Zap Rod, Tesla Pack |
| **Frost** | slows and freezes; frozen balloons take +50% from Sharp and Blast | Frost Pod |

Resistances are usually partial (for example −50%). Only a few materials are fully immune to something (see 6.1). When a hit is resisted it makes a "tink" and throws grey sparks. Hitting a weak spot makes a bigger, flashier pop.

### 5.4 Main weapons (you aim them)

| Weapon | Type | What it does | T1 · T2 (shared) | Path A: T3 → T4 → **T5 Legendary** | Path B: T3 → T4 → **T5 Legendary** |
|---|---|---|---|---|---|
| **Quill Blaster** (starter) | Sharp | fast single quills | Quick Quills (+25% fire rate) · Barbed Tips (+1 pierce) | **Fanfire:** 3-way spread → 5-way spread → **Porcupine Rain** (each quill splits into 3 when it first pops a balloon) | **Railquill:** very fast quills, +3 pierce → Tungsten Tips (ignore Sharp resistance) → **Hyper Rail** (every 6th shot is a rail across the whole screen) |
| **Spark Beam** | Heat | continuous beam that does more damage the longer it stays on one target | Focus Lens (builds up damage faster) · Wide Aperture (thicker beam, +1 pierce) | **Prism:** splits in 2 after its first hit → splits in 3 and bounces → **Rainbow Prism** (bounces through up to 8 balloons) | **Sunlance:** sets balloons on fire → Meltdown (instantly strips ice shells and burns through canvas) → **Solar Flare** (charge for 2 s, then fire a giant sun beam for 4 s) |
| **Burr Blunderbuss** | Sharp | short-range shotgun burst that knocks balloons back hard | +2 burrs · Tight Choke (+40% range) | **Scattergun:** 12 burrs → burrs bounce once → **Burr Hurricane** (full-auto shotgun) | **Sticky Burrs:** burrs stick, then burst into pins → the bursts spread to nearby balloons → **Mega Burr** (every 3rd shot is a giant burr that bursts into 24 pins plus an explosion) |
| **Disc Thrower** | Sharp | razor discs that bounce off balloons and screen edges | +1 bounce · faster discs | **Ricochet:** +3 bounces → discs split when they bounce → **Ricochet Rally** (discs bounce nonstop for 4 s, speeding up each time) | **Buzzsaw:** discs stick into heavies and keep grinding → two saws per throw → **Saw Halo** (discs circle you, then fly outward in a ring) |
| **Zap Rod** | Shock | auto-targets within a cone where you aim; the lightning jumps from balloon to balloon | +1 jump · faster recharge | **Chain Storm:** +3 jumps → the lightning forks → **Storm Caller** (every 3rd zap calls down a bolt from the sky that also hits the ground) | **Ball Lightning:** slow orbs that zap everything near them → orbs grow with every pop → **Plasma Sun** (one huge orb that slowly drifts across the screen) |
| **Firework Launcher** | Blast | rockets that fly in an arc and explode in colorful bursts; can hit the ground | Bigger Bursts · Quick Fuse | **Cluster:** each burst drops 4 mini-fireworks → those burst again → **Grand Finale** (every 12 s a full fireworks show covers the screen) | **Bottle Rockets:** rapid mini-rockets that home in slightly → each passes through one balloon before exploding → **Rocket Swarm** (12-rocket volleys aimed at the biggest targets) |

### 5.5 Wing Pods (fire automatically)

| Pod | Type | What it does | T1 · T2 | Path A → **T5** | Path B → **T5** |
|---|---|---|---|---|---|
| **Needle Pod** | Sharp | auto-aims at the nearest balloon | faster · +1 pierce | **Gatling:** double needles → fires faster the longer it fires → **Needle Storm** (30 needles per second) | **Sniper:** aims at the toughest balloon → ×3 critical hits → **Deadeye** (×10 damage on boss weak spots) |
| **Seeker Pod** | Sharp | darts that home in on balloons | +1 dart · tighter turns | **Swarm:** double darts → darts pick a new target after a pop → **Hornet Nest** (a nonstop swarm of 20 darts) | **Harpoon:** a heavy harpoon that skewers a line of balloons → it latches on and drags them → **Whale Hunter** (drags heavies through crowds) |
| **Frost Pod** | Frost | sprays a cone of freezing mist that slows balloons | longer cone · freezes faster | **Deep Freeze:** freezes balloons solid → frozen balloons shatter and hit the area around them → **Absolute Zero** (shattered balloons throw shards that freeze others, in a chain) | **Blizzard:** a slowing aura around you → also slows enemy shots → **Whiteout** (everything on screen moves 40% slower) |
| **Flame Pod** | Heat | short flamethrower that sets balloons on fire | longer flames · fire lasts longer | **Inferno:** wider cone → burning balloons set their neighbors on fire → **Dragon's Breath** (a huge roaring cone) | **Napalm:** pools of fire on the ground that hit ground targets → pools spread → **Firewall** (a trail of fire follows your flight path) |
| **Orbit Blades** | Sharp | blades circle you and pop what they touch | +1 blade · faster spin | **Halo:** wider circle → two rings → **Blade Halo** (8 blades that also block enemy shots) | **Shredder:** saws that cut armor resistance by 25% → blades push outward in pulses → **Supernova** (every 5 s, all blades fly to the screen edges and back) |
| **Bomb Bay** | Blast | drops bombs onto the ground layer, also hitting balloons below you | bigger blast · faster reload | **Carpet Bomber:** drops 3 bombs at a time → aims at ground buildings automatically → **Bombardment** (bombs fall nonstop) | **Bunker Buster:** ×3 damage to buildings → shock wave on impact → **Seismic Charge** (a rolling quake that wrecks every ground turret in its path) |

### 5.6 Backpacks (fire automatically, on a timer)

| Backpack | Type | What it does | T1 · T2 | Path A → **T5** | Path B → **T5** |
|---|---|---|---|---|---|
| **Missile Rack** | Blast | a burst of homing missiles every 4 s | +1 missile · faster reload | **Swarm Rack:** twice as many mini-missiles → missiles split → **Micro-Missile Hive** (24 missiles per burst) | **Heavy Payload:** one big missile → it can also hit the ground → **Pop Nuke** (a blast across the whole screen every 15 s) |
| **Buddy Drone** | Sharp | a bee-bot helper that shoots | faster shots · it also collects confetti | **Squadron:** 2 drones → 3 drones that fly in formation → **Hive Mind** (5 drones that copy your main weapon at 30% power) | **Guardian:** blocks one shot every 8 s → every 5 s → **Aegis** (it becomes a satellite that blocks shots and sends them back) |
| **Tesla Pack** | Shock | a ring of shock around you every 3 s | bigger ring · more often | **Overcharge:** the shock jumps outward to more balloons → it stuns them → **EMP Burst** (stuns everything on screen for 1.5 s) | **Static Field:** a constant aura → it zaps nearby balloons → **Storm Aura** (a large aura that zaps everything in it, nonstop) |
| **Vortex Fan** | Wind | gusts that push balloons away | stronger · lasts longer | **Cyclone:** a vortex that pulls balloons into clumps → clumped balloons take +25% damage → **Twister** (a roaming tornado that sucks up balloons and pops them) | **Tailwind:** your shots fly 30% faster and farther → it also blows enemy shots back → **Jetstream** (all your shots +1 pierce and +50% speed) |
| **Pin Mortar** | Blast / Sharp | lobs shells at the thickest crowd, in the air or on the ground | bigger shells · faster reload | **Shrapnel:** shells burst into pins → they burst twice → **Pin Rain** (pins rain down over a wide area) | **Heavy Shell:** ×2 damage → stuns where it lands → **Moonshot** (a gigantic shell every 10 s that blasts a crater) |

### 5.7 Cores (defense & utility)

| Core | What it does | T1 · T2 | Path A → **T5** | Path B → **T5** |
|---|---|---|---|---|
| **Bubble Shield** | blocks 1 hit, then recharges in 20 s | faster recharge · +1 charge | **Reflector:** when the bubble pops it fires pins → it bounces enemy shots back → **Mirror Bubble** (bounced shots turn into homing pins) | **Overshield:** +1 charge → your combo recharges it → **Fortress** (4 charges, and pops can refill them) |
| **Magnet Core** | collects confetti from farther away | even farther · +10% confetti | **Golden Touch:** +20% confetti → Golden Balloons show up twice as often → **Midas** (5% of pops drop golden confetti worth 10×) | **Static Magnet:** confetti flying toward you zaps balloons on the way → bigger zaps → **Confetti Cannon** (every 100 confetti you collect fires a glitter blast at the nearest crowd) |
| **Dash Engine** | a better dash | shorter cooldown · +1 charge | **Blink:** your dash teleports you and leaves a trail of pins → the trail explodes → **Phase Shift** (dashing through enemy shots destroys them) | **Ram:** your dash does heavy damage → it also stuns → **Meteor Dash** (every dash ends with a shock-wave crater) |
| **Overdrive Core** | your Special charges 15% faster | combo lasts longer · +10% Special charge | **Combo Engine:** +3% fire rate per combo step → at ×5 or higher, a hit costs your combo instead of a heart → **Hyper Combo** (at ×8, all damage +50%) | **Supercharger:** Special charges 30% faster → Special lasts 50% longer → **Double Special** (hold 2 Specials at once) |
| **Heart Core** | +1 max heart | more heart drops · longer invulnerability after a hit | **Vitality:** get a heart back every 400 pops → every 250 pops → **Evergreen** (+2 max hearts, a heart back every 150 pops) | **Second Wind:** come back once per stage after losing → come back with 2 hearts → **Phoenix** (come back with a blast that clears the screen and a full Special) |

### 5.8 Charms (small effects that bend the rules; 3 slots)

| Charm | Effect |
|---|---|
| Lucky Clover | 10% of pops drop double confetti |
| Sharp Eye | +10% critical chance (critical hits do ×2) |
| Glass Cannon | +40% damage, −1 max heart |
| Chain Reaction | 15% of popped balloons burst and damage the balloons next to them |
| Hot Head | 10% of hits set balloons on fire |
| Cold Snap | pops leave little frost puffs that slow balloons |
| Combo Keeper | the combo timer lasts 50% longer |
| Golden Goose | Golden Balloons show up twice as often |
| Featherweight | +15% move speed |
| Thick Skin | +1 max heart, −10% move speed |
| Echo Pin | 15% chance that any shot fires twice |
| Truffle Nose | reveals Phantom Puffs and secret exits |
| Gift Wrapper | more Gift Balloons, and power-ups last 30% longer |
| Giant Slayer | +25% damage to heavies and bosses |
| Underdog | +8% damage for each heart you're missing |
| Piggy Bank | +5% interest on unspent confetti after each stage (up to a limit) |
| Static Socks | dashing charges your Special |
| Ground Pounder | +50% damage to ground targets, and all Blast gear can hit the ground layer |

### 5.9 Hidden synergies (found by experimenting; recorded in the Pop-pedia)

| Synergy | Combine | What happens |
|---|---|---|
| Shatterpoint | Frost Pod + any Blast gear | frozen balloons hit by Blast explode into ice shrapnel |
| Steam Pop | any Heat gear + Frost Pod | Heat on a frozen balloon makes a burst of steam that strips the shells off nearby balloons |
| Hall of Mirrors | Spark Beam (Prism) + Foil balloons | foil stops bouncing your beam back and splits it into extra prism beams instead |
| Eye of the Storm | Vortex Fan (Cyclone) + Tesla Pack | your vortex becomes an electrified storm |
| Glitter Blades | Magnet Core + Orbit Blades | confetti you collect joins your circling blades for a few seconds |
| Slipstream Rail | Quill Blaster (Railquill) + Vortex Fan (Tailwind) | rail shots reach any distance and do +50% damage |
| Encore | Firework Launcher (Grand Finale) + Overdrive Core (Hyper Combo) | at a ×8 combo the Grand Finale goes off twice |
| Bee Line | Buddy Drone + Seeker Pod | your drones fire homing darts |
| Hot Rod | Dash Engine (Ram) + Flame Pod | your dash leaves a trail of fire |
| Conductor | Zap Rod (Chain Storm) + Storm Puffs | Storm Puffs stop absorbing your lightning; they overload and pop their whole fence |

## 6. The Inflatable Empire: enemies & bosses

### 6.1 Materials

| Material | Looks like | Resists | Weak to |
|---|---|---|---|
| Latex | a classic glossy balloon | — | — |
| Vinyl | thick, solid-colored and striped (pool floats, beach balls) | Sharp −50%, Shock −50% (rubber insulates) | Heat, Blast |
| Foil | mirror-shiny party shapes | bounces beams back | Shock ×2 |
| Canvas | stitched fabric (hot-air balloons, blimps) | Sharp −50%, Frost −50% | Blast ×1.5, Heat |
| Ice | a frosty outer shell | immune to Frost | Heat (melts the shell), Blast (cracks it) |
| Magma | glowing cracks | immune to Heat | Frost ×2 |
| Storm | crackling sparks | absorbs Shock | Sharp |
| Metal | ground machines | Sharp −50% | Blast ×1.5 |
| Phantom (a trait any balloon can have) | see-through, like a ghost | gear that aims or homes on its own can't see it | revealed when it gets close to you, when hit by light (Spark Beam) or static (Tesla Pack), or by the Truffle Nose charm |

### 6.2 Grunts (common balloons)

| Balloon | Looks like | What it does | Material | HP | First seen |
|---|---|---|---|---|---|
| Bobber | a classic round balloon with a goofy face | drifts in formation, bobbing | Latex | 1 | W1 |
| Nester | a clear balloon with a Bobber inside | when the outer balloon pops, the inner one panics and speeds up | Latex | 2 + 1 | W1 |
| Zipper | a long twisty balloon | dashes across the screen in squads | Latex | 2 | W1 |
| Splitter | a big balloon | splits into 2 medium balloons, then 4 small ones | Latex | 4 → 2 → 1 | W1 |
| Popper | a balloon packed with party-popper charge | explodes when popped and pops the balloons next to it. Use that! | Latex | 2 | W1 |
| Gift Balloon | a balloon carrying a present | runs away; drops a power-up | Latex | 3 | W1 |
| Golden Balloon | a shiny gold balloon | rare and fast, and runs away. Pop it for a big pile of confetti and a Golden Pin | Foil | 10 | W1 |
| Beachball | a striped beach ball | bounces around off the screen edges | Vinyl | 6 | W2 |
| Whoopee | an inflatable cushion | puffs out gas clouds that slow you and your shots | Vinyl | 5 | W2 |
| Foil Star / Foil Heart | shiny party-shape balloons | spin and bounce beams back. Squads of number balloons count down "3-2-1" before charging | Foil | 4 | W3 |
| Ice Puff | a balloon with a frosty shell | the shell absorbs damage, then shatters into ice shards | Ice | 3 + 1 | W3 |
| Magma Puff | a balloon with glowing cracks | bursts into fire when popped, hurting balloons *and* you | Magma | 3 | W5 |
| Storm Puff | a crackling balloon | flies in pairs joined by a lightning fence | Storm | 3 | W6 |
| Phantom Puff | a see-through ghost balloon | invisible until close; drifts toward you | Phantom | 2 | W6 |

### 6.3 Balloon animals (tougher enemies built from separate segments)

| Balloon animal | What it does | HP | First seen |
|---|---|---|---|
| Balloon Pup | hops and lunges at you in packs. Pop its legs to slow it and its head to finish it | 5 segments | W1 |
| Balloon Swan | swoops in arcs and drops water-balloon "eggs" | 6 | W2 |
| Balloon Snake | weaves across the screen. Cut it in the middle and you get two snakes | 8–20 segments | W2 |
| Balloon Giraffe | swings its long neck across the screen like a club | 9 | W4 |
| Balloon Octo | steals your confetti. Pop it to get the confetti back, doubled | 8 | W4 |

### 6.4 Heavies and ground targets

| Enemy | Layer | What it does | Material | HP | First seen |
|---|---|---|---|---|---|
| Rubber Ducky | air | a slow pool-float gunboat that sprays gumballs | Vinyl | 25 | W1 |
| Hot-Air Bomber | air | drops water-balloon bombs (you see a circle where each will land). Pop the balloon and its basket crashes onto the ground targets below | Canvas | 30 | W2 |
| Flamingo Float | air | spins and sprays rings of shots | Vinyl | 45 | W2 |
| Blimp Carrier | air | keeps launching squads of Bobbers until destroyed. Its engines are weak spots | Canvas | 80 | W3 |
| Air Dancer ("Flailer") | ground | a wacky waving tube-man turret that flails, spraying arcs of shots | Vinyl | 20 | W2 |
| Pump Station | ground | inflates nearby balloons, healing them and turning Bobbers into Nesters. Take it out first | Metal | 40 | W2 |
| Bouncy Castle | ground | sends out troops. Its walls bounce your shots away, so hit the gate | Vinyl | 120 | W4 |
| Balloon Cannon | ground | fires squads of balloons up into the action plane | Metal | 50 | W4 |

### 6.5 Enemy attacks

All enemy attacks glow **magenta** with a dark outline, so they never blend into the scenery.

- **Gumballs:** slow round shots fired in sprays and spirals.
- **Air rings:** donut-shaped waves that keep growing. Fly through the gap or dash through the ring.
- **Water balloons:** thrown in an arc. A circle marks where each one will land.
- **Gas clouds:** slow you and your shots.
- **Streamers:** party-horn whips that sweep along a line.
- **Lightning fences:** stretch between pairs of Storm Puffs.
- **Per world:** snowballs (W3), fireballs (W5), lightning strikes (W6).

### 6.6 Mid-bosses

- **Duke Quackers** (stage 1-4): a giant rubber duck that waddles across the pond firing fans of gumballs and calling in ducklings.
- **Flamingo Frigate** (W2): a spinning flamingo float that sprays rings of shots.
- **Mother Blimp** (W3): a carrier that launches squads of Bobbers. Shoot out her engines.
- **The Bouncy Bastion** (W4): a bouncy castle on legs whose walls bounce your shots back.
- **Hot-Air Henrietta** (W5): a hot-air balloon fueled by magma that drops lava in long lines.
- **The Thunderhead Twins** (W6): two storm balloons joined by a giant lightning fence that sweeps across the screen.

### 6.7 Bosses

| Boss | World | The fight |
|---|---|---|
| **Big Bobbina** | Meadow Isles | A giant Nester with four balloons nested inside each other. Each layer you pop reveals a smaller, faster, angrier balloon with a new attack: rings of Bobbers → bouncing body-slams → spirals of gumballs → a tiny furious core zipping around the arena. |
| **Sir Hiss-a-Lot** | Sunset Canyon | A huge balloon rattlesnake winding through canyon arches. Cut segments to split him into smaller snakes. His rattle fires air rings, and his head is the weak spot. |
| **The Abominable Snowmanflatable** | Frostpeak | A giant inflatable lawn snowman covered in ice armor. Melt the plates with Heat or crack them with Blast, and dodge his snowball volleys and blizzard gusts. In phase 3 he deflates… then puffs back up to twice the size. |
| **Big Top Bonanza** | Bouncy Boardwalk | A walking bouncy-castle circus tent. Clown cannons fire troupes of balloon animals and rings of fire sweep the screen. The air-dancer ringmasters on the roof are the weak spots. |
| **The Grand Inflator** | The Pump Works | The Empire's giant pump machine, fought both on the ground and in the air. Blow up its four hoses on the ground while it pumps out Magma Puffs. At the end it over-inflates and sends out pulsing shock waves. |
| **Admiral Zepp** | Stormfront | A battleship zeppelin you take apart piece by piece (turrets, engines, then the bridge) while lightning strikes and squads of Phantom Puffs join the fight. |
| **King Blowhard** | Blowhard's Palace | A colossal parade-balloon king held down by tethers. **Phase 1:** pop the balloons on his crown and cut his tethers. **Phase 2:** he sucks in air from the whole arena, then blows hurricane gusts and spits balloons at you. **Phase 3, The Deflation:** he shoots around the sky out of control while the camera swings free and you chase him for the final pop, which ends in a supernova of confetti. |

## 7. Worlds & stages

### 7.1 World map

The map is a 3D model of the Breezelands: groups of islands stacked higher and higher, with World 1 at the bottom and Blowhard's Palace floating at the top of the sky. Stages are points along flight paths. Some paths branch, and secret exits open bonus stages; you find them by popping hidden Golden Balloons. As you free islands they rise back up, their windmills spin, and the Empire's pastel inflation fades away.

### 7.2 Stage types

| Type | Goal | What makes it different |
|---|---|---|
| Sweep | fly the route without letting the Breeze Meter run out | the standard stage |
| Rescue | balloons are carrying off sheep, cows and even houses. Pop the balloons lifting them | rescued animals parachute to safety, and you earn stars for saving them all |
| Defend | hover over an island while waves of balloons attack it | balloons that escape damage the island directly |
| Escort | protect a friendly kite-train or airship as it crosses the map | it has its own health bar |
| Assault | wreck every ground building before time runs out | bring ground-capable gear |
| Gauntlet | a fast flight through canyons and rings | the terrain squeezes the playfield |
| Bonus | Golden Hour / Confetti Rush: no danger, just loot | opened by secret exits |
| Boss | one giant inflatable with several phases | nothing can escape, so it's just you against it |

### 7.3 Stars, crowns and secrets

Each stage awards up to 3 stars:
1. Clear the stage.
2. Reach its target, for example pop 85% of the balloons, rescue a set number of animals, or keep the island above a set health.
3. Beat its special challenge, for example take no hits, rescue every sheep, beat Duke Quackers in under 60 s, or pop the Golden Balloon.

Clearing a stage on Hurricane difficulty also earns a **crown**. Stars open the gate to each new world: W2 needs 10★, W3 25★, W4 45★, W5 65★, W6 85★ and W7 105★, out of 147 in total.

### 7.4 The seven worlds

| # | World | Look | New enemies | Twist | Boss | Unlocks |
|---|---|---|---|---|---|---|
| 1 | **Meadow Isles** | green hills, windmills, sheep, orchards | Bobber, Nester, Zipper, Splitter, Popper, Gift and Golden Balloons, Balloon Pup, Rubber Ducky | tutorial; first Rescue and Defend stages | Big Bobbina | Workshop, Wing Pods, Backpack |
| 2 | **Sunset Canyon** | red mesas, rock arches, cacti, a desert railway | Beachball, Whoopee, Balloon Swan, Balloon Snake, Hot-Air Bomber, Flamingo Float, Air Dancer, Pump Station | the ground layer starts; narrow passes squeeze the playfield | Sir Hiss-a-Lot | Core slot, Nori |
| 3 | **Frostpeak** | snowy peaks, glaciers, northern lights | Ice Puff, Foil Star and Heart, Blimp Carrier | crosswinds push you, balloons and shots sideways | The Abominable Snowmanflatable | Charm slot 1, Zip |
| 4 | **Bouncy Boardwalk** | a carnival pier with a ferris wheel and roller coaster, over the sea | Balloon Giraffe, Balloon Octo, Bouncy Castle, Balloon Cannon | pinball bumpers bounce shots and balloons | Big Top Bonanza | Charm slot 2, Rhonda |
| 5 | **The Pump Works** | the Empire's factory: lava, pipes, conveyor belts | Magma Puff | lava geysers launch balloons; conveyor belts bring in new waves | The Grand Inflator | Marlo |
| 6 | **Stormfront** | thunderclouds at night and the Empire's fleet of airships | Storm Puff, Phantom Puff | darkness, with lightning flashes lighting up the field and warnings before each strike | Admiral Zepp | Charm slot 3 |
| 7 | **Blowhard's Palace** | the upper sky: stars, the moon and a palace made of balloons | Royal Guard (gold-trimmed elite versions of earlier enemies) | low gravity, so confetti floats away fast | King Blowhard | the ending and the after-campaign modes |

### 7.5 World 1, stage by stage

| Stage | Name | Type | What's new |
|---|---|---|---|
| 1-1 | First Breeze | Sweep | moving, aiming, popping and confetti; the first Gift Balloon |
| 1-2 | Windmill Way | Sweep | Zippers and Nesters. The Workshop opens after this stage |
| 1-3 | Sheep Shenanigans | Rescue | balloons are lifting sheep away; Poppers appear. Unlocks the left Wing Pod and the Needle Pod |
| 1-4 | Duck Pond | Sweep + mid-boss | Splitters, Balloon Pups and Rubber Duckies; the mid-boss Duke Quackers |
| 1-5 | Orchard Siege | Defend | hold the orchard island. Unlocks the right Wing Pod and the Frost Pod |
| 1-★ | Golden Hour | Bonus | secret: pop the hidden Golden Balloon in 1-4 to open it. A pure confetti rush |
| 1-6 | Big Bobbina | Boss | unlocks the Backpack slot, the Missile Rack and World 2 |

## 8. Progression & economy

### 8.1 Currencies

| Currency | Comes from | Spent on |
|---|---|---|
| **Confetti** | pops (multiplied by your combo), clearing stages, bonus stages | weapon families and upgrades |
| **Golden Pins** | earning 3★ on a stage for the first time, Golden Balloons, bosses, trophies | Tier 5 Legendaries, hats |
| **Stars** | stage awards (see 7.3) | opening world gates |

### 8.2 Unlock timeline

| When | New gear | Other unlocks |
|---|---|---|
| Start | Quill Blaster | Quill |
| World 1 | Needle Pod, Frost Pod, Missile Rack | Workshop and Test Range (after 1-2), Wing Pod slots (after 1-3 and 1-5), Backpack slot (after the boss) |
| World 2 | Disc Thrower, Seeker Pod, Bomb Bay, Buddy Drone, Bubble Shield, Magnet Core | the ground layer, Core slot (after the boss), **Nori** |
| World 3 | Spark Beam, Flame Pod, Tesla Pack, Dash Engine | Charm slot 1, **Zip** |
| World 4 | Burr Blunderbuss, Orbit Blades, Vortex Fan, Heart Core | Charm slot 2, **Rhonda** |
| World 5 | Firework Launcher, Pin Mortar, Overdrive Core | **Marlo** |
| World 6 | Zap Rod | Charm slot 3 |
| World 7 | Royal Guard enemies | ending, Endless, Boss Rush, Daily Challenge, Tornado difficulty |
| Secret | — | **Puffy** |

Charms are hidden in gift crates inside stages, and Chisel also sells some in the Workshop, about 3 per world.

### 8.3 Earning confetti (all numbers can be tuned)

| Source | Confetti |
|---|---|
| Bobber · Nester · Zipper | 1 · 2 · 2 |
| Splitter (all its pieces) | 7 |
| Balloon animal | 5–12 |
| Heavy | 20–60 |
| Golden Balloon | 150+, plus a Golden Pin the first time in each stage |
| Mid-boss · Boss | 300 · 800 × world number |
| Clearing a stage | 100 × world number (doubled the first time) |
| Combo | multiplies every pop by ×1 to ×8 |

Later worlds pay more per pop. A World 1 stage pays about 300–700 confetti, and a World 7 stage about 6,000.

### 8.4 Upgrade costs

| Purchase | Confetti (rank 1 family) |
|---|---|
| Unlock a family | 300 |
| T1 · T2 | 100 · 250 |
| T3 · T4 (per path) | 600 · 1,500 |
| T5 Legendary | 3,500 + 1 Golden Pin |

Costs are multiplied by the family's rank: rank 1 (World 1–2 gear) ×1, rank 2 (World 3–4) ×1.6, rank 3 (World 5–6) ×2.4. By the end of World 1 you can afford roughly one Quill Blaster path up to T4 plus a few pod tiers. By the end of the campaign you can own about half of everything; the rest comes from replays, crowns, Endless and the Daily Challenge.

### 8.5 Difficulty

| Difficulty | What changes | Reward |
|---|---|---|
| Breezy | +2 hearts, fewer enemy shots, the Breeze Meter drains half as fast | normal |
| Gusty (default) | as designed | normal |
| Hurricane | +40% more balloons; enemy shots are faster and there are more of them | +30% confetti and crowns |
| Tornado (after the campaign) | remixed waves full of elite variants | +75% confetti |

## 9. Game modes

- **Campaign:** 7 worlds, 49 stages and the story.
- **Test Range:** a free practice arena with dummy balloons of every material and a damage-per-second readout. It opens along with the Workshop.
- **Endless (Sky's the Limit):** endless waves that cycle through all the worlds. Every 5 waves you pick 1 of 3 random temporary bonuses, roguelite-style ("+1 pierce", "pops leave fire", "double drones"), and every 10 waves there's a boss. You earn confetti at a reduced rate, and high scores are saved on your device.
- **Boss Rush:** every boss back-to-back, against the clock.
- **Daily Challenge:** a stage generated from that day's date with 2–3 silly modifiers, such as Tiny Hero / Giant Balloons, Bouncy Shots, Everything Is Golden or No Main Weapon. Everyone gets the same stage that day, and your best score is saved.
- **Stretch goal:** local 2-player co-op on one keyboard or with gamepads.

## 10. Look, sound & feel

### 10.1 Art direction

- **Style:** bright, chunky low-poly cartoon. The terrain has flat-shaded facets, characters get cartoon shading and outlines, skies are saturated gradients, and soft fog adds depth.
- **Balloons look like real balloons:** glossy latex with bright highlights, a glow around the edges and slight see-through-ness, plus a knot and a wiggling string. Foil balloons are mirror-shiny, vinyl ones have stripes, and canvas ones have stitching.
- **Everything is built in code from simple shapes:** balloons are spun from a teardrop outline, balloon animals are chains of capsules pinched at the joints, and Quill's back is covered in copies of a single cone-shaped quill. Since there are no downloaded models, the game stays tiny and the style stays consistent, and making variations is easy.
- Each world has its own color palette, props and sky.
- **Readability rules:** shape = enemy type, color and finish = material, **magenta glow = danger** (used only for enemy attacks), and soft shadows on the ground under everything on the action plane.

### 10.2 Game-feel checklist

- **Pop sequence:** the balloon squashes and stretches for 40 ms → a burst ring → 3–6 rubber shreds → a spray of confetti → the pop sound, pitched by balloon size and rising with your combo.
- The game freezes for 30–80 ms when a heavy or a boss layer pops. Screen shake grows with how much is happening, and you can turn it down.
- Big pops sometimes show a comic "POP!" text. Balloon faces react: they flinch, panic, and blow raspberries when they escape.
- Confetti flutters as it falls, then streaks toward your magnet with a sparkle trail while the counter ticks up.
- Weapons recoil and show muzzle flashes, and beams and Specials glow brightly.
- **Camera:** tilts when you move sideways, jolts slightly when you dash, slows down time on boss kills, and plays a cinematic intro for each boss.

### 10.3 Audio

- **Sound effects (generated in code by default):** pops are built with the browser's Web Audio API by layering a burst of noise, a rubbery snap and a low thump. They vary by size and material: latex pops, foil crinkles, ice cracks, vinyl goes "boing". No audio files are needed.
- **Music:** a theme for each world, plus menu, boss and finale tracks. Extra layers come in as things heat up: drums join at a high combo, and boss fights add their own layer.
  - **Default:** a small built-in chiptune-style music player that plays tunes written in code, with no audio files.
  - **Optional upgrade:** generate full music tracks and signature sound effects with ElevenLabs, which is connected to this session. That spends your ElevenLabs credits, so I'd show the cost and ask first.
- **Optional:** short voice lines for the heroes ("Get the point?"), made the same way.

### 10.4 Screens and HUD

**Screen flow:** Title → Save slot → World Map → Stage briefing (intel + loadout) → Stage → Results → Workshop / Test Range. You can also reach Pause, Settings, the Pop-pedia, Trophies and Hero select.

- **Workshop:** your hero on a turntable in Chisel's hangar, with all equipped gear visible. Pick a slot, then a family, to see its upgrade tree (T1–T2 → Path A/B → T5) with costs and a short looping preview of each upgrade. Coverage badges show what your build can handle.
- **Pop-pedia:** every balloon and boss you've met, with its weaknesses, a funny description and how many you've popped. A Synergies tab fills in as you discover them.

HUD mock-up (in-stage):

```
  <3 <3 <3 <>    * 1,284         STAGE [######----] 62%      [ || ]
  BREEZE [########--]                        COMBO x4 [###---]

          o     o      O       o     o         <- Bobbers drift in
       o      o    o        =====              <- Zipper squad
                    '    '    '                <- your quills
                 [=]   QUILL   [=]             <- Wing Pods L / R

  DASH (o)(o)                                       SPECIAL 70%
```

### 10.5 Settings & accessibility

The settings include:
- auto-fire and how strong aim assist is
- colorblind mode, which marks materials with patterns and icons instead of color alone
- screen-shake slider, fewer flashes, and an option to turn off the freeze on big pops
- how strongly the camera tilts, and UI size
- volume sliders for everything, music and sound effects
- quality preset and an FPS counter
- key remapping (stretch goal)

## 11. Tech plan

### 11.1 Stack and where it lives

- **TypeScript + Three.js + Vite.** No heavy game engine, so the download stays small.
- The source goes in a new `popstorm/` folder with its own `package.json`, kept separate from the proxy server's dependencies.
- `vite build` writes the finished game straight into `Site/games/popstorm/` using relative paths. The existing Node static server and GitHub Pages can then serve it with no server changes. The built files are committed to the repo, the same way the Flappy Bird build is.
- **The game makes no network requests while running:** no CDNs and no fonts loaded from the internet, so nothing a restricted network could block.

### 11.2 Architecture

```
popstorm/src/
  engine/   loop (fixed 60 Hz + interpolation), input, audio synth, save, rng, pools, events
  sim/      pure game simulation (no Three.js): hero, balloons, projectiles, collisions,
            damage & materials, spawner, formations & paths, combo, pickups, bosses
  weapons/  one module per weapon family; stats from (family, tier, path) + modifier stack
  render/   renderer, camera rig on the flight-path spline, instanced meshes, materials, VFX
  world/    procedural terrain chunks, biome palettes & props, sky, clouds
  content/  data: heroes, balloons, weapons, charms, power-ups, worlds, stages/*
  ui/       HTML/CSS overlay: HUD, title, map, workshop, results, settings, pop-pedia
  modes/    campaign, test range, endless, boss rush, daily
```

Key decisions:
- **Game logic and drawing are kept separate.** The simulation is plain TypeScript running at a fixed 60 updates per second, and the renderer only draws the result. This keeps the game deterministic (needed for Daily Challenge seeds), lets us test it without a screen, and lets a bot play stages to check balance.
- **The camera rides a curved flight path through each level.** Gameplay happens in coordinates attached to the camera rig, so the action stays easy to read even while the camera swoops through the 3D world.
- **Objects are reused and drawn in batches.** Balloons, shots and confetti live in arrays created up front, and everything of the same shape is drawn in one batch. That means hundreds of balloons cost only a handful of draw calls.
- **Collisions use a spatial grid** on the action plane (circles and beam segments), with a separate list for ground targets.
- **One stack of modifiers computes every stat:** base → tier/path → charms → synergies → power-ups → hero perk.
- **Content is data.** Adding a balloon, weapon or stage mostly means adding a typed data entry.

### 11.3 Content as data (example stage script)

```ts
export const stage_1_3: StageDef = {
  id: '1-3', name: 'Sheep Shenanigans', world: 'meadow', type: 'rescue',
  path: 'meadow_loop_b',                  // flight-path spline for camera & terrain
  stars: { rescuePct: 1.0, challenge: { kind: 'noHits' } },
  events: [
    at(0,    banner('Sheep Shenanigans', 'Pop the lifters. Save the flock!')),
    at(40,   wave('bobber', { formation: 'vee', count: 9, enter: 'top', path: 'drift' })),
    at(180,  lifters('sheep', { count: 3, balloonsEach: 3, enter: 'below' })),
    at(320,  wave('zipper', { formation: 'line', count: 6, enter: 'left', path: 'dash' })),
    at(480,  wave('popper', { formation: 'cluster', count: 7, enter: 'top' })),
    at(650,  wave('nester', { formation: 'grid', rows: 3, cols: 5, enter: 'below' })),
    at(900,  golden({ hidden: 'behindWindmill' })),
    at(1200, lifters('barn', { count: 1, balloonsEach: 8 })),   // finale: they're stealing the barn!
  ],
};
```

### 11.4 Performance budget

| Item | Target |
|---|---|
| Frame rate | 60 FPS on Medium on a typical school Chromebook, with a Low preset for weaker devices |
| Quality | Low / Medium / High, picked automatically in the first few seconds, plus a render-resolution slider |
| Max on screen (High) | ~400 balloons, ~1,500 of your shots, ~300 enemy shots, ~2,000 pieces of confetti (about half on Low) |
| Draw calls | under 120 in a typical scene |
| Download | under 2 MB compressed, not counting optional music |
| Load time | under 3 s on a school network |

### 11.5 Saving

- The game saves to the browser (localStorage) after every stage and purchase, with 3 save slots.
- **Export / Import save code** in Settings: school devices often wipe browser data, and a code you can copy keeps your progress safe.
- The save format has a version number, and the game converts older saves, so updates never break existing saves.

### 11.6 Testing

- **Unit tests (Vitest):** damage and resistance math, upgrade costs, the modifier stack, and save upgrades.
- **Content checker:** makes sure every stage only uses enemies and paths that exist, keeps its events in order, and has stars that can actually be earned.
- **Bot playtests:** a bot flies each stage with a reference loadout, without drawing anything, and reports pop %, hits taken and confetti earned. These numbers guide tuning of difficulty and the economy.
- **Browser smoke test (Playwright):** starts the game, plays for 30 s, fails on any console error, and records FPS and a screenshot.

### 11.7 Plugging into the Zaluea site

- Add `{name: "Popstorm", path: "games/popstorm/index.html"}` to `Site/games.js`, and add a line to `Site/updates.js`.
- Fix a small existing bug while we're there. In `Site/index.css`, `.gamewindow` is set to `top: 50px; height: 100%`, so the bottom 50 px of every game is cut off. Changing it to `height: calc(100% - 50px)` fixes it.
- **Running inside the games page frame:** a "click to play" screen gives the game keyboard focus and turns on audio. The game pauses when it loses focus and works with the site's Fullscreen button.
- **Optional:** publish each milestone as a private link you can play from the Claude app, so you can try builds before they go on the site.

## 12. Roadmap

| Milestone | What you can play |
|---|---|
| **M1: First Pop** (first playable slice) | Quill flying over a 3D meadow: move, aim, auto-fire, dash. The Quill Blaster with its full upgrade tree. Bobbers, Nesters, Zippers, Splitters, Poppers and Gift Balloons. Confetti, combo, hearts, the Breeze Meter and all the pop effects. HUD, 2 stages, a results screen, a basic Workshop and saving. |
| **M2: World 1** | All 7 World 1 stages (including Rescue, Defend and the bonus stage). Balloon Pups, Rubber Duckies, Duke Quackers and the **Big Bobbina** boss. World map, stars, power-ups, Golden Balloons, Needle Pod, Frost Pod, Missile Rack and the Test Range. Title screen, settings and music. Live on the Zaluea games page. |
| **M3: Canyon & the full Rig** | World 2 with the ground layer and the Core slot. Disc Thrower, Seeker Pod, Bomb Bay, Buddy Drone, Bubble Shield and Magnet Core. **Nori**, and the Pop-pedia. |
| **M4: Ice & Carnival** | Worlds 3–4 and Zip and Rhonda. Spark Beam, Burr Blunderbuss, Flame Pod, Orbit Blades, Tesla Pack, Vortex Fan, Dash Engine and Heart Core. Charms and synergies. |
| **M5: The Final Ascent** | Worlds 5–7 and Marlo. Firework Launcher, Pin Mortar, Overdrive Core and Zap Rod. Story scenes, the **King Blowhard** finale and the ending. |
| **M6: Encore** | Endless, Boss Rush, Daily Challenge, Tornado difficulty, Puffy, trophies and hats. A balance and performance pass, plus touch-control polish. |

The game is playable after every milestone, starting with M1, and each one adds to it.

## 13. Risks

| Risk | How we handle it |
|---|---|
| Too slow on low-end Chromebooks | draw objects in batches and reuse them, quality presets with auto-detect, a render-resolution slider, and lightweight models built in code |
| Too chaotic to read | strict shape and color rules, magenta only for danger, ground shadows, a visible hitbox core |
| The scope is huge | every milestone ships on its own, and content is data, so new stages and weapons are cheap to add |
| Balance drifts with 176 upgrades | one tuning table, plus bot playtests after every milestone |
| Progress lost on school devices | export/import save codes |
| Looking like a copy of another game | original characters, enemies, names and art from day one |

## 14. Decisions for you

1. **Name and characters:** should we keep "POPSTORM", the Sharp Squad and King Blowhard, or rename anything?
2. **Main device:** I'm designing for laptops and Chromebooks with a keyboard and trackpad or mouse first, with touch also supported. Should phones come first instead?
3. **Audio:** should sound and music be generated in code (free and tiny), or made with ElevenLabs (uses your credits)?
4. **Scope:** is there anything to add (co-op? more heroes?) or cut before we start M1?
