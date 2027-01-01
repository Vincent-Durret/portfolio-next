import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Project from "@/components/Project";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import RevealOnScroll from "@/components/RevealOnScroll";
import { projects } from "@/data/projects";

const Home = () => (
  <>
    <Header />
    <main>
      <Hero />
      <div id='projets' tabIndex={-1} className='outline-none'>
        {projects.map((project) => (
          <Project key={project.id} project={project} />
        ))}
      </div>
      <About />
      <Journey />
    </main>
    <Contact />
    <RevealOnScroll />
  </>
);

export default Home;
