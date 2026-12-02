// @ts-nocheck
// https://github.com/jsx-eslint/eslint-plugin-react/issues/3423
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import {
  useGLTF,
  useHelper,
  Instances,
  Instance,
  OrbitControls,
} from "@react-three/drei"
import { useThree, extend, useFrame } from "@react-three/fiber"
import React, {
  useMemo,
  useRef,
  useState,
  useLayoutEffect,
  useEffect,
} from "react"
import * as THREE from "three"
import { OrbitControls as OC } from "three/addons/controls/OrbitControls.js"
import { brandPalette, resolve, randomN } from "./helpers"

const color = new THREE.Color()

const Points = ({
  objectUrl,
  nodesData = [],
  selectedNodeId,
  onNodeSelect,
  onNodeHover,
  gesture,
  config,
}) => {
  const { nodes } = useGLTF(objectUrl ?? config.objectUrl)
  const { camera, gl } = useThree()
  const nodeRefs = useMemo(() => new Map(), [])
  const positions = config.nodeCoords ? resolve(config.nodeCoords, nodes) : null
  const numPositions = positions?.count ?? 0
  const numNodes = numPositions ? nodesData.length : 0
  const randomIndexes = useMemo(
    () => randomN(0, numPositions, Math.min(numPositions, numNodes)),
    [numPositions, numNodes]
  )
  const selectedPositions = useMemo(
    () =>
      randomIndexes.map((i) => [
        positions.getX(i) * config.nodeSigns[0],
        positions.getZ(i) * config.nodeSigns[2],
        positions.getY(i) * config.nodeSigns[1],
      ]),
    [positions, randomIndexes, config.nodeSigns]
  )
  const hitGeometry = useMemo(() => new THREE.SphereGeometry(0.3, 8, 8), [])
  const hitMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ visible: false }),
    []
  )

  useEffect(
    () => () => {
      hitGeometry.dispose()
      hitMaterial.dispose()
    },
    [hitGeometry, hitMaterial]
  )

  useEffect(() => {
    if (window.Cypress === undefined) return

    const projected = new THREE.Vector3()
    const hook = {
      nodes: () => {
        const rect = gl.domElement.getBoundingClientRect()
        const visibleNodes = []
        camera.updateMatrixWorld()
        nodeRefs.forEach((node, hash) => {
          node.getWorldPosition(projected)
          projected.project(camera)
          if (
            projected.z < -1 ||
            projected.z > 1 ||
            Math.abs(projected.x) > 1 ||
            Math.abs(projected.y) > 1
          ) return

          const x = rect.left + ((projected.x + 1) * rect.width) / 2
          const y = rect.top + ((1 - projected.y) * rect.height) / 2
          if (x >= 0 && x <= window.innerWidth && y >= 0 && y <= window.innerHeight) {
            visibleNodes.push({ hash, x, y })
          }
        })
        return visibleNodes
      },
    }
    window.__interactiveModel = hook
    return () => {
      if (window.__interactiveModel === hook) delete window.__interactiveModel
    }
  }, [camera, gl, nodeRefs])

  return (
    <Instances
      key={numNodes}
      limit={Math.max(1, numNodes)}
      range={numNodes}
      scale={config.nodeGroupScale}
    >
      <meshBasicMaterial toneMapped={false} />
      <sphereGeometry args={[0.1]} />
      {numNodes > 0 && nodesData.map((node, i) => (
        <Point
          key={node.hash}
          nodeId={node.hash}
          position={selectedPositions[i % selectedPositions.length]}
          active={selectedNodeId === node.hash}
          onNodeSelect={onNodeSelect}
          onNodeHover={onNodeHover}
          gesture={gesture}
          nodeRefs={nodeRefs}
          hitGeometry={hitGeometry}
          hitMaterial={hitMaterial}
          config={config}
          primaryColor={config.pointColorIndex.primary}
          hoveredColor={config.pointColorIndex.hovered}
          activeColor={config.pointColorIndex.active}
        />
      ))}
    </Instances>
  )
}

const Point = ({
  nodeId,
  position,
  active,
  onNodeSelect,
  onNodeHover,
  gesture,
  nodeRefs,
  hitGeometry,
  hitMaterial,
  config,
  primaryColor,
  hoveredColor,
  activeColor,
}) => {
  const ref = useRef(null)
  const [hovered, setHover] = useState(false)
  const defaultScale = THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(config.nodeScale, 1, config.nodeScale),
    1,
    config.nodeScale
  )

  useFrame((state) => {
    const pulse = active ? 1.6 + Math.sin(state.clock.getElapsedTime()) / 4 : 1
    ref.current.scale.setScalar(defaultScale * (active ? pulse : hovered ? 1.8 : 1))
    ref.current.color.lerp(
      color.set(brandPalette[active ? activeColor : hovered ? hoveredColor : primaryColor]),
      active || hovered ? 1 : Math.min(config.nodeScale, 1)
    )
  })

  return (
    <group
      position={position}
      ref={(node) => {
        if (node) nodeRefs.set(nodeId, node)
        else nodeRefs.delete(nodeId)
      }}
    >
      <Instance ref={ref} scale={defaultScale} />
      <mesh
        geometry={hitGeometry}
        material={hitMaterial}
        scale={defaultScale}
        onPointerOver={(e) => {
          if (e.pointerType !== "mouse" || gesture.pointers.size) return
          e.stopPropagation()
          setHover(true)
          onNodeHover?.(nodeId)
        }}
        onPointerOut={(e) => {
          if (e.pointerType !== "mouse") return
          setHover(false)
          onNodeHover?.(null)
        }}
        onPointerUp={(e) => {
          e.stopPropagation()
          if (!gesture.isTap(e)) return
          gesture.hit = true
          onNodeSelect?.(nodeId)
        }}
      />
    </group>
  )
}

const Model = (props) => {
  const { scene, nodes, materials } = useGLTF(props.objectUrl)

  useLayoutEffect(() => {
    if (props.meshScale) {
      if (nodes.canary) {
        nodes.canary.scale.set(4, 4, 4)
      }
    }
    scene.traverse((obj) => {
      obj.type === "Mesh" && (obj.receiveShadow = obj.castShadow = true)
    })
    // 0.8 0.2
    const material = materials[props.model.material]
    Object.assign(material, {
      wireframe: true,
      metalness: props.model.metalness,
      roughness: Math.min(props.model.roughness ?? props.model.moughness ?? 0.5, 1),
      opacity: props.model.opacity,
      color: new THREE.Color(brandPalette[props.model.color]),
    })
    material.needsUpdate = true
  }, [scene, nodes, materials])

  return <primitive object={scene} {...props} />
}

const getLightIntensityScale = (intensities) =>
  Math.max(...intensities) < 10 ? 100 : 10

const Lights = ({ config }) => {
  const intensityScale = getLightIntensityScale(config.pointLight.intensity)
  const groupL = useRef(null)
  const groupR = useRef(null)
  const front = useRef(null)
  const lightL = useRef(null)
  const lightR = useRef(null)
  const lightF = useRef(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // storm effect
    let currentPosition = 15
    if (parseInt(t) % 4 === 1) {
      currentPosition = (Math.random() * 15) | 0
    }

    groupL.current.position.x = (Math.sin(t) / 4) * currentPosition
    groupL.current.position.y = (Math.cos(t) / 4) * currentPosition
    groupL.current.position.z = (Math.cos(t) / 4) * currentPosition

    groupR.current.position.x = (Math.cos(t) / 4) * 10
    groupR.current.position.y = (Math.sin(t) / 4) * 10
    groupR.current.position.z = (Math.sin(t) / 4) * 10

    front.current.position.x = (Math.sin(t) / 4) * 10
    front.current.position.y = (Math.cos(t) / 4) * 10
    front.current.position.z = (Math.sin(t) / 4) * 10
  })

  if (config.debug === true) {
    useHelper(lightL, THREE.PointLightHelper)
    useHelper(lightR, THREE.PointLightHelper)
    useHelper(lightF, THREE.PointLightHelper)
  }

  return (
    <>
      <group ref={groupL}>
        <pointLight
          ref={lightL}
          color={brandPalette[config.pointLight.color[0]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={config.pointLight.intensity[0] * intensityScale}
        />
      </group>
      <group ref={groupR}>
        <pointLight
          ref={lightR}
          color={brandPalette[config.pointLight.color[1]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={config.pointLight.intensity[1] * intensityScale}
        />
      </group>
      <group ref={front}>
        <pointLight
          ref={lightF}
          color={brandPalette[config.pointLight.color[2]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={config.pointLight.intensity[2] * intensityScale}
        />
      </group>
    </>
  )
}

const Particles = ({ count }) => {
  const mesh = useRef(null)

  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100
      const factor = 20 + Math.random() * 10
      const speed = 0.01 + Math.random() / 200
      const xFactor = -5 + Math.random() * 10
      const yFactor = -5 + Math.random() * 10
      const zFactor = -5 + Math.random() * 10
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
    }
    return temp
  }, [count])

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle

      t = particle.t += speed / 4
      const a = Math.cos(t) + Math.sin(t * 1) / 10
      const b = Math.sin(t) + Math.cos(t * 2) / 10
      const s = Math.cos(t) / 6

      dummy.position.set(
        (particle.mx / 10) * a +
          xFactor +
          Math.cos((t / 10) * factor) +
          (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b +
          yFactor +
          Math.sin((t / 10) * factor) +
          (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b +
          zFactor +
          Math.cos((t / 10) * factor) +
          (Math.sin(t * 3) * factor) / 10
      )
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()

      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <>
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <boxGeometry args={[1]} />
        <pointsMaterial
          color={brandPalette.magenta}
          size={0.02}
          transparent={true}
          sizeAttenuation={false}
          opacity={0.3}
        />
      </instancedMesh>
    </>
  )
}

extend({ OC })

const CameraControls = ({ config }) => {
  const controlsRef = useRef(null)
  const { camera, gl } = useThree()

  useEffect(() => {
    if (!config.debug) return

    const controls = new OC(camera, gl.domElement)

    controls.addEventListener("change", () => {
      console.log(camera.position)
      console.log(controlsRef.current.target)
    })

    return () => controls.dispose()
  }, [controlsRef, camera, gl.domElement])

  useEffect(() => {
    if (controlsRef.current && config.targetPosition) {
      controlsRef.current.target.set(
        config.targetPosition[0],
        config.targetPosition[1],
        config.targetPosition[2]
      )
      controlsRef.current.update()
    }
  }, [controlsRef, camera, gl, config.targetPosition])

  return (
    <OrbitControls
      ref={controlsRef}
      args={[camera, gl.domElement]}
      minPolarAngle={Math.PI / 2.8}
      maxPolarAngle={Math.PI / 1.8}
    />
  )
}

export { CameraControls, Lights, Model, Particles, Point, Points }
