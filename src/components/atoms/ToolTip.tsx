import React, { Fragment, ReactNode } from 'react'
import ReactTooltip, { Place } from 'react-tooltip'

import { useTheme } from '../../hooks/useTheme'
import icons from '../icons'

import { Flex, Text } from '../elements'
import Icon from './Icon'

interface ITooltipProps {
  message: string
  label: string
  light?: boolean
  children?: ReactNode
  place?: Place
}

const Tooltip: React.FC<ITooltipProps> = ({ message, label, light, children, place }) => {
  const { colors } = useTheme()
  return (
    <Fragment>
      <span data-tip data-for={label} style={{ width: '30px', height: '30px' }}>
        <Flex justifyContent="center" alignItems="center" height="100%">
          {children ?? (
            <Icon icon={icons[light ? 'ic_tooltip' : 'ic_tooltip_dark']} height={14} width={15} />
          )}
        </Flex>
      </span>
      <ReactTooltip
        id={label}
        place={place ?? 'bottom'}
        effect="solid"
        class="tooltip"
        textColor={colors.fontTertiary}
        backgroundColor="white"
        border
        borderColor={colors.lightGrey}
      >
        <Text>{message}</Text>
      </ReactTooltip>
    </Fragment>
  )
}

export default Tooltip
