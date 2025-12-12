import React from 'react'
// import { LinkProps } from '@chakra-ui/react'

import { Flex, Link } from '../elements'
import { styled, Theme } from '../../styles/settings'
import { LinkProps } from '@chakra-ui/react'

interface IProps extends LinkProps {
  children: String[]
  className?: string
}

const TagLink = styled(Link)`
  text-decoration: none;
  font-family: ${Theme.fonts.secondary};
  font-size: ${Theme.fontSizes}[0];
`

const BlogTags = ({ children, ...rest }: IProps) => {
  return (
    <Flex alignItems="flex-end">
      <div className="tags">
        Tags:{' '}
        {children?.map?.((tag: String, idx) => (
          <span key={idx}>
            {' '}
            <TagLink {...rest}>{'#' + tag}</TagLink>
          </span>
        ))}
      </div>
    </Flex>
  )
}

export default BlogTags
