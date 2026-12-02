import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Work } from "@/components/work";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { homeSchema } from "@/lib/schema";

export default function Home() {
  return (
    <main className="relative">
      <JsonLd data={homeSchema} />
      <Nav />
      <Hero />
      <About />
      <Work />
      <Faq />
      <Contact />
    </main>
  );
}
