import React from 'react'
import { Flex, Image } from '../../elements'
import { HomepageHeaderLogo } from '../../../images'

const Header: React.FC = () => {
  return (
    <Flex mt={8}>
      <Image src={HomepageHeaderLogo} height="32px" />
    </Flex>
  )
}

export default Header
