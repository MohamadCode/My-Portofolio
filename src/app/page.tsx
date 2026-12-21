import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Work } from "@/components/Work";
import { CourseWork } from "@/components/CourseWork";
import { About } from "@/components/About";
import { Record } from "@/components/Record";
import { Stack } from "@/components/Stack";
import { Contact } from "@/components/Contact";
import { Reveals } from "@/components/Reveals";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Work />
        <CourseWork />
        <About />
        <Record />
        <Stack />
        <Contact />
      </main>
      <Reveals />
    </>
  );
}
