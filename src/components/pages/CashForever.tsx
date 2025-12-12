import React from 'react'
import { Supp1, Supp2, Supp3, Supp4, Supp5 } from '../../images'
import { MainImg } from '../../images'
import LandingPage from '../templates/LandingPage'

const CashForever: React.FC = () => {
  const suppImage = [
    {
      text: 'Earn Cash Forever',
      image: Supp1,
    },
    {
      text: 'Build Better Credit',
      image: Supp2,
    },
    {
      text: '1.5% Cashback on All',
      image: Supp3,
    },
    {
      text: 'Finance tracking',
      image: Supp4,
    },
    {
      text: 'Easy digital access',
      image: Supp5,
    },
  ]

  const metaData = {
    title: ['Invite Friends,', 'Earn Cash Forever'],
    description: 'Share success with friends. Earn rewards for life.',
    summary: [
      'VITAL is the credit card that rewards you for responsible spending. You can earn cash rewards for inviting your friends to try VITAL. When friends get approved for VITAL, you build points and earn cash. There’s no expiry date on the program. Which means you can earn forever.',
      'VITAL Card pays cardholders for sharing and spending responsibly. With VITAL, you can earn rewards and perks for growing your credit score and improving your credit health.',
      'VITAL gives you all the tools you need to grow your credit, track you spending, and even schedule bill payments to match you income flows.',
    ],
  }

  return (
    <LandingPage
      title={metaData.title}
      description={metaData.description}
      summary={metaData.summary}
      suppImage={suppImage}
      mainImg={MainImg}
    />
  )
}

export default CashForever
