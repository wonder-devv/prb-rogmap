import React from 'react'

import { Text } from '../elements'
import AnimatedCheckMark from '../organisms/AnimatedCheckMark'
import SubText from '../atoms/SubText'
import { useTheme } from '../../hooks/useTheme'

import { Maybe } from '../../types'
import { ResponsiveValue, Theme, TLengthStyledSystem } from 'styled-system'
import { TextProps } from '@chakra-ui/react'

interface IApplicationSectionHeaderProps extends TextProps {
  title: string
  subtext?: string
  textAlign?: ResponsiveValue<any, Required<Theme<TLengthStyledSystem>>> | undefined
  animateCheck?: Maybe<boolean>
}

const ApplicationSectionHeader: React.FC<IApplicationSectionHeaderProps> = ({
  title,
  subtext,
  textAlign = ['center', 'center', 'center'],
  animateCheck,
  ...textProps
}) => {
  const { colors, fonts } = useTheme()
  return (
    <React.Fragment>
      <Text
        id="Current_Section_Title"
        textAlign={textAlign}
        style={{ position: 'relative' }}
        mb={[3, 4]}
        fontSize="32px"
        fontFamily={fonts.tertiary}
        color={colors.black}
        {...textProps}
      >
        {animateCheck !== null && animateCheck !== undefined ? (
          <AnimatedCheckMark open={animateCheck} />
        ) : null}
        {title}
      </Text>
      {!!subtext && <SubText>{subtext}</SubText>}
    </React.Fragment>
  )
}

export default ApplicationSectionHeader
