"use client"

import styled, { keyframes } from "styled-components"

const glitch = keyframes`
  0%, 90%, 100% { transform: translate(0); }
  92% { transform: translate(-2px, 1px); }
  94% { transform: translate(2px, -1px); }
  96% { transform: translate(-1px, 2px); }
  98% { transform: translate(1px, -2px); }
`

export const HeaderContainer = styled.header`
  background: #12121a;
  border-bottom: 1px solid #2a2a3e;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  @media (min-width: 768px) {
    padding: 16px 24px;
    flex-wrap: nowrap;
    gap: 0;
  }
`

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;

  @media (min-width: 768px) {
    gap: 16px;
    flex: none;
  }
`

export const LogoIcon = styled.div`
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #00ff88 0%, #00aa55 100%);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;

  @media (min-width: 768px) {
    width: 40px;
    height: 40px;
    border-radius: 8px;
  }
`

export const LogoText = styled.div`
  min-width: 0;
  flex: 1;
`

export const LogoTitle = styled.h1`
  color: #e5e5e5;
  font-size: 14px;
  font-weight: 700;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: normal;
  animation: ${glitch} 5s infinite;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (min-width: 768px) {
    font-size: 18px;
    white-space: normal;
  }
`

export const LogoSubtitle = styled.span`
  color: #888899;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: none;

  @media (min-width: 768px) {
    display: block;
    font-size: 10px;
    letter-spacing: 3px;
  }
`

export const StatusSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (min-width: 768px) {
    gap: 24px;
  }
`

export const TimeDisplay = styled.div`
  color: #00ff88;
  font-family: monospace;
  font-size: 11px;
  background: rgba(0, 255, 136, 0.1);
  padding: 6px 10px;
  border-radius: 4px;
  border: 1px solid rgba(0, 255, 136, 0.3);
  white-space: nowrap;

  @media (min-width: 768px) {
    font-size: 14px;
    padding: 8px 16px;
  }
`

export const ConnectionStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${(props) => (props.$connected ? "#00ff88" : "#ff3366")};
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;

  @media (min-width: 768px) {
    gap: 8px;
    font-size: 12px;
    letter-spacing: 1px;
  }

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 8px;
      height: 8px;
    }
  }
`
