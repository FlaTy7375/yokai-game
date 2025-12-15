"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState, useCallback, useEffect, useRef } from "react"
import { YokaiListSchema } from "../schemas"

export function useYokai() {
  const queryClient = useQueryClient()
  const [yokaiList, setYokaiList] = useState([])
  const [capturedCount, setCapturedCount] = useState(0)
  const [angryCount, setAngryCount] = useState(0)
  const [logs, setLogs] = useState([])
  const moveIntervalRef = useRef(null)
  const logCounterRef = useRef(0)
  const processedIdsRef = useRef(new Set())
  const capturedIdsRef = useRef(new Set())

  const generateUniqueId = useCallback(() => {
    logCounterRef.current += 1
    // Use performance.now() for higher precision and add random component for extra uniqueness
    return `${performance.now()}-${logCounterRef.current}-${Math.random().toString(36).substring(2, 9)}`
  }, [])

  const addLog = useCallback((type, message, imagePath) => {
    const now = new Date()
    const time = now.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    const id = generateUniqueId()
    setLogs((prev) => [{ id, type, message, time, imagePath }, ...prev].slice(0, 50))
  }, [generateUniqueId])

  const { isLoading } = useQuery({
    queryKey: ["yokai"],
    queryFn: async () => {
      const res = await fetch("/api/yokai")
      const data = await res.json()
      const parsed = YokaiListSchema.parse(data)
      return parsed
    },
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
  })

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
      if (event?.query.queryKey[0] === "yokai" && event.type === "updated") {
        const newData = event.query.state.data
        if (newData) {
          setYokaiList((prev) => {
            const existingIds = new Set(prev.map((y) => y.id))
            const newYokai = newData.filter((y) => !existingIds.has(y.id))
            // Count only active yokai (not dead or dissolving)
            const activeYokaiCount = prev.filter((y) => y.state !== "dead" && y.state !== "dissolving").length
            const maxYokaiOnScreen = 7
            const availableSlots = Math.max(0, maxYokaiOnScreen - activeYokaiCount)
            const yokaiToAdd = newYokai.slice(0, availableSlots)
            yokaiToAdd.forEach((y) => {
              addLog("spawn", `${y.name} обнаружен в секторе`, y.imagePath)
            })
            return [...prev, ...yokaiToAdd]
          })
        }
      }
    })
    return () => unsubscribe()
  }, [queryClient, addLog])

  useEffect(() => {
    moveIntervalRef.current = setInterval(() => {
      setYokaiList((prev) =>
        prev.map((y) => {
          if (y.state === "angry") {
            return {
              ...y,
              x: Math.max(8, Math.min(92, y.x + (Math.random() - 0.5) * 20 * y.speed)),
              y: Math.max(12, Math.min(88, y.y + (Math.random() - 0.5) * 20 * y.speed)),
            }
          }
          return y
        }),
      )
    }, 500)

    return () => {
      if (moveIntervalRef.current) clearInterval(moveIntervalRef.current)
    }
  }, [])

  useEffect(() => {
    const cleanup = setInterval(() => {
      setYokaiList((prev) => prev.filter((y) => y.state !== "dead"))
    }, 2000)
    return () => clearInterval(cleanup)
  }, [])

  const handleCapture = useCallback(
    (id, success) => {
      // Защита от двойного вызова
      if (processedIdsRef.current.has(id)) {
        return
      }
      processedIdsRef.current.add(id)
      
      setYokaiList((prev) => {
        const yokai = prev.find((y) => y.id === id)
        if (!yokai) return prev
        
        if (success) {
          // Проверяем, не был ли уже захвачен этот ёкай
          if (!capturedIdsRef.current.has(id)) {
            capturedIdsRef.current.add(id)
            addLog("capture", `${yokai.name} успешно пойман!`, yokai.imagePath)
            setCapturedCount((c) => c + 1)
          }
          setTimeout(() => {
            setYokaiList((p) => p.map((yokai) => (yokai.id === id ? { ...yokai, state: "dead" } : yokai)))
            processedIdsRef.current.delete(id)
          }, 1000)
          return prev.map((y) => (y.id === id ? { ...y, state: "dissolving" } : y))
        } else {
          addLog("angry", `${yokai.name} разъярён! Скорость увеличена!`, yokai.imagePath)
          setAngryCount((c) => c + 1)
          setTimeout(() => {
            processedIdsRef.current.delete(id)
          }, 100)
          return prev.map((y) =>
            y.id === id
              ? {
                  ...y,
                  state: "angry",
                  speed: Math.min(10, y.speed * 2 * 0.8), // Уменьшаем скорость на 20% после удвоения
                }
              : y,
          )
        }
      })
    },
    [addLog],
  )

  const activeCount = yokaiList.filter((y) => y.state === "idle" || y.state === "angry").length

  return {
    yokaiList,
    isLoading,
    activeCount,
    capturedCount,
    angryCount,
    logs,
    handleCapture,
  }
}


