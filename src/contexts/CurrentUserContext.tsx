import React, { ReactElement, useState } from 'react'
import { Analytics, CalculatorVariables, LeaderBoard, ReferredUser, VitalStats } from '../types'
import { Maybe, SetState } from '../types/aliases'

interface IProps {
  children: ReactElement
}

interface ICurrentUserState {
  isNewUser: boolean
  isPasswordReset: boolean
  vitalStats: Maybe<VitalStats>
  leaderBoard: Maybe<LeaderBoard>
  referredUsers: Maybe<ReferredUser[]>
  calculatorVariables: Maybe<CalculatorVariables>
  analytics: Maybe<Analytics>
  rank: Maybe<number>
  setIsNewUser: SetState<boolean>
  setIsPasswordReset: SetState<boolean>
  setVitalStats: SetState<Maybe<VitalStats>>
  setLeaderBoard: SetState<Maybe<LeaderBoard>>
  setReferredUsers: SetState<Maybe<ReferredUser[]>>
  setCalculatorVariables: SetState<Maybe<CalculatorVariables>>
  setAnalytics: SetState<Maybe<Analytics>>
  setRank: SetState<Maybe<number>>
}

const defaultAuthState: ICurrentUserState = {
  isNewUser: false,
  isPasswordReset: false,
  vitalStats: null,
  leaderBoard: null,
  referredUsers: null,
  calculatorVariables: null,
  analytics: null,
  rank: null,
  setIsNewUser: (): void => {},
  setIsPasswordReset: (): void => {},
  setVitalStats: (): void => {},
  setLeaderBoard: (): void => {},
  setReferredUsers: (): void => {},
  setCalculatorVariables: (): void => {},
  setAnalytics: (): void => {},
  setRank: (): void => {},
}

export const CurrentUserProvider = ({ children }: IProps) => {
  const [isNewUser, setIsNewUser] = useState(false)
  const [isPasswordReset, setIsPasswordReset] = useState(false)
  const [vitalStats, setVitalStats] = useState<Maybe<VitalStats>>(null)
  const [leaderBoard, setLeaderBoard] = useState<Maybe<LeaderBoard>>(null)
  const [referredUsers, setReferredUsers] = useState<Maybe<ReferredUser[]>>(null)
  const [calculatorVariables, setCalculatorVariables] = useState<Maybe<CalculatorVariables>>(null)
  const [analytics, setAnalytics] = useState<Maybe<Analytics>>(null)
  const [rank, setRank] = useState<Maybe<number>>(null)

  return (
    <CurrentUserContext.Provider
      value={{
        isNewUser,
        isPasswordReset,
        vitalStats,
        leaderBoard,
        referredUsers,
        calculatorVariables,
        analytics,
        rank,
        setIsNewUser,
        setIsPasswordReset,
        setLeaderBoard,
        setVitalStats,
        setReferredUsers,
        setCalculatorVariables,
        setAnalytics,
        setRank,
      }}
    >
      {children}
    </CurrentUserContext.Provider>
  )
}

export const CurrentUserContext = React.createContext<ICurrentUserState>(defaultAuthState)
