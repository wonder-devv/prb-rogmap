import { BoxProps, FlexProps } from '@chakra-ui/react'
import React from 'react'

import { styled } from '../../styles/settings'
import { useTheme } from '../../hooks/useTheme'

import { Box, Flex } from '../elements'

interface IContainerProps extends FlexProps {
  borderColor: string
}

const Container = styled(Flex)<IContainerProps>`
  height: 20px;
  align-items: center;
  border-style: solid;
  border-width: 1px;
  border-color: ${(props) => props.borderColor};
  box-shadow: inset 0 3px 4px rgba(0, 0, 0, 0.08);
  border-radius: 14px;
  max-width: 660px;
  width: 100%;
`

const Track = styled(Box)<ITrackProps>`
  height: 9px;
  width: ${(props) => props.percentCompleted}%;
  border-radius: inherit;
  transition: width 0.5s ease-in-out;
`

interface IProgressBarProps {
  completedAmount: number
}

interface ITrackProps extends BoxProps {
  percentCompleted: number
}

const ProgressBar: React.FC<IProgressBarProps> = ({ completedAmount }) => {
  const { colors } = useTheme()
  return (
    <Container
      backgroundColor={colors.lightGrey}
      borderColor={colors.mediumGrey}
      px={2}
      mb={[6, 6, 10]}
      mx="auto"
      id="Application_Progress_Bar"
    >
      <Track backgroundColor={colors.babyBlue} percentCompleted={completedAmount * 100} />
    </Container>
  )
}

export default ProgressBar
