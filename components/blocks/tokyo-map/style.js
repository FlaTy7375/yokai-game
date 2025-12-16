"use client"

import styled, { keyframes } from "styled-components"

const scanLine = keyframes`
  0% { top: 0%; }
  100% { top: 100%; }
`

const pulse = keyframes`
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.8; }
`

const radarPing = keyframes`
  0% {
    transform: translate(-50%, -50%) scale(0.4);
    opacity: 1;
  }
  60% {
    transform: translate(-50%, -50%) scale(1.3);
    opacity: 0.2;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.5);
    opacity: 0;
  }
`

export const MapContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: ${(props) =>
    props.$district
      ? `linear-gradient(180deg, rgba(0, 8, 12, 0.5) 0%, rgba(0, 0, 0, 0.75) 100%), url('/districts/${props.$district}.jpg')`
      : `linear-gradient(180deg, rgba(0, 8, 12, 0.55) 0%, rgba(0, 0, 0, 0.75) 100%), url('/main-map.webp')`};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border: 1px solid #2a2a3e;
  border-radius: 8px;
  overflow: hidden;
  cursor: url('/crosshair.svg') 12 12, auto;

  * {
    cursor: url('/crosshair.svg') 12 12, auto;
  }

  a, button, [role="button"] {
    cursor: url('/crosshair.svg') 12 12, pointer;
  }
`

export const MapGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(0, 255, 136, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 136, 0.09) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: ${pulse} 4s ease-in-out infinite;
`

export const ScanLine = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, rgba(0, 255, 136, 0.5) 50%, transparent 100%);
  animation: ${scanLine} 4s linear infinite;
  pointer-events: none;
`

export const MapOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 15, 0.4) 70%, rgba(10, 10, 15, 0.8) 100%);
  pointer-events: none;
`

export const MapHint = styled.div`
  position: absolute;
  left: 50%;
  top: 16px;
  transform: translateX(-50%);
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(6, 10, 14, 0.9);
  border: 1px solid rgba(0, 255, 136, 0.4);
  color: #c8ffe0;
  font-size: 11px;
  font-family: monospace;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  z-index: 12;

  @media (max-width: 768px) {
    top: auto;
    bottom: 14px;
    left: 50%;
    right: 0;
    transform: translate(-50%, 0);
    max-width: 100%;
    width: 70%;
    white-space: normal;
    text-align: center;
    font-size: 10px;
    padding: 6px 16px;
    border-radius: 999px;
  }
`

export const DistrictLabel = styled.div`
  position: absolute;
  left: ${(props) => props.$x}%;
  top: ${(props) => props.$y}%;
  color: #e5ffe5;
  font-size: 11px;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: 0;
  opacity: 0.9;
  pointer-events: auto;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(2, 18, 10, 0.9);
  border: 1px solid rgba(0, 255, 136, 0.5);
  box-shadow: 0 0 10px rgba(0, 255, 136, 0.45);
  transition: opacity 0.15s ease-out, transform 0.15s ease-out, border-color 0.15s ease-out,
    background-color 0.15s ease-out;

  @media (max-width: 768px) {
    font-size: 9px;
    padding: 1px 4px;
  }

  &:hover {
    opacity: 1;
    transform: translate(-2px, -2px);
    border-color: rgba(0, 255, 136, 0.9);
    box-shadow: 0 0 14px rgba(0, 255, 136, 0.7);
  }

  &[data-active="true"] {
    opacity: 1;
    border-color: rgba(0, 255, 136, 1);
    background: rgba(4, 28, 18, 0.98);
    color: #ffffff;
    box-shadow: 0 0 18px rgba(0, 255, 136, 0.9);
  }
`

export const CenterMarker = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 12px;
  height: 12px;
  border: 2px solid #00ff88;
  border-radius: 50%;
  background: transparent;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 4px;
    height: 4px;
    background: #00ff88;
    border-radius: 50%;
  }
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(0, 255, 136, 0.6);
    transform: translate(-50%, -50%);
    opacity: 0;
    animation: ${radarPing} 4.5s ease-out infinite;
    pointer-events: none;
  }
`

export const DistrictOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: radial-gradient(circle at center, rgba(10, 10, 20, 0.8) 0%, rgba(8, 8, 14, 0.95) 60%);
  z-index: 20;
  text-align: center;
  padding: 24px;

  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #e5e5f0;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: #9fa3c0;
  }

  > div {
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    max-width: 380px;
  }
`

export const DistrictButton = styled.button`
  padding: 6px 10px;
  font-size: 12px;
  border-radius: 999px;
  border: 1px solid rgba(0, 255, 136, 0.5);
  background: rgba(0, 0, 0, 0.5);
  color: #e5ffe5;
  cursor: pointer;
  transition: background-color 0.15s ease-out, transform 0.15s ease-out, box-shadow 0.15s ease-out;

  &:hover {
    background: rgba(0, 255, 136, 0.12);
    transform: translateY(-1px);
    box-shadow: 0 0 12px rgba(0, 255, 136, 0.4);
  }
`

export const DistrictToggleWrapper = styled.div`
  position: absolute;
  right: 16px;
  top: 16px;
  z-index: 15;

  @media (max-width: 768px) {
    top: 10px;
    right: 10px;
  }
`

export const DistrictToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${(props) => (props["data-open"] ? "rgba(0, 255, 136, 0.16)" : "rgba(0, 0, 0, 0.7)")};
  border: 1px solid rgba(0, 255, 136, 0.5);
  color: #e5ffe5;
  font-size: 11px;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  cursor: pointer;
  transition: background-color 0.15s ease-out, box-shadow 0.15s ease-out, transform 0.15s ease-out;

  &:hover {
    background: rgba(0, 255, 136, 0.2);
    box-shadow: 0 0 12px rgba(0, 255, 136, 0.4);
    transform: translateY(-1px);
  }
`

export const DistrictDropdown = styled.div`
  position: absolute;
  right: 0;
  margin-top: 6px;
  min-width: 210px;
  background: rgba(6, 8, 12, 0.97);
  border: 1px solid rgba(0, 255, 136, 0.35);
  border-radius: 10px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45), 0 0 18px rgba(0, 255, 136, 0.25);
  padding: 6px;
`

export const DistrictDropdownItem = styled.button`
  width: 100%;
  text-align: left;
  padding: 7px 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: ${(props) => (props["data-active"] ? "rgba(0, 255, 136, 0.16)" : "transparent")};
  color: ${(props) => (props["data-active"] ? "#a9ffcf" : "#dfe4f0")};
  font-size: 11px;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  cursor: pointer;
  transition: background-color 0.12s ease-out, border-color 0.12s ease-out, color 0.12s ease-out;

  &:hover {
    background: rgba(0, 255, 136, 0.1);
    border-color: rgba(0, 255, 136, 0.3);
    color: #ffffff;
  }
`
