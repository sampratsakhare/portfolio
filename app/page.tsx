import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

const sections = [About, Services, Projects, Process, Experience, Tools, FAQ];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        {sections.map((Section, i) => (
          <Section key={i} index={i + 1} total={sections.length} />
        ))}
        <Contact />
      </main>
    </>
  );
}
