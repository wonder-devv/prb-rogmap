import { render } from '@testing-library/react'
import React from 'react'
import { BlogPostAuthor, BlogPostAuthorFields, BlogPostData, BlogPostFields } from '../../../types/BlogInterfaces'

import BlogAuthorDate from '../../../components/atoms/BlogAuthorDate'

describe('<BlogAuthorDate />', () => {
  it('renders the BlogAuthorDate with post prop value', () => {
    const mockPost: BlogPostData = {
      fields: {
        author: {
          fields: {
            name: 'Test Name',
          } as BlogPostAuthorFields,
        } as BlogPostAuthor,
        publishDate: '2022-03-01',
        description: 'Test description'
      } as BlogPostFields,
    } as BlogPostData

    const { container } = render(
      <BlogAuthorDate
        post={mockPost}
        author={mockPost?.fields?.author?.fields?.name}
        date={mockPost?.fields?.publishDate}
      />,
    )

    expect(container.querySelector('.chakra-text')).toHaveClass('chakra-text')
    expect(container.querySelector('.chakra-text')?.textContent?.trim()).toEqual('Test description')
  })

  it('renders the BlogAuthorDate without post prop value', () => {
    const { container } = render(
      <BlogAuthorDate
        author="Test author"
        date="2022-03-01"
      />,
    )

    expect(container.querySelector('.chakra-text')).toHaveClass('chakra-text')
    expect(container.querySelectorAll('.chakra-text')).toHaveLength(2)
    expect(container.querySelectorAll('.chakra-text')[0].textContent?.trim()).toEqual('Author:')
    expect(container.querySelectorAll('.chakra-text')[1].textContent?.trim()).toEqual('Test author -')
  })
})
