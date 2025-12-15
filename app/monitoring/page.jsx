"use client"

import { MonitoringLayout } from "../../components/layout/monitoring-layout"
import { TokyoMap } from "../../components/blocks/tokyo-map"
import { StatusPanel } from "../../components/blocks/status-panel"
import { LegendPanel } from "../../components/blocks/legend-panel"
import { useYokai } from "../../lib/hooks/use-yokai"
import { Providers } from "../../lib/providers"

function MonitoringContent() {
  const { yokaiList, activeCount, capturedCount, angryCount, logs, handleCapture } = useYokai()

  return (
    <MonitoringLayout
      mapContent={<TokyoMap yokaiList={yokaiList} onCapture={handleCapture} />}
      sidebarContent={<StatusPanel activeCount={activeCount} capturedCount={capturedCount} angryCount={angryCount} logs={logs} />}
      cardsContent={<LegendPanel />}
    />
  )
}

export default function MonitoringPage() {
  return (
    <Providers>
      <MonitoringContent />
    </Providers>
  )
}


