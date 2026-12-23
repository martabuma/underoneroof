import { About } from '@/components/About/About'
import { Area } from '@/components/Area/Area'
import { Closing } from '@/components/Closing/Closing'
import { ColorWash } from '@/components/ColorWash/ColorWash'
import { CommunityManager } from '@/components/CommunityManager/CommunityManager'
import { Faq } from '@/components/Faq/Faq'
import { Hero } from '@/components/Hero/Hero'
import { InPageLinks } from '@/components/InPageLinks/InPageLinks'
import { Included } from '@/components/Included/Included'
import { SiteFooter } from '@/components/SiteFooter/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader/SiteHeader'
import { Villa } from '@/components/Villa/Villa'
import { Week } from '@/components/Week/Week'
import { WhyDaNang } from '@/components/WhyDaNang/WhyDaNang'
import { contactLinks } from '@/lib/content/contact'
import { popUpFacts } from '@/lib/content/facts'
import { landingJsonLd } from '@/lib/content/metadata'
import { getLanding } from '@/lib/data/landing'
import { asMedia } from '@/lib/content/media'

export default async function HomePage() {
  const landing = await getLanding()
  const contact = contactLinks(landing.settings)
  const facts = popUpFacts(landing.settings)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: landingJsonLd(landing) }} />
      <ColorWash />
      <InPageLinks />
      <SiteHeader
        joinHref={contact.whatsapp ?? '#villa'}
        joinLabel={landing.hero.primaryCta || 'Save your spot'}
        facts={facts}
        contact={contact}
        hostPhoto={asMedia(landing.communityManager.photo)}
      />
      <main>
        <Hero hero={landing.hero} host={landing.communityManager} contact={contact} facts={facts} />
        <About about={landing.about} />
        <Included included={landing.included} />
        <Villa
          villa={landing.villa}
          rooms={landing.rooms}
          settings={landing.settings}
          contact={contact}
        />
        <Week week={landing.week} />
        <CommunityManager manager={landing.communityManager} contact={contact} />
        <WhyDaNang content={landing.whyDaNang} />
        <Area area={landing.area} />
        <Faq title={landing.closing.faqTitle || 'Good to know'} faqs={landing.faqs} />
        <Closing closing={landing.closing} contact={contact} />
      </main>
      <SiteFooter contact={contact} year={new Date().getFullYear()} />
    </>
  )
}
