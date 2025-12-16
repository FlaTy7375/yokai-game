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
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 10px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }
`

export const LegendGridRow = styled.div`
  display: grid;
  gap: 12px;
  align-items: stretch;
  width: 100%;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  @media (min-width: 481px) and (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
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

export const CardNameJp = styled.div`
  color: #888899;
  font-size: 11px;
  font-weight: normal;
  margin-top: 2px;
`

export const ThreatBadge = styled.span`
  ${(props) => {
    if (props.$level === 6) {
      return `
        background-color: rgba(147, 51, 234, 0.15);
        background-image: linear-gradient(135deg, #FCD34D 0%, #FBBF24 25%, #9333EA 50%, #7C3AED 75%, #FCD34D 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
        border: 1px solid rgba(147, 51, 234, 0.5);
      `
    }
    return `
      background: ${
        props.$level >= 4 ? "rgba(255, 51, 102, 0.2)" :
        props.$level >= 3 ? "rgba(255, 170, 0, 0.2)" :
        props.$level === 2 ? "rgba(100, 200, 255, 0.2)" :
        "rgba(0, 255, 136, 0.2)"
      };
      color: ${
        props.$level >= 4 ? "#ff3366" :
        props.$level >= 3 ? "#ffaa00" :
        props.$level === 2 ? "#64c8ff" :
        "#00ff88"
      };
      border: 1px solid currentColor;
    `
  }}
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;

  @keyframes gradient-shift {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }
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

export const CardHistory = styled.div`
  color: #aaaaaa;
  font-size: 11px;
  line-height: 1.6;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-style: italic;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: normal;
`

export const ThreatSection = styled.div`
  margin-bottom: 32px;

  &:last-child {
    margin-bottom: 0;
  }
`

export const ThreatSectionTitle = styled.h4`
  ${(props) => {
    const level = props.$level || 1
    if (level === 6) {
      return `
        background: linear-gradient(135deg, #FCD34D 0%, #FBBF24 25%, #9333EA 50%, #7C3AED 75%, #FCD34D 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
      `
    }
    return `color: ${
      level >= 4 ? "#ff3366" :
      level >= 3 ? "#ffaa00" :
      level === 2 ? "#64c8ff" :
      "#00ff88"
    };`
  }}
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${(props) => {
    const level = props.$level || 1
    if (level === 6) return "rgba(147, 51, 234, 0.5)"
    if (level >= 4) return "rgba(255, 51, 102, 0.3)"
    if (level >= 3) return "rgba(255, 170, 0, 0.3)"
    if (level === 2) return "rgba(100, 200, 255, 0.3)"
    return "rgba(0, 255, 136, 0.3)"
  }};
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;

  @keyframes gradient-shift {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }
`

export const CompactCard = styled.div`
  background: rgba(10, 10, 15, 0.6);
  border: 1px solid ${(props) => {
    if (props.$threat === 6) return "rgba(147, 51, 234, 0.5)"
    if (props.$threat >= 4) return "rgba(255, 51, 102, 0.3)"
    if (props.$threat >= 3) return "rgba(255, 170, 0, 0.3)"
    if (props.$threat === 2) return "rgba(100, 200, 255, 0.3)"
    return "rgba(0, 255, 136, 0.3)"
  }};
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 140px;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 768px) {
    min-width: 0;
    max-width: none;
  }

  @media (min-width: 769px) {
    min-width: 0;
    max-width: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${(props) => {
      if (props.$threat === 6) return "linear-gradient(90deg, transparent, rgba(252, 211, 77, 0.7), transparent)"
      if (props.$threat >= 4) return "linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.5), transparent)"
      if (props.$threat >= 3) return "linear-gradient(90deg, transparent, rgba(255, 170, 0, 0.5), transparent)"
      if (props.$threat === 2) return "linear-gradient(90deg, transparent, rgba(100, 200, 255, 0.5), transparent)"
      return "linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.5), transparent)"
    }};
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &:hover {
    border-color: ${(props) => {
      if (props.$threat === 6) return "rgba(252, 211, 77, 0.8)"
      if (props.$threat >= 4) return "rgba(255, 51, 102, 0.6)"
      if (props.$threat >= 3) return "rgba(255, 170, 0, 0.6)"
      if (props.$threat === 2) return "rgba(100, 200, 255, 0.6)"
      return "rgba(0, 255, 136, 0.6)"
    }};
    background: rgba(10, 10, 15, 0.9);
    transform: translateY(-3px) scale(1.05);
    box-shadow: ${(props) => {
      if (props.$threat === 6) return "0 4px 20px rgba(252, 211, 77, 0.5), 0 0 30px rgba(147, 51, 234, 0.4)"
      if (props.$threat >= 4) return "0 4px 12px rgba(255, 51, 102, 0.3)"
      if (props.$threat >= 3) return "0 4px 12px rgba(255, 170, 0, 0.3)"
      if (props.$threat === 2) return "0 4px 12px rgba(100, 200, 255, 0.3)"
      return "0 4px 12px rgba(0, 255, 136, 0.3)"
    }};

    &::before {
      opacity: 1;
    }
  }

  @media (min-width: 480px) {

  }
`

export const CompactCardImage = styled.div`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 6px;
  padding: 8px;
  flex-shrink: 0;
  position: relative;
  border: 1px solid ${(props) => {
    if (props.$threat === 6) return "rgba(147, 51, 234, 0.3)"
    if (props.$threat >= 4) return "rgba(255, 51, 102, 0.2)"
    if (props.$threat >= 3) return "rgba(255, 170, 0, 0.2)"
    if (props.$threat === 2) return "rgba(100, 200, 255, 0.2)"
    return "rgba(0, 255, 136, 0.2)"
  }};
  transition: background 0.2s ease, box-shadow 0.2s ease;

  img {
    position: absolute;
    width: calc(100% - 16px);
    height: calc(100% - 16px);
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4));
    transition: transform 0.2s ease, opacity 0.6s ease-in-out;
    z-index: 1;
  }

  ${CompactCard}:hover & {
    background: ${(props) => {
      if (props.$threat === 6) return "rgba(147, 51, 234, 0.3)"
      if (props.$threat >= 4) return "rgba(255, 51, 102, 0.25)"
      if (props.$threat >= 3) return "rgba(255, 170, 0, 0.25)"
      if (props.$threat === 2) return "rgba(100, 200, 255, 0.25)"
      return "rgba(0, 255, 136, 0.25)"
    }};
    box-shadow: ${(props) => {
      if (props.$threat === 6) return "0 0 30px rgba(252, 211, 77, 0.8), inset 0 0 25px rgba(147, 51, 234, 0.3)"
      if (props.$threat >= 4) return "0 0 20px rgba(255, 51, 102, 0.6), inset 0 0 20px rgba(255, 51, 102, 0.2)"
      if (props.$threat >= 3) return "0 0 20px rgba(255, 170, 0, 0.6), inset 0 0 20px rgba(255, 170, 0, 0.2)"
      if (props.$threat === 2) return "0 0 20px rgba(100, 200, 255, 0.6), inset 0 0 20px rgba(100, 200, 255, 0.2)"
      return "0 0 20px rgba(0, 255, 136, 0.6), inset 0 0 20px rgba(0, 255, 136, 0.2)"
    }};
  }

  ${CompactCard}:hover img {
    transform: scale(1.15);
  }
`

export const CompactCardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
  width: 100%;
  flex: 1;
  justify-content: flex-start;
  min-height: 0;

  ${CardName} {
    font-size: 12px;
    margin: 0;
    line-height: 1.3;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    width: 100%;
  }

  ${CardNameJp} {
    font-size: 10px;
    margin-top: 0;
    line-height: 1.2;
    display: flex;
    align-items: center;
    justify-content: center;
    word-wrap: break-word;
    overflow-wrap: break-word;
    width: 100%;
  }

  ${ThreatBadge} {
    font-size: 10px;
    padding: 4px 8px;
    margin-top: auto;
    flex-shrink: 0;
  }
`

export const ShowHistoryButton = styled.button`
  background: transparent;
  border: 1px solid rgba(0, 255, 136, 0.3);
  color: #00ff88;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 11px;
  cursor: pointer;
  margin-top: 8px;
  transition: all 0.2s ease;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: normal;

  &:hover {
    background: rgba(0, 255, 136, 0.1);
    border-color: rgba(0, 255, 136, 0.5);
  }
`

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`

export const ModalContent = styled.div`
  background: #12121a;
  border: 1px solid #2a2a3e;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  padding: 24px;
  padding-right: 60px;

  @media (max-width: 480px) {
    padding: 20px;
    padding-right: 50px;
    padding-top: 50px;
  }
`

export const ModalCloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  color: #888899;
  font-size: 32px;
  line-height: 1;
  cursor: pointer;
  padding: 8px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
  z-index: 10;
  flex-shrink: 0;

  @media (max-width: 480px) {
    top: 12px;
    right: 12px;
    font-size: 28px;
    width: 36px;
    height: 36px;
    padding: 6px;
  }

  &:hover {
    color: #e5e5e5;
  }
`

export const ModalHeader = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  align-items: flex-start;

  > div {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
`

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const ModalImage = styled.div`
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px;
  position: relative;

  img {
    position: absolute;
    width: calc(100% - 24px);
    height: calc(100% - 24px);
    object-fit: contain;
    transition: opacity 0.6s ease-in-out;
  }
`
