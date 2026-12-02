import { About } from "@/components/about";
import { CalEmbed } from "@/components/cal-embed";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";
import { Work } from "@/components/work";
import { homeSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Stack />
        <Work />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <CalEmbed />
    </>
  );
}
