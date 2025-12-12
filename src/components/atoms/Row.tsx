import { MediaQueries as Mq, styled, Theme } from '../../styles/settings/theme'

import { Flex } from '../elements'

export default styled(Flex)`
  display: grid;
  grid-template-columns: 1fr;
  column-gap: ${Theme.space[2]};
  row-gap: 64px;
  width: 100%;
  margin-bottom: ${(props) => ((props.children as []).length ? undefined : 0)};
  padding-bottom: ${(props) => ((props.children as []).length ? undefined : 0)};

  ${Mq.sm} {
    grid-template-columns: repeat(${(props) => (props.children as []).length ?? 1}, 1fr);
  }
`
