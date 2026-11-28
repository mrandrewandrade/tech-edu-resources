# PC ENG World RPG

This is the playable navigation layer for the Technology Commons notes. It uses RPGJS v4 in standalone mode, so the production build is a static web game that Quarto can publish with the rest of the site.

The RPG map is the outer world. Trainers send students into the Foundry, Workshop, Signal Station and other generated inner realms at `site/learning-worlds/pc-eng-realms.qmd`. Completed challenges add persistent browser-local skills to the Skill Case; major milestones award badges. These game records are deliberately separate from grades.

## Edit the world

- `main/worlds/maps/simplemap.tmx`: map and guide positions; open it in Tiled Map Editor.
- `main/events/`: the six numbered mission guides and their lesson links.
- `main/player.ts`: player name and first-visit instructions.
- `index.html`: the game HUD, help panel, and responsive layout.
- `rpg.toml`: modules, controls, starting map, and relative build paths.

## Build it into the Quarto site

```powershell
npm install
npm run build:site
```

`build:site` creates the standalone RPGJS bundle and copies it to `site/assets/pc-eng-world/rpg/`. Then render the Quarto page:

```powershell
quarto render site/learning-worlds/pc-eng-pilot.qmd
```

The normal course navigation remains available when the game cannot run.

## Credits

The project is based on the official [RPGJS v4 starter](https://github.com/rpgjs/starter/tree/v4). RPGJS is MIT licensed. The starter graphics are credited to [Pipoya](https://pipoya.itch.io); sounds are credited to David Vitas under CC BY 4.0; interface icons come from [Game-icons.net](https://game-icons.net).
