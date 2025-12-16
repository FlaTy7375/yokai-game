 "use client"
 
 import { useState, useEffect, useRef } from "react"
 import { YokaiEntity } from "../yokai-entity"
 import { districts } from "../../../lib/districts"
 import {
   MapContainer,
   MapGrid,
   ScanLine,
   MapOverlay,
   CenterMarker,
   MapHint,
   DistrictLabel,
   DistrictButton,
   DistrictToggleWrapper,
   DistrictToggle,
   DistrictDropdown,
   DistrictDropdownItem,
 } from "./style"
 
 export function TokyoMap({ yokaiList, onCapture, selectedDistrict, onSelectDistrict }) {
   const hasSelection = Boolean(selectedDistrict)
   const [open, setOpen] = useState(false)
   const dropdownRef = useRef(null)
 
   useEffect(() => {
     const handleClickOutside = (e) => {
       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
         setOpen(false)
       }
     }
     document.addEventListener("mousedown", handleClickOutside)
     return () => document.removeEventListener("mousedown", handleClickOutside)
   }, [])
 
   return (
    <MapContainer $district={selectedDistrict}>
       {!hasSelection && <MapGrid />}
       <ScanLine />
 
       {/* Зелёный пульсирующий маркер только на общей карте (без выбранного района) */}
       {!hasSelection && <CenterMarker />}

       {!hasSelection && (
         <MapHint>Наведите и кликните по району, чтобы начать наблюдение</MapHint>
       )}
 
       {/* Кликабельные подписи районов на основной карте */}
       {!hasSelection &&
         districts.map((district) => (
           <DistrictLabel
             key={district.id}
             $x={district.x}
             $y={district.y}
             data-active={selectedDistrict === district.id}
             onClick={() => onSelectDistrict && onSelectDistrict(district.id)}
           >
             {district.name}
           </DistrictLabel>
         ))}
 
       {/* Кнопка «Район наблюдения» на экране мониторинга */}
       {onSelectDistrict && (
         <DistrictToggleWrapper ref={dropdownRef}>
           <DistrictToggle onClick={() => setOpen((v) => !v)} data-open={open}>
             {selectedDistrict
               ? districts.find((d) => d.id === selectedDistrict)?.name || "Район наблюдения"
               : "Район наблюдения"}
           </DistrictToggle>
           {open && (
             <DistrictDropdown>
             <DistrictDropdownItem
               data-active={!selectedDistrict}
               onClick={() => {
                 onSelectDistrict && onSelectDistrict(null)
                 setOpen(false)
               }}
             >
               Главная карта
             </DistrictDropdownItem>
             <hr style={{ border: "none", borderTop: "1px solid rgba(0,255,136,0.18)", margin: "4px 2px" }} />
               {districts.map((district) => (
                 <DistrictDropdownItem
                   key={district.id}
                   data-active={selectedDistrict === district.id}
                   onClick={() => {
                     onSelectDistrict(district.id)
                     setOpen(false)
                   }}
                 >
                   {district.name}
                 </DistrictDropdownItem>
               ))}
             </DistrictDropdown>
           )}
         </DistrictToggleWrapper>
       )}
 
       {hasSelection &&
         yokaiList.map((yokai) => (
           <YokaiEntity key={yokai.id} yokai={yokai} onCapture={onCapture} />
         ))}
 
       <MapOverlay />
     </MapContainer>
   )
 }




