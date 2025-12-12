import React, { useContext, useEffect } from 'react'
import ApplicationSection from '../../templates/ApplicationSection'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import ApplicationDeniedSection from '../ApplicationDeniedSection'
import { Flex } from '../../elements'
import { ApplicationContext } from '../../../contexts/ApplicationContext'

const Rejected: React.FC = () => {
  const { setShowBackButton } = useContext(ApplicationContext)

  useEffect(() => {
    setShowBackButton(false)
  }, [setShowBackButton])

  return (
    <ApplicationSection onSubmitText="" onSubmit={() => {}} hideButton>
      <Flex justifyContent="center">
        <ApplicationSectionHeader
          title="We are sorry that your application has not been approved...yet."
          animateCheck={null}
          textAlign="center"
          maxWidth={530}
        />
      </Flex>
      <ApplicationDeniedSection />
    </ApplicationSection>
  )
}

export default Rejected
