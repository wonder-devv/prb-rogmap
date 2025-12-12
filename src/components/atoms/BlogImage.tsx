import React from 'react'

import { Flex, Image } from '../elements'
import { styled } from '../../styles/settings'
import { LinkProps } from '@chakra-ui/react'

interface IProps extends LinkProps {
  url: string
  description: string
  isPost?: boolean
}

const Img = styled(Image)`
  width: inherit;
`

const BlogImage: React.FC<IProps> = ({ url, description, isPost }: IProps) => {
  return (
    <Flex width="100%" justifyContent="center">
      <Img src={url} alt={description} maxWidth={!!isPost ? 'auto' : 250} />
    </Flex>
  )
}

export default BlogImage
