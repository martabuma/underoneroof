import { About } from '@/components/About/About'
import { Area } from '@/components/Area/Area'
import { Closing } from '@/components/Closing/Closing'
import { ColorWash } from '@/components/ColorWash/ColorWash'
import { CommunityManager } from '@/components/CommunityManager/CommunityManager'
import { Faq } from '@/components/Faq/Faq'
import { Hero } from '@/components/Hero/Hero'
import { InPageLinks } from '@/components/InPageLinks/InPageLinks'
import { Included } from '@/components/Included/Included'
import { LatestArticles } from '@/components/Journal/LatestArticles'
import { SiteFooter } from '@/components/SiteFooter/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader/SiteHeader'
import { Villa } from '@/components/Villa/Villa'
import { Week } from '@/components/Week/Week'
import { WhyDaNang } from '@/components/WhyDaNang/WhyDaNang'
import { siteHeaderProps } from '@/lib/content/siteHeader'
import { landingJsonLd, siteMetadata } from '@/lib/content/metadata'
import { getLanding } from '@/lib/data/landing'
import { getArticles } from '@/lib/data/articles'

export async function generateMetadata() {
  const { settings, hero } = await getLanding()
  return siteMetadata(settings, hero)
}

export default async function HomePage() {
  const [landing, articles] = await Promise.all([getLanding(), getArticles(3)])
  const header = siteHeaderProps(landing, true)
  const { contact, facts } = header
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: landingJsonLd(landing) }} />
      <ColorWash />
      <InPageLinks />
      <SiteHeader {...header} hasJournal={articles.length > 0} />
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
        <LatestArticles articles={articles} />
        <Closing closing={landing.closing} contact={contact} />
      </main>
      <SiteFooter contact={contact} year={new Date().getFullYear()} />
    </>
  )
}
