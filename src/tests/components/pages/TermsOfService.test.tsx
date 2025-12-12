import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import TermsOfService from '../../../components/pages/TermsOfService'
import StaticContentWrapper from '../../../components/atoms/StaticContentWrapper'
import StaticContentHeader from '../../../components/atoms/StaticContentHeader'
import Anchor from '../../../components/atoms/Anchor'

jest.mock('../../../hooks/useTheme')

describe('TermsOfService', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<TermsOfService />);

    expect(wrapper.find(StaticContentWrapper)).toHaveLength(1);
    expect(wrapper.find(StaticContentHeader)).toHaveLength(1);
    expect(wrapper.find('h4').at(0).text()).toEqual('ACCOUNTS');
    expect(wrapper.find('p')).toHaveLength(12);
    expect(wrapper.find(Anchor).at(0).prop('href')).toEqual('mailto:support@vitalcard.com');
  });
})
