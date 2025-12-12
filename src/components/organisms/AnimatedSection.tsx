import React from 'react'
import { TextProps } from '@chakra-ui/react'
import { Variants } from 'framer-motion'
import AccordionAnimationWrapper, {
  IAccordionAnimationWrapperProps,
} from '../molecules/AccordionAnimationWrapper'
import SectionConnector from '../molecules/SectionConnector'

export interface IAnimatedSectionProps extends IAccordionAnimationWrapperProps {
  text?: string
  textProps?: TextProps
  variants?: Variants
}

const AnimatedSection: React.FC<IAnimatedSectionProps> = ({
  open,
  text,
  textProps,
  variants,
  baseDuration,
  children,
}) => {
  return (
    <React.Fragment>
      {!!text ? <SectionConnector text={text} textProps={textProps} /> : null}
      <AccordionAnimationWrapper open={open} variants={variants} baseDuration={baseDuration}>
        {children}
      </AccordionAnimationWrapper>
    </React.Fragment>
  )
}

export default AnimatedSection
