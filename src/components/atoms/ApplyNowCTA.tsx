import React from 'react'

import { paths } from '../../utils/Routes'

import { Flex } from '../elements'
import Link from '../atoms/Link'

const ApplyNowCTA: React.FC<any> = ({ position }) => {
  return (
    <Flex marginTop={4} justifyContent={position || 'center'}>
      <Link width={265} height={58} path={paths.apply} button fontSize={20}>
        Apply now
      </Link>
    </Flex>
  )
}

export default ApplyNowCTA
