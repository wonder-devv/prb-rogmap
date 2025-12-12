import React from 'react'
import Link from '../../atoms/Link'
import { Image } from '../../elements'

interface ISocialIcon {
  icon: string
  link: string
}

const SocialIcon: React.FC<ISocialIcon> = ({ icon, link }: ISocialIcon) => {
  return (
    <Link externalLink={link}>
      <Image height="16px" src={icon} />
    </Link>
  )
}

export default SocialIcon
