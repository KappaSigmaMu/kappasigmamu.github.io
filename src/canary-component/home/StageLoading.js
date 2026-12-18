/* eslint-disable react/prop-types */
import { useProgress } from '@react-three/drei'
import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'

export const StageViewport = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  canvas {
    opacity: 0;
    transition: opacity .45s ease;
  }
  &[data-ready='true'] canvas { opacity: 1; }
  @media (prefers-reduced-motion: reduce) {
    canvas { transition: none; }
  }
`

const shimmer = keyframes`
  from { opacity: .2; transform: scaleX(.65); }
  to { opacity: .8; transform: scaleX(1); }
`

const LoadingProgress = styled.div`
  position: absolute;
  z-index: 1;
  left: 50%;
  width: min(320px, 60vw);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: opacity .4s ease, visibility .4s;
  &[aria-hidden='true'] { opacity: 0; visibility: hidden; }

  .loading-label {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 16px;
    color: #9099a8;
    font: 500 .5625rem/1.5 'Unbounded', sans-serif;
    letter-spacing: .22em;
    text-transform: uppercase;
  }
  .loading-percentage { font-variant-numeric: tabular-nums; letter-spacing: .08em; }
  .loading-track {
    position: relative;
    height: 2px;
    background: rgb(255 255 255 / .15);
  }
  .loading-fill {
    position: absolute;
    inset: 0;
    transform-origin: left;
    background: linear-gradient(90deg, #e6007a, #01ffff);
    transition: transform .45s cubic-bezier(.2, .65, .3, 1);
  }
  .loading-fill::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 2px;
    height: 100%;
    background: #01ffff;
    box-shadow: 0 0 8px 2px #01ffff;
  }
  &:where(:not([aria-valuenow]), [aria-valuenow='0']) .loading-track::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, #e6007a, #01ffff, transparent);
    animation: ${shimmer} 1.2s ease-in-out infinite alternate;
  }
  @media (prefers-reduced-motion: reduce) {
    &, .loading-fill { transition: none; }
    .loading-track::before { animation: none; }
  }
`

export function StageLoading({ ready, switching, bleedTop }) {
  const [loaded, setLoaded] = useState(0)
  const [delayed, setDelayed] = useState(false)
  useEffect(() => {
    if (!switching) {
      setDelayed(false)
      return undefined
    }
    const timer = window.setTimeout(() => setDelayed(true), 180)
    return () => window.clearTimeout(timer)
  }, [switching])
  useEffect(() => {
    if (ready) return undefined
    // GLTF subresources can start a new batch. Reserve completion for the rendered frame.
    return useProgress.subscribe(({ progress }) => {
      setLoaded(previous => Math.max(previous, Math.round(progress * 0.9)))
    })
  }, [ready])
  // Shader compilation and target replacement have no file-count percentage.
  const percentage = switching ? undefined : ready ? 100 : loaded
  return (
    <LoadingProgress
      role="progressbar" aria-label="Loading canary" aria-hidden={ready && !(switching && delayed)}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}
      style={{ top: `calc(50% + ${bleedTop / 2}px)` }}
    >
      <div className="loading-label" aria-hidden="true">
        <span>Loading</span>
        {!switching && <span className="loading-percentage">{percentage}%</span>}
      </div>
      <div className="loading-track">
        {!switching && <div className="loading-fill" style={{ transform: `scaleX(${percentage / 100})` }} />}
      </div>
    </LoadingProgress>
  )
}
