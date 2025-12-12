import React, { useEffect, useRef, useState } from 'react'
import { ErrorModalRetry } from '../components/molecules/GeneralErrorModal'
import { Maybe } from '../types'
import { SetState } from '../types/aliases'
import { submitDocumentsToInstnt } from '../utils/api'
import { scrollToTop } from '../utils/helpers'

const { REACT_APP_INSTNT_SANDBOX_FORM_ID } = process.env
const INSTNT_FORM_KEY = REACT_APP_INSTNT_SANDBOX_FORM_ID

export type DocumentTypes = 'License' | 'PassportBook' | 'PassportCard'

export enum DocVSteps {
  START = 1,
  SELECT_DOC_TYPE,
  UPLOAD_FRONT,
  UPLOAD_BACK,
  UPLOAD_SELFIE,
  REVIEW_DOCUMENTS,
}

const { START, SELECT_DOC_TYPE, UPLOAD_FRONT, UPLOAD_BACK, UPLOAD_SELFIE, REVIEW_DOCUMENTS } =
  DocVSteps
export interface IDocVFile {
  file?: File
  base64: string
}

export interface IDocumentData {
  documentType?: DocumentTypes
  prevStep?: DocVSteps
  step: DocVSteps
  documents?: Record<string, IDocVFile | undefined | {}>
  captureEnabled: boolean
}

export type TDocVHandlerActions =
  | 'change_type'
  | 'next_step'
  | 'upload_file'
  | 'capture_file'
  | 'enable_capture'
  | 'disable_capture'
  | 'submit'
  | 'go_back'

interface IDocVHandlerProps {
  action: TDocVHandlerActions
  value?:
    | Record<
        string,
        string | Maybe<string> | React.ChangeEvent<HTMLInputElement> | File | undefined
      >
    | DocumentTypes
  instntEvent?: any
}

export type TDocVHandlerProps = ({
  action,
  value,
  instntEvent,
}: IDocVHandlerProps) => void | Promise<any>

const getNextStep = (documentData: IDocumentData) => {
  const nextStepsData: Record<DocVSteps, DocVSteps> = {
    [START]: SELECT_DOC_TYPE,
    [SELECT_DOC_TYPE]: UPLOAD_FRONT,
    [UPLOAD_FRONT]: REVIEW_DOCUMENTS,
    [UPLOAD_BACK]: REVIEW_DOCUMENTS,
    [UPLOAD_SELFIE]: REVIEW_DOCUMENTS,
    [REVIEW_DOCUMENTS]:
      documentData.prevStep === UPLOAD_SELFIE
        ? SELECT_DOC_TYPE
        : documentData.documentType === 'License'
        ? documentData.prevStep === UPLOAD_BACK
          ? UPLOAD_SELFIE
          : documentData.prevStep === UPLOAD_FRONT
          ? UPLOAD_BACK
          : UPLOAD_FRONT
        : UPLOAD_SELFIE,
  }
  return nextStepsData[documentData.step]
}

export const allDocumentsUploaded = (documentData: IDocumentData) => {
  const totalUploadedDocs = Object.keys(documentData?.documents ?? {}).length
  const numOfRequiredDocs = documentData?.documentType === 'License' ? 3 : 2
  return totalUploadedDocs === numOfRequiredDocs
}

const isDocVButtonDisabled = (documentData: IDocumentData, status: string) => {
  const noSelectedDocType =
    documentData.step === DocVSteps.SELECT_DOC_TYPE && !documentData?.documentType
  return (
    noSelectedDocType ||
    // ['upload', 'capture'].includes(documentData.step) ||
    (documentData.step === REVIEW_DOCUMENTS && status === 'submitting')
  )
}

const fileToBase64 = (file: File) => {
  return new Promise((resolve: (value: string) => void) => {
    let baseURL = ''
    let reader = new FileReader()

    // Convert the file to base64 text
    reader.readAsDataURL(file)

    reader.onload = () => {
      baseURL = reader.result as string
      resolve(baseURL)
    }
  })
}

//base64ToFile taken from Instnt's source code used for Document Upload
export const base64ToFile = (blob: Blob, instnttxnid: string, docSuffix: string) => {
  const fileName = instnttxnid + docSuffix + '.jpg'
  const file = new File([blob], fileName, {
    type: 'image/jpeg',
  })
  return file
}

//base64ToBlob taken from Instnt's source code used for Document Upload
const base64ToBlob = (base64: string, sliceSize = 512) => {
  const byteArrays = []
  const contentString = base64.split(',')[1]
  const mimeString = base64.split(',')[0].split(':')[1].split(';')[0]
  const byteCharacters = atob(contentString)

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize)
    const byteNumbers = new Array(slice.length)
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i)
    }
    const byteArray = new Uint8Array(byteNumbers)
    byteArrays.push(byteArray)
  }
  const blob = new Blob(byteArrays, { type: mimeString })
  return blob
}

export const useDocV = (
  instnt: any,
  setApplicationLoading: SetState<boolean>,
  showErrorModalWithRetry: ({ open, func }: ErrorModalRetry) => void,
) => {
  const [documentData, setDocumentData] = useState<IDocumentData>({
    step: START,
    documents: {},
    captureEnabled: false,
  }) //Document uploader object

  const [status, setStatus] = useState('idle')
  const didMount = useRef(false)

  useEffect(() => {
    if (!!didMount.current) setApplicationLoading(status !== 'idle')
    else didMount.current = true
  }, [status, setApplicationLoading])

  const handleDocVBack = React.useCallback(() => {
    switch (documentData?.step) {
      case DocVSteps.SELECT_DOC_TYPE:
        setDocumentData((st) => ({ ...st, step: START }))
        break
      case UPLOAD_FRONT:
        setDocumentData((st) => ({
          ...st,
          step: DocVSteps.SELECT_DOC_TYPE,
          documents: {},
          prevStep: START,
        }))
        break
      case UPLOAD_BACK:
        setDocumentData((st) => ({ ...st, step: REVIEW_DOCUMENTS, prevStep: UPLOAD_FRONT }))
        break
      case UPLOAD_SELFIE:
        setDocumentData((st) => ({
          ...st,
          step: REVIEW_DOCUMENTS,
          prevStep: documentData.documentType === 'License' ? UPLOAD_BACK : UPLOAD_FRONT,
        }))
        break
      case REVIEW_DOCUMENTS:
        setDocumentData((st) => ({
          ...st,
          step: [UPLOAD_FRONT, UPLOAD_BACK, UPLOAD_SELFIE].includes(st.prevStep!)
            ? st.prevStep!
            : DocVSteps.SELECT_DOC_TYPE,
          prevStep: [UPLOAD_BACK, UPLOAD_SELFIE].includes(st.prevStep!)
            ? REVIEW_DOCUMENTS
            : st.prevStep === UPLOAD_FRONT
            ? DocVSteps.SELECT_DOC_TYPE
            : START,
          documents:
            st.prevStep === UPLOAD_BACK
              ? { documentFrontImage: st.documents?.documentFrontImage }
              : st.prevStep === UPLOAD_SELFIE
              ? {
                  documentFrontImage: st.documents?.documentFrontImage,
                  documentBackImage: st.documents?.documentBackImage,
                }
              : {},
        }))
        break
      default:
        break
    }
  }, [documentData?.step, setDocumentData])

  const submitDocuments = async ({ ApplicantsId }: Record<string, string>) => {
    setStatus('submitting')
    try {
      const parsedFiles = Object.keys(documentData?.documents ?? {})?.map((doc) =>
        parseFileForS3(doc, (documentData?.documents?.[doc] as IDocVFile)?.base64!),
      )
      const data = await submitDocumentsToInstnt(
        instnt,
        documentData.documentType!,
        INSTNT_FORM_KEY!,
        parsedFiles,
        ApplicantsId,
      )
      if (!data?.authentication) {
        setStatus('idle')
        showErrorModalWithRetry({ open: true, func: () => submitDocuments({ ApplicantsId }) })
      }
      return data
    } catch (error) {
      console.log(error)
      showErrorModalWithRetry({ open: true, func: () => submitDocuments({ ApplicantsId }) })
      setStatus('idle')
    }
  }

  const changeDocType = (documentType: DocumentTypes) => {
    setDocumentData((st) => ({ ...st, documentType }))
  }

  const parseFileForS3 = (type: string, base64: string) => {
    const docSuffix = type === 'selfieImage' ? 'S' : type === 'documentBackImage' ? 'B' : 'F'
    const parsedFile = base64ToFile(base64ToBlob(base64), instnt?.instnttxnid, docSuffix)
    return { parsedFile, docSuffix }
  }

  const uploadDocFile = async (data: Record<string, string | File>) => {
    const file = data.file as File
    if (!!file) {
      // setStatus('uploading')
      try {
        const base64 = await fileToBase64(file)

        setDocumentData?.((st) => ({
          ...st,
          documents: {
            ...st.documents,
            [data.inputName as string]: { file, base64 },
          },
          prevStep: st.step,
          step: getNextStep(st),
        }))
        // setStatus('idle')
      } catch (err) {
        // setStatus('idle')
        console.log(err)
      }
    }
  }

  const uploadCaptureResult = async (data: Record<string, string>, instntEvent: any) => {
    if (!!data) {
      // setStatus('uploading')
      // const { documentSettings, captureResult } = instntEvent?.data ?? {}
      try {
        // instnt.uploadAttachment(documentSettings, captureResult, !documentSettings?.documentSide)
        setDocumentData((st) => ({
          ...st,
          documents: {
            ...st.documents,
            [data.type]: { base64: data.result },
          },
          prevStep: st.step,
          step: getNextStep(st),
          captureEnabled: false,
        }))
        // setStatus('idle')
      } catch (err) {
        // setStatus('idle')
        console.log(err)
      }
    }
  }

  const docVHandler: TDocVHandlerProps = async ({ action, value, instntEvent }) => {
    console.log({ action, value, instntEvent })
    switch (action) {
      case 'change_type':
        !!value && changeDocType(value as DocumentTypes)
        break
      case 'next_step':
        scrollToTop()
        setDocumentData((st) => ({ ...st, step: getNextStep(st), prevStep: st.step }))
        break
      case 'upload_file':
        !!value && uploadDocFile(value as Record<string, string | File>)
        break
      case 'capture_file':
        !!value && uploadCaptureResult(value as Record<string, string>, instntEvent)
        break
      case 'enable_capture':
        setDocumentData((st) => ({ ...st, captureEnabled: true }))
        break
      case 'disable_capture':
        setDocumentData((st) => ({ ...st, captureEnabled: false }))
        break
      case 'submit':
        return await submitDocuments(value as Record<string, string>)
      case 'go_back':
        handleDocVBack()
        break
      default:
        break
    }
  }

  return {
    documentData,
    setDocumentData,
    docVHandler,
    handleDocVBack,
    isDocVButtonDisabled: (documentData: IDocumentData) =>
      isDocVButtonDisabled(documentData, status),
  }
}
