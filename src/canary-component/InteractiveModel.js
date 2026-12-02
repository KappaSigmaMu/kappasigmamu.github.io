// @ts-nocheck
// https://github.com/jsx-eslint/eslint-plugin-react/issues/3423
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { PerspectiveCamera } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { EffectComposer, Bloom, Glitch } from "@react-three/postprocessing"
import { KernelSize } from "postprocessing"
import React, { Suspense, useEffect, useMemo, useRef } from "react"
import { Lights, Particles, Points, CameraControls, Model } from "./Components"
import { brandPalette, defaultConfig } from "./helpers"

const InteractiveModel = (props) => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

  const config = props.config ? props.config : defaultConfig["canary"]
  const wrapperRef = useRef(null)
  const gesture = useMemo(() => ({
    pointers: new Map(),
    dragged: false,
    hit: false,
    move(event) {
      const start = this.pointers.get(event.pointerId)
      if (!start) return
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      if (dx * dx + dy * dy > 36) this.dragged = true
    },
    isTap(event) {
      return this.pointers.has(event.pointerId) && !this.dragged && event.button === 0
    },
  }), [])

  useEffect(() => {
    const wrapper = wrapperRef.current
    const start = (event) => {
      if (!wrapper.contains(event.target) && !gesture.pointers.size) return
      if (!gesture.pointers.size) {
        gesture.dragged = false
        gesture.hit = false
        props.onNodeHover?.(null)
      } else {
        gesture.dragged = true
      }
      gesture.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }
    const move = (event) => gesture.move(event)
    const dismiss = (event) => {
      if (gesture.isTap(event) && !gesture.hit) props.onNodeSelect?.(null)
    }
    const finish = (event) => {
      gesture.pointers.delete(event.pointerId)
    }
    const cancel = (event) => {
      gesture.dragged = true
      finish(event)
    }
    // Capture movement before R3F handles node hits; dismiss only after it has.
    window.addEventListener("pointerdown", start, true)
    window.addEventListener("pointermove", move, true)
    window.addEventListener("pointerup", move, true)
    wrapper.addEventListener("pointerup", dismiss)
    window.addEventListener("pointerup", finish)
    window.addEventListener("pointercancel", cancel)
    return () => {
      window.removeEventListener("pointerdown", start, true)
      window.removeEventListener("pointermove", move, true)
      window.removeEventListener("pointerup", move, true)
      wrapper.removeEventListener("pointerup", dismiss)
      window.removeEventListener("pointerup", finish)
      window.removeEventListener("pointercancel", cancel)
    }
  }, [gesture, props.onNodeSelect, props.onNodeHover])

  return (
    <div ref={wrapperRef} style={{ width: "100%", height: "100%" }}>
    <Canvas
      shadows
      dpr={[1, 2]}
      performance={{ min: 0.1 }}
      role="img"
      aria-label={props.ariaLabel}
    >
      <PerspectiveCamera
        makeDefault
        position={config.cameraPosition}
        fov={config.cameraFov ?? 50}
        near={0.1}
        far={1000}
        zoom={1}
      />

      <Lights config={config} />

      <gridHelper
        position={config.gridPosition}
        color={brandPalette.black}
        args={[40, 40]}
      />

      <Suspense fallback={null}>
        <Model
          scale={config.model.scale}
          objectUrl={props.objectUrl ?? config.objectUrl}
          meshColorIndex={config.meshColorIndex}
          meshScale={config.meshScale}
          model={config.model}
        />
        <Points
          objectUrl={props.objectUrl}
          nodesData={props.nodes}
          selectedNodeId={props.selectedNodeId}
          onNodeSelect={props.onNodeSelect}
          onNodeHover={props.onNodeHover}
          gesture={gesture}
          config={config}
        />
        <Particles count={isMobile ? 50 : 200} />

        <EffectComposer multisampling={16}>
          <Bloom
            mipmapBlur={false}
            kernelSize={KernelSize.SMALL}
            luminanceThreshold={config.bloom.luminanceThreshold}
            luminanceSmoothing={config.bloom.luminanceSmoothing}
            intensity={config.bloom.intensity}
          />
          <Glitch
            delay={config.glitch.delay}
            strength={config.glitch.strength}
            duration={config.glitch.duration}
          />
        </EffectComposer>
      </Suspense>

      <CameraControls config={config} />
    </Canvas>
    </div>
  )
}

export { InteractiveModel }
