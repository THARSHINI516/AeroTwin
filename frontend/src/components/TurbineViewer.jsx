import React, { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

/**
 * TurbineViewer – 3D visualization canvas.
 *
 * Week 1 behaviour:
 *  - Tries to load the real CAD model `public/models/hpt.STL`
 *    (GE Energy Efficient Engine high-pressure turbine, provided in the
 *    project's EEE_Files CAD dataset).
 *  - If that file is missing or fails to parse, it falls back to a
 *    clearly-labelled PROCEDURAL demonstration blade.
 *
 * Interaction: left-drag rotate, wheel zoom, right-drag pan
 * (handled by OrbitControls).
 */

function HptModel({ stlGeometry }) {
  // Real HPT geometry from the EEE dataset, normalised to fit the view.
  const meshRef = useRef()
  useEffect(() => {
    if (meshRef.current) meshRef.current.rotation.x = -Math.PI / 2
  }, [])
  if (!stlGeometry) return null
  return (
    <mesh ref={meshRef} geometry={stlGeometry}>
      <meshStandardMaterial
        color="#b8c4d4"
        metalness={0.85}
        roughness={0.35}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/** Simple procedural blade – DEMONSTRATION MODEL, not real geometry. */
function ProceduralBlade() {
  const blade = new THREE.CylinderGeometry(0.18, 0.28, 2.4, 24, 1, false)
  // Twist each vertex around Y to fake a turbine-blade stagger.
  const pos = blade.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const y = pos.getY(i)
    const twist = y * 0.35
    const cos = Math.cos(twist)
    const sin = Math.sin(twist)
    pos.setX(i, x * cos - z * sin)
    pos.setZ(i, x * sin + z * cos)
  }
  blade.computeVertexNormals()
  return (
    <mesh geometry={blade}>
      <meshStandardMaterial color="#7ee0b0" metalness={0.4} roughness={0.5} />
    </mesh>
  )
}

function ModelLoader({ onLoaded, onFallback }) {
  useEffect(() => {
    const loader = new STLLoader()
    loader.load(
      '/models/hpt.STL',
      (geometry) => {
        // Centre and uniformly scale the model into the camera view.
        geometry.computeBoundingBox()
        const size = new THREE.Vector3()
        geometry.boundingBox.getSize(size)
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 6.0 / maxDim
        geometry.scale(scale, scale, scale)
        geometry.center()
        geometry.computeVertexNormals()
        onLoaded(geometry)
      },
      undefined,
      () => {
        console.warn('hpt.STL failed to load; using procedural demonstration blade.')
        onFallback()
      },
    )
  }, [onLoaded, onFallback])
  return null
}

export default function TurbineViewer() {
  const [stlGeometry, setStlGeometry] = useState(null)
  const [usingFallback, setUsingFallback] = useState(false)

  return (
    <div className="viewer-card" style={{ flex: 1, position: 'relative' }}>
      <h2 className="card-title">Turbine Model</h2>
      <div style={{ flex: 1, minHeight: 0 }}>
        <Canvas camera={{ position: [8, 6, 10], fov: 45 }}>
          <color attach="background" args={['#0b1220']} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[6, 10, 8]} intensity={1.2} />
          <directionalLight position={[-8, -4, -6]} intensity={0.4} />
          <Environment preset="city" />
          <ModelLoader
            onLoaded={setStlGeometry}
            onFallback={() => setUsingFallback(true)}
          />
          {stlGeometry && <HptModel stlGeometry={stlGeometry} />}
          {usingFallback && <ProceduralBlade />}
          {!stlGeometry && !usingFallback && (
            <mesh visible={false}><boxGeometry /></mesh>
          )}
          <Grid
            args={[30, 30]}
            cellColor="#22304a"
            sectionColor="#33507a"
            fadeDistance={40}
            infiniteGrid
          />
          {/* rotate / zoom / pan via mouse */}
          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            minDistance={2}
            maxDistance={40}
          />
        </Canvas>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 12,
          fontSize: '0.72rem',
          color: 'var(--muted)',
          pointerEvents: 'none',
        }}
      >
        {stlGeometry
          ? 'Model: GE EEE high-pressure turbine (hpt.STL, EEE_Files dataset) · drag to rotate · scroll to zoom'
          : usingFallback
            ? 'Model: PROCEDURAL demonstration blade (no real geometry loaded)'
            : 'Loading turbine geometry…'}
      </div>
    </div>
  )
}
