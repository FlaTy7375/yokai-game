"use client"

import {
  PanelContainer,
  PanelHeader,
  StatusDot,
  PanelTitle,
  StatGrid,
  StatItem,
  StatLabel,
  StatValue,
  LogContainer,
  LogEntry,
  LogTime,
} from "./style"

export function StatusPanel({ activeCount, capturedCount, angryCount, logs }) {
  return (
    <PanelContainer>
      <PanelHeader>
        <StatusDot $active={activeCount > 0} />
        <PanelTitle>Статус Системы</PanelTitle>
      </PanelHeader>
      <StatGrid>
        <StatItem>
          <StatLabel>Активные Угрозы</StatLabel>
          <StatValue $color={activeCount > 0 ? "#ffaa00" : "#00ff88"}>{activeCount}</StatValue>
        </StatItem>
        <StatItem>
          <StatLabel>Поймано</StatLabel>
          <StatValue $color="#00ff88">{capturedCount}</StatValue>
        </StatItem>
        <StatItem>
          <StatLabel>Разъярённые</StatLabel>
          <StatValue $color="#ff3366">{angryCount}</StatValue>
        </StatItem>
      </StatGrid>
      <LogContainer>
        {logs.length === 0 ? (
          <LogEntry $type="spawn">
            <LogTime>[--:--:--]</LogTime>
            Система в режиме ожидания...
          </LogEntry>
        ) : (
          logs.map((log) => (
            <LogEntry key={log.id} $type={log.type} $threatLevel={log.threatLevel}>
              <LogTime>[{log.time}]</LogTime>
              {log.imagePath && (
                <img 
                  src={log.imagePath} 
                  alt="" 
                />
              )}
              <span>{log.message}</span>
            </LogEntry>
          ))
        )}
      </LogContainer>
    </PanelContainer>
  )
}











