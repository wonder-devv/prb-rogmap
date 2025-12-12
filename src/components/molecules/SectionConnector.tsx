import React from 'react'
import { Flex, Text } from '../elements'
import { useTheme } from '../../hooks/useTheme'
import { TextProps } from '@chakra-ui/react'

interface ISectionConnectorProps {
  text: string
  textProps?: TextProps
}

const SectionConnector: React.FC<ISectionConnectorProps> = ({ text, textProps = {} }) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <React.Fragment>
      <Flex
        alignSelf="center"
        mb={2}
        pb={2}
        mx="auto"
        style={{
          width: 2,
          height: 43,
          backgroundColor: '#E7E7E7',
          borderRadius: 6,
        }}
      ></Flex>
      <Text
        textAlign={['center', 'center', 'center']}
        mb={4}
        pb={0}
        fontSize={fontSizes[6]}
        fontFamily={fonts.tertiary}
        color={colors.black}
        {...textProps}
      >
        {text}
      </Text>
    </React.Fragment>
  )
}

export default SectionConnector
