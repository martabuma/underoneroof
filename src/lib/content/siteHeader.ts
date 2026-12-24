import type { CommunityManager, Hero, SiteSetting } from '@/payload-types'

import { contactLinks } from './contact'
import { popUpFacts } from './facts'
import { asMedia } from './media'

type SiteContent = { settings: SiteSetting; hero: Hero; communityManager: CommunityManager }

export function siteHeaderProps({ settings, hero, communityManager }: SiteContent, onHome: boolean) {
  const contact = contactLinks(settings)
  return {
    onHome,
    contact,
    facts: popUpFacts(settings),
    joinHref: contact.whatsapp ?? (onHome ? '#villa' : '/#villa'),
    joinLabel: hero.primaryCta || 'Save your spot',
    hostPhoto: asMedia(communityManager.photo),
  }
}
