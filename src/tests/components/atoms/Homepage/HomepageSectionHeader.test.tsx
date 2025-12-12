import { render } from '@testing-library/react'
import React from 'react'
import { useTheme } from '../../../../hooks/useTheme'

import HomepageSectionHeader from '../../../../components/atoms/Homepage/HomepageSectionHeader'

jest.mock('../../../../hooks/useTheme')

describe('<HomepageSectionHeader />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { header: '#ffffff' },
      fonts: { primary_medium: 'primary_medium' },
    })
  })

  it('renders the HomepageSectionHeader', () => {
    const { getByText, container } = render(
      <HomepageSectionHeader
        gradientText="Gradient Text"
        nonGradientText="Non Gradient Text"
      />
    )

    expect(getByText('Gradient Text')).toBeDefined()
    expect(getByText('Non Gradient Text')).toBeDefined()
    expect(container.querySelectorAll('div')).toHaveLength(3)
  })
})
