import React, { useEffect } from 'react'
import ReactGA from 'react-ga'
import ApplicationSection from '../../templates/ApplicationSection'
import PlaidLink from '../../atoms/PlaidLink'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import PoweredByPlaid from '../../molecules/PoweredByPlaid'
import ApplicationRequestInfoSection from '../ApplicationRequestInfoSection'
import { Flex } from '../../elements'

const Plaid: React.FC = () => {
  useEffect(() => {
    ReactGA.event({
      category: 'Application Plaid',
      label: 'Plaid - Landing page',
      action: '',
    })
  }, [])

  return (
    <ApplicationSection onSubmitText="" onSubmit={() => {}} hideButton>
      <Flex mt={[0, 0, 26]} flexDirection="column">
        <ApplicationSectionHeader
          title="We need a little more information."
          textAlign={['left', 'center']}
        />
        <ApplicationRequestInfoSection key="request_information" />
        <PlaidLink />
        <PoweredByPlaid />
      </Flex>
    </ApplicationSection>
  )
}

export default Plaid
