import { render } from '@testing-library/react'
import React from 'react'
import { useTheme } from '../../../../hooks/useTheme'

import HomepageSectionSummary from '../../../../components/atoms/Homepage/HomepageSectionSummary'

jest.mock('../../../../hooks/useTheme')

describe('<HomepageSectionSummary />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { header: '#ffffff' },
      fonts: { primary_medium: 'primary_medium' },
    })
  })

  it('renders the HomepageSectionSummary', () => {
    const linkUrl = 'https://vitalusers.vitalcard.com/en/collections/3186555-managing-your-vital-account'

    const { getByText, container } = render(
      <HomepageSectionSummary
        summaryText={['Summary Text']}
        linkText="Link Text"
        linkUrl={linkUrl}
      />
    )

    expect(getByText('Summary Text')).toHaveClass('chakra-text')
    expect(getByText('Link Text')).toHaveClass('chakra-text')
    expect(container.querySelectorAll('.chakra-text')).toHaveLength(2)
    expect(container.querySelectorAll('svg')).toBeDefined()
  })
})
