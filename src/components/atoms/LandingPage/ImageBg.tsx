import { FlexProps } from '@chakra-ui/react'
import { styled, MediaQueries as Mq } from '../../../styles/settings'
import { Flex } from '../../elements'

interface ITypes extends FlexProps {
  image: string
}

export default styled(Flex)<ITypes>`
  flex-direction: column;
  background-image: none;
  ${Mq.lg} {
    background-image: url(${(props) => props.image});
    background-repeat: no-repeat;
    background-position: top right;
    background-size: contain;
  }
`
