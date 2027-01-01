import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Project from "@/components/Project";
import OtherProjects from "@/components/OtherProjects";
import About from "@/components/About";
import Contact from "@/components/Contact";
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
      <OtherProjects />
      <About />
    </main>
    <Contact />
  </>
);

export default Home;
