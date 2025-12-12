import { styled, MediaQueries as Mq } from '../../../styles/settings'
import { Flex } from '../../elements'

export default styled(Flex)`
  max-width: 100%;
  flex-direction: column;
  align-self: center;
  ${Mq.md} {
    max-width: 1400px;
  }
`
