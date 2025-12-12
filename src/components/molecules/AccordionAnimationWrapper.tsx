import React from 'react'
import { AnimatePresence, HTMLMotionProps, motion } from 'framer-motion'

export interface IAccordionAnimationWrapperProps extends HTMLMotionProps<'div'> {
  open: boolean
  baseDuration?: number
}

const baseVariants = {
  open: { opacity: 1, height: 'auto' },
  collapsed: { opacity: 0, height: 0 },
}

export const baseTransitions = { duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }

const AccordionAnimationWrapper: React.FC<IAccordionAnimationWrapperProps> = ({
  open,
  variants,
  transition,
  children,
  baseDuration = 0.8,
  ...rest
}) => {
  let transitions = { ...baseTransitions, duration: baseDuration }
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          initial="collapsed"
          animate="open"
          exit="collapsed"
          variants={variants ?? baseVariants}
          transition={transition ?? transitions}
          {...rest}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default AccordionAnimationWrapper
