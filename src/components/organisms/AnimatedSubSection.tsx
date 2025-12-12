import React from 'react'
import { baseTransitions } from '../molecules/AccordionAnimationWrapper'
import AnimatedSection, { IAnimatedSectionProps } from './AnimatedSection'

const sectionVariants = {
  open: {
    opacity: 1,
    height: 'auto',
    transition: { ...baseTransitions, opacity: { delay: 0.1 } },
  },
  collapsed: {
    opacity: 0,
    height: 0,
    transition: { ...baseTransitions, opacity: { duration: 0.1, delay: 0 } },
  },
}

const AnimatedSubSection: React.FC<IAnimatedSectionProps> = ({
  open,
  text,
  textProps,
  children,
}) => {
  return (
    <AnimatedSection open={open} variants={sectionVariants} text={text} textProps={textProps}>
      {children}
    </AnimatedSection>
  )
}

export default AnimatedSubSection
