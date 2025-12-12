import React from 'react'
import { Flex, Image } from '../../elements'
import { HomepageHeaderLogo } from '../../../images'

const Header: React.FC = () => {
  return (
    <Flex>
      <Flex width={['140px', '140px', '140px', '140px', '140px', '210px', '210px']} height="100%">
        <Image src={HomepageHeaderLogo} />
      </Flex>
    </Flex>
  )
}

export default Header
