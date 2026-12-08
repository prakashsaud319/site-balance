# Site Balance

An offline architecture study tool for exploring a rectangular site's setbacks, building coverage, open space and floor area ratio. Compare two proposals without installing dependencies or creating an account.

## Run locally

Serve this folder with a static server (ES modules require HTTP). For example, with Python installed:

```sh
python -m http.server 8000
```

Open http://localhost:8000. All calculations stay in the browser. Comparison options exist only in the current tab and reset on reload.

## Worked example

A 20 × 30 m site has 600 m² of area. Setbacks of 3 m front/back and 2 m left/right give a 16 × 24 m envelope (384 m²). A 240 m² footprint on two equal floors gives 40% coverage, 360 m² open area, 480 m² floor area and FAR 0.8.

## Assumptions

- Rectangular, level site; setbacks entered by the user.
- Total floor area assumes identical floor plates on every floor.
- Envelope area is an area check, not a geometric fit test for a particular building shape.
- No local regulation database, floor-area exclusions, parking, height or structural checks. This is a concept exercise, not a permit or compliance tool.

## Validation

Run `npm test` with Node.js 20+. Tests check the worked example, envelope limits, overlapping setbacks and invalid inputs. There are no runtime packages or build step.

## Development

Created for Prakash Saud's architecture and coding practice with AI assistance. The calculation module is separate from the interface so its arithmetic can be reviewed independently.

Possible next work: irregular plot boundaries, unequal floor plates, and exporting comparison sheets.
