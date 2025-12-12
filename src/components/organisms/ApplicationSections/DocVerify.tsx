import React, { useContext, useEffect } from 'react'
import ApplicationSection from '../../templates/ApplicationSection'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import ApplicationDocVerifySection from '../ApplicationDocVerifySection'
import { ApplicationContext } from '../../../contexts/ApplicationContext'
import { allDocumentsUploaded, DocumentTypes, DocVSteps } from '../../../hooks/useDocV'
import { Flex } from '../../elements'
import ReactGA from 'react-ga'
import { isMobile } from 'react-device-detect'

const docTypeLabels: Record<DocumentTypes, string> = {
  License: `Driver's license`,
  PassportBook: 'Passport book',
  PassportCard: 'Passport card',
}

const docVSteps: Record<DocVSteps, Record<string, string>> = {
  [DocVSteps.START]: {
    title: 'Identity verification',
  },
  [DocVSteps.SELECT_DOC_TYPE]: {
    title: `Choose the document you would like to ${isMobile ? 'use' : 'upload'}`,
  },
  [DocVSteps.UPLOAD_FRONT]: {
    title: `Driver's License`,
  },
  [DocVSteps.UPLOAD_BACK]: {
    title: `Driver's License`,
  },
  [DocVSteps.UPLOAD_SELFIE]: {
    title: 'Recent photo',
  },
  [DocVSteps.REVIEW_DOCUMENTS]: {
    title: `Review captured image`,
  },
}

const DocVerify: React.FC = () => {
  const {
    documentData,
    docVHandler,
    ApplicantsIdRef,
    submitInstntForm,
    setShowBackButton,
    setOnBackButtonClick,
    isDocVButtonDisabled,
    handleDocVBack,
  } = useContext(ApplicationContext)
  const { step, documentType } = documentData

  useEffect(() => {
    ReactGA.event({
      category: 'Application ID Verification',
      label: 'ID Verification - Steps page',
      action: '',
    })
  }, [])

  useEffect(() => {
    switch (documentData?.step) {
      case DocVSteps.SELECT_DOC_TYPE:
        ReactGA.event({
          category: 'Application ID Verification',
          label: 'ID Verification - Doc list',
          action: '',
        })
        break
      case DocVSteps.UPLOAD_BACK:
      case DocVSteps.UPLOAD_FRONT:
      case DocVSteps.UPLOAD_SELFIE:
        ReactGA.event({
          category: 'Application ID Verification',
          label: 'ID Verification - Upload',
          action: '',
        })
        break
      case DocVSteps.REVIEW_DOCUMENTS:
        ReactGA.event({
          category: 'Application ID Verification',
          label: 'ID Verification - Review Upload',
          action: '',
        })
        break

      default:
        break
    }
    setShowBackButton(documentData?.step !== DocVSteps.START)
  }, [documentData?.step, setShowBackButton])

  useEffect(() => {
    setOnBackButtonClick(() => handleDocVBack)
  }, [handleDocVBack, setOnBackButtonClick])

  const handleDocV = async () => {
    const action =
      documentData.step === DocVSteps.REVIEW_DOCUMENTS && allDocumentsUploaded(documentData)
        ? 'submit'
        : 'next_step'
    const result = await docVHandler({
      action,
      value: { ApplicantsId: action === 'submit' ? ApplicantsIdRef.current : null },
    })
    if (result?.authentication) await submitInstntForm()
  }
  const onUploadScreen = [
    DocVSteps.UPLOAD_FRONT,
    DocVSteps.UPLOAD_BACK,
    DocVSteps.UPLOAD_SELFIE,
  ].includes(documentData.step)
  return (
    <ApplicationSection
      onSubmitText="Continue"
      onSubmit={handleDocV}
      isButtonDisabled={isDocVButtonDisabled(documentData)}
      hideButton={onUploadScreen}
    >
      <Flex
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        mb={4}
        mt={[0, 0, 26]}
      >
        <ApplicationSectionHeader
          title={
            onUploadScreen
              ? step === DocVSteps.UPLOAD_SELFIE
                ? docVSteps[step].title
                : docTypeLabels[documentType!]
              : docVSteps[step!].title
          }
          animateCheck={null}
        />
        <ApplicationDocVerifySection />
      </Flex>
    </ApplicationSection>
  )
}

export default DocVerify
