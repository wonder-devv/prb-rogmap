import React from 'react'

import icons from '../icons'

import { Flex } from '../elements'
import Icon from '../atoms/Icon'
import UnstyledButton from '../atoms/UnstyledButton'

type IArrowDirection = 'left' | 'right'

interface IArrowButtonProps {
  direction: IArrowDirection
  onClick: () => void
}

const ArrowButton: React.FC<IArrowButtonProps> = ({ direction, onClick }) => {
  return (
    <UnstyledButton onClick={onClick}>
      <Flex>
        <Icon
          icon={icons[direction === 'left' ? 'ic_arrow_left' : 'ic_arrow_right']}
          width={20}
          height={15}
        />
      </Flex>
    </UnstyledButton>
  )
}

export default ArrowButton
