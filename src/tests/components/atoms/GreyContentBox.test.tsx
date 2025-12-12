import { render } from '@testing-library/react'
import React from 'react'

import GreyContentBox from '../../../components/atoms/GreyContentBox'
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('<GreyContentBox />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#f0f0f0', black: '#000000' },
      fonts: { secondary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20]
    })
  })

  it('renders the GreyContentBox', () => {
    const wrapper = render(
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
    );

    expect(wrapper.findByText('From Our Founders')).toBeTruthy();
    expect(wrapper.container.querySelectorAll('.chakra-text')).toHaveLength(5);
  })
})
