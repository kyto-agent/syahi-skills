# Data visualisation · voltage

Eighteen chart and metric patterns for dashboards, each with the question it answers, the chart form, colour roles and the empty state.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. sparkline

**Question.** how a number moved over time.
**Form.** line without axes.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 02. kpi cell

**Question.** the current value of one metric.
**Form.** mono figure plus delta and period.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 03. bar chart

**Question.** compare categories.
**Form.** vertical bars, one accent highlight.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 04. horizontal bars

**Question.** rank named categories with long labels.
**Form.** bars sorted descending.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 05. stacked bar

**Question.** composition of a total.
**Form.** two or three segments with direct labels.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 06. line chart

**Question.** trend over weeks or months.
**Form.** single line with hover crosshair and value label.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 07. area chart

**Question.** trend with volume.
**Form.** single series, low-opacity fill.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 08. donut

**Question.** share of a whole with three to five parts.
**Form.** centre total label, legend with values.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 09. heatmap

**Question.** intensity by day and hour.
**Form.** one hue ramp with values in tooltip.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 10. funnel

**Question.** where a process drops off.
**Form.** horizontal stages with counts and rates.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 11. progress ring

**Question.** completion of one goal.
**Form.** single ring with value in centre.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 12. bullet

**Question.** progress against a target.
**Form.** bar with a target marker.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 13. histogram

**Question.** distribution of amounts.
**Form.** bins of equal width.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 14. box row

**Question.** range and median per group.
**Form.** median mark and range line.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 15. calendar grid

**Question.** activity by date.
**Form.** cells with intensity and date label.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 16. waterfall

**Question.** how a total was built.
**Form.** start, changes and end with labels.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 17. sankey-lite

**Question.** flow between two stages.
**Form.** two columns with connecting bands.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.

## 18. table spark

**Question.** trend inline in a table row.
**Form.** sparkline in a fixed 80px cell.
**Colour roles.** Series use `var(--accent)` for the focus series, `var(--muted)` for context and `var(--line-2)` for grid lines.
**Labels.** Direct labels beat legends; values use mono tabular figures; units are stated once in the title or axis.
**Accessibility.** Provide a summary sentence and a table toggle; never separate series by colour alone.
**Empty state.** A dashed frame with one sentence explaining what will appear.
**Loading.** A skeleton shaped like the chart frame, not a spinner.
