# Chart

`Chart` is a compound component. Put one `Chart.Root` around every chart and compose the parts you need inside it. `Chart.Root` takes `label` and `data`, plus `series` definitions for object rows. Each series names a numeric `key` (or supplies `value`), and can override `type` (`line`, `area`, `bar`, `pie`), `curve`, `stack`, `color`, `dashed`, and `format`. With plain `number[]` data, omit `series` for a sparkline. With no children, Root renders a legend when there is more than one entry and one `Chart.Canvas`.

Pie charts take row-shaped data: each row is one slice, the data axis supplies the slice label, and one series supplies the slice values. Use `Chart.Pie` inside a pie `Chart.Canvas`; set `inner` for a donut and place `Chart.Value` inside it for a centered readout. Do not reshape slices into multiple series.

Do not build dual y-axes into one canvas. Add a second `Chart.Canvas` with its own `series` list (and optional `domain` or `orientation="horizontal"`) under the same `Chart.Root`, composing axes, grid, and marks inside each canvas as needed. One Root shares the active index, selection, hidden keys, and formatters across both canvases.

Use `Chart.Header` with `Chart.Title`, `Chart.Value`, and `Chart.Legend` for chrome. `Chart.Legend` is interactive by default and toggles series visibility through bound `hiddenKeys`; set `interactive={false}` for static keys, or compose `Chart.LegendItem` and `Chart.Key` for custom legends. `Chart.Value` reads the current inspection or selection, falls back to `summary` (`last`, `sum`, or `mean`), and can take a snippet receiving the `ChartReadout`. Bind `activeIndex`, `activeSeries`, `selectedIndex`, and `hiddenKeys` when external state must drive inspection.

Style series colors with the `--color-chart-1` through `--color-chart-6` tokens (or tone names such as `primary` and `success`). Chart transitions and data morphs read `--motion-duration-chart` and respect reduced motion. Reset those tokens rather than hardcoding colors or durations.
