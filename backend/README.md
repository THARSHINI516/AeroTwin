# AeroTwin Backend (Week 1)

Python + PyTorch backend for turbine-blade temperature prediction.

## Status: Week 1 (basic neural network, synthetic demonstration data)

**The current model is a basic MLP, not a PINN.** It is trained on
**synthetic** data generated from an exact analytical solution of the
3D heat equation. None of the predictions are real turbine measurements.

## The heat equation in simple terms

The 3D heat equation governs how temperature `T` evolves in a solid:

    dT/dt = alpha * (d2T/dx2 + d2T/dy2 + d2T/dz2)

- `dT/dt` — how fast the temperature at a point changes.
- `alpha` — thermal diffusivity; how fast the material spreads heat.
- The second-derivative terms — the curvature of the temperature
  profile in X, Y and Z. Heat flows from hot to cold, so any "spike"
  in the profile smooths out over time.

In 2D the same equation drops the Z term. Temperature therefore depends
on **where** you are (X, Y, Z) and **when** you look (t): early on the
field shows sharp initial patterns; as time grows the patterns decay
exponentially toward the steady distribution.

## Project structure

```
backend/
    data/
        raw/            copies of relevant original datasets (untouched originals)
        processed/      training history and generated summaries
    models/
        temperature_model.py   TemperatureNet MLP (4 -> 64 -> 64 -> 64 -> 1, tanh)
    training/
        train.py               training loop, artefact saving
    testing/
        test_model.py          evaluation + sample predictions
    utils/
        preprocessing.py       synthetic data generator, scalers, LS94 parser
    outputs/
        temperature_model.pt   saved weights (created by training)
        scalers.npz            min-max scaler parameters
        training_report.txt    final metrics
    main.py                    Week-1 pipeline entry point
    requirements.txt
```

## Model

- **Inputs (4):** X, Y, Z, Time — normalised to [0, 1]
- **Output (1):** predicted temperature — normalised to [0, 1]
- **Architecture:** fully connected, 3 hidden layers of 64 units, tanh
  activations (smooth and differentiable so physics losses can be added
  with autograd in Week 2)
- **Loss:** plain MSE. A `physics_residual` stub exists in
  `models/temperature_model.py` for the Week-2 PINN loss.

## Synthetic data documentation

`utils/preprocessing.py` builds labels from the exact separated-solution

    T(x,y,z,t) = T_base + gx*x + gy*y + gz*z
                 + A1*sin(pi*x/Lx)*sin(pi*y/Ly)*sin(pi*z/Lz)*exp(-k1*t)
                 + A2*sin(2pi*x/Lx)*sin(pi*y/Ly)*exp(-k2*t)

with `k1 = alpha*pi^2*(1/Lx^2 + 1/Ly^2 + 1/Lz^2)`, which satisfies the
3D heat equation exactly. Small Gaussian noise (sigma = 0.5) simulates
sensor error. Domain: unit cube, t in [0, 1], dimensionless demo values.

## How to run

```powershell
cd backend
python -m pip install -r requirements.txt
python training\train.py      # trains and saves the model
python testing\test_model.py  # evaluation + sample predictions
# or run everything at once:
python main.py
```

## Current limitations

- Trained only on synthetic data; real datasets (LS94, IR) are
  catalogued but not yet usable as (X, Y, Z, t) labels.
- No physics loss yet (PINN comes in Week 2).
- No API server; the frontend is standalone in Week 1.

## Week 2 plans

- Add the heat-equation residual loss (autograd) to make a true PINN.
- Map LS94 blade-surface Tw/h data onto blade coordinates.
- Consider IR flat-plate data as an additional validation case.
- Expose predictions via a small REST API for the frontend.
