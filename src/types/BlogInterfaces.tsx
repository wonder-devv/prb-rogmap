interface BlogPostHeroImageFile {
  url: string
  details: {
    size: number
    image: {
      width: number
      height: number
    }
  }
  fileName: string
  contentType: string
}

interface BlogPostHeroImageFields {
  title: string
  description: string
  file: BlogPostHeroImageFile
}

interface BlogPostHeroImage {
  metadata: any
  sys: any
  fields: BlogPostHeroImageFields
}

interface BlogPostAuthorFields {
  name: string
  title: string
  company: string
  shortBio: string
  email: string
  phone: string
  facebook: string
  twitter: string
  github: string
  image: BlogPostHeroImage
}

interface BlogPostAuthor {
  metadata: any
  sys: any
  fields: BlogPostAuthorFields
}

interface BlogPostFields {
  title: string
  slug: string
  heroImage: BlogPostHeroImage
  description: string
  body: string
  author: BlogPostAuthor
  publishDate: string
  tags: string[]
}

interface BlogPostData {
  sys: any
  fields: BlogPostFields
}

interface ContentfulResponse {
  items: BlogPostData[]
  total: number
}

export type {
  BlogPostData,
  BlogPostAuthor,
  BlogPostAuthorFields,
  BlogPostFields,
  BlogPostHeroImage,
  BlogPostHeroImageFile,
  BlogPostHeroImageFields,
  ContentfulResponse,
}
