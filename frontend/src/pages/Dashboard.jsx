import React, { useState } from 'react'
import TurbineViewer from '../components/TurbineViewer.jsx'
import Controls from '../components/Controls.jsx'

/**
 * Dashboard – main layout of the AeroTwin UI (Week 1).
 * Left: 3D turbine viewer. Right: control panel and project info.
 */
export default function Dashboard() {
  const [values, setValues] = useState({ x: 0.5, y: 0.5, z: 0.5, t: 0.0 })

  return (
    <div className="dashboard">
      <TurbineViewer />
      <div className="side-column">
        <Controls values={values} onChange={setValues} />
        <div className="info-card">
          <h2 className="card-title">About this demo</h2>
          <p>
            The 3D model shown is the GE Energy Efficient Engine
            high-pressure turbine from the EEE_Files dataset. Rotation,
            zoom and pan are enabled.
          </p>
          <p>
            The X, Y, Z, Time inputs will be sent to the PyTorch
            temperature-prediction backend once integration is built in
            a later week. Week 1 keeps the frontend standalone.
          </p>
        </div>
      </div>
    </div>
  )
}
