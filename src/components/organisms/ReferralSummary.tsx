import React, { useState } from 'react'

import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'
import SwipeableViews from 'react-swipeable-views'

import Leaderboard from '../molecules/Leaderboard'
import DashboardCalculator from '../molecules/DashboardCalculator'
import ReferralDetails from '../molecules/ReferralDetails'

// TODO: REMOVE AFTER BETA

const ReferralSummary: React.FC = () => {
  const [index, setIndex] = useState(0)

  const handleChange = (_: React.ChangeEvent<{}>, value: any) => {
    setIndex(value)
  }

  const handleChangeIndex = (index: number) => {
    setIndex(index)
  }

  return (
    <>
      <Tabs
        value={index}
        onChange={handleChange}
        style={{
          background: '#424855',
          width: '100%',
          height: '105px',
          color: 'white',
        }}
      >
        <Tab label="Current stats" />
        <Tab label="Earnings calculator" />
        <Tab label="Referral details" />
      </Tabs>
      <SwipeableViews
        index={index}
        onChangeIndex={handleChangeIndex}
        enableMouseEvents
        animateTransitions={false}
      >
        <Leaderboard />
        <DashboardCalculator />
        <ReferralDetails />
      </SwipeableViews>
    </>
  )
}

export default ReferralSummary
