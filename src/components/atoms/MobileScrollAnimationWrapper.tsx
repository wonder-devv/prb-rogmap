import React, { ReactNode } from 'react'

import ScrollAnimation from 'react-animate-on-scroll'

interface IMobileScrollAnimationWrapperProps {
  animation?: string
  children: ReactNode
  delay?: number
  offset?: number
}

const MobileScrollAnimationWrapper: React.FC<IMobileScrollAnimationWrapperProps> = ({
  animation = 'fadeInUp',
  children,
  delay = 300,
  offset = 150,
}) => {
  return (
    <ScrollAnimation
      animateIn={animation}
      animateOnce
      delay={delay}
      offset={offset}
      style={{ width: '100%', transitionTimingFunction: 'cubic-bezier(0.5, 1, 0.89, 1)' }}
    >
      {children}
    </ScrollAnimation>
  )
}

export default MobileScrollAnimationWrapper
