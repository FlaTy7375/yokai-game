"use client"

import styled from "styled-components"

export const LegendContainer = styled.div`
  background: #12121a;
  border: 1px solid #2a2a3e;
  border-radius: 8px;
  padding: 16px;
`

export const LegendTitle = styled.h3`
  color: #888899;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 16px;
`

export const LegendGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const LegendCard = styled.div`
  background: rgba(10, 10, 15, 0.6);
  border: 1px solid ${(props) => {
    if (props.$threat >= 4) return "rgba(255, 51, 102, 0.3)"
    if (props.$threat >= 3) return "rgba(255, 170, 0, 0.3)"
    return "rgba(0, 255, 136, 0.3)"
  }};
  border-radius: 8px;
  padding: 16px;
  display: flex;
  gap: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${(props) => {
      if (props.$threat >= 4) return "rgba(255, 51, 102, 0.6)"
      if (props.$threat >= 3) return "rgba(255, 170, 0, 0.6)"
      return "rgba(0, 255, 136, 0.6)"
    }};
    background: rgba(10, 10, 15, 0.8);
    transform: translateY(-2px);
  }
`

export const CardImage = styled.div`
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;

  > div {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`

export const CardName = styled.div`
  color: #e5e5e5;
  font-size: 16px;
  font-weight: 600;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: normal;
`

export const CardNameJp = styled.span`
  color: #888899;
  font-size: 12px;
  font-weight: normal;
`

export const ThreatBadge = styled.span`
  background: ${(props) => {
    if (props.$level >= 4) return "rgba(255, 51, 102, 0.2)"
    if (props.$level >= 3) return "rgba(255, 170, 0, 0.2)"
    return "rgba(0, 255, 136, 0.2)"
  }};
  color: ${(props) => {
    if (props.$level >= 4) return "#ff3366"
    if (props.$level >= 3) return "#ffaa00"
    return "#00ff88"
  }};
  border: 1px solid currentColor;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: normal;
  white-space: nowrap;
`

export const CardDescription = styled.p`
  color: #888899;
  font-size: 12px;
  line-height: 1.6;
  margin: 0;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: normal;
`
