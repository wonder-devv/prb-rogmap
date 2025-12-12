import { FlexProps } from '@chakra-ui/react'
import { styled, Theme } from '../../styles/settings'

import { Flex } from '../elements'

interface ILineItemProps extends FlexProps {
  hasBorderTop?: boolean
  borderColor?: string
}

export default styled(Flex)<ILineItemProps>`
  border-bottom: 1px solid ${Theme.colors.mediumGrey};
  border-top: ${(props) => (props.hasBorderTop ? `1px solid ${Theme.colors.mediumGrey}` : 'none')};
  padding-top: 10px;
  padding-bottom: 10px;
`
