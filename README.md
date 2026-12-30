# Heat Balance Studio

**Can this building be designed to need no heating at all?**

An early-stage design screen, not a certification tool. Pick a building type and
a US city, enter five envelope surfaces, and see hour by hour whether the heat a
building makes covers the heat it loses on a cold design day.

**Open the tool: [heatbalance.peasestudio.com](https://heatbalance.peasestudio.com/)** (beta)

Part of [Pease Studio](https://peasestudio.com/): free, lightweight tools for
building performance. Everything runs in your browser. No account, no upload,
nothing kept.

![Heat Balance Studio on a large office in Boston. A section drawing shows heat leaving through each surface at 06:00, the worst hour, above a table of areas and U-values. Beside it, a 24-hour chart sets envelope loss against internal gain, and the verdict reads: not self-heating yet.](docs/screenshots/overview.png)

## What it does

- **Envelope loss.** Walls, windows, roof, ground floor and exposed floor, each
  with an area and a U-value (or an R-value; the field converts).
- **Ventilation and infiltration.** Outdoor air from ASHRAE 62.1 per-person and
  per-area rates, with optional heat recovery, and infiltration from an
  air-tightness grade.
- **Internal gains.** People, lighting, misc equipment and IT equipment, each
  with a 24-hour schedule. Eighteen building types fill these in from the PNNL
  prototype models, and every value stays editable.
- **A derived design day.** Type a city and state and it reads ten years of
  hourly weather, takes the coldest 0.4% of hours for the design minimum, and
  builds the day's shape from the average of the cold days in the record.
- **A 24-hour balance.** Loss against gain, every hour, with the worst hour
  flagged and the largest loss named.
- **Balance-point temperature** and **wall-to-floor ratio** as headline metrics.
- **Share and export.** A link that carries the whole state, and PNGs of the
  chart and the section drawing.

![The internal gains and ventilation panel for a large office: people, ventilation, lighting, misc equipment and IT equipment, each with a value and a 24-hour schedule drawn as bars.](docs/screenshots/internal-gains.png)

## What it does not do

- **Sensible heat only.** No latent load, no humidity.
- **No solar gain and no thermal mass.** It is steady state, hour by hour.
  Leaving these out understates the building.
- **No distribution or stratification losses.** Leaving these out flatters it.
- It is a theoretical screen built on historic weather data. **It does not
  replace a formal heat loss calculation performed to ASHRAE standards.**

The full list of assumptions is on the page, under "What this is".

## Layout

```
src/model/     types, defaults, building types and gain presets
src/engine/    the calculation: pure functions, no network and no page
src/climate/   design-day derivation, the weather relay, EPW and DDY parsing
src/chart/     hand-drawn SVG charts and the section drawing
src/ui/        the app, its panels and the colour tokens
src/io/        share link and PNG export
src/config/    branding, and every sentence the tool says (copy.ts)
worker/        the Cloudflare Worker entry point
docs/          design system, gain data and building massings
scripts/       the importers that generate gain presets and massings
tests/         the suite
```

## Getting started

You need Node 22.

```bash
npm install
npm run dev              # http://localhost:5185
npm test
npm run build
npm run preview:worker   # the real Workers runtime, with the real CSP, on :8789
```

[CLAUDE.md](CLAUDE.md) is the orientation: the rules the code is built on and the
mistakes already paid for. [BACKLOG.md](BACKLOG.md) is what is open.

## Contributing

Bug reports, corrections to the engineering, and pull requests are welcome.

- **Report a problem or suggest something** by opening an
  [issue](https://github.com/patpease/heat-balance-studio/issues). For a number that looks
  wrong, include the inputs, the unit system and the value you expected with its
  source. A link from **Copy link** carries all the inputs at once.
- **Before a large change**, open an issue first so the approach can be agreed.
- **To send a change**, fork the repository, branch from `main`, and open a pull
  request that says what changed and why. Run the checks first:

  ```bash
  npm run typecheck && npm test && npm run build
  ```

- **For anything visible**, look at it in the browser in both themes, in IP and
  SI, and at phone width. A green suite does not prove the page works.
- **Do not edit generated files.** `src/model/gainPresets.ts` and
  `src/model/buildingTypes.ts` come from `docs/gain-data/` and `docs/massings/`.
  Edit the source and run `npm run import:gains` or `npm run import:massings`.
- **Cite every default.** A number badged with a standard's name needs its
  source.


Contributions are accepted under the project's [MIT licence](LICENSE).

## Credits and licence

Weather data © [Open-Meteo](https://open-meteo.com/) (ERA5), CC BY 4.0. Occupancy,
equipment and schedules from the PNNL prototype building models. Lighting from the
ASHRAE 90.1 Building Area Method.

[MIT](LICENSE). Bundled packages are listed in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
