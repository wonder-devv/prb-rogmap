import React from 'react'
import EmailLanding from '../templates/EmailLanding'

const NotInterested: React.FC = () => {
  return (
    <EmailLanding
      title="Sorry to see you go."
      description="Thank you for getting back to us. We’re sorry to see you go."
      subText="Maybe someday, when the time is right, we’ll hear from you again."
    />
  )
}

export default NotInterested
