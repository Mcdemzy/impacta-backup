import { useEffect, useState } from 'react'

export function useDelayedFlag(delayMs = 500): boolean {
  const [flag, setFlag] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setFlag(false), delayMs)
    return () => clearTimeout(t)
  }, [delayMs])
  return flag
}