import { Text } from '../../elements'
import { TextProps, forwardRef } from '@chakra-ui/react'
import { useTheme } from '../../../hooks/useTheme'

interface HeaderTextProps extends TextProps {
  ref?: React.RefObject<HTMLDivElement>
}

const HomepageHeaderText: React.FC<HeaderTextProps> = forwardRef(
  ({ children, ...rest }, textRef) => {
    const { colors, fonts } = useTheme()

    return (
      <Text
        color={colors.header}
        fontFamily={fonts.primary_medium}
        textTransform="uppercase"
        ref={textRef}
        {...rest}
      >
        {children}
      </Text>
    )
  },
)

export default HomepageHeaderText
