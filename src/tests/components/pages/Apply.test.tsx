import React from 'react'
import { shallow } from 'enzyme';
import Apply from '../../../components/pages/Apply'
import { useTheme } from '../../../hooks/useTheme'
import GeneralErrorModal from '../../../components/molecules/GeneralErrorModal'
import ContentContainer from '../../../components/atoms/ContentContainer'
import ApplicationHeaderImage from '../../../components/molecules/ApplicationHeaderImage'

jest.mock('../../../hooks/useTheme')

describe('Apply', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<Apply />);

    expect(wrapper.find(GeneralErrorModal)).toHaveLength(1);
    expect(wrapper.find(ContentContainer)).toHaveLength(1);
    expect(wrapper.find(ApplicationHeaderImage)).toHaveLength(1);
  });
})
