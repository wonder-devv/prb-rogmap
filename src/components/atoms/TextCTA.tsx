import React from 'react'
import { TextProps } from '@chakra-ui/react'

import { useTheme } from '../../hooks/useTheme'

import { Box, Flex, Text } from '../elements'
import UnstyledButton from './UnstyledButton'
import Icon from '../atoms/Icon'
import icons from '../icons'

interface ITextCTAProps extends TextProps {
  onClick: () => void
}

const TextCTA: React.FC<ITextCTAProps> = ({ onClick, ...textProps }) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <UnstyledButton mx="auto" mb={3} onClick={onClick}>
      <Flex justifyContent="center" alignItems="center">
        <Text
          ml={1}
          fontFamily={fonts.secondary}
          color={colors.fontPrimary}
          fontWeight={300}
          fontSize={fontSizes[2]}
          {...textProps}
        />
        <Box ml={1}>
          <Icon icon={icons['ic_arrow_right_grey']} ignoreWrapper />
        </Box>
      </Flex>
    </UnstyledButton>
  )
}

export default TextCTA
