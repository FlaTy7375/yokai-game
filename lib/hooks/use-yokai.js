"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState, useCallback, useEffect, useRef } from "react"
import { YokaiListSchema } from "../schemas"
import { useEventContext } from "../context/event-context"

export function useYokai(currentEventParam = null) {
  const queryClient = useQueryClient()
  const [yokaiList, setYokaiList] = useState([])
  const [capturedCount, setCapturedCount] = useState(0)
  const [logs, setLogs] = useState([])
  const [selectedDistrict, setSelectedDistrict] = useState(null)
  const moveIntervalRef = useRef(null)
  const logCounterRef = useRef(0)
  const processedIdsRef = useRef(new Set())
  const capturedIdsRef = useRef(new Set())
  
  let contextEvent = null
  try {
    contextEvent = useEventContext()
  } catch (e) {
    // Контекст не доступен
  }
  const currentEvent = currentEventParam !== null ? currentEventParam : contextEvent

  const generateUniqueId = useCallback(() => {
    logCounterRef.current += 1
    return `${performance.now()}-${logCounterRef.current}-${Math.random().toString(36).substring(2, 9)}`
  }, [])

  const addLog = useCallback(
    (type, message, imagePath, threatLevel = null) => {
      const now = new Date()
      const time = now.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      const id = generateUniqueId()

      setLogs((prev) => {
        const alreadyExists = prev.some(
          (log) => log.type === type && log.message === message && log.imagePath === imagePath,
        )
        if (alreadyExists) {
          return prev
        }

        return [{ id, type, message, time, imagePath, threatLevel }, ...prev].slice(0, 50)
      })
    },
    [generateUniqueId],
  )

  const prevDistrictRef = useRef(selectedDistrict)
  const districtChangedRef = useRef(false)

  const angryCount = yokaiList.filter((y) => y.state === "angry").length

  useEffect(() => {
    if (prevDistrictRef.current !== null && prevDistrictRef.current !== selectedDistrict) {
      districtChangedRef.current = true
      setTimeout(() => {
        districtChangedRef.current = false
      }, 10000)
    }
    prevDistrictRef.current = selectedDistrict
  }, [selectedDistrict])

  const { isLoading } = useQuery({
    queryKey: ["yokai", selectedDistrict, currentEvent],
    queryFn: async () => {
      if (!selectedDistrict) return []
      const params = new URLSearchParams({
        district: selectedDistrict,
      })
      if (currentEvent) {
        params.append("currentEvent", currentEvent)
      }
      const res = await fetch(`/api/yokai?${params}`)
      const data = await res.json()
      const parsed = YokaiListSchema.parse(data)
      return parsed
    },
    enabled: !!selectedDistrict,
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
            const activeYokaiCount = prev.filter((y) => y.state !== "dead" && y.state !== "dissolving").length
            const maxYokaiOnScreen = currentEvent ? 12 : 7
            const availableSlots = Math.max(0, maxYokaiOnScreen - activeYokaiCount)
            const yokaiToAdd = newYokai.slice(0, availableSlots)
            yokaiToAdd.forEach((y) => {
              if (y.threatLevel === 6) {
                addLog("spawn", `⚡ СОБЫТИЕ: ${y.name} появился! Редчайшее существо обнаружено!`, y.imagePath, y.threatLevel)
              } else {
                addLog("spawn", `${y.name} обнаружен в секторе`, y.imagePath, y.threatLevel)
              }
            })
            return [...prev, ...yokaiToAdd]
          })
        }
      }
    })
    return () => unsubscribe()
  }, [queryClient, addLog, currentEvent])

  useEffect(() => {
    setYokaiList([])
  }, [selectedDistrict])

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
          if (y.state === "idle") {
            // Медленное блуждание по карте для спокойных ёкаев (чуть быстрее)
            const slowFactor = 4
            return {
              ...y,
              x: Math.max(8, Math.min(92, y.x + (Math.random() - 0.5) * slowFactor)),
              y: Math.max(12, Math.min(88, y.y + (Math.random() - 0.5) * slowFactor)),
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
            addLog("capture", `${yokai.name} успешно пойман!`, yokai.imagePath, yokai.threatLevel)
            setCapturedCount((c) => c + 1)
          }
          setTimeout(() => {
            setYokaiList((p) => p.map((yokai) => (yokai.id === id ? { ...yokai, state: "dead" } : yokai)))
            processedIdsRef.current.delete(id)
          }, 1000)
          return prev.map((y) => (y.id === id ? { ...y, state: "dissolving" } : y))
        } else {
          addLog("angry", `${yokai.name} разъярён! Скорость увеличена!`, yokai.imagePath, yokai.threatLevel)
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
    selectedDistrict,
    setSelectedDistrict,
    handleCapture,
  }
}



