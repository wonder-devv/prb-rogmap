import { styled, Theme } from '../../styles/settings'

import { Box } from '../elements'

export default styled(Box)`
  position: absolute;
  width: 100%;
  min-height: 100px;
  height: max-content;
  background: ${Theme.colors.offWhite};
  box-sizing: border-box;
  top: 100%;
  border-radius: 0 0 12px 12px;
  z-index: 5;
  border: 1px solid ${Theme.colors.mediumGrey};
  border-top: none;

  &:before {
    content: '';
    border: 1px solid ${Theme.colors.mediumGrey};
    height: 13px;
    width: 100%;
    position: absolute;
    top: -13px;
    border-top: none;
    border-bottom: none;
    left: -1px;
  }
`
