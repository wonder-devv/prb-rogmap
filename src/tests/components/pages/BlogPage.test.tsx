import React from 'react';
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import { BrowserRouter as Router } from 'react-router-dom'
import BlogTags from '../../../components/atoms/BlogTags'
import BlogImage from '../../../components/atoms/BlogImage'
import BlogAuthorDate from '../../../components/atoms/BlogAuthorDate'
import BlogTitle from '../../../components/atoms/BlogTitle'
import { BlogDetailBox } from '../../../components/atoms/BlogPageComponents'
import BlogPage from '../../../components/pages/BlogPage'

jest.mock('../../../hooks/useTheme')

jest.mock('react-markdown', () => ({
  __esModule: true,
  uriTransformer: () => ({
  }),
}));

describe('BlogPage', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render BlogPage', () => {
    const wrapper = shallow(<Router><BlogPage /></Router>);

    expect(wrapper.find(BlogDetailBox)).toBeTruthy();
    expect(wrapper.find(BlogTitle)).toBeTruthy();
    expect(wrapper.find(BlogAuthorDate)).toBeTruthy();
    expect(wrapper.find(BlogImage)).toBeTruthy();
    expect(wrapper.find(BlogTags)).toBeTruthy();
  })
})
