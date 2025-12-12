import React, { useContext, useEffect, useState } from 'react'

import {
  AppHeaderBase,
  AppHeaderBaseAlt,
  AppHeaderCardBlack,
  AppHeaderCardPink,
  AppHeaderCardSilver,
} from '../../images'
import {
  MediaQueries as Mq,
  MediaQueriesMax as MqM,
  styled,
  Theme,
} from '../../styles/settings/theme'
import icons from '../icons'
import Icon from '../atoms/Icon'

import { Box, Flex } from '../elements'
import { BoxProps } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { ApplicationContext, logoProgressValues, sections } from '../../contexts/ApplicationContext'
import { DocVSteps, IDocumentData } from '../../hooks/useDocV'
// import WhiteCircle from '../atoms/WhiteCircle'

const isAltStep = (step: sections) =>
  [sections.DOCUMENT_VERIFICATION, sections.BANKING_HISTORY].includes(step)

const calculateModifier = (step: DocVSteps) =>
  step === DocVSteps.UPLOAD_BACK ? 1 : step === DocVSteps.UPLOAD_SELFIE ? 2 : 0

const getProgressAmount = (props: ILogoProgressProps) => {
  const maxSize = 600 //The svg is 600 'units' around, not 360 like a typical circle
  let maxSteps = 5 //Personal Info, Income, Security, Terms, Approved/Denied
  let currentStep = props.progressStep
  if (props.progressStep === sections.DOCUMENT_VERIFICATION) {
    //Since REVIEW_DOCUMENTS appears multiple times, once after each upload step, we need to do some custom handling and add some
    //extra steps for wiggle room... Hence the '9' here. It is 9 and not 8 so that we can have some uncompleted space at the end before the final screen.
    //START, SELECT_TYPE, FRONT, REVIEW, (BACK, REVIEW,) SELFIE, REVIEW
    maxSteps = 9 //Can have it conditionally be 7 or 9 based on docType, but then have to adjust it to only apply AFTER doc type is chosen, so the progress isnt updating on change
    currentStep =
      props.documentData?.step === DocVSteps.REVIEW_DOCUMENTS
        ? props.documentData.prevStep! + calculateModifier(props.documentData?.prevStep!) + 1
        : props.documentData?.step! + calculateModifier(props.documentData?.step!)
    currentStep -= 1 //This is to start at empty and end at almost full
  }
  return props.progressStep === sections.BANKING_HISTORY //Plaid screen on figma shows an empty logo progress
    ? maxSize
    : [sections.APPROVED, sections.DENIED].includes(props.progressStep)
    ? 0
    : maxSize - (maxSize / maxSteps) * currentStep!
  //total   -     (increment       * progressAmt)  = currentProgress
  //The numbers go in reverse order. So 600 is empty, and 0 is full.
}

const upSlowFloatWithRotation = (rotation: string) => keyframes`
  0% {
    transform: translateY(0px) rotate(${rotation});
  }
  65% {
    transform: translateY(-10px) rotate(${rotation});
  }
  100% {
    transform: translateY(0px) rotate(${rotation});
  }
`

const Container = styled(Flex, {
  shouldForwardProp: (prop) => !['progressStep'].includes(prop as string),
})<ILogoProgressProps>`
  position: relative;
`

const BaseImage = styled.img<ILogoProgressProps>`
  z-index: 5;
  max-width: ${(props) => (isAltStep(props.progressStep) ? '365px' : '375px')};
  transition: ${Theme.transitions.slow};
  ${Mq.xs} {
    ${(props) =>
      isAltStep(props.progressStep)
        ? `
    position: absolute;
    top: -93px;
    left: -186px;`
        : ''}
    max-width: ${(props) => (isAltStep(props.progressStep) ? '465px' : '575px')};
  }

  animation: upSlowFloat 7s ease-in infinite;
`

const BlackCardImage = styled.img<ILogoProgressProps>`
  position: absolute;
  top: -65px;
  right: 7px;
  z-index: 4;
  transition: ${Theme.transitions.slow};
  width: 220px;
  transform: rotate(-2.79deg);

  ${Mq.xs} {
    top: -86px;
    right: 25px;
    width: 306px;
  }

  animation: ${upSlowFloatWithRotation('-2.79deg')} 7s ease-in infinite;
`

const PinkCardImage = styled.img<ILogoProgressProps>`
  position: absolute;
  top: -78px;
  left: -4px;
  z-index: 3;
  animation: ${upSlowFloatWithRotation('-5.28deg')} 7s ease-in infinite;
  transition: ${Theme.transitions.slow};
  width: 184px;
  transform: rotate(-5.28deg);

  ${Mq.xs} {
    top: -86px;
    left: 13px;
    width: 251px;
  }
`

const SilverCardImage = styled.img<ILogoProgressProps>`
  position: absolute;
  top: -103px;
  width: 184.51px;
  animation: upSlowFloat 7s ease-in infinite;
  transition: ${Theme.transitions.slow};

  ${Mq.xs} {
    top: -140px;
    width: 252.84px;
  }
`
interface ILogoProgressProps extends BoxProps {
  progressStep: sections
  documentData?: IDocumentData
}

const LogoProgress = styled(Box, {
  shouldForwardProp: (prop) => !['progressStep', 'documentData'].includes(prop as string),
})<ILogoProgressProps>`
  position: absolute;
  top: ${(props) => (isAltStep(props.progressStep) ? '56px' : '-18px')};
  ${MqM.xs} {
    ${(props) => (isAltStep(props.progressStep) ? 'left: -3px' : '')};
  }
  z-index: 6;
  animation: upFloat 7s ease-in infinite;
  margin-right: ${(props) => (isAltStep(props.progressStep) ? 0 : '1rem')};
  height: auto;

  & svg {
    & ellipse.logo-progress-bar {
      stroke-dasharray: 600;
      // stroke-dashoffset: ${(props) => logoProgressValues[props.progressStep]};
      stroke-dashoffset: ${(props) => getProgressAmount(props)};
      transition: stroke-dashoffset 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
    }
  }

  ${Mq.xs} {
    top: -18px;
    & svg {
      width: ${(props) => (isAltStep(props.progressStep) ? '185px' : '240px')};
      height: ${(props) => (isAltStep(props.progressStep) ? '182px' : '237px')};
    }
  }
`

const Decals = styled(Box)`
  position: absolute;
  top: -30px;
  right: 73px;
  z-index: 1;
  animation: upSlowFloat 7s ease-in infinite;
  transition: ${Theme.transitions.slow};

  ${Mq.xs} {
    right: 115px;
  }

  & svg {
    width: 152px;
    height: 194px;
    ${Mq.xs} {
      width: 206px;
      height: 248px;
    }
  }
`

const Decals2 = styled(Box)`
  position: absolute;
  top: -28px;
  right: 255px;
  z-index: 1;
  animation: upSlowFloat 7s ease-in infinite;
  transition: ${Theme.transitions.slow};

  ${Mq.xs} {
    top: 0;
    left: 48px;
  }

  & svg {
    width: 86px;
    height: 175px;
    ${Mq.xs} {
      width: 118px;
      height: 197px;
    }
  }
`

const AppIcon = styled(Box, {
  shouldForwardProp: (prop) => !['progressStep'].includes(prop as string),
})<ILogoProgressProps>`
  position: absolute;
  top: ${(props) => (props.progressStep > sections.INCOME ? '30px' : '29px')};
  left: 68px;
  z-index: 2;
  animation: ${(props) =>
    props.progressStep > sections.INCOME ? 'none' : 'upSlowFloat 7s ease-in infinite'};
  transition: ${Theme.transitions.slow};

  ${Mq.xs} {
    top: 57px;
    left: 94px;
  }

  & svg {
    width: 17px;
    height: 20px;
    ${Mq.xs} {
      width: 23px;
      height: 29px;
    }
  }
`
interface IApplicationHeaderImageProps {
  step: number
}

const ApplicationHeaderImage: React.FC<IApplicationHeaderImageProps> = ({ step }) => {
  const { documentData } = useContext(ApplicationContext)
  const [fadeInImages, setFadeInImages] = useState(false)

  const opacity = fadeInImages ? 1 : 0
  const animationIterationCount = 0
  const styleOverride = {
    opacity,
    animationIterationCount,
    userSelect: 'none' as 'none',
  }

  useEffect(() => {
    let isMounted = true
    setTimeout(() => {
      if (isMounted) setFadeInImages(true)
    }, 150)
    return () => {
      isMounted = false
    }
  }, [step])

  // Re-rendering icons to re-trigger animation on each step.
  const onAltStep = [sections.DOCUMENT_VERIFICATION, sections.BANKING_HISTORY].includes(step)
  const onApprovedOrDeniedStep = [sections.APPROVED, sections.DENIED].includes(step)
  return (
    <Container
      justifyContent="center"
      alignItems="center"
      mt={onAltStep ? [0, 0, 12] : [12, 16]}
      mb={onAltStep ? ['-16px', '-16px', 8] : [6, 6, 8]}
      mx="auto"
      id="Application_Card_Image"
      progressStep={step}
      // maxWidth="575px"
    >
      <BaseImage
        src={onAltStep ? AppHeaderBaseAlt : AppHeaderBase}
        alt="VITAL premium credit cards"
        progressStep={step}
        style={styleOverride}
      />
      {!isAltStep(step) ? (
        <>
          {[sections.PERSONAL_INFORMATION, sections.INCOME].includes(step) ? (
            <Decals style={styleOverride}>
              <Icon icon={icons['ic_app_header_decals']} ignoreWrapper />
            </Decals>
          ) : null}
          {![sections.BANKING_HISTORY, sections.DOCUMENT_VERIFICATION].includes(step) ? (
            <Decals2 style={styleOverride}>
              <Icon icon={icons['ic_app_header_decals_2']} ignoreWrapper />
            </Decals2>
          ) : null}
          <BlackCardImage
            src={AppHeaderCardBlack}
            alt="VITAL premium black credit card"
            progressStep={step}
            style={{
              ...styleOverride,
              animationIterationCount: onApprovedOrDeniedStep ? 'infinite' : 0,
              display: step > sections.INCOME ? 'block' : 'none',
            }}
          />
          {step > sections.INCOME ? (
            <PinkCardImage
              src={AppHeaderCardPink}
              alt="VITAL premium pink credit card"
              progressStep={step}
              style={{
                ...styleOverride,
                animationIterationCount: onApprovedOrDeniedStep ? 'infinite' : 0,
                display: step > sections.SECURITY ? 'block' : 'none',
              }}
            />
          ) : null}

          {step > sections.SECURITY ? (
            <SilverCardImage
              src={AppHeaderCardSilver}
              alt="VITAL premium silver credit card"
              progressStep={step}
              style={{
                ...styleOverride,
                animationIterationCount: onApprovedOrDeniedStep ? 'infinite' : 0,
                display: step > sections.TERMS ? 'block' : 'none',
              }}
            />
          ) : null}

          <AppIcon progressStep={step} style={styleOverride}>
            <Icon
              icon={icons[step > sections.INCOME ? 'ic_shield_green' : 'ic_user_pink']}
              ignoreWrapper
            />
          </AppIcon>
        </>
      ) : null}
      <LogoProgress style={styleOverride} progressStep={step} documentData={documentData}>
        <Icon icon={icons['ic_logo_progress']} wrapperStyle={styleOverride} />
        {/* <WhiteCircle width={180} height={180} /> */}
      </LogoProgress>
    </Container>
  )
}

export default ApplicationHeaderImage
