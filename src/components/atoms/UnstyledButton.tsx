import { Box } from '@chakra-ui/react'
import { styled, Theme } from '../../styles/settings'

export default styled(Box)`
  border: none;
  background: none;
  transition: ${Theme.transitions.fast};
  cursor: pointer;
  // line-height: 0;
  outline: none;
  padding: 0 !important;
`
