import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { HomeFilm } from '@/components/home/home-film';
import { Contact } from '@/components/sections/contact';
import { HowIWork } from '@/components/sections/how-i-work';
import { ProofStrip } from '@/components/sections/proof-strip';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HomeFilm />
        <ProofStrip />
        <HowIWork />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
