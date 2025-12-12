import React from 'react'
import { BoxProps } from '@chakra-ui/react'

import { Box } from '../../elements'

interface IProps extends BoxProps {
  reverse?: boolean
  verticalPosition: number
  horizontalPosition?: number
}

const HomepageWebSectionSummaryWrapper: React.FC<IProps> = ({
  reverse,
  verticalPosition,
  horizontalPosition = 65,
  ...rest
}) => {
  const padding = [0, 0, 0, 3, 5, 8]
  const horizontalPositions = [
    'auto',
    'auto',
    'auto',
    'auto',
    'auto',
    'auto',
    'auto',
    `${horizontalPosition}vw`,
  ]
  return (
    <Box
      pl={reverse ? 0 : padding}
      pr={reverse ? padding : 0}
      sx={{
        position: 'absolute',
        top: `${verticalPosition}%`,
        transform: `translateY(-${verticalPosition}%)`,
        left: reverse ? horizontalPositions : 'auto',
        right: reverse ? 'auto' : horizontalPositions,
      }}
      {...rest}
    />
  )
}

export default HomepageWebSectionSummaryWrapper
