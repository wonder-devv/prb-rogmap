import { render } from '@testing-library/react'
import React from 'react'

import HeaderLink from '../../../components/atoms/HeaderLink'
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('<HeaderLink />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { secondary_book: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20]
    })
  })

  it('renders the HeaderLink', () => {
    const wrapper = render(
      <HeaderLink
        externalLink="mailto:support@vitalcard.com"
        label="Customer support"
      />
    );

    expect(wrapper.getByText('Customer support')).toBeTruthy();
  })
})
