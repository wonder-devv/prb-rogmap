import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import SocialIcon from '../../../../components/molecules/LandingPage/SocialIcon'
import Link from '../../../../components/atoms/Link'
import { Image } from '../../../../components/elements'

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
    const wrapper = mount(<SocialIcon image="image1" link="https://vital.com" />);

    expect(wrapper.props().image).toEqual("image1");
    expect(wrapper.props().link).toEqual("https://vital.com");

    wrapper.setProps({ image: 'image2' });
    expect(wrapper.props().image).toEqual('image2');


    expect(wrapper.find(Link)).toHaveLength(1);
    expect(wrapper.find(Link).prop('externalLink')).toEqual("https://vital.com");
    expect(wrapper.find(Image)).toHaveLength(1);
    expect(wrapper.find(Image).prop('src')).toEqual("image2");
  });
})
