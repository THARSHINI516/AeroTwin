# AeroTwin Frontend (Week 1)

React + Three.js (React Three Fiber) visualization dashboard.

## Status: Week 1 (standalone, no backend connection)

- 3D viewer shows the **real GE EEE high-pressure turbine geometry**
  (`public/models/hpt.STL`, from the EEE_Files CAD dataset, ~20k
  triangles). A procedural demonstration blade is used only as a
  fallback if the STL fails to load.
- Rotation (left-drag), zoom (scroll) and pan (right-drag) via
  OrbitControls.
- Sample X, Y, Z, Time control panel (sliders). The predicted-
  temperature readout shows a placeholder because the Python backend
  is not connected in Week 1.

## Structure

```
frontend/
    public/
        models/hpt.STL        real HPT geometry (binary STL)
    src/
        components/
            TurbineViewer.jsx  Canvas + model loading + orbit controls
            Controls.jsx       X/Y/Z/Time sample inputs
            Header.jsx        project title
        pages/
            Dashboard.jsx     layout
        App.jsx
        main.jsx
        style.css
    index.html
    vite.config.js
    package.json
```

## How to run

```powershell
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 (the dev server opens it
automatically). `npm run build` produces a production bundle in
`dist/`.

## Current limitations

- No backend integration (planned for a later week).
- The control panel is a UI demo only.
- Single large JS bundle (Three.js); acceptable for a demo.

## Later weeks

- Fetch predictions from the Python backend (X, Y, Z, Time ->
  temperature) and map them to blade-surface colors.
- Visualize time evolution of the temperature field.
