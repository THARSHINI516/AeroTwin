# AeroTwin

AeroTwin is a Physics-Informed Neural Network (PINN) based Digital Twin system for predicting thermal distribution in 3D gas turbine blades. It integrates scientific machine learning, heat-transfer physics, 3D geometry processing, and interactive visualization using PyTorch, DeepXDE, React, and Three.js.

---

# AeroTwin – Turbine Blade Temperature Prediction and 3D Visualization

Internship project, Week 1 (basic neural network + 3D viewer).
Week 1 scope: inspect datasets, build a modular PyTorch backend that
predicts temperature from (X, Y, Z, Time) using clearly-labelled
synthetic heat-equation data, and a standalone React + Three.js
frontend that displays real turbine CAD geometry.

**Important:** the Week 1 model is a basic MLP, not a PINN, and its
training data are synthetic (documented analytical solution of the 3D
heat equation). No prediction is a real turbine measurement.

## Repository layout

```
AeroTwin/
├── backend/              Python + PyTorch temperature model (see backend/README.md)
├── frontend/             React + Three.js dashboard (see frontend/README.md)
├── DATASET_INVENTORY.md  full inventory of the five project datasets
├── Anemometry_data/      original dataset (do not modify)
├── PIV_data/             original dataset (do not modify)
├── IR_data/              original dataset (do not modify)
├── LS94_database_REV260302/  original dataset (do not modify)
└── EEE_Files/            original dataset (do not modify)
```

## Objective

Predict blade-region temperature from spatial coordinates and time
with a neural network, and visualize the turbine in 3D — building
toward a physics-informed digital twin in later weeks.

## Datasets (summary)

Five datasets were inspected; details in `DATASET_INVENTORY.md`:

- **Anemometry / PIV / IR**: flat-plate film-cooling experiment
  (3 holes, BR = 1 and 2). IR gives real surface temperature; PIV and
  probes give velocity fields. No time-resolved 3D temperature.
- **LS94**: cooled turbine-vane cascade with real blade-surface wall
  temperatures and heat-transfer coefficients (1D along the surface).
- **EEE_Files**: GE Energy Efficient Engine CAD (incl. `hpt.STL` used
  by the frontend), CFD grids, boundary conditions, NASA reports.

Because none of these provide a dense (X, Y, Z, t) temperature field,
Week 1 trains on synthetic data from an exact analytical solution of

    dT/dt = alpha * (d2T/dx2 + d2T/dy2 + d2T/dz2)

(the 3D heat equation), documented in
`backend/utils/preprocessing.py`.

## How to run

### Backend

```powershell
cd backend
python -m pip install -r requirements.txt
python main.py
```

Trains (200 epochs, ~30 s on CPU), saves `outputs/temperature_model.pt`,
then runs evaluation and sample predictions.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Drag to rotate, scroll to zoom, right-drag
to pan. Adjust the X/Y/Z/Time sample sliders.

## Week 1 results

- Validation R² = 0.9982, RMSE = 0.66 temperature units (synthetic).
- Sample: (0.5, 0.5, 0.5, 0.0) → 374.9 predicted vs 375.0 analytical.
- Frontend builds cleanly and renders the real HPT geometry.

## Current limitations

- Synthetic training data only (documented, clearly labelled).
- No physics-informed loss yet; no backend–frontend integration.
- Frontend control panel is a UI placeholder.

## Week 2 plans

- Add the heat-equation residual loss (autograd) to turn the network
  into a PINN.
- Map LS94 blade-surface data onto geometry coordinates.
- Connect the frontend to a small prediction API; color the blade by
  predicted temperature.
