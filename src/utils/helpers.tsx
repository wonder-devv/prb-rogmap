import { animateScroll as scroll } from 'react-scroll'

export const isIframe = () => {
  try {
    return window.self !== window.top || window.frameElement
  } catch (error) {
    return true
  }
}

export const isEmpty = (obj: any) =>
  [Object, Array].includes((obj || {}).constructor) && !Object.entries(obj || {}).length

const linkedInReferral = () => window.location.pathname.startsWith('/l/')
const smsReferral = () => window.location.pathname.startsWith('/s/')

export const socialMediaReferral = () => linkedInReferral() || smsReferral()

export const socialMediaRedirect = () => {
  const code = window.location.pathname.split('/')[2]

  if (linkedInReferral()) {
    window.location.href = `${window.location.origin}/u/${code}/?utm_campaign=share-to-unlock&utm_content=linkedin`
  } else if (smsReferral()) {
    window.location.href = `${window.location.origin}/u/${code}/?utm_campaign=share-to-unlock&utm_content=sms`
  }
}

export const scrollToTop = (offset: number = 0) => {
  scroll.scrollTo(offset, {
    duration: 750,
    delay: 0,
    smooth: true,
  })
}

export const approvedScreenScroll = (usedPlaid: boolean) => {
  if (usedPlaid) {
    const approvedHeader = document.getElementById('Approved_Section_Title')
    approvedHeader && scrollToTop(approvedHeader.offsetTop)
  } else {
    const cardImage = document.getElementById('Application_Card_Image')
    // const progressBar = document.getElementById('Application_Progress_Bar')
    cardImage &&
      // progressBar &&
      // scrollToTop(cardImage.offsetTop - (cardImage.offsetTop - progressBar.offsetTop) / 1.5)
      scrollToTop(cardImage.offsetTop)
  }
}

export const getMonthsSince = (date: string) => {
  //Months will be calculated between start and end dates.
  //Make sure start date is less than end date.
  //But remember if the difference should be negative.
  let startDate = new Date(date)
  let currentDate = new Date()
  let endDate = currentDate
  let inverse = false
  if (startDate > currentDate) {
    endDate = startDate
    startDate = currentDate
    inverse = true
  }

  //Calculate the differences between the start and end dates
  let yearsDifference = endDate.getFullYear() - startDate.getFullYear()
  let monthsDifference = endDate.getMonth() - startDate.getMonth()
  let daysDifference = endDate.getDate() - startDate.getDate()

  return (
    (inverse ? -1 : 1) * (yearsDifference * 12 + monthsDifference + (daysDifference < 0 ? -1 : 0))
  )
}

export const dateValidation = (value?: string) => {
  let result = false
  if (!value) return result
  const date = !!value && new Date(value)
  if (!!date && Object.prototype.toString.call(date) === '[object Date]') {
    if (isFinite(date.getTime()) && IsValidMDY(value)) {
      date.setFullYear(parseInt(value?.split('/')[2]!))
      result = date < new Date() && date >= new Date(1900, 0, 1)
    }
  }
  return result
}

const IsValidMDY = (value: string) => {
  const DateParts = value.split('/')
  if (!DateParts) return false
  try {
    const date = new Date(+DateParts[2], +DateParts[0] - 1, +DateParts[1])
    if (date.getMonth() === +DateParts[0] - 1 && date.getDate() === +DateParts[1]) return true
    return false
  } catch (_) {
    return false
  }
}

export const getUrlSearchParams = (url: string) => {
  const urlSearchParams = new URLSearchParams(url)
  return Object.fromEntries(urlSearchParams.entries())
}

export const getInitialsFromName = (string: string) => {
  if (!!string) {
    let names = string?.split(' '),
      initials = names?.[0]?.substring(0, 1)?.toUpperCase?.()

    if (names?.length > 1) {
      initials += names?.[names?.length - 1]?.substring?.(0, 1)?.toUpperCase?.()
    }
    return initials
  }
  return ''
}

//This function will validate a non-empty but invalid image file, e.g. txt file with 1 character in it, renamed to .jpg
export const isValidFile = async (file: File) =>
  await new Promise((resolve: (value: boolean) => void, reject: () => void) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        resolve(true)
      }
      img.onerror = () => {
        reject()
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  })

export const toggleIntercomIcon = ({ show = true }) => {
  const intercomIcon = document.getElementsByClassName(
    'intercom-lightweight-app-launcher intercom-launcher',
  )?.[0]
  intercomIcon?.setAttribute?.('style', `display: ${show ? 'block' : 'none'};`)
}
