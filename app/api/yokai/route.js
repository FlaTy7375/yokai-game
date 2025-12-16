import { NextResponse } from "next/server"
import { districts } from "../../../lib/districts"
import { getYokaiForDistrict, level6SpawnEvents } from "../../../lib/yokai-data"

const defaultYokaiTemplates = [
  { type: "oni", name: "Они", nameJp: "鬼", threatLevel: 5, imagePath: "/yokai/oni.svg", description: "Мощный демон с рогами" },
  { type: "yurei", name: "Юрэй", nameJp: "幽霊", threatLevel: 3, imagePath: "/yokai/yurei.svg", description: "Мстительный дух" },
  { type: "kappa", name: "Каппа", nameJp: "河童", threatLevel: 2, imagePath: "/yokai/kappa.svg", description: "Водяное существо" },
  { type: "tengu", name: "Тэнгу", nameJp: "天狗", threatLevel: 4, imagePath: "/yokai/tengu.svg", description: "Горный демон" },
  { type: "kitsune", name: "Кицунэ", nameJp: "狐", threatLevel: 3, imagePath: "/yokai/kitsune.svg", description: "Лис-оборотень" },
  { type: "tanuki", name: "Тануки", nameJp: "狸", threatLevel: 1, imagePath: "/yokai/tanuki.svg", description: "Енот-оборотень" },
  {
    type: "nekomata",
    name: "Нэкомата",
    nameJp: "猫又",
    threatLevel: 2,
    imagePath: "/yokai/nekomata.svg",
    description: "Демон-кошка с двумя хвостами",
  },
  { type: "kodama", name: "Кодама", nameJp: "木霊", threatLevel: 1, imagePath: "/yokai/kodama.svg", description: "Лесной дух" },
]

function getDistrictById(districtId) {
  if (!districtId) return null
  return districts.find((d) => d.id === districtId) || null
}

function generateYokai(districtId, currentEvent = null) {
  const districtYokai = districtId ? getYokaiForDistrict(districtId) : []
  const templates = districtYokai.length > 0 ? districtYokai : defaultYokaiTemplates
  
  const regularTemplates = templates.filter(y => y.threatLevel !== 6)
  
  const level6Yokai = []
  if (currentEvent) {
    for (const [type, event] of Object.entries(level6SpawnEvents)) {
      if (event.eventType === currentEvent) {
        const level6Template = templates.find(y => y.type === type && y.threatLevel === 6)
        if (level6Template) {
          level6Yokai.push(level6Template)
        }
      }
    }
  }
  
  const baseX = Math.random() * 76 + 12
  const baseY = Math.random() * 68 + 16

  if (currentEvent && level6Yokai.length > 0) {
    const template = level6Yokai[Math.floor(Math.random() * level6Yokai.length)]
    
    return {
      ...template,
      id: `yokai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      x: baseX,
      y: baseY,
      state: "idle",
      speed: Math.floor(Math.random() * 3) + 1,
    }
  }
  
  const finalTemplates = regularTemplates.length > 0 ? regularTemplates : defaultYokaiTemplates
  
  const template = finalTemplates[Math.floor(Math.random() * finalTemplates.length)]

  return {
    ...template,
    id: `yokai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    x: baseX,
    y: baseY,
    state: "idle",
    speed: Math.floor(Math.random() * 3) + 1,
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const districtId = searchParams.get("district") || null
  const currentEvent = searchParams.get("currentEvent") || null

  const yokaiCount = Math.floor(Math.random() * 3) + 2
  const yokaiList = []
  
  if (currentEvent) {
    const level6Yokai = generateYokai(districtId, currentEvent)
    if (level6Yokai.threatLevel === 6) {
      yokaiList.push(level6Yokai)
      for (let i = 1; i < yokaiCount; i++) {
        yokaiList.push(generateYokai(districtId, currentEvent))
      }
    } else {
      for (let i = 0; i < yokaiCount; i++) {
        yokaiList.push(generateYokai(districtId, currentEvent))
      }
    }
  } else {
    for (let i = 0; i < yokaiCount; i++) {
      yokaiList.push(generateYokai(districtId, currentEvent))
    }
  }
  
  return NextResponse.json(yokaiList)
}




