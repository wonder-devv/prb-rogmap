import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import SupportingImage from '../../../../components/molecules/LandingPage/SupportingImage'
import { Image, Flex, Box } from '../../../../components/elements'

jest.mock('../../../../hooks/useTheme')

describe('SupportingImage', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(<SupportingImage image="image1" />);

    expect(wrapper.props().image).toEqual("image1");

    wrapper.setProps({ image: 'image2' });
    expect(wrapper.props().image).toEqual('image2');


    expect(wrapper.find(Flex)).toHaveLength(1);
    expect(wrapper.find(Box)).toHaveLength(2);
    expect(wrapper.find(Image)).toHaveLength(1);
    expect(wrapper.find(Image).prop('src')).toEqual("image2");
  });
})
