"use client"

import { MonitoringLayout } from "../../components/layout/monitoring-layout"
import { TokyoMap } from "../../components/blocks/tokyo-map"
import { StatusPanel } from "../../components/blocks/status-panel"
import { LegendPanel } from "../../components/blocks/legend-panel"
import { useYokai } from "../../lib/hooks/use-yokai"
import { useEvents, EVENT_CONFIG } from "../../lib/hooks/use-events"
import { Providers } from "../../lib/providers"
import { useEffect, useRef, useState } from "react"
import { EventContext } from "../../lib/context/event-context"

function MonitoringContent() {
  const prevDistrictRef = useRef(null)
  const [districtChanged, setDistrictChanged] = useState(false)
  
  const baseData = useYokai(null)
  const baseCapturedCount = baseData.yokaiList.filter((y) => y.state === "captured").length
  const baseAngryCount = baseData.yokaiList.filter((y) => y.state === "angry").length

  useEffect(() => {
    if (prevDistrictRef.current !== null && prevDistrictRef.current !== baseData.selectedDistrict) {
      setDistrictChanged(true)
      setTimeout(() => setDistrictChanged(false), 5000)
    }
    prevDistrictRef.current = baseData.selectedDistrict
  }, [baseData.selectedDistrict])

  const { currentEvent, eventStartTime } = useEvents(baseCapturedCount, baseAngryCount, districtChanged)
  
  const {
    yokaiList,
    activeCount,
    capturedCount,
    angryCount,
    logs,
    selectedDistrict,
    setSelectedDistrict,
    handleCapture,
    addLog,
  } = useYokai(currentEvent)
  const prevEventRef = useRef(currentEvent)
  useEffect(() => {
    if (currentEvent && currentEvent !== prevEventRef.current && currentEvent !== null) {
      const eventConfig = EVENT_CONFIG[currentEvent]
      if (eventConfig && addLog) {
        addLog("spawn", `⚡ СОБЫТИЕ: ${eventConfig.name} - ${eventConfig.description}`, null, 6)
      }
      prevEventRef.current = currentEvent
    }
  }, [currentEvent, addLog])



  return (
    <>
      <EventContext.Provider value={currentEvent}>
        <MonitoringLayout
          currentEvent={currentEvent}
          eventStartTime={eventStartTime}
          mapContent={
            <TokyoMap
              yokaiList={yokaiList}
              onCapture={handleCapture}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
            />
          }
          sidebarContent={
            <StatusPanel
              activeCount={activeCount}
              capturedCount={capturedCount}
              angryCount={angryCount}
              logs={logs}
            />
          }
          cardsContent={<LegendPanel selectedDistrict={selectedDistrict} />}
        />
      </EventContext.Provider>
    </>
  )
}

export default function MonitoringPage() {
  return (
    <Providers>
      <MonitoringContent />
    </Providers>
  )
}




