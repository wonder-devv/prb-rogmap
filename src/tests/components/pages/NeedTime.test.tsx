import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import NeedTime from '../../../components/pages/NeedTime'
import EmailLanding from '../../../components/templates/EmailLanding'

jest.mock('../../../hooks/useTheme')

describe('NeedTime', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<NeedTime />);

    expect(wrapper.find(EmailLanding)).toHaveLength(1);
    expect(wrapper.find(EmailLanding).prop('title')).toEqual('We’ll get back to you.');
    expect(wrapper.find(EmailLanding).prop('description')).toEqual('There’s no rush.');
    expect(wrapper.find(EmailLanding).prop('subText')).toEqual('We’ll follow up with you in 30 days to see if you’d still like to apply for VITAL Card.');
  });
})
