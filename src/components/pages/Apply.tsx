import React, { Fragment, useCallback, useContext, useEffect } from 'react'
import { InstntSignupProvider } from '@instnt/instnt-react-js'
import { ApplicationContext, sectionComponents, sections } from '../../contexts/ApplicationContext'
import { AuthContext } from '../../contexts/AuthContext'
import { Flex } from '../elements'
import ContentContainer from '../atoms/ContentContainer'
import VitalSpinner from '../atoms/VitalSpinner'
import ApplicationHeaderImage from '../molecules/ApplicationHeaderImage'
import GeneralErrorModal from '../molecules/GeneralErrorModal'
import { Prompt } from 'react-router-dom'

const Apply: React.FC = () => {
  const [abortController, setAbortController] = React.useState<AbortController>()
  const {
    formData,
    applicationLoading,
    currentSectionId,
    showErrorModal,
    setShowErrorModal,
    showErrorModalWithRetry,
    setShowBackButton,
    setApplicationLoading,
    instntEventHandler,
    errorModalRetryData,
    redirectData,
    instntInitAttempts,
  } = useContext(ApplicationContext)
  const { appAccessToken, getApplicationToken } = useContext(AuthContext)
  const SectionComponent = !!redirectData?.storedFormData
    ? sectionComponents[sections.BANKING_HISTORY]
    : sectionComponents[currentSectionId]

  const getAppToken = useCallback(async () => {
    try {
      setApplicationLoading(true)
      await getApplicationToken(abortController, setAbortController)
      setApplicationLoading(false)
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') {
        return
      }
      setApplicationLoading(false)
      showErrorModalWithRetry({
        open: true,
        func: () => getAppToken(),
        onCancel: () => getAppToken(),
      })
    }
  }, [abortController, getApplicationToken, setApplicationLoading, showErrorModalWithRetry])

  useEffect(() => {
    if (!appAccessToken && !errorModalRetryData.open) {
      getAppToken()
    }
  }, [appAccessToken, errorModalRetryData.open, getAppToken])

  useEffect(() => {
    setApplicationLoading(true)
    // Turn back button off when application is unmounted
    window.addEventListener('beforeunload', alertUser)
    // window.addEventListener('unload', handleUnload)
    return () => {
      window.removeEventListener('beforeunload', alertUser)
      // window.removeEventListener('unload', handleUnload)
      setShowBackButton(false)
      // handleUnload()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const alertUser = (e: BeforeUnloadEvent) => {
    e.preventDefault()
    e.returnValue = ''
  }

  const formHasData =
    Object.keys(formData).filter((key) => (key === 'employment' ? false : !!(formData as any)[key]))
      ?.length > 1

  return (
    <Fragment>
      <Prompt when={formHasData} message={() => 'Changes you made may not be saved.'} />
      <VitalSpinner show={applicationLoading} ease />
      <GeneralErrorModal
        open={showErrorModal}
        setOpen={setShowErrorModal}
        retryData={errorModalRetryData}
      />
      <ContentContainer>
        <Flex flexDirection="column" flex={1}>
          <ApplicationHeaderImage step={currentSectionId} />
          <InstntSignupProvider
            key={'instnt-signup-provider-' + instntInitAttempts}
            serviceURL={process.env.REACT_APP_INSTNT_SANDBOX_API_URL!}
            formKey={
              process.env.REACT_APP_USE_OTP === 'true'
                ? process.env.REACT_APP_INSTNT_SANDBOX_FORM_ID_OTP!
                : process.env.REACT_APP_INSTNT_SANDBOX_FORM_ID!
            }
            sandbox
            onEvent={instntEventHandler}
          >
            <SectionComponent />
          </InstntSignupProvider>
        </Flex>
      </ContentContainer>
    </Fragment>
  )
}

export default Apply
