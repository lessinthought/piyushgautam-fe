import { Chapters } from "@/components/chapters";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Contact, Faq, Profile, WorkIndex } from "@/components/sections";
import { homeSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <main id="main">
        <Hero />
        <Chapters />
        <WorkIndex />
        <Profile />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
