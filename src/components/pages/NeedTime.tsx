import React from 'react'
import EmailLanding from '../templates/EmailLanding'

const NeedTime: React.FC = () => {
  return (
    <EmailLanding
      title="We’ll get back to you."
      description="There’s no rush."
      subText="We’ll follow up with you in 30 days to see if you’d still like to apply for VITAL Card."
    />
  )
}

export default NeedTime
