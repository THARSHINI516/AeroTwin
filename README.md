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

## Planned Phases

- **Week 1 (upcoming):** basic PyTorch temperature-prediction model
  (X, Y, Z, Time → temperature) and a React + Three.js 3D turbine
  viewer.
- **Week 2+:** physics-informed (heat-equation) loss, real-data
  mapping, backend–frontend integration.

## Notes

- The five datasets are local reference data and are not stored in
  this repository.
- No experimental or synthetic results are claimed yet; implementation
  begins after Day 1.
