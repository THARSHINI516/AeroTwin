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
| `DAY3_PROGRESS.md` | Day 3 progress: PINN implementation, tests, baseline comparison |
| `WEEK2_PROGRESS.md` | Detailed Week 2 / Day 3 PINN technical report (architecture, math, tests, limitations) |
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

## Day 3 Progress (2026-12-08)

- Implemented a Physics-Informed Neural Network (PINN): the 3D
  transient heat equation (f = T_t − α∇²T) is enforced during
  training via PyTorch autograd, with data, physics, initial- and
  boundary-condition losses (targets derived from the documented
  analytical solution).
- New modules: `physics/` (heat equation residual, collocation point
  generation, loss components), `training/train_pinn.py` (curriculum
  training: Adam pretrain → physics phase → L-BFGS refinement),
  `training/compare_models.py`, and an 11-test independent suite
  (`testing/run_week2_tests.py`) — all passing.
- Verified results (SYNTHETIC analytical data, not real turbine
  measurements): PINN MAE 0.657, RMSE 0.962, R² 0.9961, physics
  residual mean |f| 0.097 — versus the Day 2 baseline's residual
  4.42. The baseline remains slightly more accurate pointwise
  (RMSE 0.649) but its field does not satisfy the PDE.
- DeepXDE was evaluated for compatibility: not installed; the PyTorch
  autograd implementation is primary.
- The PINN backend code (with its required Day 2 dependencies) is
  included in this push; the frontend is unchanged.

## Planned Phases

- **Next phase:** real-data (LS-94) mapping onto blade coordinates,
  physical-unit scaling of the PDE domain, adaptive collocation, and
  backend–frontend integration.

## Notes

- The five datasets are local reference data and are not stored in
  this repository.
- Reported Day 2 model metrics are from a synthetic heat-equation
  demonstration dataset, not real turbine measurements.
- Implementation source code is local at this stage; this repository
  currently carries the project documentation.
