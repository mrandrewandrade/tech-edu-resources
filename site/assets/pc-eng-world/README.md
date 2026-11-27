# PC ENG World authoring

`pc-eng-world.json` is generated. Do not edit it by hand.

Every `.qmd` file inside `site/design-fabrication/` and `site/tej3-4/` is automatically added to the learning graph and then to a game region. Adding a normal course note is enough to make the world grow on the next Quarto render.

Edit `game-worlds.yml` to change:

- course-world and region names;
- map positions;
- colours and landmarks;
- custom region artwork;
- which authored project missions are featured.

The existing `learning-world` front matter remains useful for carefully authored project routes such as `stamp-forge` and `circuit-foundry`. Those routes may cross several regions while the automatic regional routes continue to cover every note.

Run the complete generation chain with:

```sh
python scripts/course_notes.py generate
python scripts/build_learning_graph.py
python scripts/build_pc_eng_world.py
```

The normal Quarto pre-render runs those steps in the correct order automatically.
