# AeroTwin

AeroTwin is a Physics-Informed Neural Network (PINN) based Digital Twin system for predicting thermal distribution in 3D gas turbine blades. It integrates scientific machine learning, heat-transfer physics, 3D geometry processing, and interactive visualization using PyTorch, DeepXDE, React, and Three.js.

## Objective

Predict turbine blade temperature from spatial coordinates (X, Y, Z) and
time, visualize the blade in interactive 3D, and ground the predictions
in the physics of the heat equation.

## Repository Documents

| Document | Content |
|---|---|
| `DAY1_PROGRESS.md` | Day 1 activities and learning outcomes |
| `DAY2_PROGRESS.md` | Day 2 development progress (first backend + frontend implementation, local) |
| `PROJECT_ARCHITECTURE.md` | Planned workflow: datasets → preprocessing → prediction model → 3D visualization |
| `DATASET_OVERVIEW.md` | Inspection summary of the five project datasets |

## Day 1 Progress (2026-12-05)

- Project workspace set up with five datasets: EEE_Files, PIV_data,
  IR_data, Anemometry_data, LS94_database_REV260302.
- All folders inspected; no archives found (datasets are already
  extracted).
- Dataset read-me documents read; formats, sizes and file counts
  verified.
- Measurement types identified (geometry, surface temperature,
  velocity, heat-transfer coefficients, boundary conditions).
- Dataset compatibility assessed; datasets are not being merged in the
  current phase.
- Project architecture documented (dataset → preprocessing →
  temperature prediction model → 3D visualization, with separate backend
  and frontend responsibilities).

## Day 2 Progress (2026-12-06)

- Implemented the first working backend: a basic PyTorch neural
  network (TemperatureNet) that predicts temperature from (X, Y, Z,
  Time) inputs, with modular training, testing and preprocessing
  scripts.
- Trained the network on clearly-labelled synthetic data generated
  from a documented analytical 3D heat-equation solution; validation
  R² = 0.9982, RMSE = 0.66 (synthetic, not real turbine data).
- Implemented the frontend: a Vite + React + React Three Fiber
  dashboard with an interactive 3D turbine viewer (real GE EEE
  high-pressure turbine geometry) with rotation, zoom and pan, plus
  sample X/Y/Z/Time controls.
- Wrote and verified an LS-94 thermal-file parser for future
  real-data use.
- Backend and frontend are kept strictly separate; no integration yet.
- Implementation source code is maintained locally and is not part
  of this documentation push (see `DAY2_PROGRESS.md` for details).

## Planned Phases

- **Next phase:** physics-informed (heat-equation) loss to convert the
  basic network into a PINN, real-data (LS-94) mapping, and
  backend–frontend integration.

## Notes

- The five datasets are local reference data and are not stored in
  this repository.
- Reported Day 2 model metrics are from a synthetic heat-equation
  demonstration dataset, not real turbine measurements.
- Implementation source code is local at this stage; this repository
  currently carries the project documentation.
