import React from 'react'
import { LinkProps, Flex } from '@chakra-ui/react'

import { Box, Link } from '../elements'
import { styled, Theme } from '../../styles/settings'
import BlogTitle from './BlogTitle'
import BlogAuthorDate from './BlogAuthorDate'
import BlogImage from './BlogImage'
import BlogTags from './BlogTags'

interface IProps extends LinkProps {
  post: any
  className?: string
}

const BoxLink = styled(Link)`
  text-decoration: none;
  display: block;
  white-space: nowrap;
  text-overflow: ellipsis;
  // overflow: hidden;
  &:hover {
    color: inherit;
  }
`

const BoxItem = styled(Box)`
  display: grid;
  grid-gap: ${Theme.space[3]};
  align-items: center;
  justify-items: center;
  margin: 8px;
`

const BlogListItem = ({ post, ...rest }: IProps) => {
  return (
    <BoxItem key={post.sys.id}>
      <Flex flexDirection="column">
        <BoxLink href={'/blogs/' + post?.fields?.slug}>
          <Box
            sx={{
              display: 'grid',
              gridGap: 2,
              height: '100%',
            }}
          >
            <BlogTitle>{post?.fields?.title}</BlogTitle>
            <BlogAuthorDate
              post={post}
              author={post?.fields?.author?.fields?.name}
              date={post?.fields?.publishDate}
            />
            <BlogImage
              url={post?.fields?.heroImage?.fields?.file?.url}
              description={post?.fields?.heroImage?.fields?.description}
            />
          </Box>
        </BoxLink>
        <BlogTags>{post?.fields?.tags}</BlogTags>
      </Flex>
    </BoxItem>
  )
}

export default BlogListItem
