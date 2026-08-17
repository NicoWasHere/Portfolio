# Portfolio Project — Handoff Brief

Drop this file in the working folder and point Claude at it at the start of a
session. It carries everything a fresh session needs to pick up where chat left
off.

---

## 1. Goal

Build an application package for an **R&D Engineer** role at **Formlabs**
(Hardware Engineering, Somerville MA). Three deliverables:

1. A resume — retargeted from water resources toward hands-on R&D
2. A portfolio website — hosted on GitHub Pages
3. A cover letter — not started

There is a warm connection: the person who built up Formlabs' R&D machine shop is
in a tech social club with me and has already seen and liked my live-coding work.
A referral ask is planned, so the materials need to be presentable soon rather
than perfect eventually.

**Why I'm a plausible candidate despite a civil/environmental degree:** the
posting asks for experiment design, data analysis to inform design decisions,
building test fixtures, Python/scientific computing, CAD, and a portfolio. I have
all of those — just in hydraulics rather than printing.

---

## 2. Where things are

| What | Where |
|---|---|
| Project archive (photos, CAD, process shots) | `C:\Users\Nico\Documents\Work Archive` |
| Synus (live-coding tool) files | *(fill in path)* |
| Wetland / CEE 501 project | `C:\Users\Nico\Documents\2025\School\Computational Methods in EWRE\Wetland Project` |
| Site scaffold + resume draft | *(wherever you saved the downloads)* |
| GitHub | github.com/NicoWasHere |

**Start here:** go through the Work Archive and inventory what's actually in it —
canoe photos, flume photos, CAD screenshots, renders, process shots. Sort into
usable / maybe / skip and tell me what's there before doing anything with it.

---

## 3. Current status

**Done**
- Site scaffold built (`index.html`, single file, three.js viewer, hero image in
  `assets/hero-clouds.png`)
- Resume draft written, tailored to the posting
- Project write-ups drafted for canoe, flume, light board, gauge tool

**Not done**
- No real photos in the site — every image is a placeholder
- No 3D model exported yet (working on Solid Edge exports: OBJ or STL, then
  convert to GLB and decimate to under ~2 MB)
- Light board not built yet (parts on hand, no v1 print)
- Synus not represented on the site at all
- Cover letter not started
- Nothing pushed to GitHub Pages

---

## 4. Site design direction

Decided already — don't relitigate these unless I ask:

- **Feel:** bright and colorful, playful but serious. Explicitly *not* the
  all-white minimal look every design portfolio has.
- **Palette:** paper white base `#FCFBF7`, ink `#16191D`, **red `#E03A21` as the
  signature accent** (my favorite color), with blue `#1B4FD8`, green `#0F8A63`,
  yellow `#F5C518` used sparingly for per-project coding.
- **Type:** Bricolage Grotesque (display), Instrument Sans (body), Space Mono
  (labels and technical callouts).
- **Signature element:** hand-drawn curved arrows and annotation marks in red,
  drawn in on scroll — like markup on an engineering drawing. This is the thing
  the site should be remembered for. Don't add competing visual gimmicks.
- **Hero:** full-bleed clouds photo with my name over it, macOS-desktop energy —
  nature photo underneath, modern tech design on top.
- **Layout:** big headers with short summaries you can skim, plus expandable
  detail for anyone who actually wants the design process. Projects are
  preview-left / text-right, alternating, with the media column sticky.
- **3D:** interactive models you can rotate. Currently a procedural stand-in;
  swap for real exports.
- **Separate from "wet carp"** (my music/AV alias). The engineering site is under
  my real name. At most a small link out.

---

## 5. Project content

### Concrete Canoe — ASCE, UMass Amherst (3 years, captain in year 3)
- **Yr 1:** revived a dead club, built a qualifying canoe from leftover materials
  for under $400. It sank — we never sealed it.
- **Yr 2:** fundraising plus serious mix design. Lab testing to find ratios that
  were light, workable, low-slump. Themed on Roman concrete, added hydrated lime
  for self-healing.
- **Yr 3 (captain):** the canoe was miserable to steer and we wasted the race
  fighting it. Researched what governs canoe tracking/turning, redesigned the
  hull. Other teams told us female molds gave much better workability, so I
  designed one in SolidWorks: plywood station ribs (profiles projected onto
  plywood at true size, cut with a skill saw) under a stretched tarp liner.
- **The failure:** expanding foam infill between ribs was supposed to support the
  liner. It didn't expand near its rated volume so we went without. Concrete
  sagged into the unsupported bays, and liner wrinkles printed as surface
  indents. The liner concept was right — curing against plastic gives a finish
  needing almost no sanding — but the design carried an unverified material spec.
- **Still needed:** which hull parameters I changed for steering (rocker?
  waterline length? chine?). It's in the images somewhere.

### Portable Flume — Verdantas Flow Labs (formerly Alden), summer internship
1:35 froude-scaled model of the lab's large headloss/wave testing flume.
- **Constraints that set the scale:** fits a Pelican case, set up and taken down
  by one person, sits as a table centerpiece without crowding other marketing
  material, but not so small the flow looks like nothing.
- **Water handling:** ~7.5 gallons is unsafe for one person to carry, so it fills
  and drains through a spigot into a collapsible 5-gallon bucket in whatever load
  the operator is comfortable with.
- **Propulsion, v1 (rejected):** scale twin turbines driven by an external motor
  through a gearbox, axle through the back wall on a stuffing box turning 90°.
  Shop review: gears would slip, seal would fail, painful to maintain.
- **Propulsion, v2:** aquarium wave generators — same iconic twin look, variable
  drive to hit froude-scaled target flow, no sealing risk. **Under-delivered on
  flow**, and froude-scaled flow read as visually flat because you lose the
  localized high-velocity zones that make water look turbulent.
- **Interactivity:** internal ridges hold cut or printed panels under flow;
  structures glue onto panels and swap in seconds. Same ridges take screens for
  trash-rack headloss demos at different opening sizes. Showpieces: a cantilever
  fish ladder (visible eddies) and a small fish model that swims in the flow.
- **Fabrication:** SolidWorks cut sheet for acrylic, cut and bonded by shop
  techs. FDM printed turning vanes, structures, and wave generator brackets.
  Drill press for spigot and cable pass-throughs, sealed with a rubber gland and
  silicone. Assembly is acrylic cement, silicone, and screws — screws chosen
  deliberately for internals so the floor lifts out for cleaning.
- **What I'd change:** much bigger pump in the base, concealed by design from the
  start. I let turbine visual fidelity drive propulsion strategy and paid in flow.
  Should have separated the two: pump for performance, sculpt for the look.
- **Status:** taken to trade shows since I left. Also featured in a company
  LinkedIn post.
- **Still needed:** froude-scaled target GPM vs. what the generators delivered.

### Light Board — personal, in progress
Wall-mounted dot matrix display (~8×40) showing next train, weather, and what's
playing at the venue next door, each surfaced at the time of day it matters.
Parts are on hand; nothing built yet. ESP32 is the planned driver.
**Design problems worth documenting:** legibility at room distance, flat wall
mounting, cable concealment, driver board heat, and looking like something you'd
choose to hang up.
**Deliberately descoped:** LoRa, home lab integration, external sensors. Finishing
matters more than feature count. Don't re-add these.
**This project's whole value is showing iteration** — photograph v1 next to v2.

### USGS Gauge Connector — CEE 501 final project
Python tool: pulls USGS gauge sites, filters to two of interest, retrieves
overlapping daily values, builds a spatial graph from MassDEP's Hydro25k river
layer, path-finds the flow route between gauges, outputs a HEC-RAS-ready
shapefile. Found discharge *increasing* downstream, indicating an ungauged
tributary — which breaks the reach continuity assumption and points at where to
look next. Slides exist as a PDF.

### Synus — live-coding tool
Browser-based node-based live-coding environment. **Not yet written up.** My
Formlabs contact has seen and liked this, so there's a real argument for
featuring it. Would be great to embed a running session in a frame on its page.

---

## 6. Work history for the resume (not for the public site)

Current role: Water Resource Engineer, CDM Smith, ~1 year.

- **PWD early warning system.** Spill reports trigger automated particle
  transport runs on NOAA data. Migrating from LTRANS/ROMS to PyLaG/FVCOM ahead of
  a NOAA transition. I recompiled netCDF-4 and LTRANS libraries for Windows and
  modified LTRANS Fortran to match; wrote a downloader pulling subsets from the
  Amazon (netCDF-4) source and back-converting to netCDF-3 so emergency runs
  survive a THREDDS outage; rewrote the automation as PowerShell orchestrating
  Python setup, the model in WSL, and Python post-processing — keeping most of it
  Windows-side because the maintainers aren't Linux people. Also built tooling so
  teammates could run their own PyLaG tests.
- **LA stormwater-fed pond redesign.** Steady-state CSTR oxygen model driven by
  SOD to size a cascade aerator. Notable: theoretical and empirical aeration
  models disagreed; tracing the literature, the empirical water-quality factor
  had been attributed to water-column oxygen demand but later work showed it was
  a surfactant effect blocking the air-water interface. Also wrapped the in-house
  SLAM model in an iterative outer loop to add concentration-dependent processes
  it couldn't do natively (alum P removal, wetland uptake, makeup water,
  pre-storm drawdown) — ~30 scenarios for the PDR. Also alum literature review
  and pump sizing from inflow data.
- **Loading data pipeline.** Hundreds of thousands of USGS Water Quality Portal
  measurements paired with flow data to refine tributary loading estimates in
  PWD's EFDC model; extended to feed LOADEST.
- **Delaware bacteria analysis.** Response to EPA's integrated report on
  recreational impairment. Showed a single-month 4-sample window gives materially
  different answers than a rolling annual geomean on the same data; compared
  shoreline vs. center-channel and wet vs. dry sampling; spatial plots relating
  sites to CSO locations found the mainstem largely fine and tributary inlets
  driving exceedances, often from illicit connections and overland flow rather
  than CSOs.
- **RDII projects.** Identified faulty meters and rehab areas from flow monitoring.
- **Patent pending, named inventor.** Methodology using GCMs to project
  snowpack-driven water supply changes into watershed-level statistics.
  *Mention only at high level — can't discuss details.*

Prior: Fish Passage Intern, Verdantas Flow Labs (summer 2024). Researcher,
UMass–MassDEP well mapping. Traffic Counting Technician, Cape Cod Commission.

Education: B.S. Civil & Environmental Engineering, UMass Amherst, 2025. Minors in
Computer Science and Studio Art. 3.76 GPA, Dean's List six semesters.

---

## 7. Conventions

**Images**
- Put them in `site/assets/`, named `canoe-01-hull-cad.jpg`,
  `flume-03-fish-ladder.jpg` — project, number, description.
- Resize to 1600px on the long edge, JPEG quality ~80, for anything full-width.
  Thumbnails at 600px square.
- Hero images are 4:3 landscape. Thumbnails are 1:1.

**3D models**
- Export OBJ (preferred, keeps face groups for per-part color) or binary STL from
  Solid Edge. Coarsen tessellation on export — low tens of thousands of triangles.
- Convert to `.glb`, decimate to under ~2 MB per model, drop in `site/assets/`.
- The existing viewer code in `index.html` has procedural geometry to replace;
  keep the scroll and drag rotation logic.

**CAD software note:** the canoe mold and flume cut sheets were SolidWorks work.
Solid Edge is current. Both belong in the skills list.

---

## 8. What I want done next

In rough priority order:

1. **Inventory the Work Archive** and report back what's usable, before editing
   anything.
2. **Fill the site's real images** for canoe and flume, replacing placeholders.
3. **Convert a 3D export to GLB** and wire it into the canoe viewer.
4. **Write up Synus** as a fifth project section.
5. **Set up the GitHub Pages repo** and get it deployed.
6. **Draft the cover letter** — hold until after I've talked to my contact.

---

## 9. How to work with me

- Ask questions rather than inventing details. If a technical specific is
  missing (a flow rate, a hull parameter, a dimension), flag it and leave a TODO
  rather than guessing — this is going to a hiring manager who will notice.
- Push back if something is weak. I'd rather hear a section isn't landing.
- Don't let scope inflate. The bar is "presentable and honest," not "complete."
  Shipping in a couple weeks beats perfect in three months.
