import React from 'react'

import GreyContentBox from '../atoms/GreyContentBox'

const FoundersBlock: React.FC = () => {
  return (
    <GreyContentBox
      title="From Our Founders"
      content={[
        {
          content: `We are a team of entrepreneurs, bankers, lawyers, and creative tech individuals that share a common goal of launching a credit card where the community comes first.`,
        },
        {
          content: 'For digital natives who want a credit card that understands them, VITAL Card is innovative solution whose members are part of a thriving financial community. Unlike anybody on the market, our product delivers rewards for sharing and improving your credit.',
        },
        {
          content: 'Cheers,',
          noMargin: true,
        },
        {
          content: `Chris Bridges & Adam Spencer`,
          noMargin: true,
        },
      ]}
    />
  )
}

export default FoundersBlock
