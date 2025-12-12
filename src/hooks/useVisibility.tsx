import { useRef, useEffect, useState } from 'react'
import { throttle } from 'lodash'

export default function useVisibility<Element extends HTMLElement>(
  offset: number = 0,
  throttleMilliseconds: number = 300,
): [Boolean, React.RefObject<Element | undefined>] {
  const [isVisible, setIsVisible] = useState(false)
  const currentElement = useRef<Element>()

  const onScroll = throttle(() => {
    if (!currentElement.current) {
      setIsVisible(false)
      return
    }
    const top = currentElement.current.getBoundingClientRect().top
    setIsVisible(top + offset >= 0 && top - offset <= window.innerHeight)
  }, throttleMilliseconds)

  useEffect(() => {
    document.addEventListener('scroll', onScroll, true)
    return () => document.removeEventListener('scroll', onScroll, true)
  })

  return [isVisible, currentElement]
}
