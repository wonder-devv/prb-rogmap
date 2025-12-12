import React, { ReactNode } from 'react'
import { Image } from '../../elements'
import Link from '../../atoms/Link'

interface ISocialIcon {
  children?: ReactNode
  link: string
  image: string
}
const SocialIcon: React.FC<ISocialIcon> = ({ link, image }) => {
  return (
    <Link mr="12px" externalLink={link}>
      <Image src={image} width="16px" height="16px" />
    </Link>
  )
}

export default SocialIcon
