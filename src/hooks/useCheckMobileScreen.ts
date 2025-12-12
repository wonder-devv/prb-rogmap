import React, { useEffect, useState } from 'react'

const useCheckMobileScreen = (maxWidth?: number) => {
  const [width, setWidth] = useState(window.innerWidth)
  const handleWindowSizeChange = () => {
    setWidth(window.innerWidth)
  }

  useEffect(() => {
    window.addEventListener('resize', handleWindowSizeChange)
    return () => {
      window.removeEventListener('resize', handleWindowSizeChange)
    }
  }, [])

  return width <= (maxWidth ?? 640)
}

export default useCheckMobileScreen
