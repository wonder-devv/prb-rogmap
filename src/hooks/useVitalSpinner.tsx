import { useEffect, useState } from 'react'
import { scrollToTop } from '../utils/helpers'

export const useVitalSpinner = (initialState = false, { withScroll = false }) => {
  const [showSpinner, setShowSpinner] = useState<boolean>(initialState)

  useEffect(() => {
    if (showSpinner) {
      document.body.style.overflow = 'hidden'
      !!withScroll && scrollToTop()
    } else {
      const docAny: any = document
      docAny.body.style.overflow = null
    }
  }, [showSpinner, withScroll])

  return [showSpinner, setShowSpinner] as const
}
