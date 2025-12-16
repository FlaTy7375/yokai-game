 "use client"
 
 import { Header } from "../../blocks/header"
 import { LayoutContainer, MainContent, MapSection, SidebarSection, CardsSection } from "./style"
 import { EventAnnouncementComponent } from "../../blocks/event-announcement"
 import { EventTimerComponent } from "../../blocks/event-timer"
 
export function MonitoringLayout({ mapContent, sidebarContent, cardsContent, currentEvent, eventStartTime }) {
  return (
    <LayoutContainer>
      <Header />
      <MainContent>
        <MapSection $eventType={currentEvent}>
          {mapContent}
          <EventAnnouncementComponent currentEvent={currentEvent} />
          <EventTimerComponent currentEvent={currentEvent} eventStartTime={eventStartTime} />
        </MapSection>
        <SidebarSection>{sidebarContent}</SidebarSection>
        {cardsContent && <CardsSection>{cardsContent}</CardsSection>}
      </MainContent>
    </LayoutContainer>
  )
}





