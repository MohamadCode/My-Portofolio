import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { StackDrum } from "@/components/StackDrum";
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
        <StackDrum />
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
