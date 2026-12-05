# DATASET INVENTORY – AeroTwin

Compiled: 2026-12-05. Original dataset folders are never modified or
deleted; small, relevant subsets were copied into `backend/data/raw/`.

## Summary

| Dataset | Type | Formats | Approx. size | Contains |
|---|---|---|---|---|
| Anemometry_data | Experiment (hot-wire / xT probes) | .dat (Tecplot ASCII), .lpk, .docx | ~4.1 MB | velocity, temp fluctuations, turbulent heat flux behind film-cooling holes (BR=1, BR=2) |
| PIV_data | Experiment (PIV) | .dat, .lpk, .docx | ~309 MB | 3D velocity field behind 3 heated jets (BR=1, BR=2); `Temp` column zero-filled |
| IR_data | Experiment (infrared thermometry) | .dat, .lpk, .xlsx, .docx | ~139 MB | **surface temperature T_IR** + film-cooling effectiveness on a flat plate |
| LS94_database_REV260302 | Experiment (linear vane cascade) | .txt (ASCII), .xlsx, .xls, .docx | ~8 MB | **blade-surface Tw [K] and h [W/m²K]** along S, test conditions, geometry |
| EEE_Files | Engine geometry + CFD setup | .IGS, .STEP, .STL, .sldprt, grids, .docx, .pdf, .pptx | ~660 MB | GE EEE combustor + **HPT CAD (hpt.STL used in the 3D viewer)**, grids, BCs, NASA reports |

All five datasets are already-extracted folders. **No ZIP/RAR/7z
archives exist** in the workspace, so nothing needed extraction.

## Files with key measurement types

- **Geometry / coordinates**
  - `EEE_Files/EEE_Files/CAD_files/hpt.STL` — full two-stage HPT,
    binary STL, ~20,081 triangles (used by the frontend viewer).
  - `EEE_Files/.../CAD_files/*.IGS`, `combustor.STEP`, `hpt.sldprt`.
  - `LS94_database_REV260302/0- geometry/coordinates_LS94.xlsx` — blade
    profile + cooling-hole coordinates.
- **Temperature**
  - `IR_data/IR 3hole BR=1 / BR=2 ... .dat` — T_IR (°C) + eta_IR over a
    flat plate surface (x/D, y/D), ~307k nodes per file.
  - `IR_data/IR 3hole - Fig 10b - website.xlsx` — surface temperatures,
    span-averaged eta.
  - `LS94_database_REV260302/2- heat transfer/TF*.txt` (94 files) —
    suction/pressure-side S [mm], Tw_in [K], h [W/m²K]; header contains
    T01, P01, Tu, M2s, Re2s.
  - LS94 `1- aerodynamics` headers: inlet total temperature T01 [K].
- **Velocity**
  - `PIV_data/PIV 3hole BR=1/BR=2 ... .dat` — U/V/W, vorticity,
    Reynolds stresses on a 140×72×25 grid (X/D, Y/D, Z/D).
  - `Anemometry_data/xTprobe ... .dat` — mean/fluctuating u, v, w,
    Reynolds stresses, length scales.
- **Heat transfer / turbulence**
  - Anemometry `T'/(Tpl-Tinf)`, `u'T'`, `v'T'`, `w'T'` turbulent heat
    fluxes; `theta`; Tu.
- **CFD setup (no measurements)**
  - `EEE_Files/.../Grids/` Patran/Cubit grids (up to ~260 MB each) and
    `EEE-GE-grids_BCs.docx` boundary conditions (static temperatures in
    K, pressures, mass flows).

## Units and experimental conditions (from the readmes)

- Anemometry / PIV / IR: flat-plate film-cooling model, 3 inclined
  holes, blowing ratios BR = 1 and 2, quantities normalised by hole
  diameter D and freestream U∞; IR temperatures in °C.
- LS94: linear turbine-vane cascade, chord 67.65 mm, pitch 57.5 mm,
  two rows of 0.5 mm cooling holes per side at 35°, T01 ≈ 400 K class,
  Re2s ≈ 1.5×10⁶, Tu 1–5 %, wall temperature in K, h in W/m²K.
- EEE: engine-scale geometry and CFD grids with gas-phase BCs in SI
  units (K, Pa, kg/s) from NASA-CR reports.

## Compatibility (not combined anywhere in Week 1)

- IR / PIV / Anemometry share one experiment family (flat plate, same
  BR values) but use different instruments, spatial grids and
  normalisations; the PIV `Temp` column is zero-filled. Combining
  requires remapping and verification — deferred.
- LS94 is a different facility (cascade, S-coordinate along blade
  surface) — cannot be merged with the flat-plate data.
- EEE is simulation input material with no overlap in measurement space.

## Training-data decision (Week 1)

None of the datasets provides a dense, time-resolved (X, Y, Z, t)
temperature field. Week 1 therefore trains on **clearly labelled
synthetic data** from a documented analytical 3D heat-equation
solution (see `backend/utils/preprocessing.py`). Candidates for future
real-data use: LS94 thermal files (blade-surface Tw/h) and IR_data
(flat-plate surface T). No synthetic value is presented as a real
turbine measurement.

## Copies inside the backend

- `backend/data/raw/ls94_thermal/` — 94 thermal test files (real data).
- `backend/data/raw/ls94_geometry/` — README, tests_list.xls,
  coordinates_LS94.xlsx.
- `backend/data/raw/eee/` — the two EEE documentation docx files.
- Large files (PIV/IR .dat, EEE grids) are not copied; they remain in
  their original folders and are referenced by path.
