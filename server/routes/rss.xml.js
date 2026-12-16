import { Feed } from 'feed'
import { queryCollection } from '@nuxt/content/server'

const basePath = 'https://www.felixseemann.de'

export default defineEventHandler(async (event) => {
  const docs = await queryCollection(event, 'blog')
    .select('title', 'description', 'writtenAt', 'path')
    .order('writtenAt', 'DESC')
    .limit(5)
    .all()
  setResponseHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')

  const feed = new Feed({
    title: 'Felix Seemann',
    description: 'Software engineering blog.',
    id: basePath,
    link: basePath,
    language: 'en',
    favicon: basePath + '/favicon.ico',
    copyright: 'All rights reserved 2022, Felix Seemann',
    feedLinks: {
      rss: basePath + '/rss.xml',
    },
    author: {
      name: 'Felix Seemann',
      email: 'fseemann@mail.de',
      link: basePath,
    },
  })

  docs.forEach((doc) => {
    feed.addItem({
      title: doc.title,
      id: basePath + doc.path,
      link: basePath + doc.path,
      description: doc.description,
      date: new Date(doc.writtenAt),
    })
  })

  return feed.rss2()
})
