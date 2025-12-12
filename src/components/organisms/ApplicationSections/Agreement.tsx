import React, { useContext, useEffect, useState } from 'react'
import { useHistory } from 'react-router-dom'

import { ApplicationContext } from '../../../contexts/ApplicationContext'
import ApplicationSection from '../../templates/ApplicationSection'
import { Flex } from '../../elements'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import CaptchaButton from '../../molecules/CaptchaButton'

import AnimatedAgreementSection from '../AnimatedAgreementSection'
import ApplicationTermsSection from '../ApplicationTermsSection'
import ApplicationButton from '../../molecules/ApplicationButton'
import { scrollToTop } from '../../../utils/helpers'
import { AuthContext } from '../../../contexts/AuthContext'
import ReactGA from 'react-ga'

const Agreement: React.FC = () => {
  const history = useHistory()

  const { appAccessToken, getApplicationToken } = useContext(AuthContext)
  const { setOnBackButtonClick, setShowBackButton, submitInstntForm, setShowErrorModal } =
    useContext(ApplicationContext)
  const [topSectionDone, setTopSectionDone] = useState(false)
  const [captchaConfirmed, setCaptchaConfirmed] = useState(false)
  const [showAgreement, setShowAgreement] = useState(false)

  useEffect(() => {
    ReactGA.event({
      category: 'Application General',
      label: 'Agreement',
      action: '',
    })
  }, [])

  useEffect(() => {
    setShowBackButton(true)
  }, [setShowBackButton])

  useEffect(() => {
    if (topSectionDone) {
      setOnBackButtonClick(() => () => {
        setCaptchaConfirmed(false)
        setShowAgreement(false)
        setTopSectionDone(false)
      })
    } else {
      setOnBackButtonClick(null)
    }
    //  else {
    //   setOnBackButtonClick(() => () => {
    //     history.goBack()
    //     setShowBackButton(false)
    //   })
    // }
  }, [history, topSectionDone, setShowBackButton, setOnBackButtonClick])

  const acceptTerms = () => {
    scrollToTop()
    setTopSectionDone(true)
    setCaptchaConfirmed(false)
    setShowAgreement(false)
  }

  const nextSection = async () => {
    try {
      !appAccessToken && (await getApplicationToken())
    } catch (error) {
      setShowErrorModal(true)
      return
    }
    await submitInstntForm()
    setShowBackButton(false)
    setOnBackButtonClick(() => () => {})
  }

  const renderButtons = (onClick: () => void, buttonStyles?: Record<string, string | number>) => (
    <>
      <CaptchaButton setCaptchaConfirmed={setCaptchaConfirmed} />
      <ApplicationButton
        text="Agree"
        onClick={onClick}
        disabled={!captchaConfirmed && process.env?.REACT_APP_BYPASS_CAPTCHA !== 'true'}
        {...buttonStyles}
      />
    </>
  )

  return (
    <ApplicationSection onSubmitText="Agree" onSubmit={() => {}} hideButton>
      <Flex flexDirection="column">
        <ApplicationSectionHeader title="Cardmember agreement" animateCheck={topSectionDone} />
        <ApplicationTermsSection
          key="terms"
          acceptedCardAgreement={!!topSectionDone}
          showAgreement={showAgreement}
          setShowAgreement={setShowAgreement}
        />
        {!topSectionDone ? renderButtons(acceptTerms, { mb: 6 }) : null}
        <AnimatedAgreementSection
          open={topSectionDone}
          showAgreement={showAgreement}
          setShowAgreement={setShowAgreement}
        />
        {!!topSectionDone ? renderButtons(nextSection) : null}
      </Flex>
    </ApplicationSection>
  )
}

export default Agreement
