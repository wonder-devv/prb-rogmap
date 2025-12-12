import { parse, isDate } from 'date-fns'
import { Maybe } from '../types'

export const formatNumber = (number?: number) => Math.round(number || 0).toLocaleString()
export const formatMoney = (number?: number) => `$${formatNumber(number || 0)}`

export const parseDateString = (value: string) =>
  isDate(value) ? value : parse(value, 'yyyy-MM-dd', new Date())

const twitterURL = 'https://twitter.com/intent/tweet?text='
const handle = ' @vitalcreditcard'
const linkedInURL = 'https://www.linkedin.com/shareArticle?mini=true&url=https://www.vitalcard.com/'

const shareMessage = () => {
  let text =
    'I just signed up for VITAL - the world’s first social credit card that pays you to share. Join me:'
  return text.replace(/ /g, '%20')
}

const vitalURLWithUTM = (code: String, source: String) => {
  return `%20https%3A%2F%2Fvitalcard.com%2Fu%2F${code}%2F%3Futm_campaign%3Dshare-to-unlock%26utm_content%3D${source}`
}

const vitalSMSURLWithUTM = (code: String) => {
  return `%20https%3A%2F%2Fvitalcard.com%2Fl%2F${code}%2F%3Futm_campaign%3Dshare-to-unlock%26utm_content%3Dsms`
}

export const generateURL = (code: String, medium: String) =>
  `${
    window.location.host.includes('localhost') ? 'www.vitalcard.com' : window.location.host
  }/u/${code}?utm_campaign=share-to-unlock&utm_content=${medium}`

export const formatTwitterURL = (code: String) =>
  twitterURL + shareMessage() + vitalURLWithUTM(code, 'twitter') + handle

export const formatLinkedInURL = (code: String) =>
  linkedInURL +
  'l/' +
  code +
  '?utm_campaign=share-to-unlock%26utm_content=linkedin&title=Vital%20Card&summary=' +
  shareMessage()

export const formatEmailMessage = (code: String) =>
  'Hey,%0A%0A' +
  'I just signed up for VITAL - the world’s first social credit card that pays you to share.%0A%0A' +
  `Check it out: ${vitalURLWithUTM(code, 'email')}%0A%0A` +
  'Thanks!'

export const shareMessageWithURL = (code: String) => {
  return `${shareMessage()} ${vitalSMSURLWithUTM(code)}`
}

export const formatPhone = (phoneNumber: string, includeCountryCode?: boolean) => {
  const result = phoneNumber?.replace(/[^\d]/g, '')
  return !!result && includeCountryCode ? '+1' + result : result
}

export const formatCurrency = (value: Maybe<string>) => {
  return !!value && value !== '.'
    ? '$' + parseFloat(value ?? '0').toLocaleString('en-US', { style: 'decimal' })
    : value
}

export const toTitleCase = (str: any) => {
  return str.length
    ? str
        .split(/\s+|_+/g)
        .map((word: any) =>
          word
            .split('')
            .reduce(
              (final: any, next: any, idx: any) => (idx === 1 ? final.toUpperCase() : final) + next,
            ),
        )
        .join(' ')
    : str
}
