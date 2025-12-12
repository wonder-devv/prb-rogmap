import React from 'react'

import { Flex, Text } from '../elements'
import { useTheme } from '../../hooks/useTheme'

import ArrowButton from './ArrowButton'
import Tooltip from '../atoms/ToolTip'

interface ICalculatorControlBlockProps {
  label?: string
  onLeftClick: () => void
  onRightClick: () => void
  tooltipMessage?: string
  value: number
  responsiveFontSize?: boolean
}

const CalculatorControlBlock: React.FC<ICalculatorControlBlockProps> = ({
  label,
  onLeftClick,
  onRightClick,
  tooltipMessage,
  value,
  responsiveFontSize,
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Flex px={[2, 3, 4]} py={2} justifyContent="center" alignItems="center" flexDirection="column">
      <Flex alignItems="center">
        <ArrowButton direction="left" onClick={onLeftClick} />
        {responsiveFontSize ? (
          <Text
            mx={8}
            fontSize={[fontSizes[4], fontSizes[4], fontSizes[4], fontSizes[8]]}
            fontWeight="600"
          >
            {value}
          </Text>
        ) : (
          <Text mx={8}>
            <h1>{value}</h1>
          </Text>
        )}

        <ArrowButton direction="right" onClick={onRightClick} />
      </Flex>
      {label && (
        <Flex alignItems="center">
          <Text color={colors.black} fontFamily={fonts.secondary} fontSize={fontSizes[2]} mb="4px">
            {label}
          </Text>

          {tooltipMessage && <Tooltip message={tooltipMessage} label={label} />}
        </Flex>
      )}
    </Flex>
  )
}

export default CalculatorControlBlock
