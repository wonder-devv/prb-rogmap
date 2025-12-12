import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import ContentContainer from '../../../components/atoms/ContentContainer'
import BlogsList from '../../../components/pages/BlogsList'
import VitalSpinner from '../../../components/atoms/VitalSpinner'
import { BlogListBox, BlogStyledFlex } from '../../../components/atoms/BlogPageComponents'

jest.mock('../../../hooks/useTheme')

describe('BlogsList', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<BlogsList />);

    expect(wrapper.find(ContentContainer)).toHaveLength(1);
    expect(wrapper.find(VitalSpinner)).toHaveLength(1);
    expect(wrapper.find(BlogStyledFlex)).toBeTruthy();
    expect(wrapper.find(BlogListBox)).toBeTruthy();
  });
})
