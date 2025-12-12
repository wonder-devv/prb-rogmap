import { render } from '@testing-library/react'
import React from 'react'

import { useTheme } from '../../../../hooks/useTheme'
import HomepageHeaderText from '../../../../components/atoms/Homepage/HomepageHeaderText'

jest.mock('../../../../hooks/useTheme')

describe('<HomepageHeaderText />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { header: '#ffffff' },
      fonts: { primary_medium: 'primary_medium' },
    })
  })

  it('renders the HomepageHeaderText', () => {
    const { getByText } = render(
      <HomepageHeaderText
        fontSize={['24px', '24px', '24px', '24px', '48px']}
        textAlign={['start', 'center', 'center', 'start']}
      >
        Homepage header text
      </HomepageHeaderText>,
    )

    expect(getByText('Homepage header text')).toBeTruthy();
  })
})
