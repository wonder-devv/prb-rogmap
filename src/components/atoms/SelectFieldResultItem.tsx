import { BoxProps } from '@chakra-ui/react'

import { styled } from '../../styles/settings'
import { useTheme } from '../../hooks/useTheme'

import { Box, Text } from '../elements'
import { MouseEvent, TouchEvent } from 'react'

interface IContainerProps extends BoxProps {
  hasBorder?: boolean
}

interface IResultItemProps extends IContainerProps {
  resultText: string
  onMouseDown?: (e: MouseEvent) => void
  onMouseUp?: (e: MouseEvent) => void
  onTouchStart?: (e: TouchEvent) => void
  onTouchEnd?: (e: TouchEvent) => void
  onMouseLeave?: (e: MouseEvent) => void
}

const Container = styled(Box)<IContainerProps>`
  border-bottom: ${(props) => (props.border ? '1px solid #D9D9D9' : 'none')};
  cursor: pointer;
`

const SelectFieldResultItem: React.FC<IResultItemProps> = ({
  hasBorder,
  resultText,
  ...boxProps
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Container py={2} hasBorder={hasBorder} {...boxProps}>
      <Text
        fontSize={fontSizes[2]}
        fontFamily={fonts.secondary}
        color={colors.fontPrimary}
        pl={3}
        fontWeight={300}
      >
        {resultText}
      </Text>
    </Container>
  )
}

export default SelectFieldResultItem
