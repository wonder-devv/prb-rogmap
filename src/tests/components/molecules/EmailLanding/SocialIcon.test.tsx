import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import SocialIcon from '../../../../components/molecules/EmailLanding/SocialIcon'
import Link from '../../../../components/atoms/Link'

jest.mock('../../../../hooks/useTheme')

describe('SocialIcon', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(<SocialIcon icon="user" link="https://vital.com" />);

    expect(wrapper.props().icon).toEqual("user");
    expect(wrapper.props().link).toEqual("https://vital.com");

    wrapper.setProps({ icon: 'close' });
    expect(wrapper.props().icon).toEqual('close');


    expect(wrapper.find(Link)).toHaveLength(1);
    expect(wrapper.find(Link).prop('externalLink')).toEqual("https://vital.com");
  });
})
