import { z } from "zod"

// Схема теперь принимает любые строки для типа, так как каждый район имеет уникальных ёкаев
export const YokaiTypeSchema = z.string()

export const YokaiStateSchema = z.enum(["idle", "angry", "dissolving", "dead"])

export const YokaiSchema = z.object({
  id: z.string(),
  type: YokaiTypeSchema,
  name: z.string(),
  nameJp: z.string(),
  threatLevel: z.number().min(1).max(6),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  state: YokaiStateSchema,
  speed: z.number().min(1).max(10),
  emoji: z.string().optional(),
  imagePath: z.string(),
  description: z.string(),
})

export const YokaiListSchema = z.array(YokaiSchema)







