import React from 'react'

import { Flex, Box } from '../elements'
import { styled, Theme, MediaQueries as Mq } from '../../styles/settings'

const BlogStyledFlex = styled(Flex)`
  flex-direction: column;
  flex: 1;
  align-items: center;
  margin: ${Theme.space[4]};
`

const BlogDetailBox = styled(Box)`
  display: grid;
  grid-gap: ${Theme.space[3]};
`

const BlogListBox = styled(Box)`
  grid-gap: ${Theme.space[4]};
  display: block;
  ${Mq.xs} {
    display: grid;
  }
  align-items: flex-start;
  justify-items: center;
  justify-content: space-between;
  grid-template-columns: auto auto;
`

export { BlogStyledFlex, BlogDetailBox, BlogListBox }
