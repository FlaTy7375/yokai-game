import { z } from "zod"

export const YokaiTypeSchema = z.enum(["oni", "yurei", "kappa", "tengu", "kitsune", "tanuki", "nekomata", "kodama"])

export const YokaiStateSchema = z.enum(["idle", "angry", "dissolving", "dead"])

export const YokaiSchema = z.object({
  id: z.string(),
  type: YokaiTypeSchema,
  name: z.string(),
  nameJp: z.string(),
  threatLevel: z.number().min(1).max(5),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  state: YokaiStateSchema,
  speed: z.number().min(1).max(10),
  emoji: z.string().optional(),
  imagePath: z.string(),
  description: z.string(),
})

export const YokaiListSchema = z.array(YokaiSchema)


