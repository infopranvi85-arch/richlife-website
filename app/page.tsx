import RichLifeHome from '@/components/atmawell-home'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('blog')
  const blogPosts = entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      image: entry.data.image,
      category: entry.data.category,
    }))

  return <RichLifeHome blogPosts={blogPosts} />
}
