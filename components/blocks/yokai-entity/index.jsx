 "use client"
 
 import { useCallback, useRef } from "react"
 import { EntityWrapper, EntityCircle, EntityLabel, ThreatLevelText } from "./style"
 
 export function YokaiEntity({ yokai, onCapture }) {
   const isProcessingRef = useRef(false)
   
   const handleClick = useCallback((e) => {
     e.stopPropagation()
     e.preventDefault()
     
     if (isProcessingRef.current) return
     if (yokai.state === "dissolving" || yokai.state === "dead") return
     
     isProcessingRef.current = true
     const success = Math.random() > 0.4
     onCapture(yokai.id, success)
     
     setTimeout(() => {
       isProcessingRef.current = false
     }, 500)
   }, [yokai.id, yokai.state, onCapture])
 
   if (yokai.state === "dead") return null
 
   return (
     <EntityWrapper
       $x={yokai.x}
       $y={yokai.y}
       $state={yokai.state}
       $speed={yokai.speed}
       $threatLevel={yokai.threatLevel}
       onClick={handleClick}
       title={`${yokai.name} (${yokai.nameJp}) - ${yokai.description}`}
     >
       <EntityCircle $threatLevel={yokai.threatLevel} $state={yokai.state}>
         <img
           src={yokai.state === "angry" ? yokai.imagePath.replace(".svg", "-angry.svg") : yokai.imagePath}
           alt={yokai.name}
         />
       </EntityCircle>
      <EntityLabel>
        <ThreatLevelText $level={yokai.threatLevel}>УР{yokai.threatLevel}</ThreatLevelText>
      </EntityLabel>
     </EntityWrapper>
   )
 }




