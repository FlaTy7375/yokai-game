"use client"

import styled from "styled-components"

export const LayoutContainer = styled.div`
  min-height: 100vh;
  background: #0a0a0f;
  display: flex;
  flex-direction: column;
`

export const MainContent = styled.main`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 320px;
  grid-template-rows: auto auto;
  gap: 24px;
  padding: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }
`

export const MapSection = styled.section`
  grid-column: 1;
  grid-row: 1;
  height: 608px;
  display: flex;
  flex-direction: column;
`

export const SidebarSection = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 20px;
  grid-column: 2;
  grid-row: 1;
  height: 608px;

  @media (max-width: 1024px) {
    grid-column: 1;
    grid-row: 2;
    height: auto;
  }
`

export const CardsSection = styled.section`
  grid-column: 1 / -1;
  grid-row: 2;

  @media (max-width: 1024px) {
    grid-column: 1;
    grid-row: 3;
  }
`
