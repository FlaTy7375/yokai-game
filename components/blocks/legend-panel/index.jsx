"use client"

import {
  LegendContainer,
  LegendTitle,
  LegendGrid,
  LegendCard,
  CardImage,
  CardContent,
  CardHeader,
  CardName,
  CardNameJp,
  ThreatBadge,
  CardDescription,
} from "./style"

const yokaiTypes = [
  {
    imagePath: "/yokai/oni.svg",
    name: "Они",
    nameJp: "鬼",
    threat: 5,
    description: "Мощные демоны с рогами, известные своей невероятной силой. Обитают в горах и лесах, наводя ужас на путников. Считаются одними из самых опасных ёкаев.",
  },
  {
    imagePath: "/yokai/tengu.svg",
    name: "Тэнгу",
    nameJp: "天狗",
    threat: 4,
    description: "Горные демоны с длинными носами и крыльями. Мастера боевых искусств, часто обучают самураев. Очень быстрые и ловкие.",
  },
  {
    imagePath: "/yokai/yurei.svg",
    name: "Юрэй",
    nameJp: "幽霊",
    threat: 3,
    description: "Мстительные духи умерших, не нашедшие покоя. Появляются ночью, преследуя тех, кто причинил им зло при жизни.",
  },
  {
    imagePath: "/yokai/kitsune.svg",
    name: "Кицунэ",
    nameJp: "狐",
    threat: 3,
    description: "Лисы-оборотни с магическими способностями. Могут принимать человеческий облик. Чем больше хвостов, тем могущественнее.",
  },
  {
    imagePath: "/yokai/kappa.svg",
    name: "Каппа",
    nameJp: "河童",
    threat: 2,
    description: "Водяные существа с чашей на голове. Обитают в реках и прудах. Известны своей вежливостью, но могут быть опасны.",
  },
  {
    imagePath: "/yokai/nekomata.svg",
    name: "Нэкомата",
    nameJp: "猫又",
    threat: 2,
    description: "Демоны-кошки с двумя хвостами. Обычно дружелюбны, но могут стать опасными, если их разозлить. Обладают способностью оживлять мертвых.",
  },
  {
    imagePath: "/yokai/tanuki.svg",
    name: "Тануки",
    nameJp: "狸",
    threat: 1,
    description: "Еноты-оборотни, известные своей любовью к сакэ и веселью. Обычно безобидны, но любят подшучивать над людьми.",
  },
  {
    imagePath: "/yokai/kodama.svg",
    name: "Кодама",
    nameJp: "木霊",
    threat: 1,
    description: "Духи деревьев, обитающие в древних лесах. Мирные существа, защищающие природу. Их исчезновение предвещает гибель дерева.",
  },
]

export function LegendPanel() {
  return (
    <LegendContainer>
      <LegendTitle>Типы Существ</LegendTitle>
      <LegendGrid>
        {yokaiTypes.map((yokai) => (
          <LegendCard key={yokai.name} $threat={yokai.threat}>
            <CardImage>
              <img src={yokai.imagePath} alt={yokai.name} />
            </CardImage>
            <CardContent>
              <CardHeader>
                <div>
                  <CardName>
                    {yokai.name} <CardNameJp>({yokai.nameJp})</CardNameJp>
                  </CardName>
                  <ThreatBadge $level={yokai.threat}>УР{yokai.threat}</ThreatBadge>
                </div>
              </CardHeader>
              <CardDescription>{yokai.description}</CardDescription>
            </CardContent>
          </LegendCard>
        ))}
      </LegendGrid>
    </LegendContainer>
  )
}


