# KRAKENLAB for the phone

Small tools for the bench, made for the phone first. Open `index.html`.

- **Cell count:** type the live cells in each large square of a Neubauer chamber; get cells/mL and the volumes to seed
  each plate, dish or flask; share or copy the result. The volume per well starts at the recommended one and can be
  changed: the cells per well stay as typed, the mix follows.
- **Solutions and dilutions:** a solution from a powder, C₁V₁ = C₂V₂, serial dilutions, a dilution series from your
  own concentrations, unit conversion, a buffer from several stocks.
- **Recipes:** common buffers and stocks; type the volume to make and the amounts follow.
- **Protocols:** step by step, with a timer on every timed step.
- **Links:** databases and tools.

On a phone, add it to the home screen (browser menu → Add to Home screen): it then opens like an app and works
without a connection.

Nothing is sent anywhere unless you tap Share or Copy: what is typed stays in this browser. The pages load nothing
from other sites (the font, Inter, is in `fonts/` with its licence); the links open other sites only when tapped. Static files: no server, no
build step.

The cell count's arithmetic: cells/mL = mean count per large square × trypan blue dilution factor × 10⁴. Each mix
adds a margin (+10%) so the last well is full. The tools warn (they never stop you) when few cells were counted, when
the squares differ more than 2×, when a suspension is too dilute, when there are not enough cells, or when a volume is
too small to pipette, or when the volume per well is more than 2× or less than ⅓ of the recommended one.

The text of **Share result** and **Copy result** in the cell count is read by the KRAKENLAB app on the computer:
keep its line formats. The names in the browser's storage (`bench-tools.…`) and the page addresses stay as they
are, so a count in progress, bookmarks and home-screen shortcuts survive an update.
