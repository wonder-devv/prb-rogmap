import React, { useState, useContext, useEffect, useRef, useCallback } from 'react'
import { InstntImageProcessor } from '@instnt/instnt-react-js'
import { isMobile } from 'react-device-detect'
import { ApplicationContext } from '../../contexts/ApplicationContext'
import { styled, Theme } from '../../styles/settings'
import { Box, Flex, Image as VImage, Text } from '../elements'
import { DocumentTypes, DocVSteps, IDocumentData, IDocVFile } from '../../hooks/useDocV'
import { useTheme } from '../../hooks/useTheme'
import icons from '../icons'
import Icon from '../atoms/Icon'
import DocVUploadErrorModal from '../molecules/DocVUploadErrorModal'
import DocVCameraDeniedModal from '../molecules/DocVCameraDeniedModal'
import { isValidFile, scrollToTop, toggleIntercomIcon } from '../../utils/helpers'
import { InputProps } from '@chakra-ui/react'
import { TextProps } from '@chakra-ui/react'
import Compressor from 'compressorjs'

const MAX_FILE_SIZE_MB = 2
const ALLOWED_FILE_TYPES = /(jpg|jpeg)$/

interface IRadioInputProps extends InputProps {
  disabled?: boolean
  name?: DocumentTypes | string
  label: string
  checked?: boolean
}

interface CompressedFileData {
  name: string //'documentBackImage' | 'selfieImage' | 'documentFrontImage'
  file: File
}

const CustomInput = styled.input`
  cursor: pointer;
  margin-right: 1rem;
`

const FileUploadButton = styled(Flex)`
  cursor: pointer;
  width: 165px;
  height: 145px;
  border: 1px solid #36d4fb;
  border-radius: 6px;
`

const Spacer = styled(Flex)`
  width: 2px;
  height: 13px;
  background-color: #e7e7e7;
  border-radius: 6px;
`

const ImageWrapper = styled(Flex)`
  background-color: #e6e6e6;
  border-radius: 12px;
`

const BaseText: React.FC<TextProps> = ({ children, ...textProps }) => {
  const { fonts, fontSizes } = useTheme()
  return (
    <Text fontSize={fontSizes[2]} fontFamily={fonts.secondary} {...textProps}>
      {children}
    </Text>
  )
}

const RadioInput: React.FC<IRadioInputProps> = ({ disabled, checked, label, ...flexProps }) => {
  const iconType = !!disabled && !checked ? 'disabled' : !!checked ? 'checked' : 'unchecked'
  const { fonts } = useTheme()
  return (
    <Flex alignItems="center" mb={6} pb={1} {...flexProps}>
      <Icon icon={icons[`ic_radio_${iconType}`]} ignoreWrapper height={20} />
      <BaseText
        ml={4}
        pl="4px"
        style={{ cursor: 'pointer' }}
        fontFamily={[fonts.secondary_book, fonts.secondary]}
      >
        {label}
      </BaseText>
    </Flex>
  )
}

const ListItem = (text: string) => (
  <Flex alignItems="center" mb={2}>
    <Box
      mr={2}
      sx={{
        display: 'inline-block',
        width: 10,
        height: 10,
        borderRadius: '100%',
        background: Theme.colors.babyBlue,
      }}
    />
    <BaseText color="black">{text}</BaseText>
  </Flex>
)

const getDocType = (prevStep?: DocVSteps) =>
  prevStep === DocVSteps.UPLOAD_BACK
    ? 'documentBackImage'
    : prevStep === DocVSteps.UPLOAD_SELFIE
    ? 'selfieImage'
    : 'documentFrontImage'

const documentPreview = (documentData?: IDocumentData, canUseCapture?: boolean) => {
  const docType = getDocType(documentData?.prevStep)
  const document = documentData?.documents?.[docType] as IDocVFile
  return (
    <Flex key={document?.file?.lastModified} flexDirection="column" alignItems="center">
      <ImageWrapper
        justifyContent="center"
        mb={8}
        px={[4, 8]}
        py={[3, 6]}
        flex={0.5}
        maxWidth={736}
      >
        <VImage src={`${document?.base64}`} alt="" />
      </ImageWrapper>
      <BaseText mt={2} mb={4} pb={1} flex={1} textAlign="center" color="#434242">
        To {canUseCapture ? 'retake the picture,' : 'upload the picture again,'} go back; to
        proceed, click continue
      </BaseText>
    </Flex>
  )
}

const validateFile = async (file: File) => {
  try {
    return (
      !!(await isValidFile(file)) &&
      !!file?.name &&
      file?.name !== 'item' &&
      file?.size / 1024 / 1024 <= MAX_FILE_SIZE_MB &&
      file?.type.toLowerCase().match(ALLOWED_FILE_TYPES) &&
      file?.size > 0
    )
  } catch (_) {
    return false
  }
}

const ApplicationDocVerifySection: React.FC = () => {
  const windowCapture = (window as any)?.capture
  const [showUploadErrorModal, setShowUploadErrorModal] = useState<boolean>(false)
  const { colors, fonts, fontSizes } = useTheme()
  const [canUseCapture, setCanUseCapture] = useState(isMobile && !!windowCapture) //window.capture is set only when Instnt successfully initializes the framework)
  const [showCameraDeniedModal, setShowCameraDeniedModal] = useState(false)
  const [compressedFile, setCompressedFile] = useState<CompressedFileData>()
  const { documentData, docVHandler, ApplicantsIdRef } = useContext(ApplicationContext)
  const { step, documentType } = documentData ?? {}
  const ApplicantsId = ApplicantsIdRef.current
  const fileInputRef = useRef<any>()

  useEffect(() => {
    scrollToTop()
  }, [documentData?.step])

  useEffect(() => {
    setCanUseCapture(isMobile && !!windowCapture)
  }, [windowCapture])

  useEffect(() => {
    const checkFiles = async () => {
      const file = compressedFile?.file
      if (!file) return
      const isValidFile = await validateFile(file)
      if (!isValidFile) {
        fileInputRef.current.value = '' //Incase the same file is uploaded a second time, it will properly show the error modal (otherwise wont fire onChange)
        setShowUploadErrorModal(true)
        return
      }
      return docVHandler({
        action: 'upload_file',
        value: {
          inputName: compressedFile?.name,
          file,
          ApplicantsId,
          type: getDocType(documentData?.prevStep),
        },
      })
    }
    !!compressedFile?.file && checkFiles()
  }, [compressedFile?.file])

  const changeDocType = (name: DocumentTypes) => docVHandler({ action: 'change_type', value: name })

  const uploadDocFile: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
    const file = event?.target?.files?.[0]
    if (!file) return
    if (
      file?.size / 1024 / 1024 <= MAX_FILE_SIZE_MB &&
      file?.type.toLowerCase().match(ALLOWED_FILE_TYPES)
    ) {
      setCompressedFile({ name: event.target.name, file })
    } else {
      new Compressor(file, {
        quality: 0.6, // 60% of its original quality - its not recommended to go below 0.6.
        mimeType: 'image/jpeg',
        convertTypes: ['image.jpg', 'image/png', 'image/webp'],
        success: (res) => {
          setCompressedFile({
            name: event.target.name,
            file: new File([res], file.name, { type: res.type }),
          })
        },
        error(err) {
          fileInputRef.current.value = ''
          setShowUploadErrorModal(true)
          return
        },
      })
    }
  }

  const textWithSpacer = (text: string, spacer: boolean = true) => (
    <>
      <BaseText fontFamily={[fonts.secondary_book, fonts.secondary]}>{text}</BaseText>
      {!!spacer ? <Spacer alignSelf="center" my={3}></Spacer> : null}
    </>
  )

  const enableCapture = () => {
    navigator.mediaDevices
      .getUserMedia({ audio: false, video: true })
      .then(function (stream) {
        toggleIntercomIcon({ show: false })
        docVHandler({ action: 'enable_capture' })
      })
      .catch(function (err) {
        setShowCameraDeniedModal(true)
      })
  }

  const closeModal = () => {
    ;(window as any).capture = null
    setCanUseCapture(false)
    setShowCameraDeniedModal(false)
  }

  return (
    <>
      {step === DocVSteps.START ? (
        <>
          <Flex maxWidth={[320, 500]} mt={3} mb={8}>
            <BaseText textAlign="center" fontFamily={[fonts.secondary_book, fonts.secondary]}>
              As an added layer of security, we need to verify your identity before approving your
              application
            </BaseText>
          </Flex>
          <Icon icon={icons['ic_user_blue']} ignoreWrapper />
          <Text
            color={colors.black}
            textAlign="center"
            fontSize={fontSizes[3]}
            fontFamily={fonts.tertiary}
            mb={8}
          >
            The steps are as follows
          </Text>
          <Flex flexDirection="column" alignItems="center" mb={10}>
            {textWithSpacer('Capture photos of your ID')}
            {textWithSpacer('Submit')}
            {textWithSpacer('Verify', false)}
          </Flex>
        </>
      ) : step === DocVSteps.SELECT_DOC_TYPE ? (
        <Flex flexDirection="column" mt={8} mb={14}>
          <RadioInput
            checked={documentType === 'License'}
            disabled={!!documentType}
            onClick={() => changeDocType('License')}
            name="License"
            label="Driver's license or ID card"
          />
          <RadioInput
            checked={documentData?.documentType === 'PassportBook'}
            disabled={!!documentData?.documentType}
            onClick={() => changeDocType('PassportBook')}
            name="PassportBook"
            label="Passport book"
          />
          <RadioInput
            checked={documentData?.documentType === 'PassportCard'}
            disabled={!!documentData?.documentType}
            onClick={() => changeDocType('PassportCard')}
            name="PassportCard"
            label="Passport card"
          />
        </Flex>
      ) : [DocVSteps.UPLOAD_FRONT, DocVSteps.UPLOAD_BACK, DocVSteps.UPLOAD_SELFIE].includes(
          step,
        ) ? (
        <Flex flexDirection="column" mt={2} maxWidth={325}>
          {canUseCapture && !!documentData?.captureEnabled ? (
            <InstntImageProcessor
              documentType={documentData?.documentType ?? 'License'}
              documentSide={
                documentData?.step === DocVSteps.UPLOAD_SELFIE
                  ? ''
                  : documentData?.step === DocVSteps.UPLOAD_BACK
                  ? 'Back'
                  : 'Front'
              }
              captureMode="Auto"
              autoUpload={false}
              captureFrameworkDebug
            />
          ) : null}
          <BaseText color={colors.black} textAlign="center" mb={8} pb={1}>
            {step === DocVSteps.UPLOAD_SELFIE
              ? canUseCapture
                ? 'Please take a photo of yourself.'
                : 'Please upload a recent photo of yourself, not older than 6 months.'
              : `Please ${canUseCapture ? 'scan' : 'upload'} the ${
                  step === DocVSteps.UPLOAD_BACK ? 'back' : 'front'
                } of your ${
                  documentData?.documentType === 'PassportBook'
                    ? 'passport book'
                    : documentData?.documentType === 'PassportCard'
                    ? 'passport card'
                    : `driver's license or ID card`
                }`}
          </BaseText>
          <Flex justifyContent="center" onClick={() => fileInputRef.current?.click?.()}>
            <FileUploadButton
              alignItems="center"
              justifyContent="center"
              flexDirection="column"
              onClick={() => (canUseCapture ? enableCapture() : null)}
            >
              <Icon
                icon={icons[canUseCapture ? 'ic_scan' : 'ic_upload']}
                ignoreWrapper
                height={52}
              />
              <Text fontSize={fontSizes[1]} color={colors.black}>
                {step === DocVSteps.UPLOAD_SELFIE
                  ? (canUseCapture ? 'Take' : 'Upload') + ' photo'
                  : (canUseCapture ? 'Scan' : 'Upload') + ' document'}
              </Text>

              {!canUseCapture ? (
                <CustomInput
                  ref={fileInputRef}
                  type="file"
                  accept=".jpeg,.jpg"
                  name={
                    step === DocVSteps.UPLOAD_SELFIE
                      ? 'selfieImage'
                      : step === DocVSteps.UPLOAD_BACK
                      ? 'documentBackImage'
                      : 'documentFrontImage'
                  }
                  onChange={uploadDocFile}
                  hidden
                />
              ) : null}
            </FileUploadButton>
          </Flex>
          {!canUseCapture ? (
            <Flex justifyContent="center">
              <Text
                maxWidth={200}
                pt={1}
                my={4}
                fontFamily={fonts.secondary}
                fontSize={fontSizes[0]}
                textAlign="center"
              >
                We support images in JPEG format not exceeding 2MB.
              </Text>
            </Flex>
          ) : null}
          <DocVUploadErrorModal open={showUploadErrorModal} setOpen={setShowUploadErrorModal} />
          <DocVCameraDeniedModal open={showCameraDeniedModal} closeModal={closeModal} />
        </Flex>
      ) : step === DocVSteps.REVIEW_DOCUMENTS ? (
        <Flex justifyContent="center" alignItems="center" flexDirection="column">
          <BaseText
            color="black"
            maxWidth={540}
            textAlign="center"
            fontSize={fontSizes[3]}
            mb={[2, 4]}
            pb={1}
          >
            Please review your picture and proceed.
          </BaseText>
          <Flex flexDirection="column" mb={8}>
            {ListItem('Full document image is visible.')}
            {ListItem('Text in the document is clear and readable.')}
            {ListItem('No glare or shadow.')}
          </Flex>
          {documentPreview(documentData, canUseCapture)}
        </Flex>
      ) : null}
    </>
  )
}

export default ApplicationDocVerifySection
