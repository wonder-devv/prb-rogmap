import { EncryptStorage } from 'encrypt-storage'

const { REACT_APP_ENCRYPTION_KEY } = process.env

export const encryptStorage = new EncryptStorage(REACT_APP_ENCRYPTION_KEY!)
