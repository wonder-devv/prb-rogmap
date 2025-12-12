import React from 'react'
import { useContentful } from 'react-contentful'
import { useHistory, useParams } from 'react-router'
import ReactMarkdown from 'react-markdown'
import ContentContainer from '../atoms/ContentContainer'
import BlogTitle from '../atoms/BlogTitle'
import BlogAuthorDate from '../atoms/BlogAuthorDate'
import BlogImage from '../atoms/BlogImage'
import BlogTags from '../atoms/BlogTags'
import { ContentfulResponse } from '../../types/BlogInterfaces'
import { BlogDetailBox, BlogStyledFlex } from '../atoms/BlogPageComponents'

const BlogPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const history = useHistory()

  const { data, error, fetched, loading } = useContentful({
    contentType: 'blogPost',
    query: {
      'fields.slug': `${slug || ''}`,
    },
  })

  if (loading || !fetched) {
    return null
  }

  if (error) {
    console.error(error)
    return null
  }

  if (!data || (data as ContentfulResponse)?.total < 1) {
    history.push('/')
    return null
  }
  const post = (data as ContentfulResponse)?.items[0]

  return (
    <ContentContainer>
      <BlogStyledFlex className={'customStyledflex'}>
        <BlogDetailBox>
          <BlogTitle>{post?.fields?.title}</BlogTitle>
          <BlogAuthorDate
            author={post?.fields?.author?.fields?.name}
            date={post?.fields?.publishDate}
          />
          <BlogImage
            url={post?.fields?.heroImage?.fields?.file?.url}
            description={post?.fields?.heroImage?.fields?.description}
            isPost
          />
          <p>{post?.fields?.description}</p>
          <ReactMarkdown>{post?.fields?.body}</ReactMarkdown>
          <BlogTags>{post?.fields?.tags}</BlogTags>
        </BlogDetailBox>
      </BlogStyledFlex>
    </ContentContainer>
  )
}

export default BlogPage
