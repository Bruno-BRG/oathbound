# Oathbound: Nocturne — image prompts

Generate each image and save it in this folder with the exact file name shown.
Every image uses the **same format and style** so the books keep the Oathbound look.

**Format (all images except the map):** portrait, aspect ratio 3:4 (about 1654 × 2139 px or larger, PNG or JPG).
**Map:** landscape, aspect ratio 1491:1055 (about 7:5).

**Style block — paste at the end of every prompt:**

> black and white charcoal and ink illustration, heavy film grain, deep shadows, high contrast, 1930s noir atmosphere, cosmic horror mood, fog and rain, painterly, dramatic chiaroscuro, no color, no text, no letters, no watermark. Keep the top 15% and bottom 10% of the image dark and low-detail (text will be placed there).

---

## Books and file names

| File | Used on | Prompt (subject) |
|---|---|---|
| `core-cover.jpg` | Core Rulebook cover | A lone investigator in a trench coat and fedora holding a flashlight, seen from behind on a rain-soaked cobblestone street at night. Ahead, a gaslit city street bends into impossible geometry; a vast tentacled silhouette hides in the fog above the rooftops. |
| `ch1-basics.jpg` | Ch. 1, The Basics | Four silhouettes around a table lit by one hanging lamp in a smoky back room, maps and photographs pinned to the wall, rain on the window. |
| `ch2-character.jpg` | Ch. 2, Your Character | Close portrait of a weary detective in a fedora lighting a cigarette, a half-seen second face reflected in the window behind them. |
| `ch3-bloodline.jpg` | Ch. 3, Bloodline, Background and Role | A row of figures in a rainy alley, ordinary and strange side by side: a gaunt old woman, a man with scale-like skin, a child with too-pale eyes, a hulking dockworker. |
| `ch4-moves.jpg` | Ch. 4, Moves | A man sprinting across a rain-slicked rooftop at night, a hand-shaped shadow stretching toward him from the chimneys. |
| `ch5-magic.jpg` | Ch. 5, Magic | An occultist kneeling in a candle-lit cellar, chalk sigils on the floor, a vast eye opening in the dark wall behind. |
| `ch6-world.jpg` | Ch. 6, Your World | Wide view of the city of Vesper at night from the harbor: Art Deco towers, neon glow, a drowned half-sunken skyline offshore under a swollen moon. |
| `ch7-foes.jpg` | Ch. 7, Foes and Encounters | A pale figure in a long coat standing under a streetlamp, its shadow far too tall and wrong, with several smaller shapes crawling on the wall behind it. |
| `ch8-oracles.jpg` | Ch. 8, Oracles | A table of dice, tarot cards, an old telephone, a typewriter and a crystal ball, all in cold lamp light, strange symbols in the smoke. |
| `ch9-gameplay.jpg` | Ch. 9, Gameplay in Depth | A rain-wet dockside at dawn, a lone figure walking toward a lighthouse whose beam reveals something enormous under the water. |
| `appA-assets.jpg` | Appendix A, Asset Cards | A cluttered detective's desk: case files, a revolver, a locket, a strange idol, a fedora, still life in hard side light. |
| `appB-sheets.jpg` | Appendix B, Character Sheets | An open notebook with torn pages and pinned photographs, a pen, a candle; an unknown hand writing from the edge of the frame. |
| `ref-cover.jpg` | Nocturne Reference cover | A silhouette in a trench coat holding an old brass lantern, climbing the steps of a flooded, collapsing Art Deco arcade at night; a pale moon behind fog. |
| `ref-back.jpg` | Nocturne Reference back cover | A hunter in a hat and coat crouching over fresh footprints in wet mud near the harbor at dusk, a dark shape on the pier in the background. |
| `vesper-map.jpg` | Map of Vesper (Core p. 71 and Reference p. 6) | **Landscape.** Top-down hand-drawn ink map of a 1930s port city: harbor and estuary at the bottom, nine distinct districts (docks, brass-works quarter, neon entertainment strip, old quarter, university hill, hillside asylum, undercity beneath, estuary marshes, a drowned district half under the sea). Parchment-like dark paper, no labels, no text. |

> The map is the only image where the exact layout matters: the district numbers are drawn by me after you generate it, so I will place them to fit.

---

## When all files are in this folder

Tell me, and I will embed them into both PDFs (same page layout, same text on top) and rebuild:

```powershell
python scripts/embed_nocturne_images.py
```
