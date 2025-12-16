"use client"

import { useState, useEffect } from "react"
import {
  LegendContainer,
  LegendTitle,
  LegendGridRow,
  CompactCard,
  CompactCardImage,
  CompactCardContent,
  CardName,
  CardNameJp,
  ThreatBadge,
  CardDescription,
  CardHistory,
  ThreatSection,
  ThreatSectionTitle,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
  ModalImage,
} from "./style"
import { yokaiByDistrict, getAllYokaiTypes } from "../../../lib/yokai-data"

export function LegendPanel({ selectedDistrict }) {
  const [selectedYokai, setSelectedYokai] = useState(null)
  const [isAngryImage, setIsAngryImage] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAngryImage((prev) => !prev)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const yokaiToShow = selectedDistrict
    ? yokaiByDistrict[selectedDistrict] || []
    : getAllYokaiTypes()

  const sortByThreatLevel = (a, b) => b.threatLevel - a.threatLevel
  const groupByThreatLevel = (yokaiList) => {
    const grouped = {}
    yokaiList.forEach((yokai) => {
      const level = yokai.threatLevel
      if (!grouped[level]) {
        grouped[level] = []
      }
      grouped[level].push(yokai)
    })
    return grouped
  }

  if (!selectedDistrict) {
    const allYokai = getAllYokaiTypes()
    const groupedByThreat = groupByThreatLevel(allYokai)
    const threatLevels = Object.keys(groupedByThreat)
      .map(Number)
      .sort((a, b) => b - a) // От большего к меньшему

    return (
      <>
        <LegendContainer>
          <LegendTitle>Типы Существ по Уровням Угрозы</LegendTitle>
          {threatLevels.map((level) => {
            const yokaiAtLevel = groupedByThreat[level].sort(sortByThreatLevel)
            return (
              <ThreatSection key={level}>
                <ThreatSectionTitle $level={level}>Уровень {level}</ThreatSectionTitle>
                <LegendGridRow>
                  {yokaiAtLevel.map((yokai, index) => (
                    <CompactCard
                      key={`${yokai.type}-${index}`}
                      $threat={yokai.threatLevel}
                      onClick={() => setSelectedYokai(yokai)}
                    >
                      <CompactCardImage $threat={yokai.threatLevel}>
                        <img 
                          src={yokai.imagePath} 
                          alt={yokai.name}
                          style={{ opacity: isAngryImage ? 0 : 1 }}
                          onError={(e) => { e.target.style.display = 'none' }}
                        />
                        <img 
                          src={yokai.imagePath.replace(".svg", "-angry.svg")} 
                          alt={yokai.name}
                          style={{ opacity: isAngryImage ? 1 : 0 }}
                          onError={(e) => { e.target.style.display = 'none' }}
                        />
                      </CompactCardImage>
                      <CompactCardContent>
                        <CardName>{yokai.name}</CardName>
                        <CardNameJp>{yokai.nameJp}</CardNameJp>
                        <ThreatBadge $level={yokai.threatLevel}>УР{yokai.threatLevel}</ThreatBadge>
                      </CompactCardContent>
                    </CompactCard>
                  ))}
                </LegendGridRow>
              </ThreatSection>
            )
          })}
        </LegendContainer>

        {selectedYokai && (
          <ModalOverlay onClick={() => setSelectedYokai(null)}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalCloseButton onClick={() => setSelectedYokai(null)}>×</ModalCloseButton>
              <ModalHeader>
                <ModalImage>
                  <img 
                    src={selectedYokai.imagePath} 
                    alt={selectedYokai.name}
                    style={{ opacity: isAngryImage ? 0 : 1 }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                  <img 
                    src={selectedYokai.imagePath.replace(".svg", "-angry.svg")} 
                    alt={selectedYokai.name}
                    style={{ opacity: isAngryImage ? 1 : 0 }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                </ModalImage>
                <div>
                  <CardName>{selectedYokai.name}</CardName>
                  <CardNameJp>{selectedYokai.nameJp}</CardNameJp>
                  <ThreatBadge $level={selectedYokai.threatLevel}>УР{selectedYokai.threatLevel}</ThreatBadge>
                </div>
              </ModalHeader>
              <ModalBody>
                <CardDescription>{selectedYokai.description}</CardDescription>
                {selectedYokai.history && (
                  <CardHistory>
                    <strong>История:</strong>
                    <br />
                    {selectedYokai.history}
                  </CardHistory>
                )}
              </ModalBody>
            </ModalContent>
          </ModalOverlay>
        )}
      </>
    )
  }

  const sortedYokaiToShow = [...yokaiToShow].sort(sortByThreatLevel)

  return (
    <>
      <LegendContainer>
        <LegendTitle>Существа Района</LegendTitle>
        <LegendGridRow>
          {sortedYokaiToShow.map((yokai, index) => (
            <CompactCard
              key={`${selectedDistrict}-${yokai.type}-${index}`}
              $threat={yokai.threatLevel}
              onClick={() => setSelectedYokai(yokai)}
            >
              <CompactCardImage $threat={yokai.threatLevel}>
                <img 
                  src={yokai.imagePath} 
                  alt={yokai.name}
                  style={{ opacity: isAngryImage ? 0 : 1 }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <img 
                  src={yokai.imagePath.replace(".svg", "-angry.svg")} 
                  alt={yokai.name}
                  style={{ opacity: isAngryImage ? 1 : 0 }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </CompactCardImage>
              <CompactCardContent>
                <CardName>{yokai.name}</CardName>
                <CardNameJp>{yokai.nameJp}</CardNameJp>
                <ThreatBadge $level={yokai.threatLevel}>УР{yokai.threatLevel}</ThreatBadge>
              </CompactCardContent>
            </CompactCard>
          ))}
        </LegendGridRow>
      </LegendContainer>

      {selectedYokai && (
        <ModalOverlay onClick={() => setSelectedYokai(null)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalCloseButton onClick={() => setSelectedYokai(null)}>×</ModalCloseButton>
            <ModalHeader>
              <ModalImage>
                <img 
                  src={selectedYokai.imagePath} 
                  alt={selectedYokai.name}
                  style={{ opacity: isAngryImage ? 0 : 1 }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <img 
                  src={selectedYokai.imagePath.replace(".svg", "-angry.svg")} 
                  alt={selectedYokai.name}
                  style={{ opacity: isAngryImage ? 1 : 0 }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </ModalImage>
              <div>
                <CardName>{selectedYokai.name}</CardName>
                <CardNameJp>{selectedYokai.nameJp}</CardNameJp>
                <ThreatBadge $level={selectedYokai.threatLevel}>УР{selectedYokai.threatLevel}</ThreatBadge>
              </div>
            </ModalHeader>
            <ModalBody>
              <CardDescription>{selectedYokai.description}</CardDescription>
              {selectedYokai.history && (
                <CardHistory>
                  <strong>История:</strong>
                  <br />
                  {selectedYokai.history}
                </CardHistory>
              )}
            </ModalBody>
          </ModalContent>
        </ModalOverlay>
      )}
    </>
  )
}





