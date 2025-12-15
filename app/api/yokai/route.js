import { NextResponse } from "next/server"

const yokaiTemplates = [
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

function generateYokai() {
  const template = yokaiTemplates[Math.floor(Math.random() * yokaiTemplates.length)]
  return {
    ...template,
    id: `yokai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    x: Math.random() * 76 + 12,
    y: Math.random() * 68 + 16,
    state: "idle",
    speed: Math.floor(Math.random() * 3) + 1,
  }
}

export async function GET() {
  const yokaiCount = Math.floor(Math.random() * 3) + 2
  const yokaiList = Array.from({ length: yokaiCount }, generateYokai)
  return NextResponse.json(yokaiList)
}


