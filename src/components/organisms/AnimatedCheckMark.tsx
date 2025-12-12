import React from 'react'
import { Flex } from '../elements'
import icons from '../icons'

import Icon from '../atoms/Icon'
import AccordionAnimationWrapper from '../molecules/AccordionAnimationWrapper'
import { styled } from '../../styles/settings'

interface IAnimatedCheckMarkProps {
  open: boolean
}

const Check = styled(Flex)`
  & svg {
    width: 20px;
    height: 16px;
    display: block;
  }
`

const AnimatedCheckMark: React.FC<IAnimatedCheckMarkProps> = ({ open }) => {
  return (
    <AccordionAnimationWrapper open={open}>
      <Check key="done_check" justifyContent="center">
        <Icon
          icon={icons['ic_check']}
          ignoreWrapper
          wrapperStyle={{ position: 'absolute', top: -32 }}
        />
      </Check>
    </AccordionAnimationWrapper>
  )
}

export default AnimatedCheckMark
