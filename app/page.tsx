import { notFound } from 'next/navigation'
import ArtistReleasePage from '@/components/artist-release-page'
import { cms } from '@/lib/cms'

export default async function Page() {
  const [campaignEntry, releaseEntries, milestoneEntries] = await Promise.all([
    cms.getEntry('campaign', 'winter-version'),
    cms.getEntries('discography'),
    cms.getEntries('milestones'),
  ])

  if (!campaignEntry || campaignEntry.data.status !== 'published') notFound()

  const campaign = { ...campaignEntry.data, title: campaignEntry.title }
  const releases = releaseEntries
    .filter((release) => release.data.status === 'published')
    .map((release) => ({ ...release.data, title: release.title, slug: release.slug }))
    .sort((a, b) => a.sortOrder - b.sortOrder)
  const milestones = milestoneEntries
    .filter((milestone) => milestone.data.status === 'published')
    .map((milestone) => ({ ...milestone.data, title: milestone.title, slug: milestone.slug }))
    .sort((a, b) => a.sortOrder - b.sortOrder)

  return <ArtistReleasePage campaign={campaign} releases={releases} milestones={milestones} />
}
