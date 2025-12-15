"use client"

import { Header } from "../../blocks/header"
import { LayoutContainer, MainContent, MapSection, SidebarSection, CardsSection } from "./style"

export function MonitoringLayout({ mapContent, sidebarContent, cardsContent }) {
  return (
    <LayoutContainer>
      <Header />
      <MainContent>
        <MapSection>{mapContent}</MapSection>
        <SidebarSection>{sidebarContent}</SidebarSection>
        {cardsContent && <CardsSection>{cardsContent}</CardsSection>}
      </MainContent>
    </LayoutContainer>
  )
}


