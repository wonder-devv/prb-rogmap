import React from 'react'

import { Flex, Text } from '../elements'
import { styled, Theme } from '../../styles/settings'

interface IProps {
  author: string
  date: string
  post?: any
}

const BlogText = styled(Text)`
  text-decoration: none;
  font-family: ${Theme.fonts.secondary};
  font-size: 16px;
  white-space: initial;
`

const BlogAuthorDate: React.FC<IProps> = ({ author, post, date }: IProps) => {
  return (
    <Flex flexDirection={'row'}>
      {!!post ? (
        <BlogText>{post.fields?.description}</BlogText>
      ) : (
        <>
          <BlogText>Author: </BlogText>
          <BlogText>{author} - </BlogText>
        </>
      )}
    </Flex>
  )
}

export default BlogAuthorDate
