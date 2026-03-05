import { useState, useCallback } from 'react'

export function useToast() {
  const [toastMsg, setToastMsg] = useState('')

  const showToast = useCallback((message) => {
    setToastMsg(message)
    setTimeout(() => setToastMsg(''), 3100)
  }, [])

  return { toastMsg, showToast }
}
