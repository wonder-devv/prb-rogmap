import { render } from '@testing-library/react'
import React from 'react'

import VitalSpinner from '../../../components/atoms/VitalSpinner'
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('Vital Spinner', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { secondary_book: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20]
    })
  })

  it('render Vital Spinner', () => {
    const wrapper = render(
      <VitalSpinner show={true} ease />
    );

    expect(wrapper.getByText('Thanks for your patience...')).toBeTruthy();
  })
})
