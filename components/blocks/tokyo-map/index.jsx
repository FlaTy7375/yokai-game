"use client"

import { YokaiEntity } from "../yokai-entity"
import { MapContainer, MapGrid, ScanLine, MapOverlay, DistrictLabel, CenterMarker } from "./style"

const districts = [
  { name: "Синдзюку", x: 30, y: 25 },
  { name: "Сибуя", x: 25, y: 55 },
  { name: "Икэбукуро", x: 45, y: 15 },
  { name: "Акихабара", x: 65, y: 35 },
  { name: "Асакуса", x: 75, y: 25 },
  { name: "Синагава", x: 40, y: 75 },
  { name: "Уэно", x: 60, y: 20 },
  { name: "Роппонги", x: 35, y: 45 },
]

export function TokyoMap({ yokaiList, onCapture }) {
  return (
    <MapContainer>
      <MapGrid />
      <ScanLine />
      {districts.map((district) => (
        <DistrictLabel key={district.name} $x={district.x} $y={district.y}>
          {district.name}
        </DistrictLabel>
      ))}
      <CenterMarker />
      {yokaiList.map((yokai) => (
        <YokaiEntity key={yokai.id} yokai={yokai} onCapture={onCapture} />
      ))}
      <MapOverlay />
    </MapContainer>
  )
}


