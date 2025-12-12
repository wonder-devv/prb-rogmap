import React from 'react'
import { Motion, spring } from 'react-motion'

import { formatMoney, formatNumber } from '../../utils/formatting'
import { useTheme } from '../../hooks/useTheme'

import { Flex, Text } from '../elements'
import Tooltip from '../atoms/ToolTip'

interface IStatBlockProps {
  amount: number
  border?: boolean
  isMonetaryValue?: boolean
  label: string
  tooltipMessage?: string
}

const CalculatorStatBlock: React.FC<IStatBlockProps> = ({
  amount,
  border,
  isMonetaryValue,
  label,
  tooltipMessage,
}) => {
  const { colors } = useTheme()
  return (
    <Motion
      defaultStyle={{ count: 0 }}
      style={{
        count: spring(amount, {
          stiffness: 100,
          damping: 20,
        }),
      }}
    >
      {(value) => (
        <Flex
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          py={3}
          width="50%"
          style={border ? { borderRight: '1px solid rgba(224, 224, 224, 0.72)' } : {}}
        >
          <Flex alignItems="center">
            <Text mr={!!tooltipMessage ? '4px' : 0}>
              <small>{label}</small>
            </Text>
            {tooltipMessage && <Tooltip message={tooltipMessage} label={label} />}
          </Flex>
          <Text color={isMonetaryValue ? colors.babyBlue : 'inherit'}>
            <h2>{isMonetaryValue ? formatMoney(value.count) : formatNumber(value.count)}</h2>
          </Text>
        </Flex>
      )}
    </Motion>
  )
}

export default CalculatorStatBlock
