import { Box } from '../../elements'
import { styled, MediaQueries as Mq } from '../../../styles/settings/theme'

export default styled(Box)`
  width: 320px;

  ${Mq.xxs} {
    padding-left: 32px;
    padding-right: 32px;
    width: 100%;
  }
`
