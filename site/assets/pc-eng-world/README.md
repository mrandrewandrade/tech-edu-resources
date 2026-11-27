# PC ENG World note metadata

`pc-eng-world.json` is generated. Do not edit it by hand.

To add a note at the end of an existing inner-world route, the only required line is:

```yaml
learning-world: stamp-forge
```

The parent folder becomes the phase label and the note appears after specifically ordered notes. To control its position and labels, use the expanded form:

```yaml
learning-world:
  mission: stamp-forge
  phase: Current fabrication missions
  classroom: "3.4"
  order: 120
```

The generator reads the note's existing `title` and `description`, converts the `.qmd` path to its rendered `.html` link, and places the note in order. The currently defined mission IDs are `stamp-forge` and `circuit-foundry`.

To make a new overworld location, add a `define` block to one note in the new mission. Use the existing definitions in `logo-stamp-mission.qmd` and `automotive-relay-trainer.qmd` as examples. The `map` values are percentages of the overworld image. Optional `art.src` and `art.alt` add a mission-route graphic.

Run:

```sh
python scripts/build_pc_eng_world.py
```

The normal Quarto pre-render runs this automatically.
