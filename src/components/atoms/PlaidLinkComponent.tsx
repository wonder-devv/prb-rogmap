// Generated with util/create-component.js
import React, { useCallback, useEffect } from 'react'
import { usePlaidLink, PlaidLinkOptions, PlaidLinkOnSuccess } from 'react-plaid-link'
import { KVP } from '../../types/aliases'

export interface RenderButtonProps {
  onClick: React.MouseEventHandler<HTMLButtonElement>
  disabled: boolean
}

export interface PlaidLinkProps {
  token: string
  setTokens: any
  renderButton?: ({ onClick, disabled }: RenderButtonProps) => JSX.Element
  label?: string
  isRedirect?: boolean
  receivedRedirectUri?: string | null
  onExit?: () => void
}

const PlaidLink: React.FC<PlaidLinkProps> = ({
  token,
  setTokens,
  renderButton,
  label = 'Connect a bank account',
  isRedirect = false,
  receivedRedirectUri,
  onExit = () => {},
}) => {
  const onSuccess = useCallback<PlaidLinkOnSuccess>((public_token, metadata) => {
    // send public_token to server
    public_token &&
      setTokens((st: KVP) => ({
        ...st,
        publicToken: public_token,
        accountId: metadata.accounts[0]?.id,
        accountMask: metadata.accounts[0]?.mask,
        institutionId: metadata.institution?.institution_id,
      }))
    // console.log({ public_token, metadata })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const config: PlaidLinkOptions = {
    token,
    onSuccess,
    onExit,
    // onEvent
  }

  if (isRedirect) {
    config.receivedRedirectUri = receivedRedirectUri ?? window.location.href
  }

  const { open, ready } = usePlaidLink(config)

  useEffect(() => {
    if (isRedirect && ready) {
      open()
    }
  }, [ready, open, isRedirect])

  const baseProps = {
    onClick: () => open(),
    disabled: !ready,
  }
  return renderButton ? renderButton(baseProps) : <button {...baseProps}>{label}</button>
}

export default PlaidLink
