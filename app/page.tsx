import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Videos from "@/components/Videos";
import Contact from "@/components/Contact";
import { Loader, Cursor, ScrollProgress, Ambient } from "@/components/fx";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <Ambient />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Videos />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
