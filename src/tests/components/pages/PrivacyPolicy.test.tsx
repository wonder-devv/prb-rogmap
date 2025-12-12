import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import StaticContentWrapper from '../../../components/atoms/StaticContentWrapper'
import StaticContentHeader from '../../../components/atoms/StaticContentHeader'
import Anchor from '../../../components/atoms/Anchor'
import PrivacyPolicy from '../../../components/pages/PrivacyPolicy'

jest.mock('../../../hooks/useTheme')

describe('PrivacyPolicy', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<PrivacyPolicy />);

    expect(wrapper.find(StaticContentWrapper)).toHaveLength(1);
    expect(wrapper.find(StaticContentHeader)).toHaveLength(1);
    expect(wrapper.find('h4').at(0).text()).toEqual('WHAT WE COLLECT');
    expect(wrapper.find('h4').at(1).text()).toEqual('USE OF PERSONAL INFORMATION');
    expect(wrapper.find('h4')).toHaveLength(10);
    expect(wrapper.find('p')).toHaveLength(13);
    expect(wrapper.find(Anchor).at(0).prop('href')).toEqual('mailto:support@vitalcard.com');
  });
})
