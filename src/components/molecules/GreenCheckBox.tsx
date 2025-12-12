import React from 'react'
import { useTheme } from '../../hooks/useTheme'
import { Box, Flex, Text } from '../elements'
import Icon from '../atoms/Icon'
import icons from '../icons'
import { FlexProps } from '@chakra-ui/react'

interface IGreenCheckBoxProps extends FlexProps {
  isChecked: boolean | string
  label: string
  onClick: () => void
}

const GreenCheckBox: React.FC<IGreenCheckBoxProps> = ({
  onClick,
  label,
  isChecked,
  ...flexStyles
}) => {
  const { fonts, fontSizes } = useTheme()

  return (
    <Flex
      style={{ userSelect: 'none', cursor: 'pointer' }}
      onClick={onClick}
      minWidth={['initial', 0]}
      alignItems={['start', 'center']}
      {...flexStyles}
    >
      <Box mr="12px" mt={['4px', 0]}>
        <Icon icon={icons[`ic_checkbox_green_${isChecked ? '' : 'un'}checked`]} ignoreWrapper />
      </Box>
      <Text fontSize={fontSizes[2]} fontFamily={fonts.secondary}>
        {label}
      </Text>
    </Flex>
  )
}

export default GreenCheckBox
